"use client";

import { useCallback, useRef, useState } from "react";
import { useScrollVar } from "@/lib/useScrollVar";
import css from "./Refraction.module.css";

const ROWS = ["E", "FP", "TOZ", "LPED", "PECFD", "EDFCZP"];

const STAGES = [
  { title: "No lens yet", body: "This is roughly what a strong prescription feels like without glasses." },
  { title: "First lens: focus", body: "It moves the image onto the back of your eye, for near or far sight." },
  { title: "Second lens: astigmatism", body: "It evens out an eye that is sharper in one direction than the other." },
  { title: "“Better one, or better two?”", body: "Small swaps until the bottom rows come in. This is the part we don’t rush." },
];

function Chart({ className }: { className: string }) {
  return (
    <div className={`${css.chart} ${className}`}>
      {ROWS.map((r) => (
        <p key={r}>{r.split("").join(" ")}</p>
      ))}
    </div>
  );
}

/** An exam lane in CSS 3D: lenses swing in front of an eye chart as you scroll, and it sharpens. */
export default function Refraction() {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const onProgress = useCallback((p: number) => setStage(p < 0.2 ? 0 : p < 0.48 ? 1 : p < 0.74 ? 2 : 3), []);
  useScrollVar(track, scene, "pinned", onProgress);

  return (
    <div ref={track} className={css.track}>
      <div ref={scene} className={css.scene} data-stage={stage}>
        <div className={css.view} aria-hidden="true">
          <div className={css.world}>
            <div className={css.floor} />
            <div className={css.wall}>
              <Chart className={css.b0} />
              <div className={css.aperture}>
                <Chart className={css.b1} />
                <Chart className={css.b2} />
                <Chart className={css.b3} />
              </div>
            </div>
            <div className={`${css.lens} ${css.l1}`}><i /><b>+1.25</b></div>
            <div className={`${css.lens} ${css.l2}`}><i /><b>-0.75</b></div>
            <div className={`${css.lens} ${css.l3}`}><i /><b>+0.25</b></div>
          </div>
        </div>
        <ol className={css.steps} aria-label="What the lenses do during an exam">
          {STAGES.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong> {s.body}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
