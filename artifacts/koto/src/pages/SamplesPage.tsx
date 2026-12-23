import { useEffect, useState, type ReactNode } from 'react';
import { Head, LivePingo, Meter, ModeNotes, PageTop, PlaceBadge, PlaceTop, Postcard, Seal, SewnBook, Sheet, Strip, Surface, Tag, Tape, type Material, type Mood } from '@/components/kit';
import { PLACES } from '@/components/path/places';
import { AnswerBar } from '@/components/practice/AnswerBar';
import { ChoiceList } from '@/components/practice/ChoiceList';
import { Sticker } from '@/components/practice/Sticker';
import { Drift, StillButton } from '@/components/scene/Life';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { Pose, type PoseName } from '@/components/ui/Pose';
import { PATH_OUTLINE } from '@/data/path/outline';
import { usePageSEO } from '@/hooks/usePageSEO';

/**
 * Every piece of the art standard put together, to look at while deciding or drawing (docs/claude/art-standard.md).
 * It only exists on a preview and in development (vite.config.ts, `__SAMPLES__`), so its words stay here, in
 * Portuguese, and not in the catalogue of the site.
 */
export default function SamplesPage() {
  usePageSEO('Padrão de arte', undefined, { notFound: true });
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);
  const turnLight = () => {
    document.documentElement.classList.toggle('dark', !dark);
    setDark(!dark);
  };

  return (
    <div className="k-page">
      <PageTop crumbs={[{ label: 'Início', href: '/' }, { label: 'Padrão de arte' }]} title="Padrão de arte" lead="Todas as peças do site montadas com os componentes de verdade. O que muda aqui muda nas páginas." pose="showing" board="絵">
        <button type="button" className="pg-btn pg-btn-primary" onClick={turnLight} data-testid="samples-light">{dark ? 'Ver de dia' : 'Ver de noite'}</button>
        <StillButton />
      </PageTop>

      <Surface on="wood" labelledBy="s-paper">
        <Head id="s-paper" title="Papel">Tudo o que se lê fica no papel. Sombra macia quer dizer que está só deitado ali, não é de apertar.</Head>
        <div className="k-samples">
          <Sheet tape="red"><Note name="Folha">Fundo de texto, lista e formulário. Fita só na primeira de cada bloco.</Note></Sheet>
          <Sheet ruled><Note name="Folha pautada">Uma por página, para o texto que o Pingo “escreveu”.</Note></Sheet>
          <Sheet tint="sun"><Tape colour="blue" at="left" /><Tape colour="blue" at="right" /><Note name="Bilhete">Amarelo, verde, azul e rosa, nesta ordem. Só para coisas do mesmo tipo.</Note></Sheet>
          <div className="k-notebook sc-paper"><Note name="Caderno aberto">A ferramenta principal da página: quadro, tabela, prova. Um por página.</Note></div>
          <div className="k-card sc-paper pl-12!"><Note name="Cartão na argola">Uma palavra ou um kanji de cada vez.</Note></div>
          <Strip title="Tira que abre">Pergunta e resposta. O texto fica no HTML mesmo fechado.</Strip>
        </div>
      </Surface>

      <Surface on="cloth" labelledBy="s-press">
        <Head id="s-press" title="O que se aperta">Borda dura embaixo, que afunda no toque. Pelo menos 44 px de altura.</Head>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="pg-btn pg-btn-primary pg-btn-xl">Começar agora<MaterialIcon name="arrow_forward" size={22} /></button>
          <button type="button" className="pg-btn pg-btn-primary">Uma por tela</button>
          <button type="button" className="pg-btn">As outras</button>
          <button type="button" className="pg-btn pg-btn-small">Pequeno</button>
          <button type="button" className="pg-btn pg-btn-success">Acertou</button>
          <button type="button" className="pg-btn pg-btn-danger">Errou</button>
          <button type="button" className="pg-btn" disabled>Desligado</button>
        </div>
        <ModeNotes
          modes={[
            { id: 'a', icon: 'keyboard', title: 'Bilhete', description: 'Começa um treino' },
            { id: 'b', icon: 'style', title: 'Bilhete', description: 'A cor segue a ordem' },
            { id: 'c', icon: 'hearing', title: 'Bilhete', description: 'Ícone à esquerda' },
            { id: 'd', icon: 'quiz', title: 'Bilhete', description: 'Duas linhas no máximo' },
          ]}
          onStart={() => undefined}
          testIdPrefix="sample-mode"
        />
        <ul className="bk-areas">
          <li><SewnBook href="/kana" title="Livro costurado" text="Uma área do site" slip={['あ', 'ア']} /></li>
          <li><SewnBook href="/vocabulario" cover="gold" title="Vocabulário" text="Capa amarela" slip={['本']} /></li>
          <li><SewnBook href="/kanji" cover="green" title="Kanji" text="Capa verde" slip={['字']} /></li>
          <li><SewnBook href="/simulados" cover="red" title="Simulados" text="Capa vermelha" slip={['問']} /></li>
        </ul>
      </Surface>

      <Surface on="wall" labelledBy="s-places">
        <Head id="s-places" title="Os sete lugares">Cada nível tem o seu lugar, a sua cor e o que cai do céu. O cartão-postal leva a ele.</Head>
        <ol className="k-string bk-places">
          {PATH_OUTLINE.map(level => <li key={level.id}><Postcard href={`/trilha/${level.id}`} place={PLACES[level.id].art} badge={level.badge} title={level.title['pt-BR']} text={FALLS[PLACES[level.id].art]} /></li>)}
        </ol>
      </Surface>

      <Surface on="floor" labelledBy="s-labels">
        <Sheet className="grid gap-6">
          <Head id="s-labels" title="Etiquetas e medidas" />
          <div className="flex flex-wrap items-center gap-4">
            <Seal>1</Seal><Seal>2</Seal>
            <Tag>5 dias seguidos</Tag><Tag tone="paper">14 passos</Tag><Tag tone="red">Você está aqui</Tag>
            <PlaceBadge place="village">0</PlaceBadge><PlaceBadge place="bamboos">N5</PlaceBadge><PlaceBadge place="city">N2</PlaceBadge>
            <button type="button" className="pg-chip" aria-pressed="true">Escolhido</button><button type="button" className="pg-chip" aria-pressed="false">Outro</button>
          </div>
          <div className="grid gap-3 max-w-md"><Meter value={0.35} /><Meter value={1} /></div>
        </Sheet>
        <Sheet className="grid gap-5" tape="gold">
          <p className="pg-section-title">Pergunta</p>
          <div className="pg-statement"><p lang="ja" className="font-japanese text-4xl">学生</p></div>
          <ChoiceList legend="Qual é a leitura?" choices={[{ id: '1', label: 'gakusei' }, { id: '2', label: 'sensei' }, { id: '3', label: 'tomodachi' }, { id: '4', label: 'gakkou' }]} selectedId="2" correctId="1" onPick={() => undefined} />
          <div className="pg-explain"><p className="pg-explain-title">Explicação</p><p>学生 é estudante; 先生 é professor.</p></div>
          {/* In its own box, or the bar would follow the bottom of the screen as it does in a drill. */}
          <div><AnswerBar outcome="wrong" title="Quase!" message="A certa é gakusei."><button type="button" className="pg-btn pg-btn-danger">Próxima</button></AnswerBar></div>
          <div className="pg-tip"><Sticker pose="happy" /><div><p className="pg-tip-title">Dica do Pingo</p><p className="pg-tip-text">Um bilhete amarelo, com ele em pé na borda de baixo.</p></div></div>
        </Sheet>
      </Surface>

      <PingoSamples />

      <Surface on="wood" labelledBy="s-surfaces">
        <Head id="s-surfaces" title="Onde as coisas ficam">Cinco materiais, e nunca o mesmo duas vezes seguidas, a não ser que a mesa continue.</Head>
        <ul className="k-samples">
          {MATERIALS.map(([on, name, use]) => (
            <li key={on} className="k-on k-swatch" data-on={on}><Sheet><Note name={name}>{use}</Note></Sheet></li>
          ))}
        </ul>
      </Surface>

      <PlaceTop crumbs={[{ label: 'Trilha', href: '/trilha' }, { label: 'Topo de uma lição' }]} place="lake" badge="N4" title="Topo de uma página da trilha" lead={<p>O lugar do nível, com o nome na placa e o Pingo em cima dela.</p>}>
        <span>Lição</span><span>Melhor nota: 100%</span>
      </PlaceTop>
      <div className="relative">
        <Drift of={['petal']} />
        <Surface on="print" labelledBy="s-move" last>
          <Head id="s-move" title="Movimento">Uma coisa passiva por cena, lenta e irregular: aqui, pétalas. Só posição e opacidade se mexem. O botão de pausa e quem pede menos movimento desligam tudo.</Head>
          <Sheet><Note name="Rápido quando é resposta">Botão 0,1 s, aceno do Pingo 0,5 s, troca de página 0,45 s. Dá para pular com um toque.</Note></Sheet>
        </Surface>
      </div>
    </div>
  );
}

const FALLS: Record<string, string> = { village: 'pétalas', gates: 'folhas de bordo', bamboos: 'folhas de bambu', lake: 'pétalas e carpas', castle: 'bordo e ginkgo', city: 'letreiros', summit: 'neve' };

const MATERIALS: [Material, string, string][] = [
  ['wood', 'Mesa', 'O lugar de estudar: ferramenta, lição, prova.'],
  ['wall', 'Parede', 'Topo das páginas e o que fica pendurado.'],
  ['cloth', 'Pano índigo', 'Explicar e escolher um treino.'],
  ['floor', 'Tatame', 'Palavras, leitura, coisas para olhar com calma.'],
  ['print', 'Pano de cerejeira', 'Dúvidas e macetes. Um por página.'],
];

const POSES: [PoseName, string][] = [
  ['happy', 'Em pé: dicas e a trilha'],
  ['writing', 'Escrevendo: provas e o rodapé'],
  ['showing', 'Mostrando: tabelas e aulas'],
  ['celebrate', 'Medalha: nota boa'],
  ['laptop', 'Computador: conta e números'],
];

/** Pingo awake, with what makes him react, and the poses he keeps. */
function PingoSamples() {
  const [mood, setMood] = useState<Mood>('calm');
  const [beat, setBeat] = useState(0);
  const act = (next: Mood, nod = false) => {
    setMood(next);
    if (nod) setBeat(n => n + 1);
  };
  return (
    <Surface on="wall" labelledBy="s-pingo">
      <Head id="s-pingo" title="Pingo">Acordado, só na mesa do início e no fim da página: os olhos seguem o dedo. Nas outras telas, uma pose por tela.</Head>
      <div className="k-pingo-sample">
        <LivePingo mood={mood} beat={beat} sizes="240px" />
        <Sheet className="grid gap-3 content-start justify-items-start">
          <Note name="Como ele reage">Toque para ver.</Note>
          <button type="button" className="pg-btn" onClick={() => act('calm', true)}>Traço certo</button>
          <button type="button" className="pg-btn" onClick={() => act('oops')}>Traço errado</button>
          <button type="button" className="pg-btn" onClick={() => act('party')}>Terminou</button>
          <button type="button" className="pg-btn" onClick={() => act('calm')}>Esperando</button>
        </Sheet>
        <ul>
          {POSES.map(([pose, use]) => <li key={pose}><Pose pose={pose} className="w-full" /><Tag tone="paper">{use}</Tag></li>)}
          <li><Sticker pose="crying" className="w-full h-auto" /><Tag tone="paper">Triste: só na resposta errada</Tag></li>
        </ul>
      </div>
    </Surface>
  );
}

function Note({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="pn text-[21px]!">{name}</h3>
      <p className="mt-1 leading-snug">{children}</p>
    </div>
  );
}
