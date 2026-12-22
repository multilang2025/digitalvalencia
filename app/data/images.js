// Site images live in the public Supabase bucket digitalvalencia-assets (img/<name>-<width>.webp), already resized and compressed.
// Masters: assets/images/. After changing one, run scripts/optimize-images.mjs, upload under a NEW name (files are cached for a year) and update the name here.
export const ASSETS = 'https://nlrpizplminaccqlaved.supabase.co/storage/v1/object/public/digitalvalencia-assets'

export const GUIDE_WIDTHS = [480, 640, 828, 1080, 1280, 1600]
export const SERVICE_WIDTHS = [480, 640, 828, 1080, 1344]
const WIDTHS = { 'hero-ciutat': [480, 640, 828, 1080, 1376], 'mike-bastin': [96, 192, 389] }

// Address on our own domain (served by app/img/). Smallest stored size that covers the requested width.
export function imageUrl(name, width) {
  const widths = WIDTHS[name] || (name.startsWith('services/') ? SERVICE_WIDTHS : GUIDE_WIDTHS)
  return `/img/${name}-${widths.find((w) => w >= width) || widths.at(-1)}.webp`
}

export const HERO = {
  src: 'hero-ciutat',
  width: 1376,
  height: 768,
  blurDataURL: 'data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAABQAgCdASoKAAYAAsBMJQBOkCbk/wPQw8qACAAA/NdAMteWKvRIjuk9T/iem2KQGN65WjVkH9GxGECMwTWcIaHXKd1aQAAA',
}
