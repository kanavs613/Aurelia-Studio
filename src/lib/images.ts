/**
 * Image helpers for the Pexels CDN.
 * The CDN resizes and crops on the fly, so every image can be requested at
 * the exact dimensions a layout needs and served through `srcset`.
 */

const BASE = "https://images.pexels.com/photos";

/**
 * @param id     Pexels photo id
 * @param width  Requested pixel width
 * @param ratio  Optional width / height ratio to crop to (e.g. 4 / 5)
 */
export function photoUrl(id: number, width: number, ratio?: number): string {
  const params = new URLSearchParams({
    auto: "compress",
    cs: "tinysrgb",
    w: String(width),
  });
  if (ratio) {
    params.set("h", String(Math.round(width / ratio)));
    params.set("fit", "crop");
  }
  return `${BASE}/${id}/pexels-photo-${id}.jpeg?${params.toString()}`;
}

export function photoSrcSet(id: number, widths: number[], ratio?: number): string {
  return widths.map((w) => `${photoUrl(id, w, ratio)} ${w}w`).join(", ");
}
