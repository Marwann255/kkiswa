/**
 * Content for the brand profile page (route `/brands/[slug]`).
 *
 * STATUS: design-mock placeholder content, transcribed from the approved
 * brand-profile mock ("Dolap — Website Brand Profile"). The brand identity,
 * stats, pieces, image URLs, and prices below are placeholders from the
 * design file — NOT real catalog data, verified brand claims, or approved
 * prices. They must be replaced with the approved partner catalog before
 * launch (see AGENTS.md rule 13 and open decisions D3/D4). None of this is
 * wired to a live catalog, auth, or billing; "Save" in the UI is local
 * (per-visit) visual state only and not persisted. (`stats.rating` is
 * still part of the data model but is not rendered anymore.)
 *
 * PERMISSION EXCEPTION — SN2 Studios (`sn2-studios`, added 2026-12-17):
 * this brand's real name, product names, descriptions, prices, and product
 * photos are used from the brand's public site (sn2studios.co, Shopify
 * product JSON) **without the brand's permission** — a rule 13 exception
 * the owner explicitly approved for this brand while waiting on permission
 * (recorded in AGENTS.md). The brand is marked `verified: false` and every
 * SN2 item records its source in `imageAlt`. **The website must not launch
 * while SN2 Studios permission is outstanding** (owner instruction,
 * 2026-12-17). A subset only — 5 of the brand's ~62 products — is used;
 * prices are real list prices captured 2026-12-17 and are stale until the
 * brand approves live data.
 */

/**
 * Garment categories. Shared by the brand-profile filter chips and the
 * "Explore" screen's sections (the same four sections as the home "Shop by
 * Category" tiles: Tops / Bottoms / Knitwear / Shoes).
 */
export type BrandItemCategory = 'tops' | 'bottoms' | 'knitwear' | 'shoes';

/**
 * Content for an item's detail page (`/brands/:brand/items/:itemId`).
 * Present on items the approved item-detail mock covers; without it the
 * brand card doesn't deep-link to a detail page.
 */
export type BrandItemDetail = {
  /** URL slug of the item within its brand. */
  slug: string;
  /** Full description shown on the item page. */
  description: string;
  /** Material badge overlaid on the hero photo. */
  fabricBadge: string;
  /** Offered sizes, in display order. */
  sizes: string[];
  /** Pre-selected size from the mock design. */
  initialSize: string;
};

export type BrandItem = {
  name: string;
  /** Display name on the card (the mock uses a shortened form for one item). */
  cardName: string;
  price: string;
  image: string;
  imageAlt: string;
  category: BrandItemCategory;
  /** Whether the mock marks this piece as try-on eligible. */
  tryOnAvailable: boolean;
  /** Initial "saved" state from the mock design (visual only). */
  initiallySaved: boolean;
  detail?: BrandItemDetail;
};

export type BrandCategory = {
  key: 'all' | BrandItemCategory;
  label: string;
};

export type Brand = {
  slug: string;
  name: string;
  /**
   * Arabic mark of the brand name. Do not translate. `undefined` when the
   * brand has no Arabic mark of its own (e.g. SN2 Studios is Latin-only;
   * the overview section then falls back to the name's first letter and
   * hides the duplicate name text).
   */
  nameAr?: string;
  /**
   * Logo monogram (a single letter) for the Explore brand switcher and the
   * brands listing. Rendered on a circle in `accent`.
   */
  monogram: string;
  /** Accent color (hex) for the brand's logo mark — mock palette values. */
  accent: string;
  verified: boolean;
  description: string;
  /**
   * SHOWN IN THE UI when present: a note that this brand's content is not
   * yet licensed (AGENTS.md rule 13). Only used for brands whose real
   * content is being used while permission is pending.
   */
  permissionNote?: string;
  bannerImage: string;
  bannerImageAlt: string;
  stats: {
    pieces: number;
    tryOns: number;
    /** Real or verified rating only; `undefined` when none exists. */
    rating?: string;
  };
  categories: BrandCategory[];
  items: BrandItem[];
};

/**
 * The four "Explore" screen sections (route `/explore`). The same four
 * categories as the home "Shop by Category" tiles. Each section renders the
 * active brand's garments in that category.
 */
export const exploreSections: { key: BrandItemCategory; label: string }[] = [
  { key: 'tops', label: 'Tops' },
  { key: 'bottoms', label: 'Bottoms' },
  { key: 'knitwear', label: 'Knitwear' },
  { key: 'shoes', label: 'Shoes' },
];

/** All brands in the mock catalog, in display order. */
export function brandList(): Brand[] {
  return Object.values(brands);
}

/**
 * Helpers for resolving the item-detail route (`/items/:itemId`).
 *
 * Item slugs are globally unique in the mock (one brand, four items). The
 * lookup returns the owning brand so the breadcrumb can show it. With a
 * multi-brand catalog (Phase 2) these become DB lookups, not in-memory scans.
 */
export function findItemBySlug(
  itemSlug: string | undefined,
): { brand: Brand; item: BrandItem } | undefined {
  if (!itemSlug) return undefined;
  for (const brand of Object.values(brands)) {
    const item = brand.items.find((b) => b.detail?.slug === itemSlug);
    if (item) return { brand, item };
  }
  return undefined;
}

/** Deep link to the item detail page; `undefined` when the item has no detail page. */
export function itemHref(item: BrandItem): string | undefined {
  return item.detail ? `/items/${item.detail.slug}` : undefined;
}

/**
 * Resolve an item by exact name across the whole mock catalog (names are
 * unique in the mock). Used by the try-on screen to pre-select the garment
 * when a user arrives via an item's "Try On" button
 * (`/virtual-try-on?garment=<name>`).
 */
export function findItemByName(
  name: string,
): { brandName: string; item: BrandItem } | undefined {
  for (const brand of Object.values(brands)) {
    const item = brand.items.find((i) => i.name === name);
    if (item) return { brandName: brand.name, item };
  }
  return undefined;
}

/**
 * Deep link for an item's "Try On" button/badge. The garment name is URL-
 * encoded (`?garment=...`) so the virtual try-on screen can pre-select it.
 */
export function tryOnHref(item: BrandItem): string {
  return `/virtual-try-on?garment=${encodeURIComponent(item.name)}`;
}

/**
 * The only brand in the mock design: Khatt Studio. All of the following is
 * placeholder design content (see file banner above).
 */
export const brands: Record<string, Brand> = {
  'khatt-studio': {
    slug: 'khatt-studio',
    name: 'Khatt Studio',
    nameAr: 'خط',
    monogram: 'K',
    accent: '#973319',
    verified: true,
    description:
      'Zamalek, Cairo · Small-batch Egyptian cotton and linen essentials woven in Shubra El-Kheima.',
    bannerImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBrf-bZ6m-EolbdBbGV4VU5UvDUqtEDy2LcNtXqB-0DHJU3VrRRvQGONss5kud7xLxx752oswf1frAGb54GB04kMjof85D7PgDSQdbjmXRH_mZs6dSoVquqELTLLJBWzg-C7PB_mA-_kY5jGDG1YCMGzvQ_l4q8odR-pmce-WBtsud_2v_gPQZRVtV9c4mW-ysE_QhCbQxH6ibFcUDaHHyuXW8966qoACH9AFUI5KTTdSIysBpRU1hmzmZacH8',
    bannerImageAlt: 'Khatt Studio boutique in Zamalek, Cairo',
    stats: { pieces: 24, tryOns: 18, rating: '4.9' },
    categories: [
      { key: 'all', label: 'All' },
      { key: 'tops', label: 'Shirts & Polos' },
      { key: 'bottoms', label: 'Trousers' },
      { key: 'knitwear', label: 'Knitwear' },
    ],
    items: [
      {
        name: 'Terracotta Linen Overshirt',
        cardName: 'Terracotta Linen Overshirt',
        price: '1,450 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDbvsIFFrc8OHDMQ2sXEt87BIofRNzxwNFQws9p5Sy28GQSXc7XmaT29iNotBqyVSot0hJU-QTTlDDDoJdXoHq-qX1KF-pQzp2GsOnfEPN2bOmfU0tBis3VXGQkq8pciOBAJ2TnJUw59kWS-_9-ipEToe0EChCcL8DKyFA2DleXrIEkV1sFtV4pFKtZBFizZpFgv4xgtKts9ITuU5k0RtDudtMD6nQWQbhdJiAnTNkiW3bC3Pb3iF_B_QV_LpnSyQ',
        imageAlt: 'Terracotta Linen Overshirt',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: true,
        detail: {
          slug: 'terracotta-linen-overshirt',
          description:
            'Breathable relaxed-fit overshirt woven in Shubra El-Kheima from long-staple Egyptian cotton linen. Designed for Cairo evenings and effortless layering.',
          fabricBadge: '100% Egyptian Cotton Linen',
          sizes: ['S', 'M', 'L', 'XL'],
          initialSize: 'M',
        },
      },
      {
        name: 'Cream Knit Cotton Polo',
        cardName: 'Cream Knit Cotton Polo',
        price: '1,180 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAQXrRarjxvPpsoNvHh4EqoIRijYT9FCDU9WJPiKRG9M7jj0HmFWuQNPEPHLjfOs9h5FPihEojW1p1jj8s830lNDyXRJUWctC5gQzvCs28kL7PCkBMs8-mEbj-chxf5mqNzbV3XTvsYGE2LoIumFaQC_ZRAUKBYgcvsoor1m9uvCAYGGzKxquzEbcTV_lfO_m1fFb2zfNx-NaohAzTrg_R-MzG5PmeQDOIyZg1Z0gYNatAj1sdJCXWV_GY',
        imageAlt: 'Cream Knit Cotton Polo',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
        detail: {
          slug: 'cream-knit-cotton-polo',
          description:
            'Placeholder copy for the item-detail mock — not part of the approved design. Breathable knit cotton polo cut regular, woven from Egyptian cotton.',
          fabricBadge: 'Egyptian Cotton Knit',
          sizes: ['S', 'M', 'L', 'XL'],
          initialSize: 'M',
        },
      },
      {
        name: 'Sand Pleated Linen Trousers',
        cardName: 'Sand Pleated Trousers',
        price: '1,320 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrArNzcRQx5jDZ_WjDQoKoTQwNwWKxviRZ1EibXm4CLKI8XMdkk6d5DPtOIy1XNguDi7MV3Tvu5r58dwu70VpEn3EDWNKGbfIK9HsJoVjVxgpvz_PaoRohkrKYlg_-5-t8wtmoYc5xVQGmBjxeZ-0VYD2Lb69F3olJrDzZWaFhm_IL7Iim-Tb-lTC8-OV9ftxJlBnbPW29vP0A4eC4xI7NbsUAltJXwNyYzY-Tmo3H7oVbOgswRcL9rjrCQ0WNo',
        imageAlt: 'Sand Pleated Linen Trousers',
        category: 'bottoms',
        tryOnAvailable: false,
        initiallySaved: false,
        detail: {
          slug: 'sand-pleated-linen-trousers',
          description:
            'Placeholder copy for the item-detail mock — not part of the approved design. Wide-leg pleated trousers in breathable sand linen.',
          fabricBadge: 'Egyptian Linen',
          sizes: ['S', 'M', 'L', 'XL'],
          initialSize: 'M',
        },
      },
      {
        name: 'Nile Stripe Poplin Shirt',
        cardName: 'Nile Stripe Poplin Shirt',
        price: '1,150 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAFzT-68tU90QZU7WOagPJt98q0w5-WPLVW7U90hAkyBE7zZrTdqAl5l5ejxg3EW6CWk7mAb_i2aSFig5Q7AfHR6xKztZC7fW8Nr-xxWfbl9W5HpiuxXwue8KUdFurI9CKdeKI_Hm53l1AvA9tez9mBhBU7F0ilmOEDAsrnkdYaJIDWFgOTkltJqzqlx4zyZVCJLHaoRaEk2EDm5RI8PqxBL2x5Sx__A3MLgNc1_ZfKFfu64xcnGD0QvZyQEA',
        imageAlt: 'Nile Stripe Poplin Shirt',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
        detail: {
          slug: 'nile-stripe-poplin-shirt',
          description:
            'Placeholder copy for the item-detail mock — not part of the approved design. Light striped poplin shirt in a relaxed regular fit.',
          fabricBadge: 'Cotton Poplin',
          sizes: ['S', 'M', 'L', 'XL'],
          initialSize: 'M',
        },
      },
      {
        name: 'Ochre Cotton Cardigan',
        cardName: 'Ochre Cotton Cardigan',
        price: '1,290 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDmKAehRF6S0KsfMxo3G035dpTBFmBT_1kL-_ccn7oBv7zVUPBzF98ri3TC5Yjz4-kuD_kHMtcSgU-kE2DdVTngEt5VsKkndwSFaUt0oEwFRb_ObVni8d1mDpj_8X95OA91i9Ne4Yj5EZSI4A4FRPpGEPrGEw69mrFHT-GCkIc4bEFGjeQLKdVBJDJF4BAJFfKslaSwRd-sU98aCV6kZHRSPHsTTylNt7DtUG4SZkANiF5n71aM6YlhC0aqsQ',
        imageAlt: 'Ochre Cotton Cardigan',
        category: 'knitwear',
        tryOnAvailable: true,
        initiallySaved: false,
      },
      {
        name: 'Nile Leather Loafer',
        cardName: 'Nile Leather Loafer',
        price: '1,650 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
        imageAlt: 'Nile Leather Loafer (placeholder photo — no licensed shoe image exists yet)',
        category: 'shoes',
        tryOnAvailable: false,
        initiallySaved: false,
      },
    ],
  },

  // ——— More mock brands (added for the Explore brand switcher, 2026-12-16) ———
  // These three names already appear in the landing mock's feature copy and
  // "Fresh from Local Brands" strip. All content is placeholder (see file
  // banner): invented stats, owner-unapproved EGP prices, reused unlicensed
  // mock photos (the shoe card is a stand-in until licensed shoe imagery
  // exists). No item-detail pages yet (Phase 2), so none have `detail`.
  'nile-loom': {
    slug: 'nile-loom',
    name: 'Nile Loom',
    nameAr: 'نائلوم',
    monogram: 'N',
    accent: '#00788D',
    verified: true,
    description:
      'Maadi, Cairo · Hand-woven cotton linen and everyday workwear for Nile hot days.',
    bannerImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBrf-bZ6m-EolbdBbGV4VU5UvDUqtEDy2LcNtXqB-0DHJU3VrRRvQGONss5kud7xLxx752oswf1frAGb54GB04kMjof85D7PgDSQdbjmXRH_mZs6dSoVquqELTLLJBWzg-C7PB_mA-_kY5jGDG1YCMGzvQ_l4q8odR-pmce-WBtsud_2v_gPQZRVtV9c4mW-ysE_QhCbQxH6ibFcUDaHHyuXW8966qoACH9AFUI5KTTdSIysBpRU1hmzmZacH8',
    bannerImageAlt: 'Nile Loom workshop in Maadi, Cairo',
    stats: { pieces: 18, tryOns: 11, rating: '4.7' },
    categories: [
      { key: 'all', label: 'All' },
      { key: 'tops', label: 'Shirts' },
      { key: 'bottoms', label: 'Trousers' },
      { key: 'shoes', label: 'Shoes' },
    ],
    items: [
      {
        name: 'Indigo Cotton Linen Shirt',
        cardName: 'Indigo Cotton Linen Shirt',
        price: '1,240 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAFzT-68tU90QZU7WOagPJt98q0w5-WPLVW7U90hAkyBE7zZrTdqAl5l5ejxg3EW6CWk7mAb_i2aSFig5Q7AfHR6xKztZC7fW8Nr-xxWfbl9W5HpiuxXwue8KUdFurI9CKdeKI_Hm53l1AvA9tez9mBhBU7F0ilmOEDAsrnkdYaJIDWFgOTkltJqzqlx4zyZVCJLHaoRaEk2EDm5RI8PqxBL2x5Sx__A3MLgNc1_ZfKFfu64xcnGD0QvZyQEA',
        imageAlt: 'Indigo Cotton Linen Shirt',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
      },
      {
        name: 'Woven Linen Wide Trouser',
        cardName: 'Woven Linen Wide Trouser',
        price: '1,380 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrArNzcRQx5jDZ_WjDQoKoTQwNwWKxviRZ1EibXm4CLKI8XMdkk6d5DPtOIy1XNguDi7MV3Tvu5r58dwu70VpEn3EDWNKGbfIK9HsJoVjVxgpvz_PaoRohkrKYlg_-5-t8wtmoYc5xVQGmBjxeZ-0VYD2Lb69F3olJrDzZWaFhm_IL7Iim-Tb-lTC8-OV9ftxJlBnbPW29vP0A4eC4xI7NbsUAltJXwNyYzY-Tmo3H7oVbOgswRcL9rjrCQ0WNo',
        imageAlt: 'Woven Linen Wide Trouser',
        category: 'bottoms',
        tryOnAvailable: false,
        initiallySaved: false,
      },
      {
        name: 'Sand Woven Flat Sandal',
        cardName: 'Sand Woven Flat Sandal',
        price: '980 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
        imageAlt: 'Sand Woven Flat Sandal (placeholder photo — no licensed shoe image exists yet)',
        category: 'shoes',
        tryOnAvailable: false,
        initiallySaved: false,
      },
    ],
  },

  'qamar-wear': {
    slug: 'qamar-wear',
    name: 'Qamar Wear',
    nameAr: 'قمر وير',
    monogram: 'Q',
    accent: '#2B685A',
    verified: true,
    description:
      'Giza · Modest essentials and siwa-inspired silhouettes, cut in small seasonal batches.',
    bannerImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrD1nwhuav6s-kuZ1W6lzBLFMGOM_ybINLeX723VeatCUC-QfSH4_aqnXSdDATtB2pSfeLZIKf-Q_fsPpEXuJuxgTSX79o9ArPm8bFyFHxW8a7vu3GnM78TQURnKjIGQEUB9zN8LVfCfW3magD1AXd4aLXuRWrR29CYPwr87JXK9AN_hTWlAo84BXG0YKBHK3GqZUBizE7_zrGYfUdjqeRt5AWhfPOok3cl5-TPgExnOxbZXLcPnNGcFMPwu',
    bannerImageAlt: 'Qamar Wear boutique in Giza',
    stats: { pieces: 31, tryOns: 24, rating: '4.8' },
    categories: [
      { key: 'all', label: 'All' },
      { key: 'tops', label: 'Tops' },
      { key: 'knitwear', label: 'Knitwear' },
      { key: 'shoes', label: 'Shoes' },
    ],
    items: [
      {
        name: 'Siwa Cotton Kaftan',
        cardName: 'Siwa Cotton Kaftan',
        price: '1,890 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDmKAehRF6S0KsfMxo3G035dpTBFmBT_1kL-_ccn7oBv7zVUPBzF98ri3TC5Yjz4-kuD_kHMtcSgU-kE2DdVTngEt5VsKkndwSFaUt0oEwFRb_ObVni8d1mDpj_8X95OA91i9Ne4Yj5EZSI4A4FRPpGEPrGEw69mrFHT-GCkIc4bEFGjeQLKdVBJDJF4BAJFfKslaSwRd-sU98aCV6kZHRSPHsTTylNt7DtUG4SZkANiF5n71aM6YlhC0aqsQ',
        imageAlt: 'Siwa Cotton Kaftan',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
      },
      {
        name: 'Ochre Linen Open Abaya',
        cardName: 'Ochre Linen Open Abaya',
        price: '1,750 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrD1nwhuav6s-kuZ1W6lzBLFMGOM_ybINLeX723VeatCUC-QfSH4_aqnXSdDATtB2pSfeLZIKf-Q_fsPpEXuJuxgTSX79o9ArPm8bFyFHxW8a7vu3GnM78TQURnKjIGQEUB9zN8LVfCfW3magD1AXd4aLXuRWrR29CYPwr87JXK9AN_hTWlAo84BXG0YKBHK3GqZUBizE7_zrGYfUdjqeRt5AWhfPOok3cl5-TPgExnOxbZXLcPnNGcFMPwu',
        imageAlt: 'Ochre Linen Open Abaya',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
      },
      {
        name: 'Moss Wool Blend Sweater',
        cardName: 'Moss Wool Blend Sweater',
        price: '1,420 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
        imageAlt: 'Moss Wool Blend Sweater',
        category: 'knitwear',
        tryOnAvailable: true,
        initiallySaved: false,
      },
      {
        name: 'Clay Leather Mule',
        cardName: 'Clay Leather Mule',
        price: '1,150 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrD1nwhuav6s-kuZ1W6lzBLFMGOM_ybINLeX723VeatCUC-QfSH4_aqnXSdDATtB2pSfeLZIKf-Q_fsPpEXuJuxgTSX79o9ArPm8bFyFHxW8a7vu3GnM78TQURnKjIGQEUB9zN8LVfCfW3magD1AXd4aLXuRWrR29CYPwr87JXK9AN_hTWlAo84BXG0YKBHK3GqZUBizE7_zrGYfUdjqeRt5AWhfPOok3cl5-TPgExnOxbZXLcPnNGcFMPwu',
        imageAlt: 'Clay Leather Mule (placeholder photo — no licensed shoe image exists yet)',
        category: 'shoes',
        tryOnAvailable: false,
        initiallySaved: false,
      },
    ],
  },

  'bazar-co': {
    slug: 'bazar-co',
    name: 'Bazar & Co',
    nameAr: 'بازر اند كو',
    monogram: 'B',
    accent: '#57423D',
    verified: true,
    description:
      'Downtown Cairo · Tailored jackets, knit layers, and streetwear for the modern bazar.',
    bannerImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
    bannerImageAlt: 'Bazar & Co shopfront in Downtown Cairo',
    stats: { pieces: 42, tryOns: 30, rating: '4.6' },
    categories: [
      { key: 'all', label: 'All' },
      { key: 'tops', label: 'Tops' },
      { key: 'knitwear', label: 'Knitwear' },
      { key: 'shoes', label: 'Shoes' },
    ],
    items: [
      {
        name: 'Zamalek Twill Jacket',
        cardName: 'Zamalek Twill Jacket',
        price: '2,150 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
        imageAlt: 'Zamalek Twill Jacket',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
      },
      {
        name: 'Bazaar Raglan Crewneck',
        cardName: 'Bazaar Raglan Crewneck',
        price: '990 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
        imageAlt: 'Bazaar Raglan Crewneck',
        category: 'knitwear',
        tryOnAvailable: true,
        initiallySaved: false,
      },
      {
        name: 'Cairo Canvas Slip-On',
        cardName: 'Cairo Canvas Slip-On',
        price: '870 EGP',
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
        imageAlt: 'Cairo Canvas Slip-On (placeholder photo — no licensed shoe image exists yet)',
        category: 'shoes',
        tryOnAvailable: false,
        initiallySaved: false,
      },
    ],
  },

  // ——— SN2 Studios (added 2026-12-17) ———
  // ⚠️ RULE 13 EXCEPTION — see file header. Real brand, real product data and
  // photos from sn2studios.co, used while permission is PENDING (owner
  // approved, 2026-12-17). NOT verified (verified: false — we do not claim
  // a partnership). SUBSET: 5 of the brand's ~62 products, captured from
  // the brand's public Shopify product JSON on 2026-12-17. Prices below are
  // the real list prices at capture time (snapshot, not live). Every image's
  // source is recorded in its imageAlt. Do not launch with this brand until
  // permission is confirmed (owner instruction).
  'sn2-studios': {
    slug: 'sn2-studios',
    name: 'SN2 STUDIOS',
    // No Arabic mark of their own; the overview section falls back to the
    // name's first letter. Do not invent one.
    monogram: 'SN',
    accent: '#1A1A1A',
    verified: false,
    description:
      'Egyptian streetwear studio — heavy cotton and fleece silhouettes from the Demente and Forms lines.',
    permissionNote:
      'Brand content shown with permission pending — preview, not a live catalog (AGENTS.md rule 13).',
    bannerImage:
      '/images/sn2/banner.jpg',
    bannerImageAlt:
      'SN2 Studios hero image (source: sn2studios.co, permission pending — rule 13, 2026-12-17)',
    stats: { pieces: 62, tryOns: 5, rating: undefined },
    categories: [
      { key: 'all', label: 'All' },
      { key: 'tops', label: 'Tops' },
      { key: 'bottoms', label: 'Bottoms' },
      { key: 'knitwear', label: 'Knitwear' },
    ],
    items: [
      {
        name: 'DEMENTE REVERSIBLE FUR JACKET',
        cardName: 'Demente Reversible Fur Jacket',
        price: '2,199 EGP',
        image:
          '/images/sn2/demente-reversible-fur-jacket.jpg',
        imageAlt:
          'DEMENTE REVERSIBLE FUR JACKET (source: sn2studios.co product page, permission pending — rule 13, 2026-12-17)',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
        detail: {
          slug: 'demente-reversible-fur-jacket',
          description:
            'Heavy weight 1.5+KG. Reversible. One side French Terry with a puff print. One side fur with simple stitching. Spacious hood. Boxy fit. Spacious pockets. Shrinkage rate 2%.',
          fabricBadge: 'French Terry × Fur',
          sizes: ['S', 'M', 'L', 'XL', 'XXL'],
          initialSize: 'M',
        },
      },
      {
        name: 'DEMENTE BLACK KNITTED CREWNECK',
        cardName: 'Demente Black Knitted Crewneck',
        price: '1,299 EGP',
        image:
          '/images/sn2/demente-black-knitted-crewneck.jpg',
        imageAlt:
          'DEMENTE BLACK KNITTED CREWNECK (source: sn2studios.co product page, permission pending — rule 13, 2026-12-17)',
        category: 'knitwear',
        tryOnAvailable: true,
        initiallySaved: false,
        detail: {
          slug: 'demente-black-knitted-crewneck',
          description:
            'Boxy fit. Curved arms. Heavy material. Embedded design. Cropped at the waist. Shrinkage rate 2%.',
          fabricBadge: 'Heavy Knit',
          sizes: ['S', 'M', 'L', 'XL'],
          initialSize: 'M',
        },
      },
      {
        name: 'DEMENTE DARK GREY ON DARK GREY CREWNECK',
        cardName: 'Demente Dark Grey Crewneck',
        price: '999 EGP',
        image:
          '/images/sn2/demente-dark-grey-crewneck.jpg',
        imageAlt:
          'DEMENTE GREY CREWNECK (source: sn2studios.co product page, permission pending — rule 13, 2026-12-17)',
        category: 'knitwear',
        tryOnAvailable: true,
        initiallySaved: false,
        detail: {
          slug: 'demente-dark-grey-crewneck',
          description:
            'Dark grey on dark grey heavyweight crewneck from the Demente line — the clean, tonal staple for layering under the line\'s outerwear.',
          fabricBadge: 'Heavy Fleece',
          sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
          initialSize: 'M',
        },
      },
      {
        name: 'FORMS WASHED STRIPED WHITE & GREY LONG SLEEVE TEE',
        cardName: 'Forms Washed Striped LS Tee',
        price: '899 EGP',
        image:
          '/images/sn2/forms-washed-striped-wg-ls-tee.jpg',
        imageAlt:
          'FORMS WASHED STRIPED WHITE & GREY LONG SLEEVE TEE (source: sn2studios.co product page, permission pending — rule 13, 2026-12-17)',
        category: 'tops',
        tryOnAvailable: true,
        initiallySaved: false,
        detail: {
          slug: 'forms-washed-striped-wg-ls-tee',
          description:
            'Unisex, oversized relaxed fit. All-over washed striped pattern in a grey and white colorway. Long sleeves with dropped shoulders. Distressed wash effect for a raw, worn-in look. Premium heavyweight feel. Ribbed crewneck collar. Designed for everyday wear and layering.',
          fabricBadge: 'Heavyweight Washed Cotton',
          sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
          initialSize: 'M',
        },
      },
      {
        name: 'DEMENTE LIGHT GREY SWEATPANTS',
        cardName: 'Demente Light Grey Sweatpants',
        price: '1,299 EGP',
        image:
          '/images/sn2/demente-light-grey-sweatpants.png',
        imageAlt:
          'DEMENTE LIGHT GREY SWEATPANTS (source: sn2studios.co product page, permission pending — rule 13, 2026-12-17)',
        category: 'bottoms',
        tryOnAvailable: true,
        initiallySaved: false,
        detail: {
          slug: 'demente-light-grey-sweatpants',
          description:
            'French terry 420 GSM. Insanely spacious pockets. Double waisted band. Shiny rubber print. Inspired by the 90s Japanese worker pants. Heavy weight. Shrinkage rate 2/3%.',
          fabricBadge: 'French Terry 420 GSM',
          sizes: ['XS', 'S', 'M', 'L', 'XL'],
          initialSize: 'M',
        },
      },
    ],
  },
};
