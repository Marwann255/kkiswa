import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { SiteFooter } from '@/components/home/site-footer';
import { SiteHeader } from '@/components/home/site-header';
import { ExploreBrandSwitcher } from '@/components/explore/explore-brand-switcher';
import { ExploreCategorySection } from '@/components/explore/explore-category-section';
import { useSavedItems } from '@/hooks/use-saved-items';
import { Tokens } from '@/constants/dolap-tokens';
import { brands, exploreSections } from '@/constants/brand-data';

/**
 * Explore / catalog screen — the real, browseable catalog placeholder
 * (replaces the old "coming soon" screen).
 *
 * Structure: sticky site header → "Shop by brand" switcher (brand logo
 * chips, first chip is a "View all" link to `/brands`) → one section per
 * category, in order: Tops / Bottoms / Knitwear / Shoes. Each section shows
 * the selected brand's pieces in that category (or an honest empty state).
 *
 * All content is mock placeholder data (`brand-data.ts`): unlicensed
 * images, invented names/prices. Save toggles are a device-local
 * favorites cache (`use-saved-items`) — no account backend yet.
 * The selected brand is per-visit state (client-side) — with a live catalog
 * (Phase 2) brand choice and category anchors would move to the URL
 * (`/explore?brand=...`) so sections stay shareable and deep-linkable.
 */
export default function ExploreScreen() {
  const [activeSlug, setActiveSlug] = useState<string>(Object.keys(brands)[0] ?? '');
  const activeBrand = brands[activeSlug];

  // Favorites persist in the browser's localStorage (see the hook) —
  // same state across this screen, brand profiles, and item pages.
  const { saved, toggle } = useSavedItems();
  const toggleSaved = (name: string) => toggle(name, saved[name] ?? false);

  if (!activeBrand) {
    // The mock is guaranteed non-empty, but stay honest if the catalog is
    // ever removed.
    return (
      <View style={styles.root}>
        <SiteHeader />
        <SiteFooter />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SiteHeader />
      <ScrollView
        style={styles.scroller}
        contentContainerStyle={styles.scrollContent}
        bounces={false}>
        <View style={styles.page}>
          <ExploreBrandSwitcher
            activeSlug={activeBrand.slug}
            onSelect={setActiveSlug}
          />

          {exploreSections.map((section) => (
            <ExploreCategorySection
              key={section.key}
              label={section.label}
              brand={activeBrand}
              items={activeBrand.items.filter((item) => item.category === section.key)}
              saved={saved}
              onToggleSaved={toggleSaved}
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
});
