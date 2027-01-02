import Link from "next/link";
import { clinic, hoursSummary } from "@/lib/site";
import OpenStatus from "@/components/OpenStatus";

export default function MapContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-cv-bg border-t border-cv-border" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
        <div>
          <h2 id="contact-heading" className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-cv-ink">
            {clinic.street}, {clinic.city}
          </h2>
          <p className="mt-4 text-base text-cv-ink-muted leading-relaxed max-w-md">
            Street parking out front. Pupils dilated? Bring sunglasses, or a friend to drive you home.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={clinic.phoneHref} className="cv-btn">Call {clinic.phone}</a>
            <Link href="/#book" className="cv-btn cv-btn-line">Book online</Link>
          </div>
        </div>
        <div>
          <p className="text-base text-cv-ink mb-3 min-h-6"><OpenStatus /></p>
          <table className="w-full text-base">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {hoursSummary.map((row) => (
                <tr key={row.days} className="border-t border-cv-border-strong last:border-b">
                  <th scope="row" className="py-3 pr-6 text-left font-normal text-cv-ink-muted">{row.days}</th>
                  <td className="py-3 text-right text-cv-ink">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
