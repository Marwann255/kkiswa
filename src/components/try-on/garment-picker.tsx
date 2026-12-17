import { Image, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CopyStyle } from '@/components/home/copy-style';
import { Tokens } from '@/constants/dolap-tokens';
import { brands, type BrandItem } from '@/constants/brand-data';

export type TryOnGarmentChoice = {
  brandName: string;
  item: BrandItem;
};

/** All try-on-eligible garments across the mock catalog (with owner). */
export function tryOnGarments(): TryOnGarmentChoice[] {
  return Object.values(brands).flatMap((brand) =>
    brand.items
      .filter((item) => item.tryOnAvailable)
      .map((item) => ({ brandName: brand.name, item })),
  );
}

/**
 * Step 2 of the try-on flow: pick which catalog garment to render on the
 * user's photo. Backed by the mock catalog (unlicensed placeholder images)
 * — Phase 2 will back this with the real catalog. A flat horizontal chip
 * list with a thumbnail is the honest simple form for a 4-brand mock; a
 * searchable grid belongs to the Phase 2 catalog phase, not this mock.
 */
export function GarmentPicker({
  selected,
  onSelect,
  style,
}: {
  selected: BrandItem | null;
  onSelect: (choice: TryOnGarmentChoice) => void;
  style?: StyleProp<ViewStyle>;
}) {
  const garments = tryOnGarments();

  return (
    <View style={[styles.card, style]}>
      <Text style={[CopyStyle.labelLg, { color: Tokens.color.onSurface }]}>
        2 · Pick a garment
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        {garments.map(({ brandName, item }) => {
          const isSelected = selected?.name === item.name;
          return (
            <Pressable
              key={`${brandName}/${item.name}`}
              accessibilityRole="button"
              accessibilityLabel={`Try on: ${item.name} by ${brandName}`}
              accessibilityState={{ selected: isSelected }}
              onPress={() => onSelect({ brandName, item })}
              style={[styles.chip, isSelected && styles.chipSelected]}>
              <View style={styles.thumbShell}>
                <Image source={{ uri: item.image }} style={styles.thumb} />
              </View>
              <Text
                style={[CopyStyle.bodySm, { color: Tokens.color.onSurface }]}
                numberOfLines={1}>
                {item.cardName || item.name}
              </Text>
              <Text
                style={[CopyStyle.labelSm, { color: Tokens.color.onSurfaceVariant }]}
                numberOfLines={1}>
                {brandName}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Tokens.gutter.md,
    padding: Tokens.gutter.lg,
    borderRadius: Tokens.radius.xl,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  row: {
    gap: Tokens.gutter.sm,
    paddingVertical: 2,
  },
  chip: {
    width: 112,
    gap: Tokens.gutter.xs,
    padding: Tokens.gutter.sm,
    borderRadius: Tokens.radius.lg,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    backgroundColor: Tokens.color.surfaceContainerLow,
  },
  chipSelected: {
    borderColor: Tokens.color.primary,
    backgroundColor: Tokens.color.secondaryContainer,
  },
  thumbShell: {
    width: '100%',
    aspectRatio: 4 / 5,
    borderRadius: Tokens.radius.md,
    overflow: 'hidden',
    backgroundColor: Tokens.color.surfaceContainer,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
});
