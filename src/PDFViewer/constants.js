import { prefixedRelativeUrl } from '@leveris/library-utils/common'

export const RENDER_MODE = {
  CANVAS: 'canvas',
  SVG: 'svg',
  NONE: 'none',
}

export const NON_LATIN_SUPPORT = {
  cMapUrl: `${prefixedRelativeUrl('cmaps')}/`,
  cMapPacked: true,
}
