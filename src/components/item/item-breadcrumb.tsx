import { Link, type Href } from 'expo-router';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CopyStyle } from '@/components/home/copy-style';
import { Tokens } from '@/constants/dolap-tokens';
import type { Brand, BrandItem } from '@/constants/brand-data';

/**
 * Breadcrumb from the item-detail mock: Explore / Brand / Item.
 * "Explore" and the brand link to their existing placeholder profile pages;
 * the item name is the current page (not a link).
 */
export function ItemBreadcrumb({
  brand,
  item,
  style,
}: {
  brand: Brand;
  item: BrandItem;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[styles.row, style]}
      accessibilityLabel={`Breadcrumb: Explore, ${brand.name}, ${item.cardName}`}>
      <Link
        href="/explore"
        style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
        Explore
      </Link>
      <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
        {' / '}
      </Text>
      <Link
        href={(`/brands/${brand.slug}`) as Href}
        style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
        {brand.name}
      </Link>
      <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
        {' / '}
      </Text>
      <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurface }]}>
        {item.cardName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Tokens.gutter.sm,
  },
});
