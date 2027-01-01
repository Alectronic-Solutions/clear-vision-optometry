import Link from "next/link";
import { services } from "@/data/services";
import css from "./alive.module.css";

/** The longest a visit runs, in minutes. Visits with no set length draw no line. */
const minutes = (duration: string) => Math.max(0, ...(duration.match(/\d+/g) ?? []).map(Number));

export default function ServicesSection() {
  return (
    <section id="services" className="bg-cv-surface border-b border-cv-border" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16">
        <div>
          <h2 id="services-heading" className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-cv-ink">
            What we treat
          </h2>
          <p className="mt-4 text-base text-cv-ink-muted leading-relaxed max-w-sm">
            Not sure which one you need? Book an eye exam. Your doctor will point you to the rest. You don&apos;t need a
            referral.
          </p>
        </div>
        <ul className="border-t border-cv-border-strong">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-cv-border-strong">
              <Link href={`/services/${s.slug}`} className="group grid sm:grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5">
                <h3 className="font-display text-2xl font-normal text-cv-ink group-hover:text-cv-teal group-hover:underline underline-offset-4 decoration-1">
                  {s.title}
                </h3>
                <span className="text-sm text-cv-ink sm:pt-2 row-start-3 sm:row-start-auto">{s.duration}</span>
                <p className="text-base text-cv-ink-muted">{s.summary}</p>
              </Link>
              {minutes(s.duration) > 0 && (
                <span aria-hidden className={css.time} style={{ "--min": minutes(s.duration) } as React.CSSProperties} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
