/**
 * Premium motion CSS & responsive web grid for the web-first build.
 *
 * Matches both `.d-*` class names AND `[data-d~="d-*"]` attributes emitted
 * by `webClass(...)` on React Native Web `<View>` / `<Pressable>` nodes.
 */
export const MOTION_CSS = `
:root {
  --d-primary: #973319;
  --d-primary-glow: rgba(151, 51, 25, 0.22);
  --d-surface: #fdf9f3;
  --d-surface-glass: rgba(253, 249, 243, 0.86);
  --d-outline: #8b716b;
  --d-outline-variant: #dec0b9;
  --d-shadow-sm: 0 1px 3px rgba(28, 28, 24, 0.05);
  --d-shadow-md: 0 10px 24px -8px rgba(28, 28, 24, 0.12);
  --d-shadow-lg: 0 24px 48px -14px rgba(151, 51, 25, 0.16), 0 10px 20px -10px rgba(28, 28, 24, 0.10);
  --d-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --d-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* ---- Page-level polish -------------------------------------------------- */
html {
  scroll-behavior: smooth;
  background: var(--d-surface);
}
* {
  box-sizing: border-box;
}
::selection {
  background: var(--d-primary);
  color: #fff;
}
a:focus-visible,
[role='button']:focus-visible,
[tabindex]:focus-visible {
  outline: 2px solid var(--d-primary);
  outline-offset: 2px;
}

/* ---- Glassmorphic sticky header ----------------------------------------- */
.d-header,
[data-d~="d-header"] {
  position: sticky;
  top: 0;
  background: var(--d-surface-glass) !important;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 1px 0 rgba(222, 192, 185, 0.55), 0 8px 24px -16px rgba(28, 28, 24, 0.08);
  transition: box-shadow 0.3s ease, background-color 0.3s ease;
}

/* ---- Entrance: editorial rise + stagger --------------------------------- */
.d-reveal.is-in,
[data-d~="d-reveal"].is-in {
  animation: d-reveal-rise 0.72s var(--d-ease-out) both;
}
.d-reveal.is-in .d-stagger > *,
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > * {
  animation: d-reveal-rise 0.62s var(--d-ease-out) backwards;
}
.d-reveal.is-in .d-stagger > *:nth-child(1),
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *:nth-child(1) { animation-delay: 0.02s; }
.d-reveal.is-in .d-stagger > *:nth-child(2),
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *:nth-child(2) { animation-delay: 0.09s; }
.d-reveal.is-in .d-stagger > *:nth-child(3),
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *:nth-child(3) { animation-delay: 0.16s; }
.d-reveal.is-in .d-stagger > *:nth-child(4),
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *:nth-child(4) { animation-delay: 0.23s; }
.d-reveal.is-in .d-stagger > *:nth-child(5),
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *:nth-child(5) { animation-delay: 0.30s; }
.d-reveal.is-in .d-stagger > *:nth-child(6),
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *:nth-child(6) { animation-delay: 0.37s; }
.d-reveal.is-in .d-stagger > *:nth-child(n + 7),
[data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *:nth-child(n + 7) { animation-delay: 0.44s; }

@keyframes d-reveal-rise {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.985);
    filter: blur(3px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: blur(0);
  }
}

/* ---- Hero ambient float ------------------------------------------------- */
.d-float,
[data-d~="d-float"] {
  animation: d-ambient-float 6.5s ease-in-out infinite;
}
.d-float-delayed,
[data-d~="d-float-delayed"] {
  animation: d-ambient-float 7.5s ease-in-out 1.2s infinite;
}
@keyframes d-ambient-float {
  0%, 100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -7px;
  }
}

/* ---- Cards: silky lift, warm shadow, photo zoom & diagonal sheen -------- */
.d-card,
[data-d~="d-card"] {
  position: relative;
  box-shadow: var(--d-shadow-sm);
  transition:
    translate 0.38s var(--d-ease-out),
    box-shadow 0.38s var(--d-ease-out),
    border-color 0.28s ease;
  cursor: pointer;
}
.d-card:hover,
[data-d~="d-card"]:hover {
  translate: 0 -6px;
  box-shadow: var(--d-shadow-lg);
  border-color: rgba(151, 51, 25, 0.38) !important;
}
.d-card:active,
[data-d~="d-card"]:active {
  translate: 0 -2px;
  box-shadow: var(--d-shadow-md);
}

.d-img-zoom,
[data-d~="d-img-zoom"] {
  position: relative;
  overflow: hidden;
}
.d-img-zoom img,
[data-d~="d-img-zoom"] img {
  transition: transform 0.95s var(--d-ease-out);
  will-change: transform;
}
.d-card:hover .d-img-zoom img,
.d-img-zoom:hover img,
[data-d~="d-card"]:hover [data-d~="d-img-zoom"] img,
[data-d~="d-img-zoom"]:hover img {
  transform: scale(1.06);
}

/* Subtle glossy light sweep across media on hover */
.d-img-zoom::after,
[data-d~="d-img-zoom"]::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 20%,
    rgba(255, 255, 255, 0.22) 48%,
    rgba(255, 255, 255, 0.04) 55%,
    transparent 75%
  );
  transform: translateX(-130%);
  transition: transform 0.85s var(--d-ease-out);
}
.d-card:hover .d-img-zoom::after,
.d-img-zoom:hover::after,
[data-d~="d-card"]:hover [data-d~="d-img-zoom"]::after,
[data-d~="d-img-zoom"]:hover::after {
  transform: translateX(130%);
}

/* ---- Buttons & chips: springy press physics + glow ---------------------- */
.d-btn,
[data-d~="d-btn"] {
  transition:
    translate 0.26s var(--d-ease-out),
    scale 0.24s var(--d-ease-spring),
    box-shadow 0.26s var(--d-ease-out),
    background-color 0.2s ease,
    border-color 0.2s ease,
    filter 0.2s ease;
  cursor: pointer;
}
.d-btn:hover,
[data-d~="d-btn"]:hover {
  translate: 0 -2px;
  box-shadow: var(--d-shadow-md);
}
.d-btn-primary:hover,
[data-d~="d-btn-primary"]:hover {
  box-shadow: 0 12px 26px -8px var(--d-primary-glow), var(--d-shadow-md);
  filter: brightness(1.04);
}
.d-btn:active,
[data-d~="d-btn"]:active {
  translate: 0 0;
  scale: 0.965;
  box-shadow: var(--d-shadow-sm);
}

/* ---- Generic press nudge for header/tap targets ------------------------- */
.d-press,
[data-d~="d-press"] {
  transition:
    scale 0.22s var(--d-ease-spring),
    opacity 0.18s ease,
    background-color 0.2s ease;
  cursor: pointer;
}
.d-press:hover,
[data-d~="d-press"]:hover {
  opacity: 0.88;
}
.d-press:active,
[data-d~="d-press"]:active {
  scale: 0.95;
  opacity: 0.78;
}

/* ---- Nav links: growing underline --------------------------------------- */
.d-navlink {
  position: relative;
  transition: color 0.2s ease;
}
.d-navlink::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  bottom: -4px;
  height: 2px;
  border-radius: 2px;
  background: var(--d-primary);
  opacity: 0;
  transform: scaleX(0);
  transform-origin: center;
  transition:
    opacity 0.22s ease,
    transform 0.34s var(--d-ease-out);
}
.d-navlink:hover {
  color: var(--d-primary) !important;
}
.d-navlink:hover::after,
.d-navlink:focus-visible::after {
  opacity: 1;
  transform: scaleX(1);
}

/* ---- Dropdown / mobile menu entrance ------------------------------------ */
.d-dropdown,
[data-d~="d-dropdown"] {
  animation: d-dropdown-in 0.26s var(--d-ease-out) both;
  transform-origin: top center;
}
@keyframes d-dropdown-in {
  from {
    opacity: 0;
    transform: translateY(-8px) scaleY(0.96);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* ---- Try-On scanning shimmer & progress pulse --------------------------- */
.d-shimmer,
[data-d~="d-shimmer"] {
  position: relative;
  overflow: hidden;
}
.d-shimmer::after,
[data-d~="d-shimmer"]::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.35) 50%,
    transparent 100%
  );
  animation: d-shimmer-slide 1.4s ease-in-out infinite;
}
@keyframes d-shimmer-slide {
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
}

.d-pulse-badge,
[data-d~="d-pulse-badge"] {
  animation: d-pulse-soft 2.6s ease-in-out infinite;
}
@keyframes d-pulse-soft {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(43, 104, 90, 0.18);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(43, 104, 90, 0);
  }
}

/* ---- Responsive CSS Grid for catalog/category cards --------------------- */
.d-grid-2,
.d-grid-3,
.d-grid-4,
[data-d~="d-grid-2"],
[data-d~="d-grid-3"],
[data-d~="d-grid-4"] {
  display: grid !important;
  gap: 16px !important;
  width: 100%;
}
.d-grid-2,
[data-d~="d-grid-2"] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.d-grid-3,
[data-d~="d-grid-3"] {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.d-grid-4,
[data-d~="d-grid-4"] {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
@media (max-width: 639px) {
  .d-grid-3,
  .d-grid-4,
  [data-d~="d-grid-3"],
  [data-d~="d-grid-4"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* ---- Reduced motion: everything static ---------------------------------- */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  .d-reveal.is-in,
  [data-d~="d-reveal"].is-in,
  .d-reveal.is-in .d-stagger > *,
  [data-d~="d-reveal"].is-in [data-d~="d-stagger"] > *,
  .d-float,
  [data-d~="d-float"],
  .d-float-delayed,
  [data-d~="d-float-delayed"],
  .d-dropdown,
  [data-d~="d-dropdown"],
  .d-shimmer::after,
  [data-d~="d-shimmer"]::after,
  .d-pulse-badge,
  [data-d~="d-pulse-badge"] {
    animation: none !important;
  }
  .d-card,
  [data-d~="d-card"],
  .d-btn,
  [data-d~="d-btn"],
  .d-press,
  [data-d~="d-press"],
  .d-img-zoom img,
  [data-d~="d-img-zoom"] img,
  .d-img-zoom::after,
  [data-d~="d-img-zoom"]::after,
  .d-navlink,
  .d-navlink::after {
    transition: none !important;
  }
  .d-card:hover,
  .d-card:active,
  [data-d~="d-card"]:hover,
  [data-d~="d-card"]:active {
    translate: none;
    box-shadow: var(--d-shadow-sm);
  }
  .d-card:hover .d-img-zoom img,
  .d-img-zoom:hover img,
  [data-d~="d-card"]:hover [data-d~="d-img-zoom"] img,
  [data-d~="d-img-zoom"]:hover img {
    transform: none;
  }
  .d-btn:hover,
  .d-btn:active,
  .d-press:active,
  [data-d~="d-btn"]:hover,
  [data-d~="d-btn"]:active,
  [data-d~="d-press"]:active {
    translate: none;
    scale: none;
    box-shadow: none;
    filter: none;
  }
}
`;
