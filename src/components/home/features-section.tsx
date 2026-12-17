import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { useReveal, webClass } from '@/components/motion/motion';
import { Tokens } from '@/constants/dolap-tokens';
import { features } from '@/constants/home-data';

import { CopyStyle } from './copy-style';
import { DIcon } from './icon';
import { useResponsive } from './use-responsive';

/**
 * "Why shopping on Dolap feels easier" — three feature cards.
 * Desktop: 3 columns. Mobile: stacked.
 */
export function FeaturesSection({
  style,
}: {
  style?: StyleProp<ViewStyle>;
}) {
  const { isMobile } = useResponsive();
  const reveal = useReveal();

  return (
    <View ref={reveal} {...webClass('d-reveal')} style={[styles.band, style]}>
      <View style={styles.inner}>
        <View style={styles.headRow}>
          <Text style={[CopyStyle.headlineLg, { color: Tokens.color.onSurface }]}>
            {features.title}
          </Text>
          <Text style={[CopyStyle.labelMd, { color: Tokens.color.primary }]}>
            {features.kicker}
          </Text>
        </View>

        <View
          {...webClass('d-stagger')}
          style={isMobile ? styles.gridMobile : styles.gridDesktop}>
          {features.items.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              body={item.body}
              tone={item.tone}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

function FeatureCard({
  icon,
  title,
  body,
  tone,
}: {
  icon: string;
  title: string;
  body: string;
  tone: 'terracotta' | 'green';
}) {
  const iconBg = tone === 'green' ? Tokens.color.secondaryContainer : Tokens.color.surfaceVariant;
  const iconTint = tone === 'green' ? Tokens.color.onSecondaryContainer : Tokens.color.primary;

  return (
    <View {...webClass('d-card')} style={styles.card}>
      <View
        style={[
          styles.iconDisc,
          { backgroundColor: iconBg },
        ]}>
        <DIcon name={icon} size={22} tint={iconTint} />
      </View>
      <Text style={[CopyStyle.titleMd, { color: Tokens.color.onSurface }]}>
        {title}
      </Text>
      <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}>
        {body}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    backgroundColor: Tokens.color.surfaceContainerLow,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    paddingVertical: Tokens.gutter.xl,
  },
  inner: {
    width: '100%',
    maxWidth: Tokens.contentWidth,
    alignSelf: 'center',
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.lg,
    gap: Tokens.gutter.xl,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Tokens.gutter.md,
  },
  gridDesktop: {
    flexDirection: 'row',
    gap: Tokens.gutter.lg,
  },
  gridMobile: {
    flexDirection: 'column',
    gap: Tokens.gutter.lg,
  },
  card: {
    flex: 1,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    borderRadius: Tokens.radius.xl,
    padding: Tokens.gutter.lg,
    gap: Tokens.gutter.md,
  },
  iconDisc: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
