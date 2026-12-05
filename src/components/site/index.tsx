import Link from "next/link";
import classNames from "classnames";
import { cta } from "@/resources";
import s from "./site.module.scss";

export { s as siteStyles };

export const Page = ({ children }: { children: React.ReactNode }) => (
  <main className={s.page}>{children}</main>
);

export const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className={s.badge}>{children}</span>
);

export const PageHero = ({
  badge,
  title,
  subline,
  children,
}: {
  badge?: string;
  title: string;
  subline: string;
  children?: React.ReactNode;
}) => (
  <section className={s.hero}>
    {badge && <Badge>{badge}</Badge>}
    <h1 className={s.h1}>{title}</h1>
    <p className={s.lead}>{subline}</p>
    {children && <div className={s.actions}>{children}</div>}
  </section>
);

export const PillLink = ({
  href,
  children,
  logo,
}: {
  href: string;
  children: React.ReactNode;
  logo?: string;
}) => (
  <Link href={href} className={classNames(s.pill, logo && s.pillLogo)}>
    {logo && (
      <span className={s.logoDot}>
        <img src={logo} alt="" />
      </span>
    )}
    {children} <span aria-hidden="true">→</span>
  </Link>
);

export const SolidLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className={s.solid}>
    {children} <span aria-hidden="true">→</span>
  </Link>
);

/** Labeled placeholder until real photography is chosen. */
export const Photo = ({
  label,
  height = 420,
  small,
}: {
  label: string;
  height?: number;
  small?: boolean;
}) => (
  <div
    role="img"
    aria-label={`Photo placeholder: ${label}`}
    className={classNames(s.photo, small && s.photoSmall)}
    style={{ height }}
  >
    <div className={s.dots} aria-hidden="true" />
    <span className={s.photoLabel}>Photo: {label}</span>
  </div>
);

export const Feature = ({
  photo,
  title,
  text,
  link,
  height = 420,
}: {
  photo: string;
  title: string;
  text: string;
  link: { href: string; label: string };
  height?: number;
}) => (
  <article className={s.feature}>
    <Photo label={photo} height={height} />
    <div className={s.featureBody}>
      <h2 className={s.h2} style={{ flex: "5 1 260px" }}>
        {title}
      </h2>
      <div className={s.featureText}>
        <p className={s.body}>{text}</p>
        <Link href={link.href} className={s.link}>
          {link.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  </article>
);

export const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className={s.section}>
    <h2 className={s.sectionTitle}>{title}</h2>
    <div className={s.sectionBody}>{children}</div>
  </section>
);

export const Cards = ({
  items,
  min = 260,
}: {
  items: { title: string; text: string }[];
  min?: number;
}) => (
  <div className={s.cards} style={{ ["--card-min" as string]: `${min}px` }}>
    {items.map((item) => (
      <div key={item.title} className={s.card}>
        <p className={s.cardTitle}>{item.title}</p>
        <p className={s.cardText}>{item.text}</p>
      </div>
    ))}
  </div>
);

export const CtaBand = () => (
  <section className={s.cta}>
    <div className={s.dots} aria-hidden="true" />
    <h2 className={s.ctaTitle}>{cta.title}</h2>
    <p className={s.ctaText}>{cta.text}</p>
    <div className={s.ctaButton}>
      <Link href="/contact" className={s.solid} style={{ border: 0 }}>
        {cta.button} <span aria-hidden="true">→</span>
      </Link>
    </div>
  </section>
);
