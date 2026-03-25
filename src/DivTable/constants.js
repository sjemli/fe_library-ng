export const BLOCK_NAME = 'div-table'

export const SECTIONS = {
  THEAD: 'thead',
  TBODY: 'tbody',
  TFOOT: 'tfoot',
}

export const CELL_TYPE = {
  TH: 'th',
  TD: 'td',
}

export const CELL_ALIGN = {
  LEFT: 'left',
  CENTER: 'center',
  RIGHT: 'right',
}

export const SECTION_CELL_TYPE = {
  [SECTIONS.THEAD]: CELL_TYPE.TH,
  [SECTIONS.TBODY]: CELL_TYPE.TD,
  [SECTIONS.TFOOT]: CELL_TYPE.TD,
}
