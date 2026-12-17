import { ScrollView, StyleSheet, View } from 'react-native';

import { CategoriesSection } from '@/components/home/categories-section';
import { FeaturesSection } from '@/components/home/features-section';
import { HeroSection } from '@/components/home/hero';
import { LocalBrandsSection } from '@/components/home/local-brands-section';
import { SiteFooter } from '@/components/home/site-footer';
import { SiteHeader } from '@/components/home/site-header';
import { useResponsive } from '@/components/home/use-responsive';
import { Tokens } from '@/constants/dolap-tokens';

/**
 * Home tab — the "Dolap" landing screen (approved design mock), living in
 * the `(tabs)` group as the `home` route, so the landing is at `/home` and
 * `/` (`index.tsx`) is a separate free route for the owner to build on.
 * Split from the old `src/app/index.tsx` on 2026-12-15.
 *
 * Structure: sticky site header → hero → "easier shopping" features →
 * "shop by category" (Tops / Bottoms / Knitwear / Shoes) → "local brands"
 * strip → site footer, on a scrollable surface.
 *
 * Content is mock placeholder copy/images (see `home-data.ts`); CTAs point
 * at the existing placeholder screens, and try-on is a non-interactive
 * placeholder (Phase 4). i18n/RTL: Arabic brand mark is inline; full
 * catalog i18n is Phase 1 scope — all copy lives in `home-data.ts`.
 */
export default function HomeScreen() {
  const { isMobile } = useResponsive();

  return (
    <View style={styles.root}>
      <SiteHeader />
      <ScrollView
        style={styles.scroller}
        contentContainerStyle={styles.scrollContent}
        bounces={false}>
        <HeroSection isMobile={isMobile} />
        <FeaturesSection />
        <CategoriesSection />
        <LocalBrandsSection />
        <SiteFooter style={{ marginTop: 'auto' }} />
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
  },
});
