/* global expect */
import { Map } from 'immutable'
import {
  getObjectKey,
  objectValues,
  getObjectKeyByPath,
  setObjectAtKeyPath,
  isPlainObject,
  isEmpty,
  deepMerge,
  deepClone,
  removeAttributesWithEmptyValues,
  excludeProps,
  shallowCompare,
} from './object'

describe('@leveris/library-utils/object', () => {
  const mockObj = {
    '_id': '5b7fe53259343f1c27896278',
    'index': 0,
    'guid': '6b451a8b-801c-4caf-9457-fc051da8d1cd',
    'isActive': true,
    'balance': '$3,151.78',
    'picture': 'http://placehold.it/32x32',
    'age': 31,
    'eyeColor': 'green',
    'name': 'Bond Drake',
    'gender': 'male',
    'company': 'IRACK',
    'email': 'bonddrake@irack.com',
    'phone': '+1 (913) 542-3284',
    'address': '593 Voorhies Avenue, Goldfield, Nevada, 9524',
    // eslint-disable-next-line max-len
    'about': 'Magna incididunt ullamco adipisicing deserunt tempor cillum nostrud elit minim qui. Magna cupidatat in ipsum consequat ullamco aliqua. Elit veniam sint ea consectetur non ex incididunt amet. Incididunt quis commodo et non ipsum laborum anim.\r\n',
    'registered': '2018-01-07T09:32:49 -01:00',
    'latitude': 11.496505,
    'longitude': 163.39409,
    'friends': [
      {
        'id': 0,
        'name': 'Lawanda Hurst',
      },
      {
        'id': 1,
        'name': 'Stone Carroll',
      },
      {
        'id': 2,
        'name': 'Irwin Lindsay',
      },
    ],
    'greeting': 'Hello, Bond Drake! You have 10 unread messages.',
    'favoriteFruit': 'banana',
  }
  describe('getObjectKey', () => {
    it('find value by key path', () => {
      expect(getObjectKey(mockObj, ['email'])).toBe('bonddrake@irack.com')
      expect(getObjectKey(mockObj, ['friends', 0, 'name'])).toBe('Lawanda Hurst')
      expect(getObjectKey(mockObj, ['email'], true)).toBe('bonddrake@irack.com')
    })
    it('find nothing', () => {
      expect(getObjectKey(mockObj, ['test'])).toBeNull()
      expect(getObjectKey(mockObj, ['test'], true)).toMatchObject({})
      expect(getObjectKey(mockObj, undefined)).toBeNull()
      expect(getObjectKey(mockObj, undefined, true)).toMatchObject({})
      expect(getObjectKey(undefined, ['test'])).toBeNull()
      expect(getObjectKey(undefined, ['test'], true)).toMatchObject({})
      expect(getObjectKey()).toBeNull()
    })
  })
  describe('objectValues', () => {
    const mockObj = {
      'eyeColor': 'green',
      'name': 'Bond Drake',
      'gender': 'male',
      'company': 'IRACK',
      'tags': [
        'ea',
        'est',
        'commodo',
        'ex',
        'ut',
        'ea',
        'est',
      ],
    }
    it('should be get all values from object', () => {
      expect(objectValues(mockObj)).toEqual([
        'green',
        'Bond Drake',
        'male',
        'IRACK',
        [
          'ea',
          'est',
          'commodo',
          'ex',
          'ut',
          'ea',
          'est',
        ],
      ])
      expect(objectValues({})).toEqual([])
    })
  })
  describe('getObjectKeyByPath', () => {
    it('should be get value by obj path', () => {
      expect(getObjectKeyByPath(mockObj, 'isActive')).toBeTruthy()
      expect(getObjectKeyByPath(mockObj, 'name')).toEqual('Bond Drake')
      expect(getObjectKeyByPath(mockObj, 'friends.1.name')).toEqual('Stone Carroll')
      expect(getObjectKeyByPath(mockObj, '')).toBeNull()
      expect(getObjectKeyByPath(mockObj)).toBeNull()
      expect(getObjectKeyByPath()).toBeNull()
    })
  })
  describe('setObjectAtKeyPath', () => {
    let obj = {}
    beforeEach(() => {
      obj = Object.assign({}, mockObj)
      delete obj.friends
    })
    it('should be set value by obj path', () => {
      obj.email = 'test'
      expect(setObjectAtKeyPath(obj, 'email', 'test')).toEqual(obj)
      obj.test = {
        test: 'test',
      }
      expect(setObjectAtKeyPath(obj, 'test.test', 'test')).toEqual(obj)
    })
  })
  describe('isPlainObject', () => {
    it('should be test on plain obj', () => {
      expect(isPlainObject({})).toBeTruthy()
      expect(isPlainObject(new Date())).toBeTruthy()

      expect(isPlainObject()).toBeFalsy()
      expect(isPlainObject([])).toBeFalsy()
      expect(isPlainObject(() => {})).toBeFalsy()
      expect(isPlainObject(Map({}))).toBeFalsy()
    })
  })
  describe('deepMerge', () => {
    it('should be deep merget', () => {
      const obj = {
        'eyeColor': 'green',
        'name': 'Bond Drake',
        'gender': 'male',
        'company': 'IRACK',
        test: {
          test: {
            test: 'test',
          },
        },
        'tags': [
          'ea',
          'est',
          'commodo',
          'ex',
          'ut',
          'ea',
          'est',
        ],
      }
      const obj2 = {
        'eyeColor': 'green',
        'name': 'Bond Drake',
        'gender': 'male',
        'company': 'IRACK',
        test: {
          test: {
            test2: 'test',
          },
          test2: 'test',
        },
        'tags': [
          'ea',
          'est',
          'commodo',
          'ex',
          'ut',
          'ea',
          'est',
        ],
      }
      const result = {
        'eyeColor': 'green',
        'name': 'Bond Drake',
        'gender': 'male',
        'company': 'IRACK',
        test: {
          test: {
            test: 'test',
            test2: 'test',
          },
          test2: 'test',
        },
        'tags': [
          'ea',
          'est',
          'commodo',
          'ex',
          'ut',
          'ea',
          'est',
        ],
      }
      expect(deepMerge(obj, obj2)).toEqual(result)
      expect(deepMerge(obj)).toEqual(obj)
      expect(deepMerge()).toBeUndefined()
    })
  })
  describe('deepClone', () => {
    it('should be obj cloned', () => {
      const friends = {}
      mockObj.friends.forEach((val, i) => {
        friends[i] = val
      })
      expect(deepClone(mockObj)).toEqual(Object.assign({}, mockObj, { friends }))
      expect(deepClone()).toEqual({})
    })
  })
  describe('isEmpty', () => {
    it('should be obj empty', () => {
      let obj = {}

      expect(isEmpty(obj)).toBeTruthy()
      obj = { a: 'b' }
      expect(isEmpty(obj)).toBeFalsy()
    })
  })

  describe('removeAttributesWithEmptyValues', () => {
    const obj = {
      attr0: null,
      attr01: undefined,
      attr1: '',
      attr2: [],
      attr3: {},
      attr4: 'hello',
      attr5: { key: '' },
      attr6: ['hello'],
      attr7: 100,
      attr8: true,
      attr9: false,
    }

    it('it should remove all empty values', () => {
      expect(removeAttributesWithEmptyValues(obj)).toEqual({
        attr4: 'hello',
        attr5: { key: '' },
        attr6: ['hello'],
        attr7: 100,
        attr8: true,
        attr9: false,
      })
    })
  })
  describe('exludeProps', () => {
    const obj = {
      attr0: null,
      attr1: undefined,
      attr2: '',
      attr3: [],
      attr4: {},
    }

    it('it should remove passed attributes', () => {
      expect(excludeProps(obj, 'attr0', 'attr1')).toEqual({
        attr2: '',
        attr3: [],
        attr4: {},
      })
    })
  })
  describe('shallowCompare', () => {
    /* eslint-disable require-jsdoc */
    it('it should compare same values and return true', () => {

      const fun = () => {}

      const prop1 = {
        prop1: 'value1',
        prop2: 'value2',
        fun,
      }

      const prop2 = {
        prop1: 'value1',
        prop2: 'value2',
        fun,
      }

      expect(shallowCompare(['prop1', 'prop2', 'fun'], prop1, prop2)).toBeTruthy()
    })

    it('it should compare different values and return false', () => {
      const fun = () => {}

      const prop1 = {
        prop1: 'value3',
        prop2: 'value2',
        fun,
      }

      const prop2 = {
        prop1: 'value1',
        prop2: 'value2',
        fun,
      }

      expect(shallowCompare(['prop1', 'prop2', 'fun'], prop1, prop2)).toBeFalsy()
    })

    it('it should compare different objects and return true', () => {
      const fun = () => {}

      const prop1 = {
        prop2: 'value2',
      }

      const prop2 = {
        prop2: 'value2',
        fun,
      }

      expect(shallowCompare(['prop2'], prop1, prop2)).toBeTruthy()
    })
    /* eslint-enable require-jsdoc */
  })
})
