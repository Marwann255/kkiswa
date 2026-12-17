import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Tokens } from '@/constants/dolap-tokens';
import { brandNameAr, brandNameEn, nav } from '@/constants/home-data';

import { webClass } from '@/components/motion/motion';
import { CopyStyle } from '@/components/home/copy-style';
import { CtaButton } from '@/components/home/cta-button';
import { DIcon } from '@/components/home/icon';
import { useResponsive } from '@/components/home/use-responsive';

/**
 * Sticky glassmorphic top site navigation.
 *
 * - Desktop/tablet: brand mark left, nav links center, Browse Catalog CTA right.
 * - Mobile: brand mark left, hamburger toggle right, expanding a smooth dropdown
 *   with all navigation links and CTA.
 */
export function SiteHeader({
  style,
}: {
  style?: StyleProp<ViewStyle>;
}) {
  const { isMobile } = useResponsive();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View {...webClass('d-header')} style={[styles.header, style]}>
      <View
        style={[
          {
            width: '100%',
            maxWidth: Tokens.contentWidth,
            alignSelf: 'center',
            paddingHorizontal: Tokens.gutter.xl,
          },
          styles.inner,
        ]}>
        <Link href="/home" asChild>
          <Pressable
            {...webClass('d-press')}
            style={styles.brand}
            accessibilityRole="link"
            accessibilityLabel={`${brandNameEn} — home`}>
            <Text style={[CopyStyle.headlineLg, { color: Tokens.color.primary }]}>
              {brandNameEn}
            </Text>
            <Text
              style={[CopyStyle.titleSm, { color: Tokens.color.onSurfaceVariant }]}
              lang="ar"
              allowFontScaling>
              {brandNameAr}
            </Text>
          </Pressable>
        </Link>

        {!isMobile ? (
          <View style={styles.navLinks} accessibilityLabel="Section navigation">
            {nav.links.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  href={link.href as never}
                  className="d-navlink d-press"
                  style={[CopyStyle.labelLg, { color: Tokens.color.onSurfaceVariant }]}>
                  {link.label}
                </Link>
              ) : (
                <Text
                  key={link.label}
                  style={[CopyStyle.labelLg, { color: Tokens.color.outline }]}
                  accessibilityLabel={`${link.label} (coming soon)`}>
                  {link.label}
                </Text>
              ),
            )}
          </View>
        ) : null}

        {isMobile ? (
          <Pressable
            {...webClass('d-press')}
            style={styles.menuBtn}
            onPress={() => setMenuOpen((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            accessibilityState={{ expanded: menuOpen }}>
            <DIcon
              name={menuOpen ? 'close' : 'menu'}
              size={22}
              tint={Tokens.color.onSurface}
            />
          </Pressable>
        ) : (
          <CtaButton
            variant="primary"
            label={nav.browseCta.label}
            href={nav.browseCta.href}
            style={styles.browse}
          />
        )}
      </View>

      {isMobile && menuOpen ? (
        <View {...webClass('d-dropdown')} style={styles.mobileMenu}>
          {nav.links.map((link) =>
            link.href ? (
              <Link
                key={link.label}
                href={link.href as never}
                asChild>
                <Pressable
                  {...webClass('d-press')}
                  style={styles.mobileNavItem}
                  onPress={() => setMenuOpen(false)}>
                  <Text style={[CopyStyle.titleSm, { color: Tokens.color.onSurface }]}>
                    {link.label}
                  </Text>
                  <DIcon name="arrow_forward" size={16} tint={Tokens.color.onSurfaceVariant} />
                </Pressable>
              </Link>
            ) : (
              <View key={link.label} style={[styles.mobileNavItem, { opacity: 0.6 }]}>
                <Text style={[CopyStyle.titleSm, { color: Tokens.color.onSurfaceVariant }]}>
                  {link.label}
                </Text>
                <Text style={[CopyStyle.labelSm, { color: Tokens.color.outline }]}>
                  Soon
                </Text>
              </View>
            ),
          )}
          <View style={styles.mobileMenuCta}>
            <CtaButton
              variant="primary"
              label={nav.browseCta.label}
              href={nav.browseCta.href}
              style={{ alignSelf: 'stretch' }}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    zIndex: 30,
    backgroundColor: Tokens.color.surface,
    borderBottomWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.md,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Tokens.gutter.sm,
    flexShrink: 0,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.xl,
    flex: 1,
    justifyContent: 'center',
  },
  browse: { flexShrink: 0 },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: Tokens.radius.md,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileMenu: {
    borderTopWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.md,
    gap: Tokens.gutter.xs,
  },
  mobileNavItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Tokens.gutter.sm,
    borderBottomWidth: 1,
    borderColor: Tokens.color.surfaceContainerHigh,
  },
  mobileMenuCta: {
    paddingTop: Tokens.gutter.sm,
  },
});
