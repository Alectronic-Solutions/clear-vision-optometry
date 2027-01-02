import Link from "next/link";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";
import Photo from "@/components/Photo";
import css from "./alive.module.css";

export default function DoctorsSection() {
  return (
    <section id="doctors" className="py-16 lg:py-24 bg-cv-surface" aria-labelledby="doctors-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10 lg:mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="doctors-heading" className="font-display text-3xl lg:text-4xl font-normal text-cv-ink">
              Your two doctors
            </h2>
          </div>
          <p className="text-sm text-cv-ink-muted max-w-sm">
            You&apos;ll see the same optometrist year after year.
          </p>
        </div>

        <div className="grid gap-12 lg:gap-16">
          {doctors.map((doc) => {
            const specialties = services.filter((s) => s.doctor === doc.id);
            return (
              <article key={doc.id} className="grid gap-6 border-t border-cv-border-strong pt-8 sm:grid-cols-[16rem_1fr] sm:gap-10 lg:grid-cols-[22rem_1fr_16rem] lg:gap-14">
                <div className={`${css.portrait} aspect-4/5 bg-cv-border`}>
                  <Photo
                    src={doc.photo}
                    widths={[400, 720]}
                    aspect={[4, 5]}
                    alt={`Portrait of ${doc.name}`}
                    sizes="(min-width: 1024px) 352px, (min-width: 640px) 256px, 100vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div>
                  <h3 className="font-display text-3xl lg:text-4xl font-normal text-cv-ink leading-tight">{doc.name}</h3>
                  <p className="mt-2 text-lg text-cv-ink">{doc.focus}</p>
                  <p className="mt-5 max-w-prose text-base text-cv-ink-muted leading-relaxed">{doc.bio}</p>
                </div>

                {specialties.length > 0 && (
                  <div className="sm:col-start-2 lg:col-start-auto">
                    <p className="text-base text-cv-ink">Book Dr. {doc.name.split(" ").pop()} for</p>
                    <ul className="mt-2 border-t border-cv-border-strong">
                      {specialties.map((s) => (
                        <li key={s.slug} className="border-b border-cv-border-strong">
                          <Link href={`/services/${s.slug}`} className="flex min-h-12 items-center text-base text-cv-teal underline-offset-4 hover:underline">
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
