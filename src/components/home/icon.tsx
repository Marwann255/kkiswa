import { SymbolView } from 'expo-symbols';
import { Platform, Text, type ColorValue, type TextStyle, type ViewProps } from 'react-native';

import { Tokens } from '@/constants/dolap-tokens';

type DIconProps = ViewProps & {
  /** Material Symbols name (android/web) or SF Symbol name (ios), e.g. `storefront`. */
  name: string;
  size?: number;
  tint?: ColorValue;
  filled?: boolean;
};

/**
 * Cross-platform icon helper.
 *
 * - On web: renders `Material Symbols Outlined` (loaded in `+html.tsx` with
 *   `wght,FILL@100..700,0..1`) directly via `<Text>`, so icons appear
 *   immediately with full `FILL` axis support and zero empty-box fallback.
 * - On native: delegates to `expo-symbols`' `SymbolView` with the required
 *   platform object `{ ios, android, web }`.
 */
export function DIcon({
  name,
  size = 24,
  tint = Tokens.color.onSurface,
  filled = false,
  style,
  accessibilityLabel,
  ...rest
}: DIconProps) {
  if (Platform.OS === 'web') {
    const webStyle: TextStyle & Record<string, unknown> = {
      fontFamily: 'Material Symbols Outlined',
      fontSize: size,
      lineHeight: size,
      width: size,
      height: size,
      color: tint,
      textAlign: 'center',
      userSelect: 'none',
      fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 500, 'GRAD' 0, 'opsz' ${size}`,
    };

    return (
      <Text
        aria-hidden={!accessibilityLabel}
        accessibilityLabel={accessibilityLabel}
        style={[webStyle, style as TextStyle]}
        {...(rest as Record<string, unknown>)}>
        {name}
      </Text>
    );
  }

  return (
    <SymbolView
      name={{ ios: name, android: name, web: name } as never}
      size={size}
      tintColor={tint}
      style={style}
      accessibilityLabel={accessibilityLabel}
      {...rest}
    />
  );
}
