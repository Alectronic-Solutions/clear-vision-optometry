"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScrollVar } from "@/lib/useScrollVar";
import css from "./Refraction.module.css";
import { SceneFrames, type SceneHandle } from "./SceneFrames";

const SHOTS = 36;

const STAGES = [
  { title: "No lens yet", body: "This is roughly what a strong prescription feels like without glasses." },
  { title: "First lens: focus", body: "It moves the image onto the back of your eye, for near or far sight." },
  { title: "Second lens: astigmatism", body: "It evens out an eye that is sharper in one direction than the other." },
  { title: "“Better one, or better two?”", body: "Small swaps until the bottom rows come in. This is the part we don’t rush." },
];

/** The trial lenses swing in front of an eye chart as you scroll, and it sharpens. One rendered picture per step. */
export default function Refraction() {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const frames = useRef<SceneHandle>(null);
  const onProgress = useCallback((p: number) => {
    setStage(p < 0.2 ? 0 : p < 0.48 ? 1 : p < 0.74 ? 2 : 3);
    frames.current?.to(p * (SHOTS - 1));
  }, []);
  // Standing still, show the finished picture: every lens in and the chart sharp.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) frames.current?.to(SHOTS - 1, true);
  }, []);
  useScrollVar(track, scene, "pinned", onProgress);

  return (
    <div ref={track} className={css.track}>
      <div ref={scene} className={css.scene} data-stage={stage}>
        <div className={css.view}>
          <SceneFrames handle={frames} dir="lenses" count={SHOTS} width={1240} height={1240} className={css.model} />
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
