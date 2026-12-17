import * as ImagePicker from 'expo-image-picker';
import { Image, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CopyStyle } from '@/components/home/copy-style';
import { DIcon } from '@/components/home/icon';
import { Tokens } from '@/constants/dolap-tokens';

/**
 * Full-body photo picker for the try-on flow (Phase 4 client prep).
 *
 * Uses `expo-image-picker` (SDK 58): on web `launchImageLibraryAsync`
 * opens the browser's file picker and on native a gallery sheet.
 *
 * Privacy: photos are sensitive data (AGENTS.md rules 7, 10). In this
 * build they live only in memory for the current try-on job — they are
 * never persisted, logged, or sent to a third party (the active provider
 * is the mock, which makes no network calls). Until the real
 * server-side pipeline lands there is no consent gate yet — D11 (age
 * limit + consent wording) is open.
 */
export function PhotoPicker({
  photoUri,
  onSelect,
  onClear,
  style,
}: {
  photoUri: string | null;
  onSelect: (uri: string) => void;
  onClear: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const pick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
    if (result.canceled || result.assets.length === 0) return;
    onSelect(result.assets[0].uri);
  };

  return (
    <View style={[styles.card, { borderColor: photoUri ? Tokens.color.primary : undefined }, style]}>
      <Text style={[CopyStyle.labelLg, { color: Tokens.color.onSurface }]}>
        1 · Your full-body photo
      </Text>
      <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}>
        Well-lit, single person, whole body visible. Private — used in memory
        only for this preview, never stored or shared in this build.
      </Text>

      {/* Photo is the star of this step: it takes the full width of the
          card, with the buttons underneath. The empty (no-photo) state
          keeps the same footprint so the layout never jumps on pick. */}
      {photoUri ? (
        <View style={styles.previewShell}>
          <Image
            source={{ uri: photoUri }}
            style={styles.preview}
            accessibilityLabel="Your uploaded full-body photo"
          />
        </View>
      ) : (
        <View style={[styles.previewShell, styles.previewEmpty]}>
          <DIcon name="photo_camera" size={36} tint={Tokens.color.onSurfaceVariant} />
          <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}>
            No photo yet — pick or upload one below
          </Text>
        </View>
      )}
      <View style={styles.actions}>
        {photoUri ? (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Replace photo"
              onPress={() => void pick()}
              style={styles.actionBtn}>
              <Text style={[CopyStyle.labelMd, { color: Tokens.color.primary }]}>Replace</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Remove photo"
              onPress={onClear}
              style={styles.actionBtn}>
              <Text style={[CopyStyle.labelMd, { color: Tokens.color.error }]}>Remove</Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Pick or upload a full-body photo"
            onPress={() => void pick()}
            style={[styles.actionBtn, styles.pickBtn]}>
            <DIcon name="photo_camera" size={18} tint={Tokens.color.onPrimary} />
            <Text style={[CopyStyle.labelLg, { color: Tokens.color.onPrimary }]}>Pick or upload photo</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Tokens.gutter.md,
    padding: Tokens.gutter.lg,
    borderRadius: Tokens.radius.xl,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  previewShell: {
    // Full card width so the photo reads properly; 3:4 like the garment
    // cards. (Was a 112×144 thumbnail beside the buttons — too small.)
    alignSelf: 'stretch',
    width: '100%',
    aspectRatio: 3 / 4,
    maxHeight: 340,
    borderRadius: Tokens.radius.lg,
    overflow: 'hidden',
    backgroundColor: Tokens.color.surfaceContainer,
  },
  previewEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.gutter.sm,
    padding: Tokens.gutter.lg,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    borderStyle: 'dashed',
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  actions: {
    flexDirection: 'row',
    gap: Tokens.gutter.sm,
    flexWrap: 'wrap',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.gutter.sm,
    borderRadius: Tokens.radius.md,
    paddingHorizontal: Tokens.gutter.lg,
    paddingVertical: Tokens.gutter.md,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
    backgroundColor: Tokens.color.surfaceContainerLow,
  },
  pickBtn: {
    backgroundColor: Tokens.color.primary,
    borderColor: Tokens.color.primary,
  },
});
