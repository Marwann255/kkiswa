import { Platform, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { BrandItemCard } from '@/components/brand/brand-item-card';
import { useReveal, webClass } from '@/components/motion/motion';
import { CopyStyle } from '@/components/home/copy-style';
import { useResponsive } from '@/components/home/use-responsive';
import { Tokens } from '@/constants/dolap-tokens';
import type { Brand } from '@/constants/brand-data';

/**
 * One category section on the Explore screen (Tops / Bottoms / Knitwear /
 * Shoes): a header with the section title and the piece count, followed by a
 * responsive card grid of the active brand's garments in that category.
 *
 * Reuses the brand-profile `BrandItemCard` (save toggle is local visual
 * state only — no wardrobe backend yet) so cards look identical across the
 * catalog. When the active brand has no pieces in a category, an honest
 * "coming soon" empty state is shown instead of an empty grid.
 */
export function ExploreCategorySection({
  label,
  brand,
  items,
  saved,
  onToggleSaved,
  showBrandName = true,
  style,
}: {
  label: string;
  brand: Brand;
  items: Brand['items'];
  saved: Record<string, boolean>;
  onToggleSaved: (name: string) => void;
  /**
   * Shows "· {brand name}" next to the piece count. The explore screen
   * switches brands in place so the name disambiguates; on a single
   * brand's profile page the name is obvious and is omitted.
   */
  showBrandName?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { width } = useResponsive();
  const columns = width < 640 ? 2 : width < 1024 ? 3 : 4;
  const gap = Tokens.gutter.lg;
  // Same deterministic card-width approach as the other catalog grids.
  const inner = Math.min(width, Tokens.contentWidth) - Tokens.gutter.xl * 2;
  const cardWidth = Math.floor((inner - (columns - 1) * gap) / columns);
  const reveal = useReveal();
  const isWeb = Platform.OS === 'web';
  const gridClass =
    columns === 2
      ? 'd-stagger d-grid-2'
      : columns === 3
        ? 'd-stagger d-grid-3'
        : 'd-stagger d-grid-4';

  return (
    <View ref={reveal} {...webClass('d-reveal')} style={[styles.section, style]}>
      <View style={styles.headRow}>
        <Text
          style={[CopyStyle.headlineMd, { color: Tokens.color.onSurface }]}
          accessibilityRole="header">
          {label}
        </Text>
        <Text
          style={[
            CopyStyle.bodySm,
            { color: Tokens.color.onSurfaceVariant, fontVariant: ['tabular-nums'] },
          ]}>
          {items.length} {items.length === 1 ? 'piece' : 'pieces'}
          {showBrandName ? ` · ${brand.name}` : ''}
        </Text>
      </View>

      {items.length > 0 ? (
        <View {...webClass(isWeb ? gridClass : 'd-stagger')} style={styles.grid}>
          {items.map((item) => (
            <BrandItemCard
              key={item.name}
              item={item}
              saved={saved[item.name] ?? false}
              onToggleSaved={onToggleSaved}
              width={isWeb ? undefined : cardWidth}
            />
          ))}
        </View>
      ) : (
        <EmptyCategoryState brandName={brand.name} label={label} />
      )}
    </View>
  );
}

function EmptyCategoryState({ brandName, label }: { brandName: string; label: string }) {
  return (
    <View style={styles.empty}>
      <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}>
        No {label.toLowerCase()} from {brandName} yet — more pieces are coming.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Tokens.gutter.lg,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Tokens.gutter.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Tokens.gutter.lg,
    alignItems: 'stretch',
  },
  empty: {
    paddingVertical: Tokens.gutter.lg,
    paddingHorizontal: Tokens.gutter.md,
    borderRadius: Tokens.radius.md,
    backgroundColor: Tokens.color.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
});
