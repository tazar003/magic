import { Meta } from "@/components/site/meta";
import { whoWeServe } from "@/resources";
import { CtaBand, Page, PageHero, Photo, Section, siteStyles as s } from "@/components/site";

export const generateMetadata = () =>
  Meta(whoWeServe.title, whoWeServe.subline, whoWeServe.path, whoWeServe.headline);

export default function WhoWeServe() {
  return (
    <Page>
      <PageHero badge={whoWeServe.badge} title={whoWeServe.headline} subline={whoWeServe.subline} />
      <div className={s.grid2}>
        {whoWeServe.segments.map((seg) => (
          <article key={seg.title} className={s.segment}>
            <Photo label={seg.photo} height={240} small />
            <h2 className={s.h2}>{seg.title}</h2>
            <p className={s.body}>{seg.text}</p>
          </article>
        ))}
      </div>
      <Section title="Signs you need us">
        <ul className={s.rules}>
          {whoWeServe.signs.map((sign) => (
            <li key={sign} className={s.ruleSimple}>
              {sign}
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </Page>
  );
}
