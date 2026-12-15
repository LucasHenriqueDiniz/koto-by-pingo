import { EditorialPage } from '../components/ui/EditorialPage';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { LANDING_ASSETS } from '../constants/landingAssets';
import { usePageSEO } from '../hooks/usePageSEO';
import { CONTACT_EMAIL } from '../constants/contact';
import { useStrings } from '../contexts/LocaleContext';

export function ContactPage() {
  const contact = useStrings().common.contact;
  usePageSEO(contact.seoTitle, contact.seoDescription);

  return (
    <EditorialPage title={contact.title} description={contact.intro} art={LANDING_ASSETS.writing}>
      <section className="pg-legal-section">
        <a href={`mailto:${CONTACT_EMAIL}`} className="pg-btn pg-btn-sky w-fit max-w-full no-underline! text-white!" data-testid="contact-email">
          <MaterialIcon name="mail" size={22} />
          <span className="normal-case tracking-normal min-w-0 [overflow-wrap:anywhere]">{CONTACT_EMAIL}</span>
        </a>
        <p>{contact.subjectHint}</p>
        <ul>
          {contact.subjects.map(subject => (
            <li key={subject}>{subject}</li>
          ))}
        </ul>
      </section>
    </EditorialPage>
  );
}
