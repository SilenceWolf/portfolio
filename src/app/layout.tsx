// ============================================================
// © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
// Licence : PROPRIETARY — voir fichier LICENSE
// ============================================================

import type { Metadata } from 'next'
import { identity } from '@/lib/data'
import './globals.css'

// Adresse publique du site : sert aux aperçus de lien (LinkedIn, Discord…),
// qui exigent des URL absolues. Sans balises Open Graph, LinkedIn prenait
// le premier paragraphe venu (la description de Babel) comme résumé.
const SITE_URL = 'https://silencewolf.github.io/portfolio/'
const SITE_TITLE = 'Louis Guillory — Silence Wolf | Portfolio'
const SITE_DESCRIPTION =
  'Portfolio de Louis Guillory (Silence Wolf) — Apprenti Ingénieur, Dev & Créatif, CY Tech.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ['portfolio', 'ingénieur', 'développeur', 'CY Tech', 'Louis Guillory'],
  authors: [{ name: 'Louis Guillory', url: `mailto:${identity.email}` }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: 'Silence Wolf',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Louis Guillory — Silence Wolf, portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}og-image.jpg`],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* JetBrains Mono pour le style terminal/code qu'on veut partout */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Inter:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
