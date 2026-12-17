import { Slot } from 'expo-router';

/**
 * Layout for the `(tabs)` route group.
 *
 * The group originally carried a bottom `Tabs` navigator (Home / Explore).
 * The tab bar was removed at the owner's request (2026-12-16); the group now
 * only exists as a route folder (a plain `Slot`) so the screens keep their
 * URLs (`/home`, `/explore`, `/virtual-try-on`) without any footer tab bar.
 * If the owner wants tabs back later, restore the `Tabs` navigator here
 * (screen entries for `home` and `explore`, `href: null` for
 * `virtual-try-on` if it should stay hidden).
 */
export default function GroupLayout() {
  return <Slot />;
}
