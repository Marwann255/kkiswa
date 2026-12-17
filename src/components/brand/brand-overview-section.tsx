import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CopyStyle } from '@/components/home/copy-style';
import { DIcon } from '@/components/home/icon';
import { Tokens } from '@/constants/dolap-tokens';
import type { Brand } from '@/constants/brand-data';

/**
 * Top of the brand profile: back link, banner image, the identity row
 * (monogram + name + verification + one-line description), an optional
 * "permission pending" note (AGENTS.md rule 13), and the compact stats
 * strip (pieces / try-ons).
 */
export function BrandOverviewSection({
  brand,
  isMobile,
  style,
}: {
  brand: Brand;
  isMobile: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.section, style]}>
      <Link href="/brands" asChild>
        <Pressable
          className="d-press"
          style={styles.backLink}
          accessibilityRole="link"
          accessibilityLabel="Back to all brands">
          <DIcon name="arrow_back" size={18} tint={Tokens.color.onSurfaceVariant} />
          <Text style={[CopyStyle.labelLg, { color: Tokens.color.onSurfaceVariant }]}>
            All Brands
          </Text>
        </Pressable>
      </Link>

      <View style={styles.banner}>
        <Image
          source={{ uri: brand.bannerImage }}
          style={styles.bannerImg}
          resizeMode="cover"
          accessibilityLabel={brand.bannerImageAlt}
        />
      </View>

      <View
        style={[
          styles.identityRow,
          isMobile ? { flexDirection: 'column', alignItems: 'flex-start' } : { flexDirection: 'row' },
        ]}>
        <View style={styles.identityLeft}>
          {/* Brand monogram: the mock renders the brand's Arabic mark
              (خط) on a primary circle. Brands without an Arabic mark
              (e.g. SN2 Studios, Latin-only) fall back to the name's first
              letter — never invent an Arabic mark for a real brand. */}
          <View style={styles.monogram}>
            <Text
              lang={brand.nameAr ? 'ar' : undefined}
              style={[
                CopyStyle.headlineLg,
                {
                  color: Tokens.color.onPrimary,
                  fontFamily: Tokens.font.display,
                  fontSize: brand.nameAr ? undefined : 20,
                },
              ]}>
              {brand.nameAr ?? brand.name.slice(0, 1)}
            </Text>
          </View>
          <View style={styles.identityText}>
            <View style={styles.nameRow}>
              <Text
                style={[CopyStyle.headlineLg, { color: Tokens.color.onSurface }]}
                accessibilityRole="header">
                {brand.name}
              </Text>
              {brand.nameAr ? (
                <Text
                  lang="ar"
                  style={[CopyStyle.titleMd, { color: Tokens.color.onSurfaceVariant }]}>
                  {brand.nameAr}
                </Text>
              ) : null}
              {brand.verified ? (
                <DIcon
                  name="verified"
                  size={18}
                  tint={Tokens.color.secondary}
                  accessibilityLabel="Verified Egyptian Brand"
                />
              ) : null}
            </View>
            <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}>
              {brand.description}
            </Text>
            {brand.permissionNote ? (
              <View
                style={styles.permissionNote}
                accessibilityLabel="Permission notice">
                <DIcon name="error" size={14} tint={Tokens.color.onErrorContainer} />
                <Text
                  style={[CopyStyle.bodySm, { color: Tokens.color.onErrorContainer }]}>
                  {brand.permissionNote}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View
          style={[
            styles.identityRight,
            isMobile ? { alignSelf: 'stretch' } : undefined,
          ]}>
          <View
            style={styles.statsStrip}
            accessibilityLabel={`Brand stats: ${brand.stats.pieces} pieces, ${brand.stats.tryOns} try-ons`}
            accessibilityElementsHidden>
            <View style={styles.stat}>
              <Text style={[CopyStyle.titleMd, { color: Tokens.color.onSurface, fontVariant: ['tabular-nums'] }]}>
                {brand.stats.pieces}
              </Text>
              <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
                Pieces
              </Text>
            </View>
            <View style={[styles.stat, { borderLeftWidth: 1, borderColor: Tokens.color.outlineVariant }]}>
              <Text style={[CopyStyle.titleMd, { color: Tokens.color.secondary, fontVariant: ['tabular-nums'] }]}>
                {brand.stats.tryOns}
              </Text>
              <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
                Try-On
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Tokens.gutter.lg,
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.xs,
    alignSelf: 'flex-start',
    paddingVertical: Tokens.gutter.xs,
  },
  banner: {
    width: '100%',
    height: 256,
    borderRadius: Tokens.radius.xl,
    backgroundColor: Tokens.color.surfaceContainer,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  bannerImg: { flex: 1, width: '100%' },
  identityRow: {
    gap: Tokens.gutter.xl,
    alignItems: 'center',
  },
  identityLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Tokens.gutter.lg,
    flexShrink: 1,
  },
  monogram: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Tokens.color.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  identityText: {
    gap: Tokens.gutter.xs,
    flexShrink: 1,
  },
  permissionNote: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexWrap: 'wrap',
    gap: Tokens.gutter.xs,
    paddingVertical: 4,
    paddingHorizontal: Tokens.gutter.sm,
    borderRadius: Tokens.radius.sm,
    backgroundColor: Tokens.color.errorContainer,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.sm,
    flexWrap: 'wrap',
  },
  identityRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.md,
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: Tokens.radius.xl,
    backgroundColor: Tokens.color.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    paddingHorizontal: Tokens.gutter.lg,
    paddingVertical: Tokens.gutter.sm,
    gap: Tokens.gutter.lg,
  },
  stat: {
    alignItems: 'center',
    paddingVertical: Tokens.gutter.xs,
    paddingHorizontal: Tokens.gutter.md,
  },
});
