import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BrandOverviewSection } from '@/components/brand/brand-overview-section';
import { ExploreCategorySection } from '@/components/explore/explore-category-section';
import { SiteFooter } from '@/components/home/site-footer';
import { SiteHeader } from '@/components/home/site-header';
import { useResponsive } from '@/components/home/use-responsive';
import { useSavedItems } from '@/hooks/use-saved-items';
import { Tokens } from '@/constants/dolap-tokens';
import { brands, exploreSections } from '@/constants/brand-data';

/**
 * Brand profile screen — built from the approved "Dolap — Website Brand
 * Profile" design mock.
 *
 * Route: `/brands/[slug]`. Only the mock-design brands exist in
 * `brand-data.ts`; `generateStaticParams` tells the static pipeline to
 * pre-render exactly those slugs. Any other slug renders the "brand not
 * found" state (there is no live catalog behind it — see `brand-data.ts`).
 *
 * Layout (2026-12-16, owner request): brand overview, then the collection
 * divided into the same four sections as the explore screen — Tops /
 * Bottoms / Knitwear / Shoes — rendered by the shared `ExploreCategorySection`
 * (consistent header, grid, piece count, and empty state across both
 * screens). The old mock's category filter chips (All / Shirts & Polos /
 * Trousers) were replaced by the fixed section layout.
 *
 * All content is mock placeholder data (unlicensed images, invented stats,
 * owner-unapproved prices). "Save" is a device-local favorites cache
 * (`use-saved-items`) — nothing server-side yet (Phase 2 wardrobe).
 */

/**
 * Tell the static build which brand pages to pre-render. When the real
 * catalog lands (Phase 2) this becomes a query over all published brands.
 */
export function generateStaticParams() {
  return (Object.keys(brands) as (keyof typeof brands)[]).map((slug) => ({
    slug,
  }));
}

export default function BrandProfileScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { isMobile } = useResponsive();

  const brand = slug ? brands[slug] : undefined;
  // Device-local favorites (see hook). The design mock's "initially saved"
  // hearts remain the starting state only until the user toggles an item.
  const { saved, toggle } = useSavedItems();
  const isSaved = (name: string) =>
    saved[name] ?? brand?.items.find((i) => i.name === name)?.initiallySaved ?? false;
  const toggleSaved = (name: string) => toggle(name, isSaved(name));

  if (!brand) {
    return (
      <View style={styles.root}>
        <SiteHeader />
        <View style={styles.notFound}>
          <View style={styles.notFoundIcon}>
            <View
              style={[
                {
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}>
              <Text style={{ fontSize: 28, color: Tokens.color.primary }}>?</Text>
            </View>
          </View>
          <View style={{ gap: Tokens.gutter.sm, alignItems: 'center' }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '600',
                color: Tokens.color.onSurface,
              }}>
              Brand not found
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: Tokens.color.onSurfaceVariant,
                textAlign: 'center',
                maxWidth: 420,
              }}>
              No brand page exists at “{slug}”. This screen is a design mock;
              only the mock’s placeholder brands (Khatt Studio, Nile Loom,
              Qamar Wear, Bazar &amp; Co) have content
              yet.
            </Text>
          </View>
        </View>
        <SiteFooter />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SiteHeader />
      <ScrollView style={styles.scroller} contentContainerStyle={styles.scrollContent} bounces={false}>
        <View
          style={{
            width: '100%',
            maxWidth: Tokens.contentWidth,
            alignSelf: 'center',
            paddingHorizontal: Tokens.gutter.xl,
            paddingVertical: Tokens.gutter.xl,
            gap: Tokens.gutter.xl,
          }}>
          <BrandOverviewSection brand={brand} isMobile={isMobile} />
          {exploreSections.map((section) => (
            <ExploreCategorySection
              key={section.key}
              label={section.label}
              brand={brand}
              items={brand.items.filter((item) => item.category === section.key)}
              saved={Object.fromEntries(
                brand.items.map((item) => [item.name, isSaved(item.name)]),
              )}
              onToggleSaved={toggleSaved}
              showBrandName={false}
            />
          ))}
        </View>
        <SiteFooter />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Tokens.color.surface,
  },
  scroller: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'space-between' },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Tokens.gutter.xl,
    gap: Tokens.gutter.lg,
    maxWidth: 720,
    alignSelf: 'center',
  },
  notFoundIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Tokens.color.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
