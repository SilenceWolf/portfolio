// ============================================================
// © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
// Licence : PROPRIETARY — voir fichier LICENSE
// ============================================================

import type { NextConfig } from 'next'

// Le site est 100 % statique (pas d'API, pas de SSR) : on exporte du HTML pur,
// hébergeable sur GitHub Pages comme sur n'importe quel serveur de fichiers.
// Sur Pages le site vit sous /portfolio : le workflow passe ce préfixe via
// NEXT_PUBLIC_BASE_PATH. En local et sur Vercel il reste vide.
const base_path = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const nextConfig: NextConfig = {
  output: 'export',
  basePath: base_path,
  // next/image a besoin d'un serveur pour optimiser ; en statique on sert tel quel
  images: { unoptimized: true },
  // rend le préfixe lisible côté client (voir src/lib/assets.ts)
  env: { NEXT_PUBLIC_BASE_PATH: base_path },
}

export default nextConfig
