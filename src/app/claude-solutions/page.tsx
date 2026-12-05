import { Meta } from "@/components/site/meta";
import { claude } from "@/resources";
import { Cards, CtaBand, Page, PageHero, Photo, Section, SolidLink, siteStyles as s } from "@/components/site";

export const generateMetadata = () => Meta(claude.title, claude.subline, claude.path, claude.headline);

export default function ClaudeSolutions() {
  return (
    <Page>
      <PageHero badge={claude.badge} title={claude.headline} subline={claude.subline}>
        <SolidLink href="/contact">{claude.button}</SolidLink>
      </PageHero>
      <Photo label={claude.photo} height={460} />
      <Section title="Why Claude">
        <Cards items={claude.why} min={200} />
      </Section>
      <Section title="What we build">
        <Cards items={claude.build} />
      </Section>
      <Section title="How it works">
        <Cards items={claude.steps} />
      </Section>
      <Section title="Governance included">
        <p className={`${s.statement} ${s.statementOnly}`}>{claude.governance}</p>
      </Section>
      <CtaBand />
    </Page>
  );
}
