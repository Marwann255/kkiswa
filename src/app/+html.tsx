import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { ReactNode } from 'react';

import { MOTION_CSS } from '@/components/motion/motion-css';

// The `+html` file customizes the root element of the web document. It lets
// us inject the Google Fonts (Sora / Instrument Sans / Source Code Pro) and
// the Material Symbols icon font used by `expo-symbols`, plus the landing
// <title> and meta description, so static/prerendered HTML has them before
// any JavaScript runs.
//
// NOTE: web-only — this file is not rendered on native. On iOS
// `expo-symbols` uses SF Symbols natively (no font download); the Material
// Symbols web font below is what backs the icons on web (and Android).

const FONTS_CSS =
  'https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700' +
  '&family=Instrument+Sans:wght@400;500;600;700' +
  '&family=Source+Code+Pro:wght@500&display=swap';
const MATERIAL_SYMBOLS_CSS =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:' +
  'wght,FILL@100..700,0..1&display=block';

export default function Root({ children }: { children: ReactNode }) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } =
    useServerDocumentContext();

  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <title>kkiswa — Egyptian Local Brands &amp; Virtual Try-On</title>
        <meta
          name="description"
          content="Browse local Egyptian clothing brands in one calm window, save pieces to your wardrobe, and preview them on yourself with AI virtual try-on."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link rel="stylesheet" href={FONTS_CSS} />
        <link rel="stylesheet" href={MATERIAL_SYMBOLS_CSS} />
        <ScrollViewStyleReset />
        <style id="kkiswa-motion-css" dangerouslySetInnerHTML={{ __html: MOTION_CSS }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
