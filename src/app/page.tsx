import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, company, home } from "@/resources";
import { Cards, CtaBand, Feature, Page, PageHero, PillLink, Section, siteStyles as s } from "@/components/site";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL,
    path: home.path,
    image: `/api/og/generate?title=${encodeURIComponent(home.headline)}`,
  });
}

export default function Home() {
  const [cio, claudeFeature, systems] = home.features;
  return (
    <Page>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.headline)}`}
      />
      <PageHero badge={home.badge} title={home.headline} subline={home.subline}>
        <PillLink href="/about" logo={company.logo}>
          About Strong Associations
        </PillLink>
        <PillLink href="/contact">Schedule a conversation</PillLink>
      </PageHero>
      <Feature {...cio} height={460} />
      <Section title="The challenge">
        <p className={s.statement}>{home.challenge.lead}</p>
        <Cards items={home.challenge.items} />
      </Section>
      <Feature {...claudeFeature} />
      <Section title="How we work">
        <Cards items={home.process} />
      </Section>
      <Feature {...systems} />
      <Section title="Why us">
        <Cards items={home.why} />
      </Section>
      <CtaBand />
    </Page>
  );
}
