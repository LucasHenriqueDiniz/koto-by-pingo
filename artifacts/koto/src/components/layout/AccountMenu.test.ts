import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Router } from 'wouter';
import { LocaleProvider } from '../../contexts/LocaleContext';
import { PlatformProvider } from '../../contexts/PlatformContext';
import { createNoAccounts } from '../../adapters/none/accounts';
import type { Platform } from '../../ports/platform';
import { initialOf } from '../../services/account/initial';
import { createPlanReader, PLAN_URL, planMarkOf, type PlanMark } from '../../services/plan/plan';
import { catalogues } from '../../strings';
import { AccountMenu, AccountMenuBox } from './AccountMenu';
import { itemAfter, watchMenu } from './menuKeys';

const t = catalogues['pt-BR'].common.account;

type Props = Parameters<typeof AccountMenuBox>[0];

const props = (mark: PlanMark, more: Partial<Props> = {}): Props => ({
  t,
  email: 'ana@exemplo.com',
  mark,
  onSale: false,
  onLeave: () => {},
  onSignOut: () => {},
  ...more,
});

const drawn = (mark: PlanMark, more?: Partial<Props>) =>
  renderToStaticMarkup(createElement(Router, { ssrPath: '/', children: createElement(AccountMenuBox, props(mark, more)) }));

const json = (body: unknown, ok = true) => ({ ok, json: async () => body });
const token = async () => 'token-of-ana';

describe('the account menu', () => {
  it('has the person’s initial in the bar and their e-mail in the button’s name', () => {
    expect(initialOf(null, 'ana@exemplo.com')).toBe('A');
    expect(initialOf('  bia Souza', 'ana@exemplo.com')).toBe('B');
    expect(initialOf('', undefined)).toBe('');

    const accounts = {
      ...createNoAccounts(),
      useCurrentUser: () => ({ user: { id: 'ana', displayName: 'ana@exemplo.com', email: 'ana@exemplo.com', isAnonymous: false }, isAuthenticated: true }),
    };
    const html = renderToStaticMarkup(
      createElement(PlatformProvider, {
        platform: { accounts } as unknown as Platform,
        children: createElement(LocaleProvider, {
          initialLocale: 'pt-BR',
          deviceLanguages: [],
          children: createElement(AccountMenu, { guardNav: () => {} }),
        }),
      }),
    );
    expect(html).toContain('aria-label="Conta Pingo: ana@exemplo.com"');
    expect(html).toContain('class="pg-avatar">A</span>');
    expect(html).toContain('aria-expanded="false"');
  });

  it('shows the e-mail and the ways out, in the family’s order', () => {
    const html = drawn('unknown');
    const order = [t.signedInAs, 'ana@exemplo.com', t.progress, t.account, t.signOut].map(text => html.indexOf(text));
    expect(order.every(at => at >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(html).toContain('href="/progresso"');
    expect(html).toContain('href="https://pingoestudos.com/conta/"');
  });

  it('says "Grátis" and offers Premium only after the account answered with no date', async () => {
    const reader = createPlanReader(async () => json({ adFreeUntil: null }));
    const before = drawn(reader.known('ana'));
    expect(before).not.toContain(t.free);
    expect(before).not.toContain(t.premium);

    await reader.read('ana', token);
    const after = drawn(reader.known('ana'));
    expect(after).toContain('<span class="pg-account-menu-tag">Grátis</span>');
    expect(after).toContain('href="https://pingoestudos.com/amigo-do-pingo"');
    expect(after).toContain('<strong>Premium</strong>');
    expect(after).toContain(t.premiumSoon);
    expect(drawn('free', { onSale: true })).toContain(t.premiumOnSale);
  });

  it('shows the star, and no tag and no offer, to who has a date', async () => {
    const reader = createPlanReader(async () => json({ adFreeUntil: '2027-12-30T12:00:00.000Z' }));
    await reader.read('ana', token);
    const html = drawn(reader.known('ana'));
    expect(html).toContain('pg-friend-star');
    expect(html).toContain(t.friend);
    expect(html).not.toContain(t.free);
    expect(html).not.toContain('amigo-do-pingo');
  });

  it('says nothing of the plan when the question fails or the answer is strange', async () => {
    const failures = [
      async () => { throw new Error('offline'); },
      async () => json({ error: 'Não autenticado' }, false),
      async () => json({ adFreeUntil: 'amanhã' }),
      async () => json({}),
      async () => ({ ok: true, json: async () => { throw new SyntaxError('not JSON'); } }),
    ];
    for (const failure of failures) {
      const reader = createPlanReader(failure);
      await expect(reader.read('ana', token)).resolves.toBe('unknown');
      expect(drawn(reader.known('ana'))).not.toMatch(/pg-account-menu-(tag|friend|premium)/);
    }
    for (const body of [null, 'x', 7, { adFreeUntil: 7 }]) expect(planMarkOf(body)).toBe('unknown');
  });

  it('asks once per visit and account, with the session’s token', async () => {
    const request = vi.fn(async () => json({ adFreeUntil: null }));
    const reader = createPlanReader(request);
    await Promise.all([reader.read('ana', token), reader.read('ana', token)]);
    await reader.read('ana', token);
    expect(request).toHaveBeenCalledTimes(1);
    expect(request).toHaveBeenCalledWith(PLAN_URL, { headers: { Authorization: 'Bearer token-of-ana' }, credentials: 'omit' });
    await reader.read('bia', token);
    expect(request).toHaveBeenCalledTimes(2);
  });

  it('asks nothing without a token, and may ask at the next opening', async () => {
    const request = vi.fn(async () => json({ adFreeUntil: null }));
    const reader = createPlanReader(request);
    await expect(reader.read('ana', async () => null)).resolves.toBe('unknown');
    expect(request).not.toHaveBeenCalled();
    await expect(reader.read('ana', token)).resolves.toBe('free');
  });
});

describe('leaving by "Sair"', () => {
  /** The press of the box's button, found in what it draws. */
  function pressSignOut(more: Partial<Props>) {
    const find = (node: ReactNode): ReactElement<{ type?: string; onClick: (event: unknown) => void; children?: ReactNode }> | undefined => {
      if (Array.isArray(node)) return node.map(find).find(Boolean);
      if (!isValidElement<{ type?: string; onClick: (event: unknown) => void; children?: ReactNode }>(node)) return undefined;
      return node.type === 'button' ? node : find(node.props.children);
    };
    const event = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
    find(AccountMenuBox(props('free', more)))!.props.onClick(event);
  }

  it('ends the session', () => {
    const onSignOut = vi.fn();
    pressSignOut({ onSignOut });
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });

  it('keeps it when the person stays in their training session', () => {
    const onSignOut = vi.fn();
    pressSignOut({ onSignOut, onLeave: event => event.preventDefault() });
    expect(onSignOut).not.toHaveBeenCalled();
  });
});

describe('the menu’s keyboard', () => {
  function open() {
    const listeners = new Map<string, (event: unknown) => void>();
    const inside = {} as Node;
    const host = {
      addEventListener: (type: string, listener: (event: unknown) => void) => void listeners.set(type, listener),
      removeEventListener: (type: string) => void listeners.delete(type),
    };
    const button = { focus: vi.fn() };
    const close = vi.fn();
    const stop = watchMenu(host, { contains: node => node === inside }, button, close);
    return { listeners, inside, button, close, stop };
  }

  it('closes on Esc and gives the focus back to the button', () => {
    const { listeners, button, close, stop } = open();
    listeners.get('keydown')!({ key: 'Tab' });
    expect(close).not.toHaveBeenCalled();
    listeners.get('keydown')!({ key: 'Escape' });
    expect(close).toHaveBeenCalledTimes(1);
    expect(button.focus).toHaveBeenCalledTimes(1);
    stop();
    expect(listeners.size).toBe(0);
  });

  it('closes on a press outside, and stays on one inside', () => {
    const { listeners, inside, button, close } = open();
    listeners.get('pointerdown')!({ target: inside });
    expect(close).not.toHaveBeenCalled();
    listeners.get('pointerdown')!({ target: {} });
    expect(close).toHaveBeenCalledTimes(1);
    expect(button.focus).not.toHaveBeenCalled();
  });

  it('moves between the items with the arrows, round and round', () => {
    const items = ['progress', 'account', 'out'];
    expect(itemAfter(items, 'progress', 'ArrowDown')).toBe('account');
    expect(itemAfter(items, 'out', 'ArrowDown')).toBe('progress');
    expect(itemAfter(items, 'progress', 'ArrowUp')).toBe('out');
    expect(itemAfter(items, 'progress', 'Enter')).toBeNull();
  });
});
