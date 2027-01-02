"use client";

import { useState, type CSSProperties } from "react";
import { asset } from "@/lib/site";
import css from "./see-it.module.css";

type Sight = { photo: "night" | "day"; alt: string; fx: "blur" | "blink" | "edge" | "lens" | "glare" | "curtain"; title: string; body: string; label: string; from: string; to: string; say: (v: number) => string };

const NIGHT = "A city street at dusk, looking downhill past traffic lights and headlights";
const DAY = "A busy city crossing in daylight, with people on the far side of the street";

// One way of seeing per service. These are illustrations, not a test.
const SIGHTS: Record<string, Sight> = {
  "comprehensive-eye-exams": {
    photo: "night", alt: NIGHT, fx: "glare", title: "Night driving with an early cataract",
    body: "A clouding lens scatters light, so headlights grow halos and the dark parts wash out. It happens over years, which is why people get used to it.",
    label: "Cloudiness of the lens", from: "Clear", to: "Cloudy",
    say: (v) => (v < 15 ? "A clear lens" : v < 55 ? "Halos around lights" : "Lights wash out the street"),
  },
  "contact-lens-fittings": {
    photo: "day", alt: DAY, fx: "lens", title: "Glasses stop at the frame. Contacts don’t.",
    body: "With glasses, only what you see through the lens is sharp. A contact lens moves with your eye, so the sides stay clear too.",
    label: "From glasses to contacts", from: "Glasses", to: "Contacts",
    say: (v) => (v < 30 ? "Sharp inside the frame only" : v < 75 ? "A wider clear view" : "Clear to the edges"),
  },
  "pediatric-eye-care": {
    photo: "day", alt: DAY, fx: "blur", title: "What a child may not think to tell you",
    body: "Kids assume everyone sees the way they do. If the far side of the street looks like this, the board at school does too.",
    label: "How nearsighted", from: "Not at all", to: "A lot",
    say: (v) => (v < 12 ? "Everything is sharp" : v < 50 ? "Faces across the street are gone" : "Only shapes and colors are left"),
  },
  "myopia-management": {
    photo: "day", alt: DAY, fx: "blur", title: "Why slowing it down matters",
    body: "Nearsightedness usually keeps growing through the school years. Slide to see what each step takes away without glasses on.",
    label: "Nearsightedness without glasses", from: "None", to: "Strong",
    say: (v) => (v < 12 ? "No blur" : v < 40 ? "Mild: signs are hard to read" : v < 72 ? "Moderate: faces are hard to place" : "Strong: only shapes are left"),
  },
  "glaucoma-eye-disease": {
    photo: "day", alt: DAY, fx: "edge", title: "Side vision goes first, quietly",
    body: "Your brain fills in what is missing, so it rarely looks like a black ring. Things at the side just aren’t there until you turn your head.",
    label: "Side vision lost", from: "None", to: "Late",
    say: (v) => (v < 12 ? "Full side vision" : v < 55 ? "The edges go vague" : "Only the middle is left"),
  },
  "dry-eye-treatment": {
    photo: "night", alt: NIGHT, fx: "blink", title: "Count the seconds since your last blink",
    body: "Tears are the front surface of your eye. When they break up too soon, sight smears until you blink again.",
    label: "Seconds since a blink", from: "Just blinked", to: "10 seconds",
    say: (v) => `${Math.round(v / 10)} ${Math.round(v / 10) === 1 ? "second" : "seconds"}. ${v < 35 ? "Still clear" : v < 70 ? "The tears are breaking up" : "Smeared until you blink"}`,
  },
  "urgent-eye-care": {
    photo: "day", alt: DAY, fx: "curtain", title: "If you see this, call now",
    body: "New floaters, flashes, or a shadow coming in from one side can mean the retina is pulling away. It doesn’t hurt. It can’t wait for a regular visit.",
    label: "Shadow moving across", from: "Floaters", to: "A shadow",
    say: (v) => (v < 20 ? "New floaters" : v < 60 ? "A shadow at the side" : "The shadow is reaching the middle"),
  },
  "lenses-coatings": {
    photo: "night", alt: NIGHT, fx: "glare", title: "Why we suggest a coating for night drivers",
    body: "Bare lenses bounce light between their own surfaces. An anti-reflective coating lets more of it through, so you see the street and less of the glare.",
    label: "Glare from the lens", from: "Coated", to: "Bare lens",
    say: (v) => (v < 20 ? "With the coating" : v < 60 ? "Some glare" : "Bare lens, strong glare"),
  },
};

export default function SeeIt({ slug }: { slug: string }) {
  const s = SIGHTS[slug];
  const [v, setV] = useState(s?.fx === "lens" ? 10 : 60);
  if (!s) return null;
  const src = (w: number) => asset(`/images/sight/${s.photo}-${w}.webp`);
  const img = { src: src(640), srcSet: `${src(640)} 640w, ${src(1280)} 1280w`, sizes: "(min-width: 1024px) 700px, 100vw", width: 1280, height: 960, loading: "lazy" as const, decoding: "async" as const };
  return (
    <section aria-labelledby="see-it" className="bg-cv-ink text-white">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.35fr_1fr]">
        <div className={css.view} data-fx={s.fx} style={{ "--v": v / 100 } as CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...img} alt={s.alt} className={css.base} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...img} alt="" aria-hidden="true" className={css.fx} />
          {s.fx === "curtain" && (
            <svg aria-hidden="true" viewBox="0 0 400 300" className={css.floaters}>
              <path d="M150 90q14-12 22 2t18 4M230 150q-10 12 2 18t4 16M120 190q12 6 20-2M270 80q8 8 0 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="205" cy="118" r="3" /><circle cx="172" cy="172" r="2.4" /><circle cx="292" cy="132" r="2.6" />
            </svg>
          )}
        </div>
        <div className="flex flex-col justify-center px-4 pb-10 pt-6 sm:px-6 lg:px-12 lg:py-16">
          <h2 id="see-it" className="font-display text-3xl font-normal leading-tight sm:text-4xl">{s.title}</h2>
          <p className="order-last mt-5 text-base leading-relaxed text-white/85 lg:order-none lg:mt-4">{s.body}</p>
          <label htmlFor="sight" className="mt-4 block text-base font-semibold lg:mt-8">{s.label}</label>
          <input id="sight" type="range" min={0} max={100} step={1} value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={s.say(v)} className={css.range} />
          <div aria-hidden="true" className="flex justify-between text-sm text-white/80"><span>{s.from}</span><span>{s.to}</span></div>
          <p aria-hidden="true" className="mt-5 min-h-[3.5rem] font-display text-xl sm:min-h-0">{s.say(v)}</p>
          <p className="mt-5 text-sm text-white/75">An illustration, not an eye test. What people see varies.</p>
        </div>
      </div>
    </section>
  );
}
