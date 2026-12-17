import { Link } from 'expo-router';
import { Image, Platform, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { useReveal, webClass } from '@/components/motion/motion';
import { Tokens } from '@/constants/dolap-tokens';
import { localBrands } from '@/constants/home-data';

import { CopyStyle } from './copy-style';
import { useResponsive } from './use-responsive';

/**
 * "Fresh from Local Brands" — a 4-up garment strip (design mock).
 * Cards are placeholders; each links to the catalog placeholder screen.
 *
 * NOTE: image URLs and prices are mock content — not a live catalog.
 */
export function LocalBrandsSection({
  style,
}: {
  style?: StyleProp<ViewStyle>;
}) {
  const { width } = useResponsive();
  const columns = width < 640 ? 2 : 4;
  const gap = Tokens.gutter.lg;
  // Deterministic card width: the band is capped at contentWidth with the
  // standard page gutters. (Computed numerically rather than `calc()` so it
  // works identically on web and native.)
  const bandInner = Math.min(width, Tokens.contentWidth) - Tokens.gutter.xl * 2;
  const cardWidth = Math.floor((bandInner - (columns - 1) * gap) / columns);
  const reveal = useReveal();
  const isWeb = Platform.OS === 'web';
  const gridClass = columns === 2 ? 'd-stagger d-grid-2' : 'd-stagger d-grid-4';

  return (
    <View
      ref={reveal}
      {...webClass('d-reveal')}
      style={[
        {
          width: '100%',
          maxWidth: Tokens.contentWidth,
          alignSelf: 'center',
          paddingHorizontal: Tokens.gutter.xl,
          paddingVertical: Tokens.gutter.xl,
          gap: Tokens.gutter.lg,
        },
        style,
      ]}>
      <View style={styles.headRow}>
        <Text style={[CopyStyle.headlineMd, { color: Tokens.color.onSurface }]}>
          {localBrands.title}
        </Text>
        <Link
          href={localBrands.viewAll.href as never}
          className="d-navlink d-press"
          style={[CopyStyle.labelLg, { color: Tokens.color.primary }]}>
          {localBrands.viewAll.label}
        </Link>
      </View>

      <View
        {...webClass(isWeb ? gridClass : 'd-stagger')}
        style={[
          { flexDirection: 'row', flexWrap: 'wrap', gap: Tokens.gutter.lg },
          columns === 4 ? styles.grid4 : styles.grid2,
        ]}>
        {localBrands.items.map((item) => (
          <GarmentCard
            key={item.brand + item.name}
            item={item}
            width={isWeb ? undefined : cardWidth}
          />
        ))}
      </View>
    </View>
  );
}

function GarmentCard({
  item,
  width,
}: {
  item: { brand: string; name: string; price: string; image: string };
  width?: number;
}) {
  // Only Khatt Studio has a brand profile page (the mock's brand). The other
  // cards are placeholder brands and still go to the catalog placeholder.
  const href =
    item.brand === 'Khatt Studio'
      ? localBrands.khattBrandHref
      : localBrands.viewAll.href;

  return (
    <Link href={href as never} asChild>
      <Pressable
        {...webClass('d-card')}
        style={StyleSheet.flatten([styles.card, width ? { width } : { width: '100%' }])}
        accessibilityRole="link"
        accessibilityLabel={`${item.name} by ${item.brand}, ${item.price}${
          href === localBrands.khattBrandHref ? ', view brand page' : ', view catalog'
        }`}>
        <View {...webClass('d-img-zoom')} style={styles.cardImgShell}>
          <Image
            source={{ uri: item.image }}
            style={styles.cardImg}
            resizeMode="cover"
            accessibilityLabel={item.name}
          />
        </View>
        <View style={styles.cardMeta}>
          <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
            {item.brand}
          </Text>
          <Text style={[CopyStyle.titleSm, { color: Tokens.color.onSurface }]}>
            {item.name}
          </Text>
          <Text
            style={[
              CopyStyle.titleSm,
              { color: Tokens.color.primary, fontVariant: ['tabular-nums'] },
            ]}>
            {item.price}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  headRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Tokens.gutter.md,
  },
  grid4: { gap: Tokens.gutter.lg },
  grid2: { gap: Tokens.gutter.lg },
  card: {
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    borderRadius: Tokens.radius.xl,
    padding: Tokens.gutter.sm,
    flexDirection: 'column',
    gap: Tokens.gutter.sm,
  },
  cardImgShell: {
    aspectRatio: 3 / 4,
    borderRadius: Tokens.radius.lg,
    backgroundColor: Tokens.color.surfaceContainer,
    overflow: 'hidden',
    width: '100%',
  },
  cardImg: { flex: 1, width: '100%' },
  cardMeta: {
    paddingHorizontal: Tokens.gutter.xs,
    paddingBottom: Tokens.gutter.xs,
    gap: Tokens.gutter.xs,
  },
});
