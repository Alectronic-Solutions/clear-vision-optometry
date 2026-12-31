"use client";

import { useRef } from "react";
import { useScrollVar } from "@/lib/useScrollVar";
import css from "./EyeLayers.module.css";

export type EyePart = "tears" | "cornea" | "iris" | "lens" | "retina" | "nerve";

const PARTS: { id: EyePart; name: string; note: string }[] = [
  { id: "tears", name: "Tear film", note: "A thin layer that keeps the surface smooth and comfortable." },
  { id: "cornea", name: "Cornea", note: "The clear front window. Contact lenses rest here." },
  { id: "iris", name: "Iris and pupil", note: "Opens and closes to control the light coming in." },
  { id: "lens", name: "Lens", note: "Changes shape to focus near and far." },
  { id: "retina", name: "Retina", note: "The light-sensitive layer at the back." },
  { id: "nerve", name: "Optic nerve", note: "Carries the picture to your brain." },
];

/** The eye pulled apart front to back. The parts this visit looks at are picked out in teal. */
export default function EyeLayers({ focus, title }: { focus: EyePart[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  useScrollVar(track, scene, "passing");
  return (
    <div ref={track} className={css.wrap}>
      <div ref={scene} className={css.view} aria-hidden="true">
        <div className={css.world}>
          {PARTS.map((p, i) => (
            <div key={p.id} className={css.disc} data-part={p.id} data-on={focus.includes(p.id) || undefined} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
      </div>
      <div>
        <h2 className="font-display text-3xl font-normal text-cv-ink mb-5">{title}</h2>
        <ul className={css.list}>
          {PARTS.filter((p) => focus.includes(p.id)).map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> {p.note}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-cv-ink-muted">Drawing not to scale. Front of the eye is on the left.</p>
      </div>
    </div>
  );
}
