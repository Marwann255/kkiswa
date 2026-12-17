import { Link, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { webClass } from '@/components/motion/motion';
import { CopyStyle } from '@/components/home/copy-style';
import { DIcon } from '@/components/home/icon';
import { Tokens } from '@/constants/dolap-tokens';
import { tryOnHref, type Brand, type BrandItem, type BrandItemDetail } from '@/constants/brand-data';

/**
 * Right column of the item-detail mock: brand row + share, title + price,
 * description, the working size selector, the Virtual Try-On callout card,
 * and the Save / Try-On action row.
 *
 * States:
 * - Selected size: working local state (visual only — no order system).
 * - "Save to Closet": local, per-visit visual state only; nothing is
 *   persisted (no wardrobe backend, Phase 2).
 * - Share: static control — the mock defines the button but no behavior;
 *   sharing is not implemented yet.
 * - Try-On: links to `/virtual-try-on?garment=<item name>` (see
 *   `tryOnHref` in `brand-data.ts`), which pre-selects this item on the
 *   try-on screen. The "1st Try Free"/"15 EGP" copy is flagged mock text
 *   (D4 open) — never wired to billing.
 */
export function ItemDetailPanel({
  brand,
  item,
  saved,
  onToggleSaved,
  isMobile,
  style,
}: {
  brand: Brand;
  item: BrandItem;
  saved: boolean;
  onToggleSaved: () => void;
  isMobile: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const detail = item.detail as BrandItemDetail;
  const [selectedSize, setSelectedSize] = useState(detail.initialSize);

  return (
    <View style={[styles.column, isMobile && styles.columnMobile, style]}>
      {/* Brand row + share */}
      <View style={styles.row}>
        <Link
          href={(`/brands/${brand.slug}`) as Href}
          style={styles.brandLink}
          accessibilityLabel={`${brand.name} brand page, verified`}>
          <Text style={[CopyStyle.labelLg, { color: Tokens.color.primary }]}>
            {brand.name} · Cairo
          </Text>
          <DIcon name="verified" size={16} tint={Tokens.color.secondary} />
        </Link>
        <View
          style={styles.shareBtn}
          accessibilityRole="button"
          accessibilityLabel="Share item"
          accessibilityHint="Not implemented yet — mock shows the control only">
          <DIcon name="ios_share" size={20} tint={Tokens.color.onSurface} />
        </View>
      </View>

      {/* Title + price */}
      <View style={styles.titleRow}>
        <Text
          style={[CopyStyle.headlineLg, { color: Tokens.color.onSurface }]}
          accessibilityRole="header">
          {item.cardName}
        </Text>
        <Text
          style={[
            CopyStyle.headlineLg,
            {
              color: Tokens.color.primary,
              fontVariant: ['tabular-nums'],
              textAlign: 'right',
            },
          ]}>
          {item.price}
        </Text>
      </View>

      <Text style={[CopyStyle.bodyLg, { color: Tokens.color.onSurfaceVariant }]}>
        {detail.description}
      </Text>

      {/* Size selector */}
      <View style={styles.sizeBlock}>
        <View style={styles.row}>
          <Text style={[CopyStyle.titleSm, { color: Tokens.color.onSurface }]}>
            Select Size
          </Text>
          <Text
            style={[CopyStyle.labelMd, { color: Tokens.color.primary }]}
            accessibilityHint="Not implemented yet — mock shows the label only">
            Size Guide
          </Text>
        </View>
        <View
          style={styles.sizeGrid}
          accessibilityLabel="Size options">
          {detail.sizes.map((size) => {
            const selected = selectedSize === size;
            return (
              <Pressable
                key={size}
                {...webClass('d-btn')}
                style={[
                  styles.sizeBtn,
                  selected ? styles.sizeBtnSelected : styles.sizeBtnIdle,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={`Size ${size}`}
                onPress={() => setSelectedSize(size)}>
                <Text
                  style={[
                    CopyStyle.labelLg,
                    {
                      color: selected ? Tokens.color.onPrimary : Tokens.color.onSurface,
                    },
                  ]}>
                  {size}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Virtual Try-On callout card */}
      <View
        style={styles.tryOnCard}
        accessibilityLabel="Virtual try-on">
        <View style={styles.tryOnHead}>
          <View
            style={styles.tryOnIconCircle}
            accessibilityElementsHidden
            accessibilityRole="none">
            <DIcon
              name="checkroom"
              size={20}
              tint={Tokens.color.onSecondaryContainer}
            />
          </View>
          <View style={{ gap: Tokens.gutter.xs / 2 }}>
            <Text style={[CopyStyle.titleMd, { color: Tokens.color.onSurface }]}>
              Virtual Try-On
            </Text>
            <Text
              style={[CopyStyle.bodySm, { color: Tokens.color.onSurfaceVariant }]}>
              Use your camera or gallery photo
            </Text>
          </View>
          {item.tryOnAvailable ? (
            // Mock copy — pricing is an open owner decision (D4); this text
            // is a placeholder, not an approved offer.
            <View style={styles.freePill}>
              <Text
                style={[
                  CopyStyle.labelMd,
                  { color: Tokens.color.onSecondaryContainer },
                ]}>
                1st Try Free
              </Text>
            </View>
          ) : null}
        </View>
        <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}>
          Preview how {brand.name}&apos;s {item.cardName} fits you before
          ordering.
          {item.tryOnAvailable
            ? ' First try-on is on us, then 15 EGP per hit.'
            : ' Try-on is not available for this piece yet.'}
        </Text>
      </View>

      {/* Action row */}
      <View style={[styles.actions, isMobile && styles.actionsMobile]}>
        <Pressable
          {...webClass('d-btn')}
          accessibilityRole="button"
          accessibilityState={{ selected: saved }}
          accessibilityLabel={
            saved ? 'Remove from closet' : 'Save to closet'
          }
          accessibilityHint="Visual preview only — saving is not persisted yet"
          onPress={onToggleSaved}
          style={[styles.saveBtn, saved && styles.saveBtnActive, isMobile && { alignSelf: 'stretch' }]}>
          <DIcon
            name="favorite"
            size={20}
            filled={saved}
            tint={Tokens.color.onSecondaryContainer}
          />
          <Text
            style={[
              CopyStyle.labelLg,
              { color: Tokens.color.onSecondaryContainer },
            ]}>
            {saved ? 'Saved to Closet' : 'Save to Closet'}
          </Text>
        </Pressable>
        {item.tryOnAvailable ? (
          <Link href={tryOnHref(item) as Href} asChild>
            <Pressable
              {...webClass('d-btn d-btn-primary')}
              style={StyleSheet.flatten([styles.tryOnBtn, styles.tryOnBtnPrimary])}
              accessibilityRole="link"
              accessibilityLabel={`Try on ${item.cardName}`}>
              <DIcon name="photo_camera" size={20} tint={Tokens.color.onPrimary} />
              <Text style={[CopyStyle.labelLg, { color: Tokens.color.onPrimary }]}>
                Try On — Free
              </Text>
            </Pressable>
          </Link>
        ) : null}
      </View>
    </View>
  );
}

/** Sizes are rendered as 4 equal cells in a row (mock's `grid-cols-4`). */
const styles = StyleSheet.create({
  column: {
    gap: Tokens.gutter.xl,
  },
  columnMobile: {
    paddingTop: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Tokens.gutter.sm,
  },
  brandLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.xs,
  },
  shareBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Tokens.gutter.md,
    flexWrap: 'wrap',
  },
  sizeBlock: {
    gap: Tokens.gutter.sm,
  },
  sizeGrid: {
    flexDirection: 'row',
    gap: Tokens.gutter.sm,
  },
  sizeBtn: {
    flex: 1,
    paddingVertical: Tokens.gutter.md,
    borderRadius: Tokens.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  sizeBtnIdle: {
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderColor: Tokens.color.outlineVariant,
  },
  sizeBtnSelected: {
    backgroundColor: Tokens.color.primary,
    borderColor: Tokens.color.primary,
  },
  tryOnCard: {
    borderRadius: Tokens.radius.xl,
    backgroundColor: Tokens.color.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    padding: Tokens.gutter.lg,
    gap: Tokens.gutter.md,
  },
  tryOnHead: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Tokens.gutter.sm,
  },
  tryOnIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Tokens.color.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  freePill: {
    paddingHorizontal: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.xs,
    borderRadius: Tokens.radius.full,
    backgroundColor: Tokens.color.secondaryContainer,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.md,
  },
  actionsMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.gutter.sm,
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.md,
    borderRadius: Tokens.radius.md,
    backgroundColor: Tokens.color.secondaryContainer,
    alignSelf: 'flex-start',
  },
  saveBtnActive: {},
  tryOnBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.gutter.sm,
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.md,
    borderRadius: Tokens.radius.md,
  },
  tryOnBtnPrimary: {
    backgroundColor: Tokens.color.primary,
    flex: 1,
  },
});
