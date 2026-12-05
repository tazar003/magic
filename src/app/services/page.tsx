import Link from "next/link";
import { Meta } from "@/components/site/meta";
import { services } from "@/resources";
import { Cards, CtaBand, Page, PageHero, Photo, Section, siteStyles as s } from "@/components/site";

export const generateMetadata = () =>
  Meta(services.title, services.subline, services.path, services.headline);

export default function Services() {
  return (
    <Page>
      <PageHero badge={services.badge} title={services.headline} subline={services.subline} />
      {services.items.map((item, i) => (
        <article key={item.title} id={`service-${i + 1}`} className={s.feature}>
          <Photo label={item.photo} height={360} />
          <div className={s.featureBody}>
            <div className={s.featureHead}>
              <p className={s.num}>{String(i + 1).padStart(2, "0")}</p>
              <h2 className={s.h2}>{item.title}</h2>
              <p className={s.body}>{item.summary}</p>
            </div>
            <div className={s.featureText} style={{ gap: 16 }}>
              <ul className={s.points}>
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className={s.bestFor}>
                <strong>Best for:</strong> {item.bestFor}
              </p>
              {item.link && (
                <Link href={item.link.href} className={s.link}>
                  {item.link.label} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
      <Section title="Engagement models">
        <Cards items={services.models} min={200} />
      </Section>
      <CtaBand />
    </Page>
  );
}
