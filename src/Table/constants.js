import {
  LIB_FORMATTER_TYPE,
} from '@leveris/library-formatters'

export const SECTION_TYPE = {
  THEAD: 'thead',
  TBODY: 'tbody',
  TFOOT: 'tfoot',
}

export const ALIGN_TYPE = {
  RIGHT: 'right',
  LEFT: 'left',
  CENTER: 'center',
}

export const COLUMN_TYPES = {
  ...LIB_FORMATTER_TYPE,
  TEXT: 'text',
}

export const COLUMN_TYPE_CONFIG = {
  [COLUMN_TYPES.DATE]: {
    align: ALIGN_TYPE.RIGHT,
  },
  [COLUMN_TYPES.DATE_TIME]: {
    align: ALIGN_TYPE.RIGHT,
  },
  [COLUMN_TYPES.NUMBER]: {
    align: ALIGN_TYPE.RIGHT,
  },
  [COLUMN_TYPES.TEXT]: {
    align: ALIGN_TYPE.LEFT,
  },
  [COLUMN_TYPES.CURRENCY]: {
    align: ALIGN_TYPE.RIGHT,
  },
  [COLUMN_TYPES.MONEY]: {
    align: ALIGN_TYPE.RIGHT,
  },
}

/* When using non-min values, word-break is active
 * use cautiously and pick big enough sizes,
 * test how table headings, statuses and buttons break
 */
export const COLUMN_WIDTH = {
  MIN_XS: 'min-xs',
  MIN_S: 'min-s',
  MIN_M: 'min-m',
  MIN_L: 'min-l',
  MIN_XL: 'min-xl',
  XS: 'xs',
  S: 's',
  M: 'm',
  L: 'l',
  XL: 'xl',
}

export const CELL_MODIFIERS = {
  SORTED_ASC: 'sorted-asc',
  SORTED_DESC: 'sorted-desc',
}
