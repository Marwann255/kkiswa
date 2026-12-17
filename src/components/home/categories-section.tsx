import { Link } from 'expo-router';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useReveal, webClass } from '@/components/motion/motion';
import { Tokens } from '@/constants/dolap-tokens';
import { categories } from '@/constants/home-data';

import { CopyStyle } from './copy-style';
import { useResponsive } from './use-responsive';

/**
 * "Shop by Category" — Tops / Bottoms / Knitwear / Shoes (added at the
 * owner's request, 2026-12-16).
 *
 * Cards are image tiles with a label chip over the photo. The catalog has
 * no category routes yet (Phase 2), so every card links to the `/explore`
 * placeholder; per-card `href` in `home-data.ts` means a future category
 * filter only needs a data change. Images are the mock's unlicensed
 * placeholder photos — the "Shoes" tile is a stand-in (see the data note).
 */
export function CategoriesSection({
  style,
}: {
  style?: StyleProp<ViewStyle>;
}) {
  const { width } = useResponsive();
  const columns = width < 640 ? 2 : 4;
  const gap = Tokens.gutter.lg;
  // Deterministic card width, same approach as the local-brands strip.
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
          {categories.title}
        </Text>
        <Link
          href={categories.viewAll.href as never}
          className="d-navlink d-press"
          style={[CopyStyle.labelLg, { color: Tokens.color.primary }]}>
          {categories.viewAll.label}
        </Link>
      </View>

      <View
        {...webClass(isWeb ? gridClass : 'd-stagger')}
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: Tokens.gutter.lg,
        }}>
        {categories.items.map((item) => (
          <CategoryCard key={item.key} item={item} width={isWeb ? undefined : cardWidth} />
        ))}
      </View>
    </View>
  );
}

function CategoryCard({
  item,
  width,
}: {
  item: { label: string; href: string; image: string | ImageSourcePropType; imageAlt: string };
  width?: number;
}) {
  const source = typeof item.image === 'string' ? { uri: item.image } : item.image;

  return (
    <Link href={item.href as never} asChild>
      <Pressable
        {...webClass('d-card')}
        style={StyleSheet.flatten([styles.card, width ? { width } : { width: '100%' }])}
        accessibilityRole="link"
        accessibilityLabel={`${item.label}, view catalog`}>
        <View {...webClass('d-img-zoom')} style={styles.imgShell}>
          <Image
            source={source}
            style={styles.img}
            resizeMode="cover"
            accessibilityLabel={item.imageAlt}
          />
          <View style={styles.labelChip}>
            <Text style={[CopyStyle.labelLg, { color: Tokens.color.onSurface }]}>
              {item.label}
            </Text>
          </View>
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
  card: {
    borderRadius: Tokens.radius.xl,
    overflow: 'hidden',
  },
  imgShell: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: Tokens.color.surfaceContainer,
  },
  img: {
    flex: 1,
    width: '100%',
  },
  labelChip: {
    position: 'absolute',
    bottom: Tokens.gutter.md,
    marginHorizontal: Tokens.gutter.md,
    paddingHorizontal: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.xs,
    borderRadius: Tokens.radius.md,
    backgroundColor: Tokens.color.surface,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    alignSelf: 'flex-start',
  },
});
