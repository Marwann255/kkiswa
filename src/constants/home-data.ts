/**
 * Content for the home / landing screen (route `/home`).
 *
 * STATUS: design-mock placeholder content, transcribed from the approved
 * landing-page mock. The image URLs, brand names, and sample copy/prices below
 * are placeholders from the design file — NOT real catalog data. Replace them
 * with licensed catalog imagery, real brands, and owner-approved prices before
 * launch (see AGENTS.md rule 13 and open decisions D3/D4). Nothing here is
 * wired to a live catalog, auth, or billing.
 */

export const brandNameEn = 'kkiswa';
/** Transliteration/Arabic mark of the brand name. Do not translate. */
export const brandNameAr = 'كيسوا';

export const hero = {
  badgeIcon: 'storefront',
  badgeText: 'Egyptian Local Brands',
  title: 'Online shopping in Egypt, made effortless.',
  body:
    "Skip hopping between dozens of brand pages. Browse Egypt's best local clothing labels in one calm window, save pieces for later, and try them on with your own photo before you order.",
  caption:
    '50+ Egyptian Brands · First Try-On Free, then 9.99 EGP / image',
  // CTA destinations that already exist as placeholder routes.
  primaryCta: { label: 'Explore Local Brands', href: '/explore' },
  // Try-on is not built yet — links to the status placeholder page.
  secondaryCta: { label: 'Try On — 1st Try Free', icon: 'photo_camera', href: '/virtual-try-on' },

  // Hero visual (right side). Desktop shows the side sub-column; mobile shows
  // the big "AI Fit Preview" image only.
  showcase: {
    mainImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBDby0bm6hu6ieJ1c_H-PFffz_HaVcCHCX1Pz709kwgxShaBmmo5sc_LbNVaYa2mct9UXEmCXZK7BH9_WgYex2clLI29T10AlZ27csAe0JViNkdCUe52PAUJHHkWVLcLtYXD4OFrqlB56JEu5DTLORfrp9tVJzCn9VJpY5Z7b4izMrzYjEmdPld_VOWVMoTUUag58-nFZzhg8mxIbyRjYy-cA2ulx3heb3LB1qC24AgJkd7J2PrhLbJVH_Pgr0',
    mainImageAlt:
      'Virtual try-on preview wearing a terracotta linen overshirt',
    sideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDbvsIFFrc8OHDMQ2sXEt87BIofRNzxwNFQws9p5Sy28GQSXc7XmaT29iNotBqyVSot0hJU-QTTlDDDoJdXoHq-qX1KF-pQzp2GsOnfEPN2bOmfU0tBis3VXGQkq8pciOBAJ2TnJUw59kWS-_9-ipEToe0EChCcL8DKyFA2DleXrIEkV1sFtV4pFKtZBFizZpFgv4xgtKts9ITuU5k0RtDudtMD6nQWQbhdJiAnTNkiW3bC3Pb3iF_B_QV_LpnSyQ',
    sideImageAlt: 'Terracotta Egyptian linen overshirt',
    sideCard: {
      brand: 'Khatt Studio · Cairo',
      name: 'Terracotta Overshirt',
      // price: '1,450 EGP',
    },
    badgeIcon: 'auto_awesome',
    badgeText: 'AI Fit Preview',
  },
} as const;

export const nav = {
  /** Header nav label → on-screen section id (scroll target is a design mock;
   *  see HomeScreen note: in-page section scroll is not wired yet). */
  links: [
    { label: 'Explore', href: '/explore' },
    // Point "Brands" to the full brands directory.
    { label: 'Brands', href: '/brands' },
    { label: 'Try-On', href: '/virtual-try-on' },
    // 'Saved' (wardrobe) has no page yet — renders as a static label, not a
    // fake link (wardrobe is Phase 2 and requires sign-in, D9).
    { label: 'Saved', href: undefined },
  ],
  /** Header primary CTA — points at the existing catalog placeholder screen. */
  browseCta: { label: 'Browse Catalog', href: '/explore' },
} as const;

export const features = {
  title: 'Why shopping on kkiswa feels easier',
  kicker: 'Built for Egyptian shoppers',
  items: [
    {
      tone: 'terracotta',
      icon: 'grid_view',
      title: 'One Window for Every Brand',
      body:
        'Compare shirts, kaftans, and trousers from Khatt Studio, Nile Loom, and Qamar Wear side by side without opening ten tabs.',
    },
    {
      tone: 'green',
      icon: 'checkroom',
      title: 'Try Before You Order',
      body:
        'Use your camera or upload a gallery photo to see the fit on yourself. Your first try-on is free, then only 15 EGP per hit.',
    },
    {
      tone: 'terracotta',
      icon: 'favorite',
      title: 'Save Across Brands',
      body:
        'Keep a single shortlist of favorite pieces across all local Egyptian labels and come back whenever you are ready to buy.',
    },
  ],
} as const;

export const categories = {
  title: 'Shop by Category',
  viewAll: { label: 'View all pieces', href: '/explore' },
  /**
   * Category cards (mock). The catalog has no category filter routes yet
   * (Phase 2), so every card links to the `/explore` placeholder. `href`
   * per card is kept so a future `/explore?category=...` or dedicated
   * page only needs a data change. Images reuse the mock's unlicensed
   * placeholder photos (the "shoes" card has no real shoe photo in the
   * mock set — its image is a stand-in until licensed shoe photos exist).
   */
  items: [
    {
      key: 'tops',
      label: 'Tops',
      href: '/explore',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAQXrRarjxvPpsoNvHh4EqoIRijYT9FCDU9WJPiKRG9M7jj0HmFWuQNPEPHLjfOs9h5FPihEojW1p1jj8s830lNDyXRJUWctC5gQzvCs28kL7PCkBMs8-mEbj-chxf5mqNzbV3XTvsYGE2LoIumFaQC_ZRAUKBYgcvsoor1m9uvCAYGGzKxquzEbcTV_lfO_m1fFb2zfNx-NaohAzTrg_R-MzG5PmeQDOIyZg1Z0gYNatAj1sdJCXWV_GY',
      imageAlt: 'Tops',
    },
    {
      key: 'bottoms',
      label: 'Bottoms',
      href: '/explore',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrArNzcRQx5jDZ_WjDQoKoTQwNwWKxviRZ1EibXm4CLKI8XMdkk6d5DPtOIy1XNguDi7MV3Tvu5r58dwu70VpEn3EDWNKGbfIK9HsJoVjVxgpvz_PaoRohkrKYlg_-5-t8wtmoYc5xVQGmBjxeZ-0VYD2Lb69F3olJrDzZWaFhm_IL7Iim-Tb-lTC8-OV9ftxJlBnbPW29vP0A4eC4xI7NbsUAltJXwNyYzY-Tmo3H7oVbOgswRcL9rjrCQ0WNo',
      imageAlt: 'Bottoms',
    },
    {
      key: 'knitwear',
      label: 'Knitwear',
      href: '/explore',
      image: require('@/assets/images/unnamed.jpg'),
      imageAlt: 'Knitwear',
    },
    {
      key: 'shoes',
      label: 'Shoes',
      href: '/explore',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrD1nwhuav6s-kuZ1W6lzBLFMGOM_ybINLeX723VeatCUC-QfSH4_aqnXSdDATtB2pSfeLZIKf-Q_fsPpEXuJuxgTSX79o9ArPm8bFyFHxW8a7vu3GnM78TQURnKjIGQEUB9zN8LVfCfW3magD1AXd4aLXuRWrR29CYPwr87JXK9AN_hTWlAo84BXG0YKBHK3GqZUBizE7_zrGYfUdjqeRt5AWhfPOok3cl5-TPgExnOxbZXLcPnNGcFMPwu',
      imageAlt: 'Shoes (placeholder photo)',
    },
  ],
} as const;

export const localBrands = {
  title: 'Fresh from Local Brands',
  viewAll: { label: 'View all pieces', href: '/explore' },
  /**
   * The mock's brand cards link to each brand's profile page. The profile
   * screen exists only for the mock's Khatt Studio (see `brand-data.ts`);
   * the other three are placeholder brands from the landing mock, so their
   * cards intentionally point to the catalog placeholder for now.
   */
  khattBrandHref: '/brands/khatt-studio',
  /** Placeholder catalog cards (mock data, not real garments). */
  items: [
    {
      brand: 'Khatt Studio',
      name: 'Terracotta Linen Overshirt',
      price: '1,450 EGP',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrDbvsIFFrc8OHDMQ2sXEt87BIofRNzxwNFQws9p5Sy28GQSXc7XmaT29iNotBqyVSot0hJU-QTTlDDDoJdXoHq-qX1KF-pQzp2GsOnfEPN2bOmfU0tBis3VXGQkq8pciOBAJ2TnJUw59kWS-_9-ipEToe0EChCcL8DKyFA2DleXrIEkV1sFtV4pFKtZBFizZpFgv4xgtKts9ITuU5k0RtDudtMD6nQWQbhdJiAnTNkiW3bC3Pb3iF_B_QV_LpnSyQ',
    },
    {
      brand: 'Qamar Wear',
      name: 'Siwa Cotton Kaftan',
      price: '1,890 EGP',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrDmKAehRF6S0KsfMxo3G035dpTBFmBT_1kL-_ccn7oBv7zVUPBzF98ri3TC5Yjz4-kuD_kHMtcSgU-kE2DdVTngEt5VsKkndwSFaUt0oEwFRb_ObVni8d1mDpj_8X95OA91i9Ne4Yj5EZSI4A4FRPpGEPrGEw69mrFHT-GCkIc4bEFGjeQLKdVBJDJF4BAJFfKslaSwRd-sU98aCV6kZHRSPHsTTylNt7DtUG4SZkANiF5n71aM6YlhC0aqsQ',
    },
    {
      brand: 'Bazar & Co',
      name: 'Zamalek Twill Jacket',
      price: '2,150 EGP',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrA_UBukfpi15ytfUw4NPwOcmsu_rmSZfQO7z2eDJZqTm4g3LdZRHUv3A1jPDQQKiwegh9-cIFyOb9pZ6ZDaAeYXPeKfOxPSsWFV7mh0SoKryKFAvrqCAg_ANFNoH-WYGx3bULuvs4rqlwuBnB9JLIYIZfENi64wrAj5sLV09tWiRksJGth4iFRtATHtd6GAzzmDgMz99zz7WJHLQ1iK1pKmokjpXnYy0uYAIVVP6ncK9TYAZDAAyglJVgBa',
    },
    {
      brand: 'Qamar Wear',
      name: 'Ochre Linen Open Abaya',
      price: '1,750 EGP',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrD1nwhuav6s-kuZ1W6lzBLFMGOM_ybINLeX723VeatCUC-QfSH4_aqnXSdDATtB2pSfeLZIKf-Q_fsPpEXuJuxgTSX79o9ArPm8bFyFHxW8a7vu3GnM78TQURnKjIGQEUB9zN8LVfCfW3magD1AXd4aLXuRWrR29CYPwr87JXK9AN_hTWlAo84BXG0YKBHK3GqZUBizE7_zrGYfUdjqeRt5AWhfPOok3cl5-TPgExnOxbZXLcPnNGcFMPwu',
    },
  ],
} as const;

export const footer = {
  descriptor: '· Local Egyptian Brands · Cairo & Alexandria',
  tryOnNote: 'Virtual Try-On: 1st Try Free, then 9.99 EGP / image',
} as const;
