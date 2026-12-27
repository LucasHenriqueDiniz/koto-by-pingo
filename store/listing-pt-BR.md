# Ficha da Play Store: Pingo Japonês (pt-BR)

Cole cada bloco no campo de mesmo nome em **Presença na loja → Ficha principal da loja**, com o português (Brasil) como
idioma padrão. `node store/check-kit.mjs` confere os tamanhos, as imagens e os números.

## Título (máx. 30)

```
Aprender Japonês e JLPT: Pingo
```

**Aprovado pelo Lucas em 27/12/2026.** Segue o que ele aprovou para o ENEM em 26/12/2026: o que se digita vem primeiro, e a marca
fecha. "Aprender japonês" é a busca medida em português (`docs/pitches/play-app.md`). O nome embaixo do ícone continua
Pingo Japonês. Reserva: `Pingo Japonês: Hiragana e JLPT`.

## Descrição curta (máx. 80)

```
Hiragana, katakana, kanji e vocabulário do JLPT N5 ao N1 em treinos curtos.
```

## Descrição completa (máx. 4000)

```
Aprenda japonês do zero em treinos curtos: comece pelo hiragana, passe para o katakana e siga até os kanji, as palavras e as frases. Não precisa criar conta.

DO ZERO, UM PASSO DE CADA VEZ

• Uma trilha de 137 passos, do primeiro kana ao nível N1
• Lições de gramática em português, com exemplos para ouvir e perguntas no fim
• Teste de nivelamento, para quem já sabe um pouco

HIRAGANA E KATAKANA

• A tabela completa: 208 kana, com os sinais e as combinações
• Ordem dos traços animada e um quadro para escrever com o dedo
• Sete jeitos de treinar: digitação, flashcards, múltipla escolha, combinar pares, escuta, montar palavra e desenho
• Os kana que você mais erra voltam para revisar

KANJI E VOCABULÁRIO

• Treino de 145 kanji do N5 e do N4, com leituras, significado e ordem dos traços
• Listas de palavras e kanji de cada nível do JLPT, do N5 ao N1, com o significado em português
• Revisão espaçada: o que você acerta demora mais para voltar

SIMULADOS NO ESTILO DO JLPT

• Um mini simulado para cada nível, do N5 ao N1
• Com relógio ou no seu tempo
• A resposta e a explicação aparecem na hora

PARA ESTUDAR TODO DIA

• Lembrete diário, no horário que você escolher
• Sequência de dias, calendário de estudo e progresso de cada área
• Quatro vozes para ler as palavras e as frases em japonês
• Tema claro e tema escuro
• Interface em português e em inglês

SEM CADASTRO

Não pedimos nome, e-mail nem senha. O seu progresso fica no seu aparelho.

BOM SABER

• Os treinos funcionam sem internet. As vozes gravadas precisam dela; sem ela, quem lê é a voz japonesa do aparelho, se houver uma instalada
• As vozes gravadas foram feitas por computador
• Os simulados são curtos e não têm a parte de escuta que a prova tem
• O app tem anúncios, só fora dos treinos

APP INDEPENDENTE

O Pingo Japonês não tem vínculo com o JLPT, com a Fundação Japão nem com o JEES. As questões foram escritas para o app e não são de provas reais. O JLPT não publica lista de palavras: as nossas seguem listas abertas, citadas em Configurações, na parte Créditos.

FALE COM A GENTE

Achou um erro ou tem uma sugestão? Escreva para suporte@pingoestudos.com.
```

## Notas da versão (máx. 500)

```
Primeira versão do Pingo Japonês: trilha do zero ao N1, hiragana, katakana, kanji, vocabulário, mini simulados e lembrete diário.
```

## Outros campos

| Campo | O que colocar | Motivo |
|---|---|---|
| App ou jogo | App | |
| Preço | Sem custo | Não há compra no app hoje |
| Categoria | Educação | |
| Tags | Aprendizado de idiomas; Educação (marque as que o Console oferecer) | |
| E-mail | `suporte@pingoestudos.com` | O mesmo do app (`src/constants/contact.ts`) |
| Telefone | vazio | Opcional |
| Site | `https://pingoestudos.com` | O AdMob procura o `app-ads.txt` no domínio do site da ficha, e ele está lá |
| Política de privacidade | `https://pingoestudos.com/privacidade` | A da família, que cita o Pingo Japonês desde 27/12/2026 |
| Ícone | `store/play-icon-512.png` | 512×512 |
| Recurso gráfico | `store/feature-graphic-pt-BR.png` | 1024×500 |
| Capturas de telefone | `store/screenshots/pt-BR/`, na ordem do número | 1080×1920 |

## De onde vem cada número

`check-kit.mjs` lê os dados do app e falha se um deles mudar: 137 passos da trilha, 208 kana, 145 kanji treinados, 7
modos de kana, 5 simulados e 4 vozes.

## O que ficou de fora, e por quê

- **A soma das listas do JLPT**: palavras e kanji repetidos entre os níveis fariam o número parecer maior do que é.
- **"Oficial", "prova real", o logo do JLPT**: o app não tem vínculo com quem faz a prova.
- **"Fluente", "em 30 dias", "o melhor", "grátis"**: promessa que ninguém prova, ou que a política de metadados proíbe.
- **Conta e progresso em outro aparelho**: só o site tem.
- **"Remover anúncios"**: ainda não existe (fatia 5 do plano).
