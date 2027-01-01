import Link from "next/link";
import Photo from "@/components/Photo";
import css from "./alive.module.css";

export default function PracticeIntro() {
  return (
    <section className="bg-cv-ink text-white" aria-labelledby="practice-heading">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-stretch">
        <div className={css.focus}>
          <div aria-hidden className={css.soft}>
        <Photo
          src="/images/services/optical-boutique"
          widths={[640, 1280]}
          aspect={[3, 2]}
          alt=""
          sizes="320px"
          className="w-full h-full object-cover"
        />
          </div>
          <div className={`${css.sharp} h-full`}>
        <Photo
          src="/images/services/optical-boutique"
          widths={[640, 1280]}
          aspect={[3, 2]}
          alt="Bright optical shop with eyeglass frames on white shelves"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="w-full h-full object-cover"
        />
          </div>
          <span aria-hidden className={css.rim} />
        </div>
        <div className="px-4 sm:px-6 lg:px-14 py-14 lg:py-24">
          <h2 id="practice-heading" className="font-display text-4xl font-normal leading-tight mb-5">
            The exam and the glasses, under one roof
          </h2>
          <p className="text-base text-white/80 leading-relaxed mb-4 max-w-prose">
            The doctors who examine you own the practice. A full exam gets an hour, so there&apos;s time for your
            questions, and every patient gets photos of the back of the eye as part of the visit, not as an extra.
          </p>
          <p className="text-base text-white/80 leading-relaxed mb-8 max-w-prose">
            Afterwards our opticians help you choose a frame, measure your lenses, and adjust the finished pair to your
            face. Come back any time for a free adjustment.
          </p>
          <Link href="/services/comprehensive-eye-exams" className="inline-flex min-h-11 items-center text-base font-semibold underline underline-offset-4 hover:no-underline">
            See what happens in an exam
          </Link>
        </div>
      </div>
    </section>
  );
}
