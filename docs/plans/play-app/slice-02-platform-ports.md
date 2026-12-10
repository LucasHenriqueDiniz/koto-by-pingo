---
status: done
kanban: cd9aa652-5434-4db8-a55f-59d116e5ebd3
---

# Slice 2 — Ports for ads, reminders and speech, with web adapters only

**Delivers**
- `src/ports/{ads,reminders,speech}.ts` and `src/adapters/web/`;
- `main.tsx` as the composition root;
- all 14 `AdPlaceholder` call sites going through the ads port.

The web build behaves exactly as today, except that the unofficial `translate_tts` fallback in `utils/japaneseAudio.ts` is gone (pitch `play-app`, "Interfaces and APIs").

**Needs** slice 1 only if the AdSense slot goes in at the same time. Otherwise nothing.

**Tests**
- `pnpm --filter @workspace/koto run build` exits 0.
- `grep -rn "translate_tts" artifacts/koto/src | wc -l` is 0.
- `grep -rn "<AdPlaceholder" artifacts/koto/src --include=*.tsx | grep -v adapters/web | wc -l` is 0. It is 14 today, across `pages/` and `components/`.
- Run `pnpm --filter @workspace/koto run preview` and check by hand:
  - a kana session records attempts, and `/kana/estatisticas` shows them after a reload;
  - the listening mode speaks on Chrome desktop.

**Done when** the Pages preview deploy of the branch shows the same pages, the same ad slots and the same stats as `main`, checked on `/`, `/kana/treinar`, `/vocabulario/treinar` and `/progresso`.
