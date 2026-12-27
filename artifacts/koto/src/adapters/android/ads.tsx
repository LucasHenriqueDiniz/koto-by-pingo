import { useEffect, useState, useSyncExternalStore, type ComponentType } from 'react';
import { useLocation } from 'wouter';
import { Cancel } from '@radix-ui/react-alert-dialog';
import {
  AdMob,
  AdmobConsentDebugGeography,
  AdmobConsentStatus,
  BannerAdPluginEvents,
  BannerAdPosition,
  BannerAdSize,
  MaxAdContentRating,
  type AdmobConsentInfo,
  type BannerAdOptions,
} from '@capacitor-community/admob';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useActiveSession } from '../../contexts/ActiveSessionContext';
import { useStrings } from '../../contexts/LocaleContext';
import { getSettings, updateSettings, type AgeGroup } from '../../services/settings/settings.local';
import type { Ads, AdSlotProps } from '../../ports/ads';
import { createTurn } from './turn';

/**
 * Google's test banner for Android (an adaptive one): https://developers.google.com/admob/android/test-ads.
 * Its app id, which goes with it, is in android/app/build.gradle.
 */
export const TEST_BANNER_UNIT = 'ca-app-pub-3940256099942544/9214589741';

/**
 * The banner unit a build may serve: the real one only when it looks like one (`ca-app-pub-…/…`),
 * so a build without it falls back to test ads instead of requesting a broken unit. Only the release
 * build is given the real one; a real ad in a test build is invalid traffic, the quickest way to get
 * the AdMob account suspended.
 */
export function resolveBannerUnit(real: string | undefined): string {
  return real && /^ca-app-pub-\d+\/\d+$/.test(real) ? real : TEST_BANNER_UNIT;
}

/**
 * Brazil's ECA Digital (Lei 15.211/2025) forbids profiling minors for ads. Under 18, and anyone who
 * has not answered, get only non-personalised ads, as in Pingo ENEM (concursos-app,
 * src/features/ads/services/request-configuration.ts). Nobody is kept out of the app for their age.
 */
export function nonPersonalised(ageGroup: AgeGroup | null): boolean {
  return ageGroup !== 'adult';
}

/**
 * The screens where a drill is on, by route. No banner there at all, even before the first card or
 * on the result: the banner is fixed to the bottom of the screen, and there it would sit beside the
 * drill's buttons (CLAUDE.md §4). A page that marks a session as running (useRegisterActiveSession)
 * hides it too; the list also covers the moment before that mark lands.
 */
const DRILL_ROUTES = [
  /^\/kana\/treinar/,
  /^\/kanji\/treinar/,
  /^\/vocabulario\/treinar/,
  /^\/vocabulario\/jlpt\/[^/]+\/estudar/,
  /^\/trilha\/nivelamento/,
  /^\/trilha\/cartinha/,
  // A step of the path: a lesson with its quiz, or a kana practice.
  /^\/trilha\/[^/]+\/[^/]+/,
];

export const isDrillRoute = (path: string) => DRILL_ROUTES.some(route => route.test(path));

/** Whether the screen is free of a drill: what the banner, the consent form and the app's questions all ask. */
export function useOutsideDrill(): boolean {
  const [path] = useLocation();
  const { isSessionActive } = useActiveSession();
  return !isSessionActive && !isDrillRoute(path);
}

/** Where the banner ends below 1024px: 8 dp over the tab bar (index.css, --app-tabbar-h), so that a tap meant for a tab does not land on it. The plugin adds the system bar's inset. */
const BANNER_BOTTOM_DP = 76;
const PHONE_LAYOUT = '(max-width: 1023.98px)';
/** A strip with nothing tappable between the page and the ad, as in Pingo ENEM and the QI app. */
const GAP_DP = 24;
/** The anchored adaptive banner is 50 to 90 dp tall depending on the width; 60 on a common phone. */
const MIN_BANNER_DP = 60;

/** What Radix puts on the body while a dialog or a menu holds the page still (react-remove-scroll). */
const MODAL_ATTRIBUTE = 'data-scroll-locked';

interface AdsState {
  /** Consent is settled and the SDK started: ads may be requested. */
  ready: boolean;
  /** UMP asks for a way back to the consent choices inside the app (EEA, UK). */
  privacyOptionsRequired: boolean;
}

interface AndroidAdsOptions {
  bannerUnit: string;
  /**
   * A test build. UMP then acts as if the device were in the EEA, so the consent form shows
   * wherever the test runs. On a phone that takes its hashed id in `testDeviceIds` (logcat prints
   * it); an emulator is a test device already.
   */
  testing: boolean;
  testDeviceIds?: string[];
}

export interface AndroidAds extends Ads {
  /**
   * Settles consent (the UMP form on the first start), then starts the SDK. Never throws. The form
   * waits for a screen outside a drill, which `DrillWatch` tells; with none in this run, no ad is
   * requested and the next start asks again.
   */
  start(): Promise<void>;
  /** Tells the consent form where the user is; until it is on the page, the form waits. Render it once, inside the app's router and session. */
  DrillWatch: ComponentType;
  /** The one age question, asked once after ads start, outside a drill. Render it once, inside the app's router and session. */
  AgeQuestion: ComponentType;
}

/**
 * AdMob in the Android app: an anchored banner fixed to the bottom of the screen, above the tab bar.
 *
 * It is not drawn where the `<AdSlot>` is: a native view cannot follow the page as it scrolls. An
 * `<AdSlot>` on the screen, outside a drill, asks for the banner; with none, it hides. The page keeps
 * deciding whether a screen has an ad, and the band the banner sits on (index.css, [data-ad-band])
 * pads the page so nothing ends under it. No interstitials.
 */
export function createAndroidAds({ bannerUnit, testing, testDeviceIds = [] }: AndroidAdsOptions): AndroidAds {
  let state: AdsState = { ready: false, privacyOptionsRequired: false };
  const listeners = new Set<() => void>();
  const setState = (patch: Partial<AdsState>) => {
    state = { ...state, ...patch };
    listeners.forEach(listener => listener());
    scheduleSync();
  };
  const useAdsState = () =>
    useSyncExternalStore(
      listener => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
      () => state,
    );

  /** When the consent form may cover the screen. */
  const consentTurn = createTurn();

  /** How many `<AdSlot>`s on the screen want the banner. */
  let claims = 0;
  /** The options of the banner the plugin holds, shown or hidden; null before the first. */
  let loadedKey: string | null = null;
  let visible = false;
  let bannerHeight = MIN_BANNER_DP;
  let initialised = false;

  const phoneLayout = window.matchMedia(PHONE_LAYOUT);
  phoneLayout.addEventListener('change', () => scheduleSync());

  /** A dialog over the page (the writing board, a menu): the banner is a native view, and would sit on top of it. */
  const isCovered = () => document.body.hasAttribute(MODAL_ATTRIBUTE);
  new MutationObserver(scheduleSync).observe(document.body, { attributeFilter: [MODAL_ATTRIBUTE] });

  const bannerOptions = (): BannerAdOptions => ({
    adId: bannerUnit,
    adSize: BannerAdSize.ADAPTIVE_BANNER,
    position: BannerAdPosition.BOTTOM_CENTER,
    margin: phoneLayout.matches ? BANNER_BOTTOM_DP : 0,
    npa: nonPersonalised(getSettings().adsAgeGroup),
    isTesting: testing,
  });

  /** The band under the banner, which also pads the page (index.css); null takes it away. */
  function setBand(heightDp: number | null) {
    const root = document.documentElement;
    if (heightDp === null) {
      delete root.dataset.adBand;
      root.style.removeProperty('--app-ad-h');
    } else {
      root.dataset.adBand = '';
      root.style.setProperty('--app-ad-h', `${GAP_DP + heightDp}px`);
    }
  }

  async function hideBanner() {
    if (!visible) return;
    await AdMob.hideBanner();
    visible = false;
  }

  async function syncBanner() {
    // Held while the age question is open: the banner would sit over the dialog.
    if (!(state.ready && claims > 0 && getSettings().adsAgeAsked)) {
      await hideBanner();
      setBand(null);
      return;
    }
    // The band stays, so the page under the dialog does not move.
    if (isCovered()) {
      await hideBanner();
      return;
    }
    // The space first, at the height the ad will have, so the page does not jump when it arrives.
    const { height } = await AdMob.getAdaptiveBannerSize();
    bannerHeight = Math.max(MIN_BANNER_DP, height, bannerHeight);
    setBand(bannerHeight);
    const options = bannerOptions();
    const key = JSON.stringify(options);
    if (key !== loadedKey) {
      await AdMob.showBanner(options);
      loadedKey = key;
    }
    // showBanner on a hidden banner changes it but leaves it hidden.
    if (!visible) await AdMob.resumeBanner();
    visible = true;
  }

  // One change at a time, in order. The timer gathers what one navigation does (the old page's slot
  // lets go, the new page's slot asks) into one change.
  let queue = Promise.resolve();
  let timer: ReturnType<typeof setTimeout> | undefined;
  function scheduleSync() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      queue = queue.then(syncBanner).catch(error => console.error('could not update the ad banner', error));
    }, 50);
  }

  function claim() {
    claims += 1;
    scheduleSync();
    return () => {
      claims -= 1;
      scheduleSync();
    };
  }

  void AdMob.addListener(BannerAdPluginEvents.SizeChanged, ({ height }) => {
    if (!visible || height <= 0) return;
    bannerHeight = Math.max(bannerHeight, height);
    setBand(bannerHeight);
  });
  void AdMob.addListener(BannerAdPluginEvents.Loaded, () => console.info('ad banner loaded'));
  void AdMob.addListener(BannerAdPluginEvents.FailedToLoad, ({ code, message }) =>
    console.warn(`ad banner failed to load: ${code} ${message}`),
  );

  async function applyConsent(info: AdmobConsentInfo) {
    // The plugin does not export the enum this value belongs to; its members are their own names.
    const privacyOptionsRequired = String(info.privacyOptionsRequirementStatus) === 'REQUIRED';
    if (info.canRequestAds && !initialised) {
      // Nothing above PG, as in every Pingo app.
      await AdMob.initialize({ maxAdContentRating: MaxAdContentRating.ParentalGuidance });
      initialised = true;
    }
    if (!info.canRequestAds) console.warn(`ads stay off: the consent status is ${info.status}`);
    setState({ ready: info.canRequestAds, privacyOptionsRequired });
  }

  const requestConsentInfo = () =>
    AdMob.requestConsentInfo(
      testing ? { debugGeography: AdmobConsentDebugGeography.EEA, testDeviceIdentifiers: testDeviceIds } : {},
    );

  async function start() {
    try {
      // UMP comes first: a request before it would go out without the right legal basis in the EEA and UK.
      let info = await requestConsentInfo();
      if (info.status === AdmobConsentStatus.REQUIRED) {
        if (!consentTurn.isOpen()) console.info('the consent form waits for a screen outside a drill');
        await consentTurn.whenOpen();
        // The plugin fetches the form and shows it in one step, so a drill opened in between can still get it.
        info = await AdMob.showConsentForm();
      }
      await applyConsent(info);
    } catch (error) {
      // Offline, mostly: the app runs without ads until the next start.
      console.warn('ads stay off this run', error);
    }
  }

  async function showPrivacyOptions() {
    try {
      await AdMob.showPrivacyOptionsForm();
      await applyConsent(await requestConsentInfo());
    } catch (error) {
      console.error('could not show the ad privacy options', error);
    }
  }

  function Slot(_: AdSlotProps) {
    const wanted = useOutsideDrill();
    useEffect(() => (wanted ? claim() : undefined), [wanted]);
    return null;
  }

  function DrillWatch() {
    const outside = useOutsideDrill();
    useEffect(() => consentTurn.set(outside), [outside]);
    return null;
  }

  /** The age, and the way back to the consent choices when UMP requires one. */
  function Settings() {
    const strings = useStrings().app;
    const t = strings.settings.ads;
    const { privacyOptionsRequired } = useAdsState();
    const [ageGroup, setAgeGroup] = useState(() => getSettings().adsAgeGroup);
    const choose = (next: AgeGroup) => {
      updateSettings({ adsAgeGroup: next, adsAgeAsked: true });
      setAgeGroup(next);
      scheduleSync();
    };
    const options: { value: AgeGroup; label: string }[] = [
      { value: 'under-18', label: strings.adsAge.under18 },
      { value: 'adult', label: strings.adsAge.adult },
    ];

    return (
      <>
        <div>
          <span className="block font-bold mb-2.5">{t.age.label}</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.age.label}>
            {options.map(option => (
              <button
                key={option.value}
                onClick={() => choose(option.value)}
                type="button"
                aria-pressed={ageGroup === option.value}
                className="pg-chip flex-1 justify-center"
                data-testid={`setting-ads-age-${option.value}`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="text-[15px] text-(--color-text-secondary) mt-2.5">{t.age.description}</p>
        </div>
        {privacyOptionsRequired && (
          <button
            type="button"
            onClick={() => void showPrivacyOptions()}
            className="flex w-full items-center gap-3 min-h-[62px] py-2.5 text-left hover:bg-pg-ice"
            data-testid="setting-ads-privacy"
          >
            <MaterialIcon name="privacy_tip" size={24} />
            <span className="min-w-0">
              <span className="block font-bold leading-snug">{t.privacy.label}</span>
              <span className="block text-[15px] text-(--color-text-secondary)">{t.privacy.description}</span>
            </span>
          </button>
        )}
      </>
    );
  }

  /**
   * Asked once, when ads first start, and never over a drill; closing it without an answer counts as under 18. Nobody is
   * kept out: the answer only picks how ads are requested.
   */
  function AgeQuestion() {
    const t = useStrings().app.adsAge;
    const { ready } = useAdsState();
    // Read at every render, not kept: the settings answer it too, and erasing the progress erases the answer.
    const { adsAgeAsked: asked } = getSettings();
    const [, setAnswered] = useState(0);
    const outside = useOutsideDrill();
    const answer = (ageGroup: AgeGroup | null) => {
      updateSettings({ adsAgeGroup: ageGroup, adsAgeAsked: true });
      setAnswered(count => count + 1);
      scheduleSync();
    };

    return (
      // Only a close with nothing saved (the skip button, the Escape key, Android's back) counts as no answer.
      <AlertDialog open={ready && !asked && outside} onOpenChange={open => !open && !getSettings().adsAgeAsked && answer(null)}>
        <AlertDialogContent
          className="k-dialog sc-paper max-w-md outline-none"
          data-testid="ads-age-question"
          // The question itself gets the focus: on one of the answers, the ring would make it look chosen.
          onOpenAutoFocus={event => {
            event.preventDefault();
            (event.currentTarget as HTMLElement).focus();
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>{t.title}</AlertDialogTitle>
            <AlertDialogDescription>{t.description}</AlertDialogDescription>
          </AlertDialogHeader>
          {/* Two answers side by side that look the same: none of them is the one we would rather hear. */}
          <div className="grid grid-cols-2 gap-4">
            <button type="button" className="pg-btn px-2!" onClick={() => answer('under-18')} data-testid="ads-age-under-18">{t.under18}</button>
            <button type="button" className="pg-btn px-2!" onClick={() => answer('adult')} data-testid="ads-age-adult">{t.adult}</button>
          </div>
          {/* Radix's own, without the button look of the shared one. */}
          <Cancel className="pg-link min-h-12 justify-self-center cursor-pointer" data-testid="ads-age-skip">{t.skip}</Cancel>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  return { Slot, Settings, DrillWatch, AgeQuestion, start };
}
