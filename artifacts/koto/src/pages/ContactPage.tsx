import { usePageSEO } from '../hooks/usePageSEO';
import { CONTACT_EMAIL } from '../constants/contact';

export function ContactPage() {
  usePageSEO('Contato', 'Entre em contato com a equipe do Koto by Pingo.');

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Contato</h1>
          <p className="text-muted-foreground text-sm">
            Para dúvidas, sugestões, erros no conteúdo ou pedidos sobre privacidade, escreva para:
          </p>
        </div>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-block text-lg font-semibold text-primary hover:underline"
          data-testid="contact-email"
        >
          {CONTACT_EMAIL}
        </a>

        <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
          <p>Dizer no assunto do que se trata ajuda a responder mais rápido:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>dúvida sobre o app;</li>
            <li>erro no conteúdo, com a página e o caractere ou a palavra;</li>
            <li>sugestão;</li>
            <li>privacidade e LGPD, como pedir a exclusão dos dados da sua conta.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
