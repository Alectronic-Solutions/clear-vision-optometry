import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Accessibility Statement",
  description: "Clear Vision Optometry's commitment to WCAG 2.1 AA accessibility for visitors with low vision and other disabilities.",
  path: "accessibility",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Accessibility Statement", item: `${SITE_URL}/accessibility/` },
  ],
};

export default function AccessibilityPage() {
  return (
    <main id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/" className="text-sm text-cv-ink-muted hover:text-cv-teal transition-colors">
        Back to home
      </Link>
      <h1 className="font-display text-3xl sm:text-4xl font-normal text-cv-ink mt-8 mb-2">Accessibility Statement</h1>
      <p className="text-sm text-cv-ink-muted mb-10">Last updated: June 2026</p>

      <div className="space-y-8 text-sm text-cv-ink-muted leading-relaxed">
        <section>
          <h2 className="text-sm text-cv-ink font-semibold mb-3">Our Standard</h2>
          <p>We are actively working toward WCAG 2.1 Level AA conformance across the site, including color contrast, keyboard navigability, screen reader compatibility, and text alternatives for non-text content. This is an ongoing process, not a certified guarantee.</p>
        </section>
        <section>
          <h2 className="text-sm text-cv-ink font-semibold mb-3">Known Limitations</h2>
          <p>Some third-party embedded content may not meet the same standard. We work with vendors to resolve gaps as they are identified.</p>
        </section>
        <section>
          <h2 className="text-sm text-cv-ink font-semibold mb-3">Feedback</h2>
          <p>
            If you hit a barrier on this site, contact us and we will get you the information or service through another channel.{" "}
            <a href="mailto:hello@clearvision.example" className="text-cv-teal underline">hello@clearvision.example</a>
            {" "}or{" "}
            <a href="tel:+14155550120" className="text-cv-teal underline">(415) 555-0120</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
