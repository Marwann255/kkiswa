import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { webClass } from '@/components/motion/motion';
import { CopyStyle } from '@/components/home/copy-style';
import { Tokens } from '@/constants/dolap-tokens';
import { brandList, type Brand } from '@/constants/brand-data';

import { BrandLogo } from './brand-logo';

/**
 * "Shop by brand" switcher for the Explore screen: a horizontally scrolling
 * row of brand logo chips (monogram circle + brand name). Selecting a chip
 * switches which brand's garments the category sections below show.
 *
 * The first chip, "View all", is not a brand — it links to the brands
 * listing (`/brands`, the switcher's "all brands" page).
 *
 * Brand logos/accents are mock placeholders (see `brand-data.ts`) — real
 * brand marks need licensing (AGENTS.md rule 13, D3).
 */
export function ExploreBrandSwitcher({
  activeSlug,
  onSelect,
  style,
}: {
  /** Slug of the brand the explore screen is currently showing. */
  activeSlug: string;
  /** Select a brand chip. (Not called for the "View all" chip — that navigates.) */
  onSelect: (slug: string) => void;
  style?: StyleProp<ViewStyle>;
}) {
  const brands = brandList();

  return (
    <View style={[styles.row, style]}>
      <Text
        style={[CopyStyle.headlineMd, { color: Tokens.color.onSurface }]}
        accessibilityRole="header"
        accessibilityLabel="Shop by brand">
        Shop by brand
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
        accessibilityLabel="Brand switcher">
        {/* "View all" — the switcher's all-brands option; navigates to the
            brands listing page rather than filtering in place. */}
        <BrandChip
          brand={BRAND_ALL}
          selected={false}
          onPress={() => undefined}
          isLink
          href="/brands"
        />
        {brands.map((brand) => (
          <BrandChip
            key={brand.slug}
            brand={brand}
            selected={brand.slug === activeSlug}
            onPress={() => onSelect(brand.slug)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const BRAND_ALL: Brand = {
  slug: 'all',
  name: 'View all',
  nameAr: '',
  monogram: '★',
  accent: Tokens.color.primary,
  verified: false,
  description: '',
  bannerImage: '',
  bannerImageAlt: '',
  stats: { pieces: 0, tryOns: 0, rating: '0' },
  categories: [{ key: 'all', label: 'All' }],
  items: [],
};

function BrandChip({
  brand,
  selected,
  onPress,
  isLink,
  href,
}: {
  brand: Brand;
  selected: boolean;
  onPress: () => void;
  isLink?: boolean;
  href?: string;
}) {
  const chip = (
    <>
      <BrandLogo brand={brand} size={40} />
      <Text
        numberOfLines={1}
        style={[
          CopyStyle.labelLg,
          { color: selected ? Tokens.color.onPrimaryContainer : Tokens.color.onSurface },
        ]}>
        {brand.name}
      </Text>
    </>
  );
  const chipStyle = [
    styles.chip,
    selected ? styles.chipSelected : styles.chipIdle,
  ];
  const chipA11y = {
    accessibilityRole: 'button' as const,
    accessibilityState: { selected },
    accessibilityLabel: `${brand.name}${selected ? ', selected' : ''}`,
    accessibilityHint: isLink
      ? 'Opens the all-brands page'
      : 'Shows this brand pieces in each category',
  };

  if (isLink && href) {
    return (
      <Link href={href as never} asChild>
        <Pressable {...webClass('d-btn')} style={StyleSheet.flatten(chipStyle)} {...chipA11y}>
          {chip}
        </Pressable>
      </Link>
    );
  }
  return (
    <Pressable {...webClass('d-btn')} style={chipStyle} onPress={onPress} {...chipA11y}>
      {chip}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: Tokens.gutter.md,
  },
  chips: {
    gap: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.xs,
    flexShrink: 0,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.sm,
    borderRadius: Tokens.radius.full,
    paddingHorizontal: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.sm / 2,
  },
  chipSelected: {
    backgroundColor: Tokens.color.primaryContainer,
    borderWidth: 1,
    borderColor: Tokens.color.primary,
  },
  chipIdle: {
    backgroundColor: Tokens.color.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
});
