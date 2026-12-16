/// <reference types="@capacitor/local-notifications" />
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // The Play package name (decision D13). android/app/build.gradle reads it from the copy `cap sync`
  // makes. The Java package and namespace there are the same name, written out: change all three
  // together, and never after the first upload to Play.
  appId: 'com.pingo.japones',
  // The name under the icon is in android/app/src/main/res/values/strings.xml. Keep them the same.
  appName: 'Pingo Japonês',
  // The output of `build:android`, not the site's dist/public: the site carries AdSense and sign-in.
  webDir: 'dist/android',
  // `server` stays at its defaults on purpose. Progress is in the localStorage of their origin,
  // https://localhost, so another hostname or scheme would open the app with everything lost.
  plugins: {
    SystemBars: {
      // `native` keeps Capacitor's handling of the system bars and leaves out what `css`, the
      // default, adds on top: --safe-area-inset-* variables injected into the page. Nothing here
      // reads them (the CSS uses env(safe-area-inset-*)), and the injection threw "Error injecting
      // safe area CSS" whenever it ran before the page had a document element, e.g. when the app
      // came back to the front.
      insetsHandling: 'native',
    },
    LocalNotifications: {
      // The daily reminder's icon in the status bar: Pingo's head, cut from the launcher's
      // monochrome layer (res/drawable-*/ic_stat_reminder.png), tinted with the brand red of
      // res/values/colors.xml. Without it the plugin shows Android's "i" in a circle.
      smallIcon: 'ic_stat_reminder',
      iconColor: '#AC2B2F',
    },
  },
};

export default config;
