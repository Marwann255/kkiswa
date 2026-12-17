import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ItemBreadcrumb } from '@/components/item/item-breadcrumb';
import { ItemDetailPanel } from '@/components/item/item-detail-panel';
import { ItemHeroPhoto } from '@/components/item/item-hero-photo';
import { SiteFooter } from '@/components/home/site-footer';
import { SiteHeader } from '@/components/home/site-header';
import { useResponsive } from '@/components/home/use-responsive';
import { useSavedItems } from '@/hooks/use-saved-items';
import { Tokens } from '@/constants/dolap-tokens';
import { brands, findItemBySlug } from '@/constants/brand-data';

/**
 * Item detail screen — built from the approved "Dolap — Website Item
 * Detail" design mock.
 *
 * Route: `/items/[itemId]`. Items are resolved by globally-unique slug
 * (only one brand exists in the mock); the owning brand is returned so the
 * breadcrumb can show it. Pre-rendered via `generateStaticParams` for every
 * item with detail content; any other id shows an honest "item not found"
 * state (no live catalog behind the mock — see `brand-data.ts`).
 *
 * Mock interactions replicated as local-only state:
 * - Size selector: working selection (visual only — no order system).
 * - "Save to Closet": toggles the label; nothing is persisted (Phase 2).
 * All content is mock placeholder data (unlicensed images, owner-unapproved
 * prices; "1st Try Free"/"15 EGP per hit" wording is flagged mock copy from
 * the design file — D4 still open, never wired to billing).
 */

/**
 * Tell the static build which item pages to pre-render: every item that has
 * detail content, across all (mock) brands.
 */
export function generateStaticParams() {
  return Object.values(brands).flatMap((brand) =>
    brand.items.flatMap((item) =>
      item.detail ? [{ itemId: item.detail.slug }] : [],
    ),
  );
}

export default function ItemDetailScreen() {
  const { itemId } = useLocalSearchParams<{ itemId: string }>();
  const { isMobile } = useResponsive();

  const found = findItemBySlug(itemId);
  // Device-local favorites cache (see hook) — no wardrobe backend yet.
  // The design mock's "initially saved" state is only the fallback for
  // items the user has never toggled.
  const { saved: savedMap, toggle } = useSavedItems();
  // User's cached choice wins; the design mock preset (one item) is only
  // the fallback for an item they have never toggled.
  const saved = found
    ? (savedMap[found.item.name] ?? found.item.initiallySaved)
    : false;

  if (!found) {
    return <NotFoundPage id={itemId} />;
  }

  const { brand, item } = found;
  const detail = item.detail!;

  return (
    <View style={styles.root}>
      <SiteHeader />
      <ScrollView
        style={styles.scroller}
        contentContainerStyle={styles.scrollContent}
        bounces={false}>
        <View style={styles.page}>
          <ItemBreadcrumb brand={brand} item={item} style={styles.breadcrumb} />
          <View style={[styles.grid, isMobile && styles.gridMobile]}>
            <ItemHeroPhoto
              image={item.image}
              imageAlt={item.imageAlt}
              detail={detail}
              style={isMobile ? styles.colMobile : styles.photoCol}
            />
            <ItemDetailPanel
              brand={brand}
              item={item}
              saved={saved}
              onToggleSaved={() => found && toggle(found.item.name, saved)}
              isMobile={isMobile}
              style={isMobile ? styles.colMobile : styles.panelCol}
            />
          </View>
        </View>
        <SiteFooter />
      </ScrollView>
    </View>
  );
}

function NotFoundPage({ id }: { id: string | undefined }) {
  return (
    <View style={styles.root}>
      <SiteHeader />
      <View style={styles.notFound}>
        <View style={styles.notFoundIcon}>
          <Text style={{ fontSize: 28, color: Tokens.color.primary }}>?</Text>
        </View>
        <View style={{ gap: Tokens.gutter.sm, alignItems: 'center' }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600',
              color: Tokens.color.onSurface,
            }}>
            Item not found
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: Tokens.color.onSurfaceVariant,
              textAlign: 'center',
              maxWidth: 420,
            }}>
            No item page exists at “{id}”. This screen is a design mock;
            only the mock&apos;s placeholder items (Khatt Studio) have
            pre-rendered pages.
          </Text>
        </View>
      </View>
      <SiteFooter />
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
  page: {
    width: '100%',
    maxWidth: Tokens.contentWidth,
    alignSelf: 'center',
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.xl,
    gap: Tokens.gutter.lg,
  },
  breadcrumb: {},
  grid: {
    flexDirection: 'row',
    gap: Tokens.gutter.xl,
    alignItems: 'flex-start',
  },
  gridMobile: {
    flexDirection: 'column',
  },
  // The mock uses a 12-column grid with both columns at 6 (50/50).
  photoCol: { flex: 1, width: 0 },
  panelCol: { flex: 1, width: 0 },
  colMobile: { width: '100%' },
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
