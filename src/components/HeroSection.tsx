import Link from "next/link";
import Refraction from "@/components/scenes/Refraction";

export default function HeroSection() {
  return (
    <section className="bg-cv-bg border-b border-cv-border overflow-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <div className="lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)] flex flex-col justify-center pt-10 pb-6 lg:py-10">
          <h1 className="font-display text-[2.75rem] sm:text-6xl xl:text-7xl font-normal leading-[1.02] tracking-tight text-cv-ink text-balance">
            We take a full hour to get it sharp.
          </h1>
          <p className="mt-6 text-lg text-cv-ink-muted leading-relaxed max-w-md">
            Eye exams, contact lenses and glasses from two doctors in San Francisco. Same doctor every year.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#book" className="cv-btn">Book an exam</Link>
            <Link href="/#frames" className="cv-btn cv-btn-line">Browse frames</Link>
          </div>
        </div>
        <Refraction />
      </div>
    </section>
  );
}
