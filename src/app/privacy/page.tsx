import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Clear Vision Optometry collects, uses, and protects your personal information.",
  path: "privacy",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE_URL}/privacy/` },
  ],
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/" className="text-sm text-cv-ink-muted hover:text-cv-teal transition-colors">
        Back to home
      </Link>
      <h1 className="font-display text-4xl sm:text-6xl font-normal text-cv-ink mt-8 mb-2">Privacy Policy</h1>
      <p className="text-sm text-cv-ink-muted mb-10">Last updated: June 2026</p>

      <div className="[&>section]:grid [&>section]:gap-x-10 [&>section]:gap-y-3 md:[&>section]:gap-y-0 [&>section]:border-t [&>section]:border-cv-ink/20 [&>section]:py-7 md:[&>section]:grid-cols-[1fr_2fr] [&>section>*:not(h2)]:md:col-start-2 text-base text-cv-ink-muted leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Information We Collect</h2>
          <p>We collect information you provide when booking appointments, completing patient intake forms, or contacting us. This includes your name, date of birth, contact details, insurance information, and health history relevant to your eye care.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">How We Use Your Information</h2>
          <p>Your information is used to provide eye care services, process insurance claims, send appointment reminders, and meet legal requirements. We do not sell your personal information to third parties.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Data Security</h2>
          <p>Medical records are handled per HIPAA requirements. See our <Link href="/hipaa" className="text-cv-teal underline">HIPAA Notice</Link> for details on how protected health information is managed.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">The chat</h2>
          <p>Questions you type into the chat go to an AI service so it can answer from this website. Please leave out anything private, health details included. The chat cannot see your records and does not replace an exam.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Cookies</h2>
          <p>This website sets no cookies and runs no ads or visitor tracking.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Contact</h2>
          <p>
            Questions about this policy? Reach us at{" "}
            <a href="mailto:hello@clearvision.example" className="text-cv-teal underline">hello@clearvision.example</a>
            {" "}or call{" "}
            <a href="tel:+14155550120" className="text-cv-teal underline">(415) 555-0120</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
