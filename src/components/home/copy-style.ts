import type { TextStyle } from 'react-native';

import { Type } from '@/constants/dolap-tokens';

const DISPLAY_FONT = 'Sora, sans-serif';
const BODY_FONT = 'Instrument Sans, sans-serif';

function base(fontSize: number, lineHeight: number, letter?: number, weight?: string): TextStyle {
  return {
    fontSize,
    lineHeight,
    letterSpacing: letter,
    fontWeight: (weight ?? '400') as TextStyle['fontWeight'],
  };
}

/**
 * Typography scale from the Dolap design mock (see `dolap-tokens.ts`).
 * `displayLg` reflows down below the tablet breakpoint.
 */
export const CopyStyle = {
  displayLg: (mobile: boolean): TextStyle =>
    mobile
      ? { ...base(Type.displayLg.mobile.fontSize, Type.displayLg.mobile.lineHeight, Type.displayLg.mobile.letterSpacing, Type.displayLg.mobile.fontWeight), fontFamily: DISPLAY_FONT }
      : { ...base(Type.displayLg.desktop.fontSize, Type.displayLg.desktop.lineHeight, Type.displayLg.desktop.letterSpacing, Type.displayLg.desktop.fontWeight), fontFamily: DISPLAY_FONT },
  headlineLg: { ...base(Type.headlineLg.fontSize, Type.headlineLg.lineHeight, Type.headlineLg.letterSpacing, Type.headlineLg.fontWeight), fontFamily: DISPLAY_FONT },
  headlineMd: { ...base(Type.headlineMd.fontSize, Type.headlineMd.lineHeight, Type.headlineMd.letterSpacing, Type.headlineMd.fontWeight), fontFamily: DISPLAY_FONT },
  titleMd: { ...base(Type.titleMd.fontSize, Type.titleMd.lineHeight, undefined, Type.titleMd.fontWeight), fontFamily: DISPLAY_FONT },
  titleSm: { ...base(Type.titleSm.fontSize, Type.titleSm.lineHeight, undefined, Type.titleSm.fontWeight), fontFamily: DISPLAY_FONT },
  bodyLg: { ...base(Type.bodyLg.fontSize, Type.bodyLg.lineHeight, undefined, Type.bodyLg.fontWeight), fontFamily: BODY_FONT },
  bodyMd: { ...base(Type.bodyMd.fontSize, Type.bodyMd.lineHeight, undefined, Type.bodyMd.fontWeight), fontFamily: BODY_FONT },
  bodySm: { ...base(Type.bodySm.fontSize, Type.bodySm.lineHeight, Type.bodySm.letterSpacing, Type.bodySm.fontWeight), fontFamily: BODY_FONT },
  labelLg: { ...base(Type.labelLg.fontSize, Type.labelLg.lineHeight, Type.labelLg.letterSpacing, Type.labelLg.fontWeight), fontFamily: BODY_FONT },
  labelMd: { ...base(Type.labelMd.fontSize, Type.labelMd.lineHeight, Type.labelMd.letterSpacing, Type.labelMd.fontWeight), fontFamily: BODY_FONT },
  labelSm: { ...base(Type.labelSm.fontSize, Type.labelSm.lineHeight, Type.labelSm.letterSpacing, Type.labelSm.fontWeight), fontFamily: BODY_FONT },
} as const;
