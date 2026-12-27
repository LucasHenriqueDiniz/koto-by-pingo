# Pingo Japonês

<img src=".github/home.webp" alt="A página inicial: o Pingo, um pinguim, mostra um caderno em que você traça a letra あ, ao lado da tabela do hiragana" width="100%" />

**[japones.pingoestudos.com](https://japones.pingoestudos.com)** · Japonês em treinos curtos, todos os dias. Kana, kanji, vocabulário, escuta e simulados do JLPT, em português, para quem está começando do zero.

É grátis e funciona sem cadastro: o progresso fica guardado no navegador. Quem quer continuar em outro aparelho cria uma conta e leva o progresso junto.

Faz parte da família [Pingo](https://pingoestudos.com), ao lado do Pingo ENEM e do Pingo CNH. Até dezembro de 2026 se chamava Koto, e por isso o código ainda usa esse nome.

## Rodar no computador

Com Node e pnpm:

```bash
pnpm install
pnpm --filter @workspace/koto run dev      # http://localhost:5173
```

Não precisa de chave nenhuma. Sem elas o site abre sem contas, e todos os treinos funcionam.

Para mexer no login, ponha a chave pública do ambiente de desenvolvimento em `artifacts/koto/.env.local`. O de produção recusa `localhost`:

```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

## Como foi feito

| Pasta | O que tem |
| --- | --- |
| `artifacts/koto/` | o aplicativo: React, Vite, TypeScript e Tailwind CSS. A versão de Android está dentro dela |
| `cloudflare/` | a API, em Cloudflare Workers e D1, que guarda o progresso de quem tem conta |
| `docs/` | arquitetura, decisões e publicação, em inglês |

O que chega à `main` vai para o ar: [docs/deploy.md](docs/deploy.md). As regras do código estão em [CLAUDE.md](CLAUDE.md).

## Licença

[MIT](LICENSE)
