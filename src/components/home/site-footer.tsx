import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Tokens } from '@/constants/dolap-tokens';
import { brandNameAr, brandNameEn, footer } from '@/constants/home-data';

import { CopyStyle } from '@/components/home/copy-style';

/** Bottom bar of the landing page: brand mark, descriptor, try-on note. */
export function SiteFooter({
  style,
}: {
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.footer, style]}>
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
        <View style={styles.left}>
          <Text style={[CopyStyle.titleMd, { color: Tokens.color.primary }]}>
            {brandNameEn}
          </Text>
          <Text
            style={[CopyStyle.bodySm, { color: Tokens.color.onSurfaceVariant }]}
            lang="ar">
            {brandNameAr}
          </Text>
          {/* <Text style={[CopyStyle.bodySm, { color: Tokens.color.onSurfaceVariant }]}>
            {footer.descriptor}
          </Text> */}
        </View>
        <Text
          style={[
            CopyStyle.labelMd,
            { color: Tokens.color.secondary, fontVariant: ['tabular-nums'] },
          ]}>
          {footer.tryOnNote}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    backgroundColor: Tokens.color.surfaceContainerLow,
  },
  inner: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Tokens.gutter.md,
    paddingVertical: Tokens.gutter.lg,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Tokens.gutter.sm,
    flexShrink: 1,
  },
});
