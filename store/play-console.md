# Respostas do Play Console: Pingo Japonês

Para **Política e programas → Conteúdo do app**. Cada resposta traz o motivo, lido no código em 27/12/2026. Os nomes das
telas do Console mudam com frequência; se um texto não bater, vale o motivo. O molde é o do `concursos-app`
(`store/enem/play-console.md`), cujas respostas o Console já aceitou com o mesmo SDK de anúncios.

## Antes de tudo

1. **Criar o app** com o nome da ficha, português (Brasil), App, sem custo, e conferir que o Console aceita o pacote
   `com.pingo.japones`. Se já for de outra pessoa, pare: o nome muda em três lugares (decisão D13) antes do primeiro envio.
2. **Feito: a política da família cita este app** desde 27/12/2026 (`https://pingoestudos.com/privacidade`): o pacote, as
   vozes, a idade, os anúncios e o backup. Ela é do repo `concursos-app` (`src/features/site/services/privacy-policy.ts`).

## Formulários curtos

| Formulário | Resposta | Motivo |
|---|---|---|
| Política de privacidade | `https://pingoestudos.com/privacidade` | A da família cita este app. Dentro do app, a dele está em Configurações › Privacidade |
| Acesso ao app | Todas as funções estão disponíveis sem restrição | Não há login (`src/adapters/android/accounts.ts`) |
| Anúncios | **Sim, contém anúncios** | Um banner do AdMob, só fora dos treinos (`src/adapters/android/ads.tsx`). Não há anúncio de tela cheia |
| ID de publicidade | **Sim**. Finalidades: publicidade ou marketing, análise, prevenção a fraudes | O `play-services-ads` põe a permissão `AD_ID` no app |
| App governamental | Não | |
| Recursos financeiros | Nenhum | |
| Recursos de saúde | Nenhum | |
| App de notícias | Não | |
| Alarme exato | Não usa | O lembrete é um alarme comum; o fluxo do GitHub falha se a permissão aparecer |

## Público-alvo

| Pergunta | Resposta |
|---|---|
| Faixas etárias | **13 a 15, 16 e 17, 18 ou mais** |
| A ficha pode atrair crianças sem querer? | Não |

O plano do app definiu 13 anos ou mais (`docs/plans/play-app/slice-08-play-release.md`), como no ENEM. O app pergunta a
idade uma vez, sem barrar ninguém: com menos de 18, ou sem resposta, pede ao AdMob anúncio não personalizado.

**O que pode dar problema:** onde a lei trata 13 a 15 anos como criança, a revisão pode aplicar a Política para
Famílias, e o mascote é um pinguim de desenho. No ENEM o Lucas aceitou esse risco em 20/12/2026. Aqui há uma diferença: o
ENEM pede ao AdMob o tratamento próprio para adolescentes, e este app só o anúncio não personalizado. Se a revisão
recusar, a saída é marcar só 16 e 17 e 18 ou mais.

## Segurança dos dados

| Pergunta | Resposta | Motivo |
|---|---|---|
| Coleta ou compartilha dados? | Sim | Só por causa do AdMob |
| Tudo é criptografado em trânsito? | Sim | As vozes vêm por HTTPS; o Google informa TLS no SDK de anúncios |
| Como se cria conta? | O app não permite criar conta | |
| Oferece pedido de exclusão? | Não | Nada do que a pessoa estuda sai do aparelho |

| Tipo | Coletado | Compartilhado | Obrigatório | Finalidade | De onde vem |
|---|---|---|---|---|---|
| Local → Local aproximado | Sim | Sim | Sim | Publicidade, análise, prevenção a fraudes | AdMob, pelo IP |
| Atividade no app → Interações no app | Sim | Sim | Sim | as mesmas | AdMob |
| Informações e desempenho → Registros de falhas | Sim | Sim | Sim | as mesmas | AdMob |
| Informações e desempenho → Diagnóstico | Sim | Sim | Sim | as mesmas | AdMob |
| Dispositivo ou outros IDs | Sim | Sim | Sim | as mesmas | AdMob: ID de publicidade e app set ID |

Nenhum é "processado de forma temporária". A fonte é a página do Google sobre o que o SDK coleta:
<https://developers.google.com/admob/android/privacy/play-data-disclosure>.

**O que não se declara, e por quê**

- **Respostas, progresso, traços e preferências:** ficam no aparelho. O backup do Android, se a pessoa o liga, vai para a
  conta Google dela, e não para nós.
- **Idade:** a resposta fica no aparelho. O pedido de anúncio leva só "não personalizado", nunca a idade.
- **Vozes gravadas:** o app baixa um arquivo de som de `voz.pingoestudos.com`. A Cloudflare, que hospeda por nossa
  conta, vê o IP; para o Google, prestador de serviço não é compartilhamento, e nós não guardamos o acesso.
- **Compras, nome e e-mail:** não há compra nem conta.

Se entrar conta, compra ("Remover anúncios") ou formulário, esta seção e a política mudam **antes** do envio.

## Classificação de conteúdo (IARC)

E-mail: `suporte@pingoestudos.com`. Categoria: a de **referência, notícias ou educação**. As respostas estão por tema,
porque o texto das perguntas só aparece dentro do Console:

| Tema | Resposta | Motivo |
|---|---|---|
| App principalmente educativo | Sim | |
| Conteúdo que não vem no download | Não | Só as vozes que leem as palavras do próprio app |
| Violência, medo, discurso de ódio | Não | As listas do JLPT têm palavras como "guerra" e "matar", com o significado e mais nada. Se a pergunta for sobre menção em texto, responda que sim, educativa |
| Sexualidade e nudez | Não | O mesmo vale para palavras de anatomia |
| Linguagem imprópria | Não | |
| Álcool, tabaco e drogas | Não | O vocabulário tem "cerveja", "saquê" e "cigarro". Se a pergunta for sobre menção, sim, educativa |
| Jogo de azar | Não | |
| Usuários conversam ou trocam conteúdo | Não | |
| Compartilha a localização com outros usuários | Não | |
| Compra de produtos digitais | **Não** | "Remover anúncios" ainda não existe |
| Navegador ou buscador | Não | |

A classificação final só o Console diz.

## Que arquivo enviar

- **Teste interno e fechado:** o arquivo feito com `ads=test`, só com anúncio de teste. Testador toca em tudo, e toque de
  estranho em anúncio real põe a conta do AdMob em risco.
- **Produção:** outro arquivo, feito com `ads=real`. Nunca promova o do teste.
- O passo a passo, com os comandos: `docs/deploy.md`, "The Android release".

O teste fechado de uma conta pessoal pede **12 pessoas inscritas por 14 dias seguidos** antes da produção.
