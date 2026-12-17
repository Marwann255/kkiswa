import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { webClass } from '@/components/motion/motion';
import { SiteFooter } from '@/components/home/site-footer';
import { SiteHeader } from '@/components/home/site-header';
import { CopyStyle } from '@/components/home/copy-style';
import { DIcon } from '@/components/home/icon';
import { Tokens } from '@/constants/dolap-tokens';
import { findItemByName } from '@/constants/brand-data';
import { tryOnService, useTryOnJob } from '@/services/try-on';
import { GarmentPicker, type TryOnGarmentChoice } from '@/components/try-on/garment-picker';
import { PhotoPicker } from '@/components/try-on/photo-picker';

/**
 * Virtual try-on screen — wired to the provider-agnostic try-on service.
 *
 * STATUS: mock (AGENTS.md rule 9). The active provider is the in-browser
 * `MockProvider` (`src/services/try-on/mock-provider.ts`): no AI, no network
 * calls, no billing. A job "completes" after a few seconds and its
 * "result" is the *garment* photo — an honest stand-in, clearly labeled on
 * screen. Swapping in a real vendor later means replacing the provider in
 * `src/services/try-on/index.ts` only; this screen and its contract stay.
 *
 * Deep link: an item's "Try On" button/badge links here with
 * `?garment=<item name>` (see `tryOnHref` in `brand-data.ts`), which
 * pre-selects that garment — the user then only needs to add their photo.
 *
 * What is intentionally NOT here yet (Phase 4): credit billing/capture
 * (D4 open — the mock provider costs nothing), the consent/age gate
 * (D11 open), and server-side private storage. The picked photo lives in
 * memory for the job; nothing is uploaded, logged, or persisted.
 */
export default function VirtualTryOnScreen() {
  const { garment: garmentParam } = useLocalSearchParams<{ garment?: string }>();
  const initialGarment = useMemo(
    () => (garmentParam ? findItemByName(garmentParam) : undefined),
    [garmentParam],
  );

  const { input, status, progress, job, error, submit, reset } = useTryOnJob();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [garment, setGarment] = useState<TryOnGarmentChoice | null>(
    initialGarment ?? null,
  );

  const busy = status === 'submitting' || status === 'processing';
  const terminal = status === 'completed' || status === 'failed';
  const canSubmit = photoUri !== null && garment !== null && !busy && !terminal;

  const onGenerate = () => {
    if (!photoUri || !garment) return;
    void submit({
      photo: { uri: photoUri, label: 'Uploaded photo' },
      garment: {
        name: garment.item.name,
        garmentImageUri: garment.item.image,
        category: garment.item.category,
      },
    });
  };

  const startOver = () => {
    reset();
    setPhotoUri(null);
    setGarment(null);
  };

  /**
   * Download the (mock) result image.
   *
   * Web: fetch the image as a Blob and save it via an object URL — this
   * works even for the cross-origin mock source, and avoids opening the
   * brand's CDN image in a new tab. If the fetch fails (e.g. a CDN without
   * CORS), fall back to opening the image so the user can save it
   * manually. Native: hand the URL to the OS share sheet (web-first build;
   * the real Phase 4 pipeline returns a private signed URL, which this same
   * path will download).
   */
  const downloadResult = async () => {
    if (!job?.resultImageUri) return;
    const uri = job.resultImageUri;
    const slug = (input?.garment.name ?? 'garment')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      try {
        const res = await fetch(uri, { mode: 'cors' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        const ext = /\.([a-zA-Z0-9]{2,5})(?:[?#]|$)/.exec(uri)?.[1]?.toLowerCase();
        const safeExt = ext && ['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic'].includes(ext)
          ? ext
          : 'jpg';
        const objectUrl = URL.createObjectURL(
          new Blob([blob], { type: blob.type || `image/${safeExt === 'jpg' ? 'jpeg' : safeExt}` }),
        );
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = `mock-try-on-${slug}.${safeExt}`;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 10_000);
      } catch {
        // No CORS / fetch failed — open the image so the user can save it.
        window.open(uri, '_blank', 'noopener');
      }
    } else {
      await Share.share({ title: 'My try-on result (mock)', url: uri });
    }
  };

  const locked = busy ? { opacity: 0.6, pointerEvents: 'none' as const } : undefined;

  return (
    <View style={styles.root}>
      <SiteHeader />
      <ScrollView
        style={styles.scroller}
        contentContainerStyle={styles.scrollContent}
        bounces={false}>
        <View style={styles.page}>
          <Text style={[CopyStyle.headlineLg, { color: Tokens.color.onSurface }]}>
            Virtual try-on
          </Text>
          <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant, maxWidth: 640 }]}>
            Upload a full-body photo and pick a garment to preview it on
            yourself.{' '}
            <Text style={{ fontWeight: '600' }}>
              This is a mock preview: no AI runs in this build, nothing is
              charged, the result reuses the garment photo, and your photo
              stays on this device (never stored or shared).
            </Text>
          </Text>

          <PhotoPicker
            photoUri={photoUri}
            onSelect={setPhotoUri}
            onClear={() => setPhotoUri(null)}
            style={locked}
          />

          <GarmentPicker
            selected={garment?.item ?? null}
            onSelect={setGarment}
            style={locked}
          />

          <Text style={[CopyStyle.bodySm, { color: Tokens.color.onSurfaceVariant }]}>
            Cost when live: 1 try-on credit per image (EGP value pending
            pricing approval). A failed job never costs a credit.
          </Text>

          {status === 'failed' && error ? (
            <View style={styles.errorCard}>
              <DIcon name="error" size={18} tint={Tokens.color.onErrorContainer} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={[CopyStyle.titleSm, { color: Tokens.color.onErrorContainer }]}>
                  Try-on failed
                </Text>
                <Text style={[CopyStyle.bodyMd, { color: Tokens.color.onErrorContainer }]}>
                  {error}
                </Text>
              </View>
              <View style={styles.errorActions}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Try again"
                  onPress={onGenerate}
                  style={styles.retryBtn}>
                  <Text style={[CopyStyle.labelMd, { color: Tokens.color.onErrorContainer }]}>
                    Try again
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Start over"
                  onPress={startOver}
                  style={styles.startOverBtn}>
                  <Text style={[CopyStyle.labelMd, { color: Tokens.color.onSurfaceVariant }]}>
                    Start over
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : status === 'completed' && job?.resultImageUri ? (
            <View style={styles.resultCard}>
              <Text style={[CopyStyle.labelLg, { color: Tokens.color.onSurface }]}>
                3 · Mock result
              </Text>
              <View style={styles.resultShell}>
                <Image
                  source={{ uri: job.resultImageUri }}
                  style={styles.resultImage}
                  accessibilityLabel={`Mock try-on result for ${input?.garment.name ?? 'the selected garment'}`}
                />
              </View>
              <Text style={[CopyStyle.bodySm, { color: Tokens.color.onSurfaceVariant }]}>
                Generated by: {job.producedBy ?? tryOnService.name}. This is
                not an AI try-on — it is the garment photo returned as a mock
                result. A real provider (Phase 4) will render the garment on
                your photo server-side and charge one credit only on success.
              </Text>
              <View style={styles.resultActions}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={
                    Platform.OS === 'web'
                      ? 'Download this mock result image'
                      : 'Share this mock result image'
                  }
                  onPress={() => void downloadResult()}
                  style={styles.primaryBtn}>
                  <DIcon name="download" size={18} tint={Tokens.color.onPrimary} />
                  <Text style={[CopyStyle.labelLg, { color: Tokens.color.onPrimary }]}>
                    {Platform.OS === 'web' ? 'Download' : 'Save'} image
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Try another garment"
                  onPress={startOver}
                  style={styles.ghostBtn}>
                  <DIcon name="auto_awesome" size={18} tint={Tokens.color.primary} />
                  <Text style={[CopyStyle.labelLg, { color: Tokens.color.primary }]}>
                    Try another
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <>
              {busy && (
                <View style={styles.progressCard}>
                  <Text
                    style={[CopyStyle.bodyMd, { color: Tokens.color.onSurfaceVariant }]}>
                    Generating… {Math.round(progress * 100)}% (mock — a few
                    seconds)
                  </Text>
                  <View style={styles.progressTrack}>
                    <View
                      {...webClass('d-shimmer')}
                      style={[
                        styles.progressFill,
                        { width: `${Math.round(progress * 100)}%` },
                      ]}
                    />
                  </View>
                </View>
              )}
              <Pressable
                {...(canSubmit ? webClass('d-btn d-btn-primary') : {})}
                accessibilityRole="button"
                accessibilityLabel="Generate mock try-on"
                disabled={!canSubmit}
                onPress={onGenerate}
                style={[styles.primaryBtn, !canSubmit && styles.primaryBtnDisabled]}>
                <DIcon
                  name="auto_awesome"
                  size={18}
                  tint={canSubmit ? Tokens.color.onPrimary : Tokens.color.onSurfaceVariant}
                />
                <Text
                  style={[
                    CopyStyle.labelLg,
                    { color: canSubmit ? Tokens.color.onPrimary : Tokens.color.onSurfaceVariant },
                  ]}>
                  Generate try-on (mock)
                </Text>
              </Pressable>
              {!canSubmit && !busy ? (
                <Text style={[CopyStyle.bodySm, { color: Tokens.color.onSurfaceVariant }]}>
                  {photoUri
                    ? 'Pick a garment to continue.'
                    : garment
                      ? 'Pick a photo to continue.'
                      : 'Pick a photo and a garment to continue.'}
                </Text>
              ) : null}
            </>
          )}
        </View>
        <SiteFooter />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Tokens.color.surface,
  },
  scroller: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  page: {
    width: '100%',
    maxWidth: Tokens.contentWidth,
    alignSelf: 'center',
    paddingHorizontal: Tokens.gutter.xl,
    paddingTop: Tokens.gutter.lg,
    paddingBottom: Tokens.gutter.xl,
    gap: Tokens.gutter.md,
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.gutter.md,
    padding: Tokens.gutter.lg,
    borderRadius: Tokens.radius.lg,
    backgroundColor: Tokens.color.errorContainer,
  },
  errorActions: {
    gap: Tokens.gutter.sm,
  },
  retryBtn: {
    paddingHorizontal: Tokens.gutter.lg,
    paddingVertical: Tokens.gutter.sm,
    borderRadius: Tokens.radius.md,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  startOverBtn: {
    paddingHorizontal: Tokens.gutter.lg,
    paddingVertical: Tokens.gutter.sm,
    borderRadius: Tokens.radius.md,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  resultCard: {
    gap: Tokens.gutter.md,
    padding: Tokens.gutter.lg,
    borderRadius: Tokens.radius.xl,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.primary,
  },
  // Full card width, 3:4 (matches the uploaded-photo size) so the result
  // reads clearly. (Was a 200×250 thumbnail, top-aligned.)
  resultShell: {
    alignSelf: 'stretch',
    width: '100%',
    aspectRatio: 3 / 4,
    maxHeight: 560,
    borderRadius: Tokens.radius.lg,
    overflow: 'hidden',
    backgroundColor: Tokens.color.surfaceContainer,
  },
  resultActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Tokens.gutter.sm,
  },
  resultImage: {
    width: '100%',
    height: '100%',
  },
  progressCard: {
    gap: Tokens.gutter.sm,
    padding: Tokens.gutter.lg,
    borderRadius: Tokens.radius.lg,
    backgroundColor: Tokens.color.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Tokens.color.surfaceContainerHigh,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: Tokens.color.primary,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    gap: Tokens.gutter.sm,
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.md,
    borderRadius: Tokens.radius.md,
    backgroundColor: Tokens.color.primary,
  },
  primaryBtnDisabled: {
    backgroundColor: Tokens.color.surfaceContainerHigh,
  },
  ghostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.gutter.sm,
    paddingHorizontal: Tokens.gutter.xl,
    paddingVertical: Tokens.gutter.md,
    borderRadius: Tokens.radius.md,
    borderWidth: 1,
    borderColor: Tokens.color.outlineVariant,
  },
});
