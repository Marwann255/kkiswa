import { useWindowDimensions } from 'react-native';

/** Breakpoints for the Dolap landing design. */
export const MIN_TABLET = 768;

/**
 * Responsive helpers for the landing page. The design mock is a desktop
 * layout; these helpers let each section reflow (stack) below the tablet
 * breakpoint. Kept dependency-free so they work on web and native.
 */
export function useResponsive() {
  const { width } = useWindowDimensions();
  const isTabletOrDesktop = width >= MIN_TABLET;
  const isDesktop = width >= 1024;
  return { width, isTabletOrDesktop, isDesktop, isMobile: !isTabletOrDesktop };
}
