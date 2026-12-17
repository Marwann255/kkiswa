import {
  Image,
  Platform,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Tokens } from '@/constants/dolap-tokens';
import { hero } from '@/constants/home-data';

import { useParallax, useReveal, webClass } from '@/components/motion/motion';

import { CopyStyle } from './copy-style';
import { CtaButton } from './cta-button';
import { DIcon } from './icon';

/**
 * Hero: "Online shopping in Egypt, made effortless."
 *
 * - Tablet/desktop: two columns — copy on the left, try-on showcase gallery
 *   on the right (large AI-fit image + a side card).
 * - Mobile: stacked — copy first, then the main try-on image full width.
 *   The side-image mini column is hidden on mobile (space budget).
 */
export function HeroSection({
  isMobile,
  style,
}: {
  isMobile: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const copyCol: StyleProp<ViewStyle> = [
    styles.copyCol,
    !isMobile && { flex: 1 },
  ];

  // Entrance: the whole hero rises in once on mount (above the fold, so it
  // uses the mount reveal, not the scroll observer). The gallery column
  // drifts gently with the pointer — desktop only, killed by reduced motion.
  const revealRoot = useReveal();
  const parallax = useParallax(10, 8);
  const isWeb = Platform.OS === 'web' && !isMobile;

  return (
    <View ref={revealRoot} {...webClass('d-reveal')} style={[styles.section, style]}>
      <View
        style={[
          styles.root,
          isMobile
            ? { flexDirection: 'column' }
            : { flexDirection: 'row', alignItems: 'center' },
        ]}>
        {/* Copy column */}
        <View {...webClass('d-stagger')} style={copyCol}>
          <View style={styles.badge}>
            <DIcon
              name={hero.badgeIcon}
              size={16}
              tint={Tokens.color.onSecondaryContainer}
            />
            <Text
              style={[CopyStyle.labelMd, { color: Tokens.color.onSecondaryContainer }]}>
              {hero.badgeText}
            </Text>
          </View>

          <Text style={[CopyStyle.displayLg(isMobile), { color: Tokens.color.onSurface }]}>
            {hero.title}
          </Text>

          <Text
            style={[
              CopyStyle.bodyLg,
              { color: Tokens.color.onSurfaceVariant, maxWidth: 560 },
            ]}>
            {hero.body}
          </Text>

          <View
            style={[
              styles.ctaRow,
              isMobile
                ? { flexDirection: 'column', alignItems: 'stretch' }
                : { flexDirection: 'row' },
            ]}>
            {/* Explore → existing catalog placeholder screen. */}
            <CtaButton
              variant="primary"
              label={hero.primaryCta.label}
              href={hero.primaryCta.href}
              style={isMobile ? { alignSelf: 'stretch' } : undefined}
            />
            {/* Try-on is not built yet → links to the status placeholder page. */}
            <CtaButton
              variant="secondary"
              label={hero.secondaryCta.label}
              icon={hero.secondaryCta.icon}
              href={hero.secondaryCta.href}
              style={isMobile ? { alignSelf: 'stretch' } : undefined}
            />
          </View>

          <Text
            style={[
              CopyStyle.labelMd,
              { color: Tokens.color.onSurfaceVariant, fontVariant: ['tabular-nums'] },
            ]}>
            {hero.caption}
          </Text>
        </View>

        {/* Visual column */}
        {isMobile ? (
          <GalleryMain />
        ) : (
          <View
            {...webClass('d-stagger')}
            style={[
              styles.galCol,
              isWeb && {
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                willChange: 'transform',
              },
            ]}>
            <View {...webClass('d-float')} style={styles.galColMain}>
              <GalleryMain />
            </View>
            <View {...webClass('d-float-delayed')} style={styles.galSide}>
              <View {...webClass('d-img-zoom')} style={styles.galSideImgShell}>
                <Image
                  source={{ uri: hero.showcase.sideImage }}
                  style={styles.galSideImg}
                  resizeMode="cover"
                  accessibilityLabel={hero.showcase.sideImageAlt}
                />
              </View>
              <View style={styles.galCard}>
                <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
                  {hero.showcase.sideCard.brand}
                </Text>
                <Text style={[CopyStyle.titleSm, { color: Tokens.color.onSurface }]}>
                  {hero.showcase.sideCard.name}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

function GalleryMain() {
  return (
    <View {...webClass('d-img-zoom')} style={styles.galMain}>
      <Image
        source={{ uri: hero.showcase.mainImage }}
        style={styles.galMainImg}
        resizeMode="cover"
        accessibilityLabel={hero.showcase.mainImageAlt}
      />
      <View {...webClass('d-pulse-badge')} style={styles.galBadge} pointerEvents="none">
        <DIcon
          name={hero.showcase.badgeIcon}
          size={16}
          tint={Tokens.color.secondary}
        />
        <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurface }]}>
          {hero.showcase.badgeText}
        </Text>
      </View>
    </View>
  );
}

const galleryShell = {
  aspectRatio: 3 / 4,
  borderRadius: Tokens.radius.xl,
  backgroundColor: Tokens.color.surfaceContainer,
  overflow: 'hidden' as const,
};

const styles = StyleSheet.create({
  section: {
    width: '100%',
    maxWidth: Tokens.contentWidth,
    alignSelf: 'center',
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.xl,
  },
  root: {
    gap: Tokens.gutter.xl,
    alignItems: 'center',
  },
  copyCol: { gap: Tokens.gutter.lg },
  ctaRow: { gap: Tokens.gutter.md },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Tokens.gutter.xs,
    paddingHorizontal: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.xs,
    borderRadius: Tokens.radius.full,
    backgroundColor: Tokens.color.secondaryContainer,
  },
  galCol: {
    flex: 1,
    flexDirection: 'row',
    gap: Tokens.gutter.md,
    alignItems: 'flex-end',
  },
  galColMain: { flex: 7 },
  galSide: { flex: 5, gap: Tokens.gutter.md },
  galSideImgShell: { ...galleryShell },
  galSideImg: { flex: 1, width: '100%' },
  galMain: { ...galleryShell, alignSelf: 'stretch' },
  galMainImg: { flex: 1 },
  galBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.xs,
    paddingHorizontal: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.xs,
    borderRadius: Tokens.radius.full,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  galCard: {
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderRadius: Tokens.radius.xl,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    padding: Tokens.gutter.md,
    gap: Tokens.gutter.xs,
  },
});
