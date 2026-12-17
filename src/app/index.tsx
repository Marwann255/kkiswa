import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { CopyStyle } from '@/components/home/copy-style';
import { Tokens } from '@/constants/dolap-tokens';

/**
 * Free `/` route.
 *
 * The Dolap landing was moved to the `(tabs)` group on 2026-12-15
 * (`(tabs)/home.tsx`, at `/home`), so this file is a minimal placeholder the
 * owner can build on as their own route. Until then it links into the app.
 */
export default function IndexScreen() {
  return (
    <View style={styles.root}>
      <Text style={[CopyStyle.headlineLg, { color: Tokens.color.onSurface }]}>
        Dolap is at /home
      </Text>
      <Text
        style={[
          CopyStyle.bodyLg,
          { color: Tokens.color.onSurfaceVariant, textAlign: 'center' },
        ]}>
        This is the new free `/` route. The landing page now lives at{' '}
        <Text style={{ color: Tokens.color.primary, fontWeight: '600' }}>/home</Text>.
      </Text>
      <Link href="/home" style={styles.linkBtn}>
        <Text style={[CopyStyle.labelLg, { color: Tokens.color.onPrimary }]}>
          Open the home tab
        </Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Tokens.color.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.gutter.lg,
    paddingHorizontal: Tokens.gutter.xl,
  },
  linkBtn: {
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.md,
    borderRadius: Tokens.radius.full,
    backgroundColor: Tokens.color.primary,
  },
});
