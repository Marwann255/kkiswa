import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

import { Tokens } from '@/constants/dolap-tokens';

import { webClass } from '@/components/motion/motion';
import { CopyStyle } from './copy-style';
import { DIcon } from './icon';

/**
 * Buttons from the design mock:
 * - `primary`: primary background, onPrimary text.
 * - `secondary`: secondary-container background, onSecondaryContainer text.
 * - `link`: primary-color text, e.g. "View all pieces".
 *
 * With an `href` the control is an expo-router `Link`. Without one it renders
 * a plain (non-interactive) control — used for CTAs whose destination screen
 * is not built yet (e.g. virtual try-on), so the mock's states stay honest.
 */
export function CtaButton({
  label,
  icon,
  variant = 'primary',
  href,
  style,
}: {
  label: string;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'link';
  href?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const color =
    variant === 'primary'
      ? Tokens.color.onPrimary
      : variant === 'secondary'
        ? Tokens.color.onSecondaryContainer
        : Tokens.color.primary;
  const boxClassName =
    variant === 'link'
      ? 'd-press'
      : variant === 'primary'
        ? 'd-btn d-btn-primary'
        : 'd-btn';

  const boxStyle =
    variant === 'link'
      ? [styles.cta, styles.ctaLink, style]
      : [styles.cta, styles.ctaSolid, variant === 'secondary' ? styles.ctaSecondary : styles.ctaPrimary, style];

  const labelStyle: StyleProp<TextStyle> = [CopyStyle.labelLg, { color }];

  const inner = (
    <>
      {icon ? <DIcon name={icon} size={18} tint={color} style={styles.ctaIcon} /> : null}
      <Text style={labelStyle}>{label}</Text>
    </>
  );

  if (href) {
    return (
      <Link href={href as never} asChild>
        <Pressable
          {...webClass(boxClassName)}
          style={StyleSheet.flatten(boxStyle)}
          accessibilityRole="link"
          accessibilityLabel={label}>
          {inner}
        </Pressable>
      </Link>
    );
  }
  return (
    <View
      {...webClass(boxClassName)}
      style={boxStyle}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="Coming soon">
      {inner}
    </View>
  );
}

const styles = StyleSheet.create({
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.gutter.sm,
    alignSelf: 'flex-start',
  },
  ctaSolid: {
    paddingVertical: Tokens.gutter.sm,
    paddingHorizontal: Tokens.gutter.xl,
    borderRadius: Tokens.radius.md,
  },
  ctaPrimary: {
    backgroundColor: Tokens.color.primary,
  },
  ctaSecondary: {
    backgroundColor: Tokens.color.secondaryContainer,
  },
  ctaLink: {
    padding: 0,
    paddingVertical: Tokens.gutter.xs,
  },
  ctaIcon: {
    width: 18,
    height: 18,
  },
});
