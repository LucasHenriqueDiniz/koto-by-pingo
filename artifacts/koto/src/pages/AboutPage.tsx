import { usePageSEO } from '../hooks/usePageSEO';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { APP_NAME, PINGO_FAMILY } from '@/constants/brand';
import { usePlatform } from '../contexts/PlatformContext';

const [ENEM, CNH] = PINGO_FAMILY;

const TECHNOLOGY =
  'O Pingo Japonês é um aplicativo web desenvolvido com tecnologias modernas e funciona diretamente no ' +
  'navegador. O progresso fica salvo no dispositivo, sem necessidade de criar conta.';
const OPTIONAL_ACCOUNT = ' Entrar é opcional: com uma conta, o progresso sincroniza entre dispositivos.';

export function AboutPage() {
  const { accounts } = usePlatform();
  usePageSEO('Sobre', 'Saiba mais sobre o Pingo Japonês, app grátis de treino de japonês para brasileiros, da família Pingo.');

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="max-w-2xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-lg flex-shrink-0">
            <MaterialIcon name="translate" filled size={26} className="text-primary-foreground" />
          </div>
          <div className="leading-none">
            <h2 className="font-heading text-2xl font-bold text-foreground leading-none">{APP_NAME}</h2>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">Sobre o Pingo Japonês</h1>
        <p className="text-muted-foreground text-sm mb-8">Última atualização: dezembro de 2026</p>

        <div className="prose prose-sm max-w-none text-foreground space-y-6">
          <section>
            <h2 className="text-base font-semibold mb-2">O que é o Pingo Japonês?</h2>
            <p className="text-muted-foreground leading-relaxed">
              O Pingo Japonês é uma plataforma gratuita de treino de japonês desenvolvida para estudantes brasileiros.
              O objetivo é oferecer uma forma prática e estruturada de estudar kana, vocabulário, escuta e preparação
              para o exame JLPT, com sessões curtas e feedback imediato.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">A família Pingo</h2>
            <p className="text-muted-foreground leading-relaxed">
              O Pingo Japonês faz parte do <a href="https://pingoestudos.com/" className="text-primary hover:underline">Pingo</a>,
              uma família brasileira de apps de estudo gratuitos. Na mesma família estão
              o <a href={ENEM.href} className="text-primary hover:underline">{ENEM.name}</a>, com as provas anteriores
              do ENEM, e o <a href={CNH.href} className="text-primary hover:underline">{CNH.name}</a>, com as questões
              oficiais da prova teórica da CNH. O mascote Pingo — um pinguim preto — é o símbolo da marca e aparece
              aqui como Pingo-sensei, guia dos estudos de japonês.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">Proposta</h2>
            <p className="text-muted-foreground leading-relaxed">
              Acreditamos que o aprendizado de idiomas é mais efetivo quando feito em sessões curtas, consistentes
              e bem estruturadas. O Pingo Japonês foi desenvolvido com esse princípio: sem gamificação excessiva, sem cursos
              longos, sem distração. Apenas prática direta e progressão clara.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">Tecnologia</h2>
            <p className="text-muted-foreground leading-relaxed">
              {accounts.available ? TECHNOLOGY + OPTIONAL_ACCOUNT : TECHNOLOGY}
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold mb-2">Contato</h2>
            <p className="text-muted-foreground leading-relaxed">
              Para dúvidas, sugestões ou problemas, acesse a página de <a href="/contato" className="text-primary hover:underline">contato</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
