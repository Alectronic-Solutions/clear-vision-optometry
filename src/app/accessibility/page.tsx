import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Accessibility Statement",
  description: "Clear Vision Optometry's commitment to WCAG 2.2 AA accessibility for visitors with low vision and other disabilities.",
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
    <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/" className="text-sm text-cv-ink-muted hover:text-cv-teal transition-colors">
        Back to home
      </Link>
      <h1 className="font-display text-4xl sm:text-6xl font-normal text-cv-ink mt-8 mb-2">Accessibility Statement</h1>
      <p className="text-sm text-cv-ink-muted mb-10">Last updated: January 2027</p>

      <div className="[&>section]:grid [&>section]:gap-x-10 [&>section]:gap-y-3 md:[&>section]:gap-y-0 [&>section]:border-t [&>section]:border-cv-ink/20 [&>section]:py-7 md:[&>section]:grid-cols-[1fr_2fr] [&>section>*:not(h2)]:md:col-start-2 text-base text-cv-ink-muted leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Our Standard</h2>
          <p>We build this site to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. That covers color contrast, keyboard use, screen readers and words for every picture that carries information. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Known Limitations</h2>
          <p>The 3D frame view and the sight simulator are pictures you can turn or change. The sizes and facts they show are also written as text. The chat assistant writes its own answers and can get things wrong, and everything it knows is also on the pages.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-cv-ink md:row-span-6">Feedback</h2>
          <p>
            If you hit a barrier on this site, contact us and we will get you the information or service through another channel.{" "}
            <a href="mailto:hello@clearvision.example" className="text-cv-teal underline">hello@clearvision.example</a>
            {" "}or{" "}
            <a href="tel:+12095550120" className="text-cv-teal underline">(209) 555-0120</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
