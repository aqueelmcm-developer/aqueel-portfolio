export interface ImageDimensions {
  width: number;
  height: number;
  isSvg: boolean;
}

/**
 * Returns intrinsic dimensions for local static assets so next/image
 * avoids layout shift and serves SVGs cleanly without SVG proxy overhead.
 */
export function getImageMeta(src: string): ImageDimensions {
  const isSvg = src.endsWith('.svg');

  if (src.includes('map-preview.svg')) {
    return { width: 900, height: 380, isSvg: true };
  }
  if (isSvg) {
    return { width: 640, height: 400, isSvg: true };
  }
  if (src.includes('aqueel-avatar')) {
    return { width: 1224, height: 1285, isSvg: false };
  }
  if (src.includes('profile.jpg')) {
    return { width: 1080, height: 1440, isSvg: false };
  }
  if (src.includes('hanadoc-')) {
    return { width: 576, height: 1024, isSvg: false };
  }
  if (src.includes('paychap-')) {
    return { width: 460, height: 1024, isSvg: false };
  }
  if (src.includes('petsinsta-')) {
    return { width: 375, height: 812, isSvg: false };
  }
  if (src.includes('annachi-') || src.includes('janamapp-2')) {
    return { width: 472, height: 1024, isSvg: false };
  }
  return { width: 473, height: 1024, isSvg: false };
}
