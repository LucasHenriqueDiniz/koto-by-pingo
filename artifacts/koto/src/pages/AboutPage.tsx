import { Link } from 'wouter';
import { EditorialPage, EditorialSection } from '../components/ui/EditorialPage';
import { usePageSEO } from '../hooks/usePageSEO';
import { OTHER_AREAS } from '@/family/family';
import { usePlatform } from '../contexts/PlatformContext';

const urlOf = (key: string) => OTHER_AREAS.find(area => area.key === key)?.url;

const TECHNOLOGY =
  'O Pingo Japonês é um aplicativo web desenvolvido com tecnologias modernas e funciona diretamente no ' +
  'navegador. O progresso fica salvo no dispositivo, sem necessidade de criar conta.';
const OPTIONAL_ACCOUNT =
  ' Entrar é opcional: com uma conta, o progresso também é salvo nela e aparece nos seus outros dispositivos.';

const APP_TECHNOLOGY =
  'O Pingo Japonês é um aplicativo para Android, e também um site, em japones.pingoestudos.com. Os treinos funcionam ' +
  'sem internet; as vozes gravadas precisam dela, e sem ela quem lê é a voz japonesa do aparelho. O progresso fica ' +
  'salvo no aparelho, sem conta, e não passa do site para o app nem do app para o site.';

export function AboutPage() {
  const { accounts, isApp } = usePlatform();
  usePageSEO('Sobre', 'Saiba mais sobre o Pingo Japonês, app grátis de treino de japonês para brasileiros, da família Pingo.');

  return (
    <EditorialPage title="Sobre o Pingo Japonês" description="Última atualização: dezembro de 2026" art="laptop">
      <EditorialSection title="O que é o Pingo Japonês?">
        <p>
          O Pingo Japonês é uma plataforma gratuita de treino de japonês desenvolvida para estudantes brasileiros.
          O objetivo é oferecer uma forma prática e estruturada de estudar kana, vocabulário, escuta e preparação
          para o exame JLPT, com sessões curtas e feedback imediato.
        </p>
      </EditorialSection>
      <EditorialSection title="Quem faz">
        <p>
          O Pingo Japonês é feito e mantido por Lucas Henrique Diniz Ostroski, desenvolvedor, no Brasil, que também
          responde pelo Pingo Estudos. Não tem vínculo com os organizadores do JLPT. Os outros projetos dele estão em{' '}
          <a href="https://lucashdo.com/">lucashdo.com</a>. As lições, os exercícios e os guias são próprios; as listas
          de palavras e kanji e a ordem dos traços vêm de fontes abertas, citadas em{' '}
          <Link href="/creditos">Créditos e licenças</Link>.
        </p>
      </EditorialSection>
      <EditorialSection title="A família Pingo">
        <p>
          O Pingo Japonês faz parte do <a href="https://pingoestudos.com/">Pingo</a>,
          uma família brasileira de apps de estudo gratuitos. Na mesma família estão
          o <a href={urlOf('enem')}>Pingo ENEM</a>, com as provas anteriores
          do ENEM, e o <a href={urlOf('cnh')}>Pingo CNH</a>, com as questões
          oficiais da prova teórica da CNH. O mascote Pingo — um pinguim azul-marinho — é o símbolo da marca e aparece
          aqui como Pingo-sensei, guia dos estudos de japonês.
        </p>
      </EditorialSection>
      <EditorialSection title="Proposta">
        <p>
          Acreditamos que o aprendizado de idiomas é mais efetivo quando feito em sessões curtas, consistentes
          e bem estruturadas. O Pingo Japonês foi desenvolvido com esse princípio: sem gamificação excessiva, sem cursos
          longos, sem distração. Apenas prática direta e progressão clara.
        </p>
      </EditorialSection>
      <EditorialSection title="Tecnologia">
        <p>{isApp ? APP_TECHNOLOGY : accounts.available ? TECHNOLOGY + OPTIONAL_ACCOUNT : TECHNOLOGY}</p>
      </EditorialSection>
      <EditorialSection title="Contato">
        <p>
          Para dúvidas, sugestões ou problemas, acesse a página de <Link href="/contato">contato</Link>.
        </p>
      </EditorialSection>
    </EditorialPage>
  );
}
