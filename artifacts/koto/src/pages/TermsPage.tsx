import { EditorialPage, EditorialSection } from '../components/ui/EditorialPage';
import { usePageSEO } from '../hooks/usePageSEO';
import { usePlatform } from '../contexts/PlatformContext';

export function TermsPage() {
  const { isApp } = usePlatform();
  usePageSEO('Termos de Uso', 'Termos de uso do Pingo Japonês — condições de utilização do aplicativo.');

  return (
    <EditorialPage title="Termos de Uso" description="Última atualização: dezembro de 2026">
      <EditorialSection title="1. Aceitação dos termos">
        <p>
          Ao acessar e utilizar o Pingo Japonês, você concorda com estes Termos de Uso. Se não concordar
          com qualquer parte dos termos, não utilize o aplicativo.
        </p>
      </EditorialSection>

      <EditorialSection title="2. Descrição do serviço">
        <p>
          O Pingo Japonês é uma plataforma educacional gratuita voltada para o treino de japonês. O conteúdo
          inclui exercícios de kana, vocabulário, escuta e simulados no estilo do exame JLPT. O serviço é
          disponibilizado gratuitamente para uso pessoal e não comercial.
        </p>
      </EditorialSection>

      <EditorialSection title="3. Uso permitido">
        <p>
          O aplicativo é destinado exclusivamente ao uso pessoal e educacional. É proibido reproduzir,
          distribuir, modificar ou utilizar comercialmente qualquer parte do conteúdo sem autorização prévia.
        </p>
      </EditorialSection>

      <EditorialSection title="4. Limitação de responsabilidade">
        <p>
          O Pingo Japonês é disponibilizado "como está", sem garantias de qualquer natureza. Não nos
          responsabilizamos por perdas de progresso decorrentes de limpeza de dados do {isApp ? 'aplicativo' : 'navegador'},
          troca de dispositivo ou qualquer outro fator técnico. O conteúdo educacional é elaborado com
          cuidado, mas pode conter imprecisões que serão corrigidas conforme identificadas.
        </p>
      </EditorialSection>

      <EditorialSection title="5. Propriedade intelectual">
        <p>
          Todo o conteúdo, design, marca e mascote do Pingo Japonês são de Lucas Henrique Diniz
          Ostroski, responsável pelo Pingo Estudos. Os caracteres japoneses e o sistema de escrita japonês são patrimônio cultural e não sujeitos
          a direitos exclusivos. O conteúdo pedagógico, questões e explanações são de autoria própria.
        </p>
      </EditorialSection>

      <EditorialSection title="6. Publicidade">
        <p>
          O aplicativo pode exibir anúncios de terceiros para subsidiar a manutenção e o desenvolvimento
          do serviço gratuito. Os anúncios são gerenciados por plataformas de terceiros e estão sujeitos
          às respectivas políticas de privacidade e termos de uso.
        </p>
      </EditorialSection>

      <EditorialSection title="7. Modificações">
        <p>
          Reservamos o direito de modificar estes termos a qualquer momento. Alterações serão comunicadas
          por meio da atualização da data neste documento. O uso continuado do aplicativo representa
          aceite das condições vigentes.
        </p>
      </EditorialSection>

      <EditorialSection title="8. Legislação aplicável">
        <p>
          Estes termos são regidos pelas leis brasileiras. Qualquer disputa será resolvida nos tribunais
          competentes do Brasil.
        </p>
      </EditorialSection>
    </EditorialPage>
  );
}
