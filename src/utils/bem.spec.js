/* global expect */
import {
  bem,
  createBem,
} from './bem'

const blockName = 'block'
const elementName = 'element'
const modifierName = 'modifier'
const createBemFunction = createBem(blockName)

const withoutModifierClassName = `${blockName}__${elementName}`
const fullElementClassName =
  `${withoutModifierClassName} ${withoutModifierClassName}_${modifierName}`

describe('@leveris/library-utils/bem', () => {
  describe('createBem', () => {
    it('creating function', () => {
      expect(createBemFunction).toBeInstanceOf(Function)
    })
    it('creating element css class', () => {
      expect(createBemFunction()).toBe(blockName)
      expect(createBemFunction(elementName)).toBe(withoutModifierClassName)
      expect(createBemFunction(elementName, modifierName)).toBe(fullElementClassName)
    })
  })

  describe('bem', () => {
    it('creating element css class', () => {
      expect(bem(blockName)).toBe(blockName)
      expect(bem(blockName, elementName)).toBe(withoutModifierClassName)
      expect(bem(blockName, elementName, modifierName)).toBe(fullElementClassName)
    })
  })
})
