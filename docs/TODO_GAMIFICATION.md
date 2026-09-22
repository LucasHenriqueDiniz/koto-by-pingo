# TODO — Gamificação (Streak, XP/Nível, Conquistas)

> **Status:** ✅ implementado (streak, XP/nível, conquistas). Falta apenas **metas semanais**
> (seção 4) e o selo comparativo "Top 5%" (fora de escopo local-first, ver nota na seção 2).

A regra do projeto continua valendo: **todo estado persistente passa por
`src/services/progress/progress.local.ts`** (prefixo `koto:`). Não criar serviço de
sync/auth paralelo — quando houver backend, estender `progress.remote.ts`.

---

## 1. Streak / Ofensiva diária

**Onde aparece:** `src/pages/DashboardPage.tsx` (pill no `PageHeader`, mostra dias reais).

**Implementado:**
- `StreakRecord` em `services/progress/progress.types.ts`.
- Chave `koto:streak`.
- `recordDailyActivity()` (privada) chamada em `recordKanaAttempt`, `recordKanjiAttempt`,
  `recordWordAttempt` e `saveExamAttempt` — idempotente por dia local:
  - se já registrou hoje → não faz nada;
  - se a última atividade foi ontem → `currentStreak += 1`;
  - senão → `currentStreak = 1`;
  - atualiza `longestStreak` e `lastActiveDate`.
- `getStreak(): StreakRecord` consumida no Dashboard.

---

## 2. XP / Nível

**Onde aparece:** `src/pages/DashboardPage.tsx` (card "Nível N" com barra de XP, coluna direita).

**Implementado:**
- Chave `koto:xp` → `{ totalXp: number }`.
- XP por ação: +10 acerto, +2 erro (kana/kanji/vocabulário, tentativas puladas não contam),
  +50 simulado concluído.
- Curva de nível: subir do nível N exige `N * 150` XP acumulado (cumulativo).
- `getXp()` / `getLevelInfo()` em `progress.local.ts`.

**⚠️ Selo "Top 5% este mês":** continua **não implementado** — é comparativo entre usuários e
exige dados agregados de backend, fora do escopo local-first atual. Ao implementar, ou (a) ligar
a um endpoint de ranking no Worker/D1, ou (b) trocar por métrica não-comparativa (ex.: "melhor
semana sua até agora").

---

## 3. Conquistas / Achievements

**Onde aparece:** `src/pages/DashboardPage.tsx` (grid de `AchievementBadge`, real).
Componente: `src/components/ui/AchievementBadge.tsx`. Catálogo: `src/data/achievements.ts`.

**Implementado:**
- Catálogo em `src/data/achievements.ts`: `Achievement { id, label, description, icon, isUnlocked(ctx) }`.
- Chave `koto:achievements` → `Record<achievementId, { unlockedAt: string }>`.
- `getAchievements()` em `progress.local.ts` avalia o catálogo contra o progresso atual a cada
  chamada (padrão igual aos outros `get*Stats()` do arquivo — computado na leitura, não no
  registro). Uma vez desbloqueada, a conquista permanece desbloqueada mesmo que a estatística
  regrida depois.
- Conquistas atuais: Chama Viva (streak ≥ 14), Primeiros Passos (vogais do hiragana dominadas),
  Vocabularista (20 palavras dominadas), 1º Simulado (≥ 1 simulado completo), Coruja Noturna
  (tentativa registrada após 23h), Mestre Katakana (46 katakana básicos dominados).

---

## 4. Metas semanais

**Onde aparece (placeholder):** ainda não há card no Dashboard — não implementado.

**Implementar:** definir metas (kana novos, minutos de estudo, revisões) configuráveis em
`src/services/settings/settings.local.ts` (já existe `dailyGoalMinutes`) e calcular o
progresso da semana a partir dos `attempts[]` + sessões.

---

## ✅ Já é real (não é gamificação)

- **Atividade Semanal** (`WeeklyActivityChart`): usa `getWeeklyActivity()` em
  `progress.local.ts`, agregando `attempts[].timestamp` reais de kana + vocabulário.
- **Precisão Global / por Categoria**: `getKanaStats()`, `getKanaGroupStats()`, `getVocabStats()`.
