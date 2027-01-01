import Link from "next/link";
import { OpeningVideo } from "@/components/scenes/OpeningVideo";
import Refraction from "@/components/scenes/Refraction";

export default function HeroSection() {
  return (
    <>
      <section className="opening" aria-labelledby="hero-heading">
        <OpeningVideo />
        <div className="opening-words">
          <h1 id="hero-heading" className="font-display text-[2.75rem] sm:text-6xl xl:text-[4.25rem] font-normal leading-[1.02] tracking-tight text-cv-ink text-balance">
            We take a full hour to get it sharp.
          </h1>
          <p className="mt-5 text-lg text-cv-ink-muted leading-relaxed max-w-md">
            Eye exams, contact lenses and glasses from two doctors in Harlan Bay. Same doctor every year.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/#book" className="cv-btn">Book an exam</Link>
            <Link href="/#frames" className="cv-btn cv-btn-line">Browse frames</Link>
          </div>
        </div>
      </section>
      <section className="follow bg-cv-bg border-b border-cv-border overflow-clip" aria-labelledby="lenses-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div className="lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)] flex flex-col justify-center pt-12 pb-6 lg:py-10">
            <h2 id="lenses-heading" className="font-display text-4xl sm:text-5xl xl:text-6xl font-normal leading-[1.04] tracking-tight text-cv-ink text-balance">
              What the clicking lenses are doing
            </h2>
            <p className="mt-6 text-lg text-cv-ink-muted leading-relaxed max-w-md">
              That machine in front of your face is a set of lenses, added one at a time. Scroll and sit through an exam.
            </p>
          </div>
          <Refraction />
        </div>
      </section>
    </>
  );
}
