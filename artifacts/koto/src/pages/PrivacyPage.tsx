import { Link } from 'wouter';
import { AppPrivacy } from '../components/content/AppPrivacy';
import { ExternalLink } from '../components/ui/ExternalLink';
import { EditorialPage, EditorialSection } from '../components/ui/EditorialPage';
import { usePlatform } from '../contexts/PlatformContext';
import { usePageSEO } from '../hooks/usePageSEO';

/** The installed app keeps and sends other things than the site, so it has a policy of its own. */
export function PrivacyPage() {
  const { isApp } = usePlatform();
  usePageSEO('Política de Privacidade', 'Política de privacidade do Pingo Japonês — como seus dados são tratados.');

  return isApp ? <AppPrivacy /> : <SitePrivacy />;
}

function SitePrivacy() {
  return (
    <EditorialPage title="Política de Privacidade" description="Última atualização: dezembro de 2026">
      <EditorialSection title="1. Resumo">
        <p>
          Você usa o Pingo Japonês sem criar conta. Nesse caso, o seu progresso de estudo fica só no seu
          navegador. Se você decidir entrar com uma conta, o progresso também é enviado, automaticamente, para os
          nossos servidores, para aparecer nos seus outros dispositivos. O site é hospedado na Cloudflare e pode exibir anúncios do Google AdSense. Cada um desses serviços está descrito abaixo. O responsável pelos dados desta política
          (o controlador, na LGPD) é Lucas Henrique Diniz Ostroski, que mantém o site.
        </p>
      </EditorialSection>

      <EditorialSection title="2. Progresso salvo no seu navegador">
        <p>
          As tentativas de kana, kanji e vocabulário, as notas das aulas da trilha e os dias em que elas voltam
          para revisão, os resultados de simulados e as suas preferências são gravados no armazenamento local do navegador (localStorage), sob chaves com o prefixo{' '}
          <code>koto:</code>. Sem login, esses dados não
          saem do seu dispositivo.
        </p>
        <p>
          Você pode apagá-los a qualquer momento pela função "Resetar progresso", que, com a conta aberta, apaga
          também o progresso guardado na conta. Limpar os dados do site nas configurações do navegador apaga só o que
          está no dispositivo.
        </p>
      </EditorialSection>

      <EditorialSection title="3. Conta opcional (Clerk)">
        <p>
          O login é feito pela Clerk, um serviço de autenticação. Ao entrar, a Clerk trata o seu e-mail, o seu
          nome e os dados necessários para manter a sessão. Para saber se existe uma sessão aberta, a Clerk
          grava cookies técnicos no navegador, inclusive antes do login. Esses cookies não são usados para
          publicidade.
        </p>
        <p>
          Consulte a <ExternalLink href="https://clerk.com/legal/privacy">política de privacidade da Clerk</ExternalLink>.
        </p>
      </EditorialSection>

      <EditorialSection title="4. Progresso guardado na conta">
        <p>
          Com a conta aberta, o envio é automático: ao entrar, ao abrir o site e depois de cada treino. Isso inclui o
          progresso que já estava no dispositivo quando você entrou. Guardamos, associados ao seu identificador de
          usuário: as tentativas de kana, kanji e vocabulário e os totais delas, as notas das aulas da trilha, os
          cartões de revisão e quando voltam, os resultados de simulados, as sessões e os dias de estudo. Não vão para
          a conta o simulado pela metade, os traços que você desenhou e as suas preferências.
        </p>
        <p>
          Esses dados ficam num banco de dados da Cloudflare (D1) e servem só para mostrar o mesmo progresso nos
          dispositivos em que você entrar. Quem enviou uma cópia pelo botão que existia até dezembro de 2026 tem
          também o nome e o e-mail guardados com ela.
        </p>
        <p>
          Para parar o envio, saia da conta: o progresso continua no dispositivo. Ao resetar o progresso com a conta
          aberta, guardamos a data do pedido, para que os seus outros dispositivos também apaguem o deles. Para excluir
          tudo o que a conta guarda, veja o item 7.
        </p>
      </EditorialSection>

      <EditorialSection title="5. Hospedagem e conteúdo de terceiros">
        <p>
          O site é servido pela Cloudflare. Como qualquer servidor web, ela recebe o endereço IP e as
          informações do navegador em cada acesso. Consulte a{' '}
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">política de privacidade da Cloudflare</ExternalLink>.
        </p>
        <p>
          As fontes e os ícones são servidos pelo próprio site. Os traços dos caracteres nas páginas "Aprender"
          vêm do projeto KanjiVG pela CDN jsDelivr. Ao carregar esses arquivos, o seu navegador envia o endereço
          IP a esse serviço.
        </p>
      </EditorialSection>

      <EditorialSection title="6. Publicidade (Google AdSense)">
        <p>
          O Pingo Japonês pode exibir anúncios do Google AdSense. Fornecedores terceiros, incluindo o Google,
          usam cookies para veicular anúncios com base nas visitas anteriores do usuário a este site ou a outros
          sites.
        </p>
        <p>
          Com o uso de cookies de publicidade, o Google e os parceiros dele podem veicular anúncios com base nas
          suas visitas a este e a outros sites na internet. Para isso, podem ser usados cookies, web beacons,
          o endereço IP e outros identificadores.
        </p>
        <p>
          Você pode desativar a publicidade personalizada nas{' '}
          <ExternalLink href="https://www.google.com/settings/ads">Configurações de anúncios do Google</ExternalLink>,
          e desativar cookies de outros fornecedores em{' '}
          <ExternalLink href="https://www.aboutads.info/choices/">aboutads.info</ExternalLink>. Veja também{' '}
          <ExternalLink href="https://policies.google.com/technologies/partner-sites">
            como o Google usa as informações de sites que usam os serviços dele
          </ExternalLink>.
        </p>
        <p>
          Para visitantes do Espaço Econômico Europeu, do Reino Unido e da Suíça, os anúncios personalizados só
          são exibidos depois do consentimento, pedido por uma mensagem do próprio Google.
        </p>
      </EditorialSection>

      <EditorialSection title="7. Seus direitos (LGPD)">
        <p>
          Pela Lei nº 13.709/2018 (LGPD), você pode pedir acesso, correção ou exclusão dos dados da sua conta.
          Os dados que ficam só no seu navegador você mesmo controla e apaga, como descrito no item 2.
        </p>
      </EditorialSection>

      <EditorialSection title="8. Alterações nesta política">
        <p>
          Esta política pode mudar. A data da última atualização fica no topo desta página.
        </p>
      </EditorialSection>

      <EditorialSection title="9. Contato">
        <p>
          Para pedidos e dúvidas sobre privacidade, use a{' '}
          <Link href="/contato">página de contato</Link>.
        </p>
      </EditorialSection>
    </EditorialPage>
  );
}
