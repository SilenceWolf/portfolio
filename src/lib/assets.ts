// ============================================================
// © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
// Licence : PROPRIETARY — voir fichier LICENSE
// ============================================================

// Next ne préfixe le basePath que sur next/link et next/image. Nos fonds sont
// des <img src="/..."> classiques (GIF animés, pas d'optimisation possible),
// donc sur GitHub Pages ils pointeraient hors de /portfolio sans ce helper.
export function assetUrl(path: string): string {
  const base_path = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
  return `${base_path}${path}`
}
