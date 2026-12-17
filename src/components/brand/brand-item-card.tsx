import { Link, type Href } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { webClass } from '@/components/motion/motion';
import { CopyStyle } from '@/components/home/copy-style';
import { DIcon } from '@/components/home/icon';
import { Tokens } from '@/constants/dolap-tokens';
import { itemHref, tryOnHref, type BrandItem } from '@/constants/brand-data';

/**
 * A garment card from the brand-profile mock: 3:4 image, optional
 * "Try-On" badge, a save (favorite) toggle, name and price.
 *
 * The save state is a device-local favorites cache (`use-saved-items`) —
 * no wardrobe backend yet (Phase 2), so it never syncs across devices.
 */
export function BrandItemCard({
  item,
  saved,
  onToggleSaved,
  width,
  style,
}: {
  item: BrandItem;
  saved: boolean;
  onToggleSaved: (name: string) => void;
  width?: number;
  style?: StyleProp<ViewStyle>;
}) {
  // Items with detail content deep-link to the item-detail screen; others
  // stay non-navigating (no other item pages exist in the mock).
  const href = itemHref(item);
  // The deep link wraps only the <Image>; the Try-On badge (a Link) and the
  // save button are siblings, never nested — an <a> cannot contain an <a>.
  const image = (
    <Image
      source={{ uri: item.image }}
      style={styles.img}
      resizeMode="cover"
      accessibilityLabel={item.imageAlt}
    />
  );

  return (
    <View
      {...webClass('d-card')}
      style={[styles.card, width ? { width } : { width: '100%' }, style]}
      accessibilityLabel={`${item.cardName}, ${item.price}, by brand`}>
      <View {...webClass('d-img-zoom')} style={styles.imgShell}>
        {href ? (
          <Link
            href={href as Href}
            style={styles.imgLink}
            accessibilityLabel={`${item.cardName}, view details`}>
            {image}
          </Link>
        ) : (
          image
        )}
        {item.tryOnAvailable ? (
          <Link href={tryOnHref(item) as Href} asChild>
            <Pressable
              {...webClass('d-press')}
              style={styles.tryOnBadge}
              accessibilityRole="link"
              accessibilityLabel={`Try on ${item.cardName}`}>
              <DIcon name="checkroom" size={14} tint={Tokens.color.onSecondaryContainer} />
              <Text style={[CopyStyle.labelSm, { color: Tokens.color.onSecondaryContainer }]}>
                Try-On
              </Text>
            </Pressable>
          </Link>
        ) : null}
        <Pressable
          {...webClass('d-press')}
          style={[styles.saveBtn, saved && styles.saveBtnActive]}
          accessibilityRole="button"
          accessibilityLabel={`Save ${item.cardName}`}
          accessibilityState={{ selected: saved }}
          accessibilityHint="Saved on this device only"
          onPress={() => onToggleSaved(item.name)}>
          <DIcon
            name="favorite"
            size={16}
            filled={saved}
            tint={saved ? Tokens.color.primary : Tokens.color.onSurfaceVariant}
          />
        </Pressable>
      </View>
      <View style={styles.meta}>
        <Text style={[CopyStyle.titleSm, { color: Tokens.color.onSurface }]}>
          {item.cardName}
        </Text>
        <Text
          style={[
            CopyStyle.titleSm,
            { color: Tokens.color.primary, fontVariant: ['tabular-nums'] },
          ]}>
          {item.price}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    borderRadius: Tokens.radius.xl,
    padding: Tokens.gutter.sm,
    gap: Tokens.gutter.sm,
    alignItems: 'stretch',
  },
  imgShell: {
    aspectRatio: 3 / 4,
    borderRadius: Tokens.radius.lg,
    backgroundColor: Tokens.color.surfaceContainer,
    overflow: 'hidden' as const,
    width: '100%',
  },
  imgLink: { flex: 1 },
  img: { flex: 1, width: '100%' },
  tryOnBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.xs,
    paddingHorizontal: Tokens.gutter.sm,
    paddingVertical: Tokens.gutter.xs / 2,
    borderRadius: Tokens.radius.full,
    backgroundColor: Tokens.color.secondaryContainer,
  },
  saveBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  saveBtnActive: {},
  meta: {
    gap: Tokens.gutter.xs,
    paddingHorizontal: Tokens.gutter.xs,
    paddingBottom: Tokens.gutter.xs,
  },
});
