/**
 * Product images uploaded from the admin are stored in MongoDB as base64 data URLs.
 * Shipping those inside JSON / HTML props makes pages and the API megabytes large.
 * slimImages() swaps each data URL for a small, long-cacheable image URL instead.
 */

function fingerprint(s: string): string {
  let h = s.length;
  for (let i = 0; i < s.length; i += 997) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export const PRODUCT_IMAGE_PREFIX = "/api/product-image/";

export function slimImages<T extends { images?: string[]; sku?: string; id?: string }>(p: T): T {
  if (!p.images || p.images.length === 0) return p;
  const key = encodeURIComponent((p.sku || p.id || "") as string);
  return {
    ...p,
    images: p.images.map((src, i) =>
      typeof src === "string" && src.startsWith("data:")
        ? `${PRODUCT_IMAGE_PREFIX}${key}/${i}?v=${fingerprint(src)}`
        : src
    ),
  };
}

/** Parse a slimmed URL back to its image index (used when the admin re-saves a product). */
export function parseSlimImageIndex(src: string): number | null {
  if (typeof src !== "string" || !src.startsWith(PRODUCT_IMAGE_PREFIX)) return null;
  const m = src.slice(PRODUCT_IMAGE_PREFIX.length).split("?")[0].split("/");
  const idx = parseInt(m[1], 10);
  return Number.isFinite(idx) ? idx : null;
}
