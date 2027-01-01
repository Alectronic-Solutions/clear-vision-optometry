"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Path } from "@/lib/photo-gl";
import { useScrollVar } from "@/lib/useScrollVar";
import { PhotoScene, type PhotoHandle } from "./PhotoScene";
import css from "./Refraction.module.css";

const STAGES = [
  { from: 0, title: "No lens yet", body: "This is roughly what a strong prescription feels like without glasses." },
  { from: 0.22, title: "First lens: focus", body: "It moves the image onto the back of your eye, for near or far sight." },
  { from: 0.48, title: "Second lens: astigmatism", body: "It evens out an eye that is sharper in one direction than the other." },
  { from: 0.74, title: "“Better one, or better two?”", body: "Small swaps until the bottom rows come in. This is the part we don’t rush." },
];
const ROWS = ["E", "F P", "T O Z", "L P E D", "P E C F D"];

// A slow push toward the lenses in each photo.
const camera: Path = (i, p) => (i === 0 ? { z: 0.35 * p, zoom: 1 + 0.25 * p } : { z: 0.25 * p, zoom: 1.02 + 0.05 * p });

/** Real exam equipment, one photo per step, with the eye chart coming into focus beside it as you scroll. */
export default function Refraction() {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const photos = useRef<PhotoHandle>(null);
  const [stage, setStage] = useState(0);
  const onProgress = useCallback((p: number) => {
    const s = Math.max(0, STAGES.findLastIndex((x) => p >= x.from));
    const end = STAGES[s + 1]?.from ?? 1;
    setStage(s);
    photos.current?.to(s, (p - STAGES[s].from) / (end - STAGES[s].from));
  }, []);
  // Standing still, show the finished exam with the chart sharp.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    photos.current?.to(3, 0.3, true);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the motion setting is only known in the browser
    setStage(3);
  }, []);
  useScrollVar(track, scene, "pinned", onProgress);

  return (
    <div ref={track} className={css.track}>
      <div ref={scene} className={css.scene} data-stage={stage}>
        <div className={css.view} aria-hidden="true">
          <PhotoScene lazy handle={photos} dir="exam" count={4} width={1300} height={1200} path={camera} phone="(max-width: 767px)" className={css.photo} />
          <div className={css.chart}>
            {[0, 1, 2, 3].map((n) => (
              <div key={n} className={css.sight}>
                {ROWS.map((r) => <span key={r}>{r}</span>)}
              </div>
            ))}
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
