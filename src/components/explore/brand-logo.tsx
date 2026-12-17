import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CopyStyle } from '@/components/home/copy-style';
import type { Brand } from '@/constants/brand-data';

/**
 * Brand logo mark: the brand's monogram letter on a circle in the brand's
 * accent color (see `brand-data.ts`).
 *
 * Mock placeholder marks — real brand logos need licensing (AGENTS.md rule
 * 13, D3). The mock catalog has no per-brand logo images, so monograms are
 * the honest stand-in until licensed marks exist.
 */
export function BrandLogo({
  brand,
  size = 48,
  style,
}: {
  brand: Pick<Brand, 'monogram' | 'accent' | 'name'>;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        styles.mark,
        {
          backgroundColor: brand.accent,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        style,
      ]}
      accessibilityLabel={`${brand.name} logo`}>
      <Text
        style={{
          color: '#FFFFFF',
          fontSize: size * 0.42,
          fontFamily: CopyStyle.titleMd.fontFamily,
          fontWeight: CopyStyle.titleMd.fontWeight,
        }}>
        {brand.monogram}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
