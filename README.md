# Koto by Pingo

**Japonês em pequenos treinos diários.**

Koto by Pingo é um app web brasileiro para treinar japonês com kana, vocabulário, escuta e simulados estilo JLPT.

---

## Sobre a marca

O Koto é um produto da [Pingo Concursos](https://pingoconcursos.com.br), marca brasileira de preparação para exames e certificações.

O mascote **Pingo** é um pinguim preto. No Koto, ele aparece como **Pingo-sensei**, guia dos estudos de japonês.

---

## Como trocar o placeholder pelo mascote real

O componente `PingoMascot` carrega automaticamente `/brand/pingo.png` quando disponível.

1. Coloque a imagem do Pingo em `artifacts/koto/public/brand/pingo.png`
2. O componente usará a imagem real em todas as variantes
3. Se a imagem não existir, o placeholder SVG é exibido automaticamente

Veja `artifacts/koto/public/brand/README.md` para mais detalhes.

---

## Rodando localmente

```bash
# Instalar dependências
pnpm install

# Iniciar o servidor de desenvolvimento
pnpm --filter @workspace/koto run dev
```

O app estará disponível em `http://localhost:<PORT>`.

---

## Build para produção

```bash
pnpm --filter @workspace/koto run build
```

O build é gerado em `artifacts/koto/dist/public`.

---

## Estrutura do projeto

```
artifacts/koto/src/
  App.tsx        — Router e configuração do app (Wouter)
  components/
    brand/       — Logo, BrandMark, AppIcon, PingoMascot, MascotMessage
    layout/      — AppLayout, ResponsiveAppShell, DesktopSidebar, MobileTopBar,
                   MobileBottomNav, RightStudyPanel, Footer
    ui/          — Componentes genéricos (Shadcn/UI + ProgressBar, StatCard, AdPlaceholder, etc.)
    kana/        — KanaInput, KanaStats, KanaCharacterCard, KanaModeSelector, KanaGroupFilter,
                   KanaSubNav, modes/ (7 modos de treino de kana)
    vocabulary/  — FlashcardMode, WordSelectionMode, MatchingPairsMode,
                   TranslationQuizMode, VocabularyCard, VocabularyQuiz
    quiz/        — QuizCard, MultipleChoiceQuestion, ResultSummary
  pages/         — Todas as páginas do app (Kana, Kanji, Vocabulário, Simulados, Dashboard...)
  data/          — kana.ts, kanaWords.ts, vocabulary.ts, kanji.ts, mockExams.ts
  hooks/         — useLocalStorage, useStudyProgress, useKanaQueue, useKanaTrainer, useKanaFilters
  services/
    progress/    — Acesso ao localStorage (nunca acessar direto)
    auth/        — Autenticação via Clerk (auth.clerk.ts)
    exams/       — Lógica de simulados
  types/         — Tipos TypeScript
  utils/         — kana, scoring, seo, storage

cloudflare/      — Schema SQL e migrations para Cloudflare D1
```

---

## Como o LocalStorage funciona

Todo o progresso do usuário é armazenado localmente no navegador.

**Regra:** Nenhum componente ou página acessa o `localStorage` diretamente. Todo acesso passa por `src/services/progress/progress.local.ts`.

Chaves utilizadas (prefixo `koto:`):
- `koto:kana_progress` — histórico de tentativas de kana
- `koto:vocab_progress` — histórico de tentativas de vocabulário
- `koto:exam_attempts` — simulados completados
- `koto:sessions` — sessões de estudo

---

## Autenticação com Clerk

Já integrada via `@clerk/react` (não `@clerk/clerk-react`, que foi descontinuado) em
`src/services/auth/auth.clerk.ts`. Login é opcional — sem ele, tudo continua em `localStorage`.

Para rodar localmente, crie `artifacts/koto/.env.local` (não versionado) com:
```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

Veja `docs/TODO_CLERK_AUTH.md` para detalhes do fluxo de sincronização pós-login.

---

## Backend Cloudflare D1

O schema e a integração já estão implementados (`cloudflare/schema.sql`, `src/services/progress/progress.remote.ts`,
`cloudflare/api/`). Falta apenas ativar a instância real:

1. Criar o banco: `npx wrangler d1 create koto_by_pingo`
2. Copiar `wrangler.example.toml` → `wrangler.toml` e preencher `database_id`
3. Aplicar migrations: `npx wrangler d1 migrations apply koto_by_pingo`
4. Configurar o secret do Worker: `wrangler secret put CLERK_SECRET_KEY`

Veja `docs/TODO_CLOUDFLARE_D1.md` para detalhes.

---

## Como publicar no Cloudflare Pages

1. Faça o build: `pnpm --filter @workspace/koto run build`
2. O diretório de saída é `artifacts/koto/dist/public`
3. No painel do Cloudflare Pages, configure:
   - Build command: `pnpm --filter @workspace/koto run build`
   - Build output directory: `artifacts/koto/dist/public`
4. Para usar Cloudflare Workers/Functions junto com Pages, veja a documentação oficial.

---

## Tecnologia

- **React 19** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (estilização)
- **Wouter** (roteamento)
- **Framer Motion** (animações)
- **localStorage** (persistência local)

---

## Licença

Propriedade da Pingo Concursos. Uso pessoal e educacional permitido.
