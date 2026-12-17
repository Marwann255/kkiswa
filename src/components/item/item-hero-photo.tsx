import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CopyStyle } from '@/components/home/copy-style';
import { Tokens } from '@/constants/dolap-tokens';
import type { BrandItemDetail } from '@/constants/brand-data';

/**
 * Left column of the item-detail mock: the 4:5 hero photo with the fabric
 * badge (e.g. "100% Egyptian Cotton Linen") overlaid on the bottom-left.
 *
 * Image is the mock's placeholder design asset (see `brand-data.ts`).
 */
export function ItemHeroPhoto({
  image,
  imageAlt,
  detail,
  style,
}: {
  image: string;
  imageAlt: string;
  detail: BrandItemDetail;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[styles.shell, style]}
      accessibilityLabel={`Photos of this item`}>
      <Image
        source={{ uri: image }}
        style={styles.img}
        resizeMode="cover"
        accessibilityLabel={imageAlt}
      />
      <View style={styles.badge} accessibilityLabel={detail.fabricBadge}>
        <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurface }]}>
          {detail.fabricBadge}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    width: '100%',
    aspectRatio: 4 / 5,
    borderRadius: Tokens.radius.xl,
    backgroundColor: Tokens.color.surfaceContainer,
    overflow: 'hidden' as const,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  img: { flex: 1, width: '100%' },
  badge: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    paddingHorizontal: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.xs,
    borderRadius: Tokens.radius.full,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
});
