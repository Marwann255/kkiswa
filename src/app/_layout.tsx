import { Stack } from 'expo-router';

/**
 * Root layout: a headerless Stack. Tab screens live in the `(tabs)` group
 * (Home / Explore), which provides its own bottom tab bar; non-tab pages
 * (`brands/[slug]`, `items/[itemId]`) keep the mock's `SiteHeader` for
 * in-content navigation.
 */
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
