import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

import { CopyStyle } from '@/components/home/copy-style';
import { BrandLogo } from '@/components/explore/brand-logo';
import { DIcon } from '@/components/home/icon';
import { SiteFooter } from '@/components/home/site-footer';
import { SiteHeader } from '@/components/home/site-header';
import { useResponsive } from '@/components/home/use-responsive';
import { useReveal, webClass } from '@/components/motion/motion';
import { Tokens } from '@/constants/dolap-tokens';
import { brandList } from '@/constants/brand-data';

/**
 * Brands listing — "all brands" (the Explore switcher's "View all"
 * destination, route `/brands`).
 *
 * A simple, honest index of every brand in the mock catalog: monogram,
 * name + Arabic mark, verification, one-line description, and a piece
 * count, with each card linking to the brand's profile page
 * (`/brands/[slug]`).
 *
 * All content is mock placeholder data (`brand-data.ts`) — monogram logos
 * stand in until licensed brand marks exist (AGENTS.md rule 13, D3).
 */
export default function BrandsScreen() {
  const brands = brandList();
  const { width, isMobile } = useResponsive();
  const reveal = useReveal();
  const columns = isMobile ? 1 : 2;
  const inner = Math.min(width, Tokens.contentWidth) - Tokens.gutter.xl * 2;
  const cardWidth = columns === 1 ? inner : Math.floor((inner - Tokens.gutter.lg) / 2);

  return (
    <View style={styles.root}>
      <SiteHeader />
      <ScrollView
        style={styles.scroller}
        contentContainerStyle={styles.scrollContent}
        bounces={false}>
        <View ref={reveal} {...webClass('d-reveal')} style={styles.page}>
          <Link href="/explore" asChild>
            <Pressable
              {...webClass('d-press')}
              style={styles.backLink}
              accessibilityRole="link"
              accessibilityLabel="Back to explore">
              <DIcon name="arrow_back" size={16} tint={Tokens.color.onSurfaceVariant} />
              <Text style={[CopyStyle.labelLg, { color: Tokens.color.onSurfaceVariant }]}>
                Explore
              </Text>
            </Pressable>
          </Link>

          <View style={styles.headRow}>
            <Text
              style={[CopyStyle.headlineLg, { color: Tokens.color.onSurface }]}
              accessibilityRole="header">
              Local Egyptian Brands
            </Text>
            <Text
              style={[
                CopyStyle.bodySm,
                { color: Tokens.color.onSurfaceVariant, fontVariant: ['tabular-nums'] },
              ]}>
              {brands.length} {brands.length === 1 ? 'brand' : 'brands'}
            </Text>
          </View>

          <View {...webClass('d-stagger')} style={styles.grid}>
            {brands.map((brand) => (
              <BrandCard key={brand.slug} slug={brand.slug} width={cardWidth} />
            ))}
          </View>
        </View>
        <SiteFooter />
      </ScrollView>
    </View>
  );
}

function BrandCard({ slug, width }: { slug: string; width: number }) {
  const brand = brandList().find((b) => b.slug === slug);
  if (!brand) return null;

  return (
    <Link href={`/brands/${brand.slug}`} asChild>
      <Pressable
        {...webClass('d-card')}
        style={StyleSheet.flatten([styles.card, { width }])}
        accessibilityRole="link"
        accessibilityLabel={`${brand.name}, ${brand.stats.pieces} pieces, view brand page`}>
        <BrandLogo brand={brand} size={56} />
        <View style={styles.cardText}>
          <View style={styles.nameRow}>
            <Text
              style={[CopyStyle.titleMd, { color: Tokens.color.onSurface }]}
              numberOfLines={1}>
              {brand.name}
            </Text>
            {brand.nameAr ? (
              <Text
                lang="ar"
                style={[CopyStyle.titleSm, { color: Tokens.color.onSurfaceVariant }]}
                numberOfLines={1}>
                {brand.nameAr}
              </Text>
            ) : null}
          </View>
          <Text
            style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}
            numberOfLines={2}>
            {brand.description}
          </Text>
          <Text
            style={[
              CopyStyle.labelMd,
              { color: Tokens.color.primary, fontVariant: ['tabular-nums'] },
            ]}>
            {brand.stats.pieces} pieces{brand.stats.rating ? ` · ${brand.stats.rating} rating` : ''}
            {brand.permissionNote ? ' · permission pending' : ''}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Tokens.color.surface,
  },
  scroller: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  page: {
    width: '100%',
    maxWidth: Tokens.contentWidth,
    alignSelf: 'center',
    paddingHorizontal: Tokens.gutter.xl,
    paddingTop: Tokens.gutter.lg,
    paddingBottom: Tokens.gutter.xl,
    gap: Tokens.gutter.xl,
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.xs,
    alignSelf: 'flex-start',
    paddingVertical: Tokens.gutter.xs,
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
  card: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Tokens.gutter.lg,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    borderRadius: Tokens.radius.xl,
    padding: Tokens.gutter.lg,
  },
  cardText: {
    flex: 1,
    gap: Tokens.gutter.xs,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.sm,
    flexWrap: 'wrap',
  },
});
