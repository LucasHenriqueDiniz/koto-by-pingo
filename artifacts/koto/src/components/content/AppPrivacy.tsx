import { Link } from 'wouter';
import { EditorialPage, EditorialSection } from '../ui/EditorialPage';
import { ExternalLink } from '../ui/ExternalLink';

/**
 * The privacy policy of the Android app, at /privacidade inside it. Each sentence says what the code does: change it
 * with adapters/android/, services/settings/ and AndroidManifest.xml (its backup). Portuguese only, as the site's
 * (strings/README.md). The page Play links to is the family's, in the concursos-app repo.
 */
export function AppPrivacy() {
  return (
    <EditorialPage title="Política de Privacidade" description="Do aplicativo para Android. Última atualização: 27 de dezembro de 2026">
      <EditorialSection title="1. Resumo">
        <p>
          O aplicativo não tem conta nem cadastro. O que você estuda fica no seu aparelho, e nós não recebemos nada
          disso. O app mostra anúncios do Google AdMob, que recebe dados do aparelho para isso, e busca na internet as
          vozes gravadas (item 5). O responsável pelos
          dados desta política (o controlador, na LGPD) é Lucas Henrique Diniz Ostroski.
        </p>
        <p>
          Esta política vale para o app Pingo Japonês (com.pingo.japones). O site japones.pingoestudos.com tem a dele.
        </p>
      </EditorialSection>

      <EditorialSection title="2. O que fica no aparelho">
        <p>
          Suas respostas, o andamento da trilha, as revisões, os simulados, os traços que você desenhou, suas
          preferências, o horário do lembrete e a resposta à pergunta de idade ficam guardados no app.
        </p>
        <p>
          Se o backup do Android estiver ligado no seu aparelho, o próprio Android pode guardar uma cópia desses dados
          na sua conta Google, para restaurar o app em outro aparelho. Nós não temos acesso a essa cópia. Você liga e
          desliga o backup nas configurações do Android.
        </p>
        <p>
          Para apagar tudo isso, inclusive as preferências e a resposta de idade, use "Resetar", na página{' '}
          <Link href="/progresso">Progresso</Link>. Limpar os dados do app nas configurações do Android, ou desinstalar
          o app, também apaga.
        </p>
      </EditorialSection>

      <EditorialSection title="3. Anúncios (Google AdMob)">
        <p>
          Para mostrar e medir os anúncios, o AdMob pode coletar o identificador de publicidade do aparelho, o endereço
          IP, do qual dá para estimar a localização aproximada, como você interage com os anúncios e informações
          técnicas do aparelho e do app.
          Veja <ExternalLink href="https://policies.google.com/technologies/ads">como o Google usa dados em anúncios</ExternalLink>{' '}
          e a <ExternalLink href="https://policies.google.com/privacy">política de privacidade do Google</ExternalLink>.
        </p>
        <p>
          O app pergunta uma vez se você tem menos de 18 anos ou 18 ou mais. A resposta serve só para escolher o tipo
          de anúncio: com menos de 18, ou sem resposta, o app pede ao Google anúncios não personalizados; com 18 ou
          mais, eles podem ser personalizados. Você muda a resposta em{' '}
          <Link href="/configuracoes">Configurações</Link>, na parte Anúncios.
        </p>
        <p>
          No Espaço Econômico Europeu, no Reino Unido e na Suíça, um formulário do Google pede o seu consentimento antes
          de qualquer anúncio. Você pode rever a escolha no mesmo lugar das Configurações.
        </p>
        <p>
          Você também pode apagar o identificador de publicidade nas configurações de privacidade do Android.
        </p>
      </EditorialSection>

      <EditorialSection title="4. Lembrete diário">
        <p>
          O lembrete vem desligado. Quando você liga, o Android pede a permissão de notificações, e o próprio aparelho
          dá o aviso na hora escolhida. Nada é enviado para nós.
        </p>
      </EditorialSection>

      <EditorialSection title="5. O que o app busca na internet">
        <p>
          As vozes gravadas são arquivos de som do nosso endereço voz.pingoestudos.com, servido pela Cloudflare. Como em
          qualquer acesso à internet, ela recebe o endereço IP e qual arquivo foi pedido. Consulte a{' '}
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">política de privacidade da Cloudflare</ExternalLink>.
        </p>
        <p>
          Quando quem lê é a voz do aparelho, o texto em japonês vai para o programa de voz instalado nele, que segue a
          política de quem o fez.
        </p>
        <p>
          Os links para outros sites, inclusive os da família Pingo, abrem fora do app e seguem a política de cada site.
        </p>
      </EditorialSection>

      <EditorialSection title="6. Seus direitos (LGPD)">
        <p>
          Pela Lei nº 13.709/2018 (LGPD), você pode pedir acesso, correção ou exclusão dos seus dados. Como o que você
          estuda não chega até nós, quem controla e apaga esses dados é você, como descrito no item 2. Para o resto,
          escreva para nós.
        </p>
      </EditorialSection>

      <EditorialSection title="7. Alterações nesta política">
        <p>
          Esta política pode mudar em uma atualização do app. A data da última mudança fica no topo desta página.
        </p>
      </EditorialSection>

      <EditorialSection title="8. Contato">
        <p>
          Para pedidos e dúvidas sobre privacidade, use a <Link href="/contato">página de contato</Link>.
        </p>
      </EditorialSection>
    </EditorialPage>
  );
}
