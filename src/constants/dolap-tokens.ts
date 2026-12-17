/**
 * "Dolap" design tokens, ported from the approved landing-page mock.
 *
 * Light theme only for now — dark mode values exist in the mock and can be
 * wired in later via useColorScheme when the full design system lands (see
 * AGENTS.md, Phase 1 design-tokens work). Do not rename these without an ADR;
 * they are the canonical names for the first real screens.
 */

export const Tokens = {
  color: {
    primary: '#973319',
    onPrimary: '#FFFFFF',
    primaryContainer: '#B84A2E',
    onPrimaryContainer: '#FFECE8',
    secondary: '#2B685A',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#AEECD9',
    onSecondaryContainer: '#306D5E',
    tertiary: '#005E6E',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#00788D',
    onTertiaryContainer: '#D8F6FF',
    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#93000A',
    background: '#FDF9F3',
    onBackground: '#1C1C18',
    surface: '#FDF9F3',
    surfaceDim: '#DDDAD4',
    surfaceBright: '#FDF9F3',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#F7F3ED',
    surfaceContainer: '#F1EDE7',
    surfaceContainerHigh: '#EBE8E2',
    surfaceContainerHighest: '#E6E2DC',
    onSurface: '#1C1C18',
    surfaceVariant: '#FBDCD4',
    onSurfaceVariant: '#57423D',
    outline: '#8B716B',
    outlineVariant: '#DEC0B9',
    inverseSurface: '#31302D',
    inverseOnSurface: '#F4F0EA',
    inversePrimary: '#FFB4A2',
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 9999,
  },
  /** 12-column grid gutters and section rhythm from the mock. */
  gutter: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    section: 24,
    pageMargin: 16,
  },
  font: {
    display: 'Sora',
    body: 'Instrument Sans',
  },
  /** Max width of the centered content column (desktop cap from the mock). */
  contentWidth: 1280,
} as const;

export type TokenColor = keyof typeof Tokens.color;

/**
 * Type-safe typography scale ported from the mock's Tailwind config.
 * `mobile` variants scale the display size down for narrow viewports.
 */
export const Type = {
  displayLg: { mobile: { fontSize: 28, lineHeight: 34, letterSpacing: -0.25, fontWeight: '700' }, desktop: { fontSize: 36, lineHeight: 42, letterSpacing: -0.5, fontWeight: '700' } },
  headlineLg: { fontSize: 24, lineHeight: 30, letterSpacing: -0.2, fontWeight: '600' },
  headlineMd: { fontSize: 20, lineHeight: 26, letterSpacing: -0.1, fontWeight: '600' },
  titleMd: { fontSize: 16, lineHeight: 22, fontWeight: '600' },
  titleSm: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  bodyLg: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  bodyMd: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  bodySm: { fontSize: 12, lineHeight: 16, letterSpacing: 0.1, fontWeight: '400' },
  labelLg: { fontSize: 14, lineHeight: 20, letterSpacing: 0.1, fontWeight: '600' },
  labelMd: { fontSize: 12, lineHeight: 16, letterSpacing: 0.2, fontWeight: '600' },
  labelSm: { fontSize: 11, lineHeight: 14, letterSpacing: 0.3, fontWeight: '600' },
} as const;
