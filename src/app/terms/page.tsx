import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms of use for the Clear Vision Optometry website and online booking.",
  path: "terms",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Terms of Use", item: `${SITE_URL}/terms/` },
  ],
};

export default function TermsPage() {
  return (
    <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/" className="text-sm text-cv-ink-muted hover:text-cv-teal transition-colors">
        Back to home
      </Link>
      <h1 className="font-display text-4xl sm:text-6xl font-normal text-cv-ink mt-8 mb-2">Terms of Use</h1>
      <p className="text-sm text-cv-ink-muted mb-10">Last updated: June 2026</p>

      <div className="[&>section]:grid [&>section]:gap-x-10 [&>section]:gap-y-3 md:[&>section]:gap-y-0 [&>section]:border-t [&>section]:border-cv-ink/20 [&>section]:py-7 md:[&>section]:grid-cols-[1fr_2fr] [&>section>*:not(h2)]:md:col-start-2 text-base text-cv-ink-muted leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Use of This Site</h2>
          <p>This website exists to provide information and facilitate appointment booking. Nothing on it is medical advice. For any vision health decisions, consult a licensed optometrist.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Appointment Bookings</h2>
          <p>Online bookings are requests pending confirmation by our office. We may cancel or reschedule appointments when needed. Please give at least 24 hours notice for cancellations to avoid a missed appointment fee.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Intellectual Property</h2>
          <p>All content on this site (text, images, and design) is owned by Clear Vision Optometry or its licensors. Unauthorized reproduction or distribution is prohibited.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Limitation of Liability</h2>
          <p>Clear Vision Optometry is not liable for damages arising from use of this website or reliance on its content. Use of this site is at your own risk.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Contact</h2>
          <p>
            Questions? Reach us at{" "}
            <a href="mailto:hello@clearvision.example" className="text-cv-teal underline">hello@clearvision.example</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
