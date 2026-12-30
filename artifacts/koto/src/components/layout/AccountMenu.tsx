import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { Link } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';
import { FAMILY_FRONT } from '../../family/family';
import { initialOf } from '../../services/account/initial';
import { plan, PLAN_ON_SALE, type PlanMark } from '../../services/plan/plan';
import type { Strings } from '../../strings';
import { itemAfter, watchMenu } from './menuKeys';
import { ShellIcon } from './ShellIcon';

/** The sign of who is "Amigo do Pingo" (family/shell.css). */
function FriendStar() {
  return (
    <svg aria-hidden="true" className="pg-friend-star" focusable="false" viewBox="0 0 24 24">
      <path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5L2.5 9.1l6.6-.9z" />
    </svg>
  );
}

interface AccountMenuBoxProps {
  t: Strings['common']['account'];
  email: string;
  mark: PlanMark;
  onSale: boolean;
  /** A press on any item, before it does its thing: asks about a training session, and closes the menu. */
  onLeave: (event: MouseEvent) => void;
  onSignOut: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
}

/** What the avatar opens: the same box, in the same order, as on the other Pingo sites. No hooks, for its test. */
export function AccountMenuBox({ t, email, mark, onSale, onLeave, onSignOut, onKeyDown }: AccountMenuBoxProps) {
  return (
    <div className="pg-account-menu" onKeyDown={onKeyDown} role="menu">
      <p className="pg-account-menu-who">
        <span>{t.signedInAs}</span>
        <span className="pg-account-menu-mail">
          <strong>{email}</strong>
          {mark === 'free' ? <span className="pg-account-menu-tag">{t.free}</span> : null}
        </span>
        {mark === 'friend' ? (
          <span className="pg-account-menu-friend">
            <FriendStar />
            {t.friend}
          </span>
        ) : null}
      </p>
      {mark === 'free' ? (
        <a
          className="pg-account-menu-item pg-account-menu-premium"
          href={`${FAMILY_FRONT.url}amigo-do-pingo`}
          onClick={onLeave}
          role="menuitem"
        >
          <FriendStar />
          <span>
            <strong>{t.premium}</strong>
            <span>{onSale ? t.premiumOnSale : t.premiumSoon}</span>
          </span>
        </a>
      ) : null}
      <Link className="pg-account-menu-item" href="/progresso" onClick={onLeave} role="menuitem">
        <ShellIcon name="flame" size={20} />
        {t.progress}
      </Link>
      <a className="pg-account-menu-item" href={`${FAMILY_FRONT.url}conta/`} onClick={onLeave} role="menuitem">
        <ShellIcon name="user" size={20} />
        {t.account}
      </a>
      <button
        className="pg-account-menu-item"
        onClick={event => {
          onLeave(event);
          if (!event.defaultPrevented) onSignOut();
        }}
        role="menuitem"
        type="button"
      >
        <ShellIcon name="logout" size={20} />
        {t.signOut}
      </button>
    </div>
  );
}

/** The signed-in person in the bar: their initial, and the menu of the account. */
export function AccountMenu({ guardNav }: { guardNav: (event: MouseEvent) => void }) {
  const { accounts } = usePlatform();
  const { user } = accounts.useCurrentUser();
  const getToken = accounts.useGetToken();
  const signOut = accounts.useSignOut();
  const t = useStrings().common.account;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const userId = user?.id ?? '';
  const [answer, setAnswer] = useState<{ userId: string; mark: PlanMark }>();
  const mark = answer?.userId === userId ? answer.mark : plan.known(userId);
  const email = user?.email ?? user?.displayName ?? '';

  useEffect(() => {
    if (!open) return;
    const stop = watchMenu(document, wrapRef.current, buttonRef.current, () => setOpen(false));
    wrapRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    return stop;
  }, [open]);

  // Asked before the menu opens, so that it opens whole: an item that arrives later moves the others under the pointer.
  // Opening it only asks again when there was no session yet the first time.
  useEffect(() => {
    if (userId) void plan.read(userId, getToken).then(found => setAnswer({ userId, mark: found }));
    // `getToken` is a new function on every drawing.
  }, [open, userId]);

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    const items = [...(wrapRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
    const next = itemAfter(items, document.activeElement as HTMLElement | null, event.key);
    if (!next) return;
    next.focus();
    event.preventDefault();
  }

  return (
    <div className="pg-account-menu-wrap" ref={wrapRef}>
      <button
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t.button(email)}
        className="pg-account-avatar"
        onClick={() => setOpen(value => !value)}
        ref={buttonRef}
        type="button"
        data-testid="account-menu-button"
      >
        <span aria-hidden="true" className="pg-avatar">
          {initialOf(user?.displayName, user?.email)}
        </span>
        <span className="pg-account-chevron">
          <ShellIcon name="chevronRight" size={18} />
        </span>
      </button>
      {open ? (
        <AccountMenuBox
          t={t}
          email={email}
          mark={mark}
          onSale={PLAN_ON_SALE}
          onKeyDown={onMenuKey}
          onSignOut={signOut}
          onLeave={event => {
            guardNav(event);
            if (!event.defaultPrevented) setOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}
