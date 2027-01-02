@AGENTS.md
# CLEAR VISION OPTOMETRY — SYSTEM CONSTITUTION

## 1. BRAND IDENTITY & AESTHETIC ARCHITECTURE
- **Design System:** Swiss Medical Minimalism. High-contrast, hyper-clean, trustworthy, and accessible.
- **Color Palette (Native Tailwind v4 @theme):**
  - Background: `#FAFAFA` (Pure Medical White)
  - Surface/Cards: `#FFFFFF`
  - Primary Ink: `#111827` (Deep Slate/Charcoal)
  - Accent/Interactive: `#0284C7` (Clinical Precision Blue)
- **Typography:** Clean geometric sans-serif for primary reading; strict monospaced typography for optical frame dimensions (e.g., `51▢19-140`).
- **Layout Rules:** Rely on ample negative space. No decorative floating shapes or generic AI gradients. Use crisp 1px borders (`#E5E7EB`).

## 2. CORE OPERATIONAL MODULES
- **Appointment Booking Engine:** Must feature a clear multi-step triage flow (Reason for Visit -> Select Doctor -> Date/Time Slot -> Patient Demographics).
- **Vision Insurance Lookup:** An interactive search matrix allowing users to filter by major providers (VSP, EyeMed, Davis Vision, Spectra) to immediately verify coverage benefits.
- **Eyewear Shop (200+ Frame Catalog):** 
  - Must use an indexed database structure (`src/data/frames.ts`) capable of easily scaling to 200+ items.
  - Filter state requirements: Frame Shape (Round, Square, Aviator), Material (Acetate, Titanium), Bridge Width, and Face Fit.
  - Virtual Try-On placeholder UI (clean webcam request modal or frame overlay preview).

## 3. TECHNICAL & LOCAL SEO DOMINANCE
- **Structured Data:** Inject complete `MedicalBusiness` and `Optician` JSON-LD schema into the root layout, explicitly defining clinic hours, geo-coordinates, optometrist NPI numbers, and accepted insurance networks.
- **Accessibility:** Strict WCAG 2.1 AA compliance. High contrast ratios are mandatory for visually impaired visitors seeking eye care.

## The opening video

`src/components/scenes/OpeningVideo.tsx` plays `public/video/opening.mp4` (and `opening-p.mp4`, an upright cut for phones) behind the home page heading. The first frame is a plain picture (`opening.avif`), so the page is complete without the video. It loads after the page, pauses off screen, has a pause button, and never loads with reduced motion or data saver. Layout is in `opening.css` beside it. The scroll scene sits right below in a `.follow` wrapper that fades it in.

## Forms, chat and security

Asked for by Alec on January 1, 2027. These replace anything older in this file about FormSubmit or other form services.

- Every form ends in `sayThanks()` (`src/components/ThankYou.tsx`): a window that says "Thank you" and how to reach Alec. Nothing is sent or saved, and no form has an `action`.
- The chat opens from a plain text link on a tab at the bottom right, and from "Ask a question" in the footer (`data-ask`). `useAskTab.ts` keeps the tab on top of the phone bar (`data-action-bar`) and hides it while the footer link is on screen.
- `scripts/secure.mjs` runs after every build. It gives each page its own Content-Security-Policy and writes `out/_headers`. Inline event handlers and scripts from other sites will not run. Keep `npm audit` at 0.
- Accessibility target: WCAG 2.2 AA. Windows over the page use a native `<dialog>` or `useModal`.
