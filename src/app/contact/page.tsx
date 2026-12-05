import { Meta } from "@/components/site/meta";
import { company, contact } from "@/resources";
import { Page, PageHero, siteStyles as s } from "@/components/site";
import { ContactForm } from "./ContactForm";

export const generateMetadata = () => Meta(contact.title, contact.subline, contact.path, contact.headline);

export default function Contact() {
  return (
    <Page>
      <PageHero badge={contact.badge} title={contact.headline} subline={contact.subline} />
      <section className={s.panels}>
        <div className={s.panel}>
          <h2 className={s.h2} style={{ fontSize: 22 }}>
            Book a conversation
          </h2>
          <div className={s.embed}>
            {company.bookingUrl ? (
              <iframe src={company.bookingUrl} title="Book a conversation" loading="lazy" />
            ) : (
              "[Booking calendar embed: booking tool to be confirmed]"
            )}
          </div>
        </div>
        <ContactForm email={company.email} />
      </section>
    </Page>
  );
}
