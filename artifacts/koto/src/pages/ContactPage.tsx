import { usePageSEO } from '../hooks/usePageSEO';
import { CONTACT_EMAIL } from '../constants/contact';
import { useStrings } from '../contexts/LocaleContext';

export function ContactPage() {
  const contact = useStrings().common.contact;
  usePageSEO(contact.seoTitle, contact.seoDescription);

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-10 py-10">
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">{contact.title}</h1>
          <p className="text-muted-foreground text-sm">{contact.intro}</p>
        </div>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-block text-lg font-semibold text-primary hover:underline"
          data-testid="contact-email"
        >
          {CONTACT_EMAIL}
        </a>

        <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
          <p>{contact.subjectHint}</p>
          <ul className="list-disc pl-5 space-y-1">
            {contact.subjects.map(subject => (
              <li key={subject}>{subject}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
