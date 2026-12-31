import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "HIPAA Notice",
  description: "How Clear Vision Optometry uses and protects your health information under HIPAA.",
  path: "hipaa",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "HIPAA Notice", item: `${SITE_URL}/hipaa/` },
  ],
};

export default function HipaaPage() {
  return (
    <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/" className="text-sm text-cv-ink-muted hover:text-cv-teal transition-colors">
        Back to home
      </Link>
      <h1 className="font-display text-4xl sm:text-6xl font-normal text-cv-ink mt-8 mb-2">HIPAA Notice of Privacy Practices</h1>
      <p className="text-sm text-cv-ink-muted mb-10">Effective: January 2026</p>

      <div className="[&>section]:grid [&>section]:gap-x-10 [&>section]:gap-y-3 md:[&>section]:gap-y-0 [&>section]:border-t [&>section]:border-cv-ink/20 [&>section]:py-7 md:[&>section]:grid-cols-[1fr_2fr] [&>section>*:not(h2)]:md:col-start-2 text-base text-cv-ink-muted leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Our Obligations</h2>
          <p>Federal law requires us to maintain the privacy of your protected health information (PHI) and to give you this notice of our privacy practices and legal duties.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">How We Use and Disclose PHI</h2>
          <p>We may use your health information for treatment, payment, and care operations without separate written authorization. This covers sharing records with other treating providers, filing insurance claims, and internal quality review.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Your Rights</h2>
          <p>You may inspect and copy your records, request corrections, receive an accounting of certain disclosures, request limits on specific uses, and obtain this notice in paper form at any time.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Complaints</h2>
          <p>If you believe your privacy rights were violated, you may file a complaint with us or with the U.S. Department of Health and Human Services. We do not retaliate against anyone for filing a complaint.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Privacy Officer</h2>
          <p>
            Clear Vision Optometry, 123 Vision Blvd, San Francisco, CA 94102
          </p>
          <p className="mt-1">
            <a href="mailto:hello@clearvision.example" className="text-cv-teal underline">hello@clearvision.example</a>
            {" or "}
            <a href="tel:+14155550120" className="text-cv-teal underline">(415) 555-0120</a>
          </p>
        </section>
      </div>
    </main>
  );
}
