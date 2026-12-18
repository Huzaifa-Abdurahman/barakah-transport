// Editorial covers refreshed for five selected guides only.
export const BLOG_COVER_ALTS: Readonly<Record<string, string>> = {
  "umrah-bawa-bayi-stroller-kursi-anak-jeddah": "Ilustrasi stroller lipat, kursi anak, dan tas perjalanan di area jemput bandara.",
  "titik-jemput-bandara-jeddah-terminal": "Ilustrasi titik temu dan koper di area penjemputan bandara.",
  "rombongan-umrah-tiba-berasingan-jeddah": "Ilustrasi dua penerbangan berasingan menuju satu titik pertemuan.",
  "bantuan-kursi-roda-bandara-jeddah": "Ilustrasi penumpang berkursi roda bersama pendamping di area jemput bandara.",
  "taksi-bandara-jeddah-makkah": "Ilustrasi perpindahan dari bandara ke kendaraan menuju Makkah."
};

export function hasEditorialBlogCover(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(BLOG_COVER_ALTS, slug);
}
