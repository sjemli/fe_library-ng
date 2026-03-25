/* global expect */
import {
  filterDOMNodeProps,
  filterInputProps,
  filterButtonProps,
  filterAProps,
  filterSvgProps,
  filterThProps,
  filterTdProps,
} from './props'

const mockBaseAttr = [
  'onmouseout',
  'onmouseover',
  'onmouseup',
  'onmousewheel',
  'accesskey',
  'contenteditable',
  'classname',
  'contextmenu',
  'dir',
  'draggable',
  'dropzone',
  'hidden',
  'id',
  'lang',
  'spellcheck',
  'style',
  'tabindex',
  'title',
  'translate',
]

describe('@leveris/library-urils/props', () => {

  describe('filterDOMNodeProps', () => {
    const mockAttr = {}
    beforeEach(() => {
      mockBaseAttr.forEach(key => mockAttr[key] = 'a')
    })
    it('should filter dom props', () => {
      const testedAttr = Object.assign({}, mockAttr, { test: 'a' })
      expect(filterDOMNodeProps(testedAttr)).not.toEqual(testedAttr)
      expect(filterDOMNodeProps(testedAttr)).toEqual(mockAttr)
    })
    it('should filter input props', () => {
      const testedAttr = Object.assign({}, mockAttr, {
        test: 'a',
        'list': 'a',
        'min': 'a',
        'max': 'a',
      })
      expect(filterInputProps(testedAttr)).not.toEqual(testedAttr)
      delete testedAttr.test
      expect(filterInputProps(testedAttr)).toEqual(testedAttr)
    })
    it('should filter button props', () => {
      const testedAttr = Object.assign({}, mockAttr, {
        test: 'a',
        'post': 'a',
        'formnovalidate': 'a',
        'formtarget': 'a',
        'framename': 'a',
      })
      expect(filterButtonProps(testedAttr)).not.toEqual(testedAttr)
      delete testedAttr.test
      expect(filterButtonProps(testedAttr)).toEqual(testedAttr)
    })
    it('should filter a props', () => {
      const testedAttr = Object.assign({}, mockAttr, {
        test: 'a',
        'media': 'a',
        'name': 'a',
        'rel': 'a',
        'rev': 'a',
        'shape': 'a',
      })
      expect(filterAProps(testedAttr)).not.toEqual(testedAttr)
      delete testedAttr.test
      expect(filterAProps(testedAttr)).toEqual(testedAttr)
    })
    it('should filter svg props', () => {
      const testedAttr = Object.assign({}, mockAttr, {
        test: 'a',
        'fontstyle': 'a',
        'fontvariant': 'a',
        'fontweight': 'a',
        'format': 'a',
        'from': 'a',
        'fx': 'a',
        'fy': 'a',
        'g1': 'a',
        'g2': 'a',
        'glyphname': 'a',
      })
      expect(filterSvgProps(testedAttr)).not.toEqual(testedAttr)
      delete testedAttr.test
      expect(filterSvgProps(testedAttr)).toEqual(testedAttr)
    })
    it('should filter th props', () => {
      const testedAttr = Object.assign({}, mockAttr, {
        test: 'a',
        'abbr': 'a',
        'scope': 'a',
        'sorted': 'a',
        'colspan': 'a',
        'headers': 'a',
      })
      expect(filterThProps(testedAttr)).not.toEqual(testedAttr)
      delete testedAttr.test
      expect(filterThProps(testedAttr)).toEqual(testedAttr)
    })
    it('should filter td props', () => {
      const testedAttr = Object.assign({}, mockAttr, {
        test: 'a',
        'colspan': 'a',
        'headers': 'a',
      })
      expect(filterTdProps(testedAttr)).not.toEqual(testedAttr)
      delete testedAttr.test
      expect(filterTdProps(testedAttr)).toEqual(testedAttr)
    })
  })
})
