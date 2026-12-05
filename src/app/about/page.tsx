import Link from "next/link";
import { Meta } from "@/components/site/meta";
import { about, company } from "@/resources";
import { Badge, CtaBand, Page, Photo, Section, siteStyles as s } from "@/components/site";

export const generateMetadata = () => Meta(about.title, about.intro, about.path, about.tagline);

export default function About() {
  return (
    <Page>
      <section className={s.aboutTop}>
        <aside className={s.aboutAside}>
          <span className={s.aboutLogo}>
            <img src={company.logo} alt="Strong Associations logo" />
          </span>
          <p className={s.muted}>{about.location}</p>
          <div className={s.tags}>
            {about.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </aside>
        <div className={s.aboutMain}>
          <Link href="/contact" className={s.callChip}>
            Schedule a call <span aria-hidden="true">→</span>
          </Link>
          <h1 className={s.h1}>{about.headline}</h1>
          <p className={s.lead}>{about.tagline}</p>
          <p className={s.aboutIntro}>{about.intro}</p>
        </div>
      </section>
      <Photo label={about.photo} height={400} />
      <Section title="Our mission">
        <p className={`${s.statement} ${s.statementOnly}`} style={{ fontSize: 22, lineHeight: 1.5 }}>
          {about.mission}
        </p>
      </Section>
      <Section title="What we believe">
        <ul className={s.rules}>
          {about.beliefs.map((b) => (
            <li key={b.title}>
              <p className={s.cardTitle} style={{ marginBottom: 6 }}>
                {b.title}
              </p>
              <p className={s.cardText}>{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Leadership">
        <div className={s.leader}>
          <div role="img" aria-label={`Photo placeholder: ${about.leader.photo}`} className={s.headshot}>
            Photo
          </div>
          <div>
            <p className={s.cardTitle}>{about.leader.name}</p>
            <p className={s.body}>{about.leader.bio}</p>
          </div>
        </div>
      </Section>
      <CtaBand />
    </Page>
  );
}
