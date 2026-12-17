import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

/**
 * Motion hooks (scroll reveal, mouse parallax, reduced motion) and the
 * small `cls` helper. See `motion-css.ts` for the CSS they pair with.
 *
 * Every effect is web-only and reduced-motion-aware. On native they no-op
 * (web-first build per AGENTS.md D7), so importing them anywhere is safe
 * and the code stays reusable if native ever wants the same effects.
 */

/** Join class names; drops falsy parts. (RN-web renders `className` on divs.) */
export function cls(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Attach motion/layout hooks to RN-web `<View>` / `<Pressable>` elements.
 * RN-web strips `className` on View/Pressable in some builds, but always
 * emits `dataSet` as `data-d="..."` attributes in the DOM. Passing both
 * guarantees CSS selectors (`.d-foo, [data-d~="d-foo"]`) always match.
 */
export function webClass(classes: string): Record<string, unknown> {
  if (Platform.OS !== 'web' || !classes) return {};
  return { dataSet: { d: classes }, className: classes };
}

function isWebMotionEnabled(): boolean {
  return (
    Platform.OS === 'web' &&
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** True when the OS "reduce motion" setting is on. Live-updates on web. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(
    () =>
      typeof window !== 'undefined' &&
      !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

/**
 * Reveals its element on first scroll into the viewport.
 *
 * Usage:
 *   const root = useReveal();
 *   <View ref={root} className="d-reveal" {...}>
 *     <View className="d-stagger"><Card /> <Card /></View>
 *   </View>
 *
 * - Reduced motion / no IntersectionObserver / already on screen → marked
 *   in immediately (content never stays hidden).
 * - Reveals once, then detaches (the element stays visible on the way up).
 */
export function useReveal<T = any>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current as unknown as HTMLElement | null;
    if (!node || typeof node.classList === 'undefined') return;

    // Non-web and reduced-motion: content is always fully visible.
    if (!isWebMotionEnabled()) {
      node.classList.add('is-in');
      return;
    }

    // Already on screen? Show now (covers above-the-fold sections).
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) {
      node.classList.add('is-in');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-in');
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return ref;
}

/**
 * Smooth pointer parallax for "floating" hero visuals.
 *
 * Usage:
 *   const tilt = useParallax(8, 6);
 *   <View style={{ transform: \`translate3d(${tilt.x}px, ${tilt.y}px, 0)\` }} ... />
 *
 * The element drifts up to `strength` px opposite the cursor (normalized
 * -1..1 from the viewport center), lerped on rAF for a weighted, expensive
 * feel. No-op on native and under reduced motion.
 *
 * NOTE: driven by re-rendering (setValue ~60fps while the pointer moves
 * near the element). Only use on the hero (one element), not in lists.
 */
export function useParallax(strengthX = 8, strengthY = 6): { x: number; y: number } {
  const reduced = useReducedMotion();
  const [value, setValue] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web' || reduced) {
      setValue({ x: 0, y: 0 });
      return;
    }

    let running = true;

    const tick = () => {
      if (!running) return;
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;

      if (Math.abs(current.current.x) < 0.002 && Math.abs(current.current.y) < 0.002) {
        current.current = { x: 0, y: 0 };
        setValue({ x: 0, y: 0 });
        raf.current = null;
        return;
      }
      setValue({
        x: current.current.x * strengthX,
        y: current.current.y * strengthY,
      });
      raf.current = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
      if (raf.current == null) {
        raf.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      running = false;
      window.removeEventListener('mousemove', onMove);
      if (raf.current != null) cancelAnimationFrame(raf.current);
      raf.current = null;
    };
  }, [reduced, strengthX, strengthY]);

  return value;
}
