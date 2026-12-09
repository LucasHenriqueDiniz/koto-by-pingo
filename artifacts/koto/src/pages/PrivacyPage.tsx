import { useEffect, type ReactNode } from 'react';
import { updatePageSEO } from '../utils/seo';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-base font-semibold text-foreground mb-2">{title}</h2>
      <div className="text-muted-foreground leading-relaxed space-y-2">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
      {children}
    </a>
  );
}

export function PrivacyPage() {
  useEffect(() => {
    updatePageSEO('Política de Privacidade', 'Política de privacidade do Koto by Pingo — como seus dados são tratados.');
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-foreground mb-2">Política de Privacidade</h1>
        <p className="text-muted-foreground text-sm mb-8">Última atualização: dezembro de 2026</p>

        <div className="space-y-6 text-sm">
          <Section title="1. Resumo">
            <p>
              Você usa o Koto by Pingo sem criar conta. Nesse caso, o seu progresso de estudo fica só no seu
              navegador. Se você decidir entrar com uma conta, o progresso pode ser sincronizado com os nossos
              servidores. O site é hospedado na Cloudflare, carrega fontes do Google e pode exibir anúncios do
              Google AdSense. Cada um desses serviços está descrito abaixo.
            </p>
          </Section>

          <Section title="2. Progresso salvo no seu navegador">
            <p>
              As tentativas de kana, kanji e vocabulário, os resultados de simulados e as suas preferências são
              gravados no armazenamento local do navegador (localStorage), sob chaves com o prefixo{' '}
              <code className="bg-muted px-1 rounded text-foreground">koto:</code>. Sem login, esses dados não
              saem do seu dispositivo.
            </p>
            <p>
              Você pode apagá-los a qualquer momento pela função "Resetar progresso" ou limpando os dados do site
              nas configurações do navegador.
            </p>
          </Section>

          <Section title="3. Conta opcional (Clerk)">
            <p>
              O login é feito pela Clerk, um serviço de autenticação. Ao entrar, a Clerk trata o seu e-mail, o seu
              nome e os dados necessários para manter a sessão. Para saber se existe uma sessão aberta, a Clerk
              grava cookies técnicos no navegador, inclusive antes do login. Esses cookies não são usados para
              publicidade.
            </p>
            <p>
              Consulte a <ExternalLink href="https://clerk.com/legal/privacy">política de privacidade da Clerk</ExternalLink>.
            </p>
          </Section>

          <Section title="4. Sincronização do progresso">
            <p>
              Com a conta conectada, você pode sincronizar o progresso. Nesse caso guardamos, associados à sua
              conta: o seu identificador de usuário, nome e e-mail, as tentativas de kana e vocabulário, as sessões
              de estudo e os resultados de simulados. Esses dados ficam num banco de dados da Cloudflare (D1) e são
              usados só para mostrar o seu progresso em qualquer dispositivo.
            </p>
          </Section>

          <Section title="5. Hospedagem e conteúdo de terceiros">
            <p>
              O site é servido pela Cloudflare. Como qualquer servidor web, ela recebe o endereço IP e as
              informações do navegador em cada acesso. Consulte a{' '}
              <ExternalLink href="https://www.cloudflare.com/privacypolicy/">política de privacidade da Cloudflare</ExternalLink>.
            </p>
            <p>
              As fontes e os ícones vêm do Google Fonts, e os traços dos caracteres nas páginas "Aprender" vêm do
              projeto KanjiVG pela CDN jsDelivr. Ao carregar esses arquivos, o seu navegador envia o endereço IP a
              esses serviços.
            </p>
          </Section>

          <Section title="6. Publicidade (Google AdSense)">
            <p>
              O Koto by Pingo pode exibir anúncios do Google AdSense. Fornecedores terceiros, incluindo o Google,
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
          </Section>

          <Section title="7. Seus direitos (LGPD)">
            <p>
              Pela Lei nº 13.709/2018 (LGPD), você pode pedir acesso, correção ou exclusão dos dados da sua conta.
              Os dados que ficam só no seu navegador você mesmo controla e apaga, como descrito no item 2.
            </p>
          </Section>

          <Section title="8. Alterações nesta política">
            <p>
              Esta política pode mudar. A data da última atualização fica no topo desta página.
            </p>
          </Section>

          <Section title="9. Contato">
            <p>
              Para pedidos e dúvidas sobre privacidade, use a{' '}
              <a href="/contato" className="text-primary hover:underline">página de contato</a>.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}
