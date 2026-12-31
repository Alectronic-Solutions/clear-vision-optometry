import type { Frame, FrameShape } from "@/data/optometry";
import css from "./FrameModel.module.css";

const HEIGHT: Record<FrameShape, number> = { round: 0.94, square: 0.8, rectangle: 0.62, aviator: 0.88, "cat-eye": 0.72, oval: 0.72 };

/** One lens outline inside a w by h box, in millimetres. `s` mirrors the right lens. */
function outline(shape: FrameShape, w: number, h: number) {
  const c = (x: number) => (x * w).toFixed(1);
  const d = (y: number) => (y * h).toFixed(1);
  switch (shape) {
    case "round":
    case "oval":
      return `M0 ${d(0.5)}A${c(0.5)} ${d(0.5)} 0 1 1 ${c(1)} ${d(0.5)}A${c(0.5)} ${d(0.5)} 0 1 1 0 ${d(0.5)}Z`;
    case "aviator":
      return `M${c(0.03)} ${d(0.2)}Q${c(0.08)} 0 ${c(0.4)} 0H${c(0.8)}Q${c(1)} 0 ${c(1)} ${d(0.22)}Q${c(0.98)} ${d(0.6)} ${c(0.74)} ${d(0.86)}Q${c(0.55)} ${d(1.06)} ${c(0.3)} ${d(0.95)}Q0 ${d(0.8)} ${c(0.03)} ${d(0.2)}Z`;
    case "cat-eye":
      return `M0 ${d(0.06)}Q${c(0.02)} 0 ${c(0.2)} ${d(0.05)}L${c(0.86)} ${d(0.12)}Q${c(1)} ${d(0.14)} ${c(0.98)} ${d(0.4)}Q${c(0.9)} ${d(1)} ${c(0.52)} ${d(1)}Q${c(0.12)} ${d(1)} ${c(0.05)} ${d(0.5)}Z`;
    default:
      return `M${c(0.14)} 0H${c(0.86)}Q${c(1)} 0 ${c(1)} ${d(0.2)}L${c(0.95)} ${d(0.78)}Q${c(0.92)} ${d(1)} ${c(0.74)} ${d(1)}H${c(0.26)}Q${c(0.08)} ${d(1)} ${c(0.05)} ${d(0.78)}L0 ${d(0.2)}Q0 0 ${c(0.14)} 0Z`;
  }
}

/** A frame drawn in 3D from its own printed measurements: lens, bridge and arm length. */
export default function FrameModel({ frame, turn }: { frame: Frame; turn: number }) {
  const { eyeSize: w, bridgeWidth: b, templeLength: t } = frame;
  const h = w * HEIGHT[frame.shape];
  const edge = 5;
  const W = w * 2 + b + edge * 2;
  const thick = frame.material === "acetate" ? 4.2 : frame.material === "mixed" ? 3 : 1.7;
  const d = outline(frame.shape, w, h);
  const light = /^#([c-f][0-9a-f]){3}$/i.test(frame.colorHex);
  const ink = light ? "#8f9aa5" : frame.colorHex;
  const glass = frame.type === "sun" ? "rgb(45 55 50 / 0.72)" : "rgb(150 200 220 / 0.2)";
  const vb = `-3 -6 ${W + 6} ${h + 12}`;
  const front = (
    <svg viewBox={vb} style={{ width: `calc(${W + 6} * var(--mm))` }}>
      <g transform={`translate(${edge + w} 0) scale(-1 1)`}><path d={d} fill={glass} stroke={ink} strokeWidth={thick} /></g>
      <g transform={`translate(${edge + w + b} 0)`}><path d={d} fill={glass} stroke={ink} strokeWidth={thick} /></g>
      <path d={`M${edge + w - 1} ${h * 0.3}Q${W / 2} ${h * 0.12} ${edge + w + b + 1} ${h * 0.3}`} fill="none" stroke={ink} strokeWidth={thick} />
      <path d={`M0 ${h * 0.2}H${edge + 2}M${W} ${h * 0.2}H${W - edge - 2}`} stroke={ink} strokeWidth={thick + 1} />
    </svg>
  );
  return (
    <div className={css.view} aria-hidden="true">
      <div className={css.world} style={{ transform: `rotateX(-12deg) rotateY(${turn}deg)`, "--w": W } as React.CSSProperties}>
        {[0, 1, 2].map((i) => (
          <div key={i} className={css.layer} style={{ transform: `translate(-50%, -50%) translateZ(${-i * 1.6}px)` }}>{front}</div>
        ))}
        {[-1, 1].map((side) => (
          <svg
            key={side}
            className={css.temple}
            viewBox={`0 -6 ${t} 40`}
            style={{ width: `calc(${t} * var(--mm))`, transform: `translate3d(calc(${(side * W) / 2} * var(--mm)), calc(${-h * 0.3 - 6} * var(--mm)), 0) rotateY(90deg)` }}
          >
            <path d={`M0 0H${t - 38}Q${t - 12} 2 ${t - 4} 28`} fill="none" stroke={ink} strokeWidth={thick + 1} strokeLinecap="round" />
          </svg>
        ))}
      </div>
    </div>
  );
}
