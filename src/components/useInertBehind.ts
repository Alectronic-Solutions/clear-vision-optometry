import { useEffect, useRef } from 'react';

const SKIP = /^(SCRIPT|STYLE|LINK|TEMPLATE|DIALOG|NOSCRIPT)$/;

/*
  While a full screen menu is open, everything behind it is switched off: Tab, clicks and screen readers
  only reach the parts named in `keep` (the header with its close button, and the menu itself).
*/
export function useInertBehind(open: boolean, keep: () => (Element | null | undefined)[]) {
  const parts = useRef(keep);
  useEffect(() => {
    parts.current = keep;
  });

  useEffect(() => {
    if (!open) return;
    const kept = parts.current().filter((el): el is Element => !!el);
    if (!kept.length) return;
    const off: HTMLElement[] = [];
    const walk = (box: Element) => {
      for (const child of Array.from(box.children)) {
        if (!(child instanceof HTMLElement) || SKIP.test(child.tagName) || child.inert || kept.includes(child)) continue;
        if (kept.some((el) => child.contains(el))) {
          walk(child);
          continue;
        }
        child.inert = true;
        off.push(child);
      }
    };
    walk(document.body);
    return () => off.forEach((el) => (el.inert = false));
  }, [open]);
}
