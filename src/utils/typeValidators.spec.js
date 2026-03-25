/* global expect */
import {
  boolean,
  string,
  number,
  object,
  array,
} from './typeValidators'

describe('@leveris/library-urils/typeValidators', () => {
  describe('boolean', () => {
    const tests = {
      'test1': {
        param: true,
        result: false,
      },
      'test2': {
        param: 1,
        result: '\'test2\' should be a boolean',
      },
      'test3': {
        param: 1,
        result: '\'test3\' should be a boolean',
      },
      'test4': {
        param: false,
        result: false,
      },
      'test5': {
        param: new Boolean(),
        result: '\'test5\' should be a boolean',
      },
    }

    Object.keys(tests).forEach(key => {
      const test = tests[key]
      it(`should test param ${key} with value ${test.param}`, () => {
        expect(boolean(test.param, key)).toEqual(test.result)
      })
    })
  })
  describe('string', () => {
    const tests = {
      'test1': {
        param: 'Explicabo similique eum hic sed reprehenderit.',
        result: false,
      },
      'test2': {
        param: 60652,
        result: '\'test2\' should be a string',
      },
      'test3': {
        param: true,
        result: '\'test3\' should be a string',
      },
      'test4': {
        param: '47776',
        result: false,
      },
      'test5': {
        param: [],
        result: '\'test5\' should be a string',
      },
    }

    Object.keys(tests).forEach(key => {
      const test = tests[key]
      it(`should test param ${key} with value ${test.param}`, () => {
        expect(string(test.param, key)).toEqual(test.result)
      })
    })
  })
  describe('number', () => {
    const tests = {
      'test1': {
        param: 60652,
        result: false,
      },
      'test2': {
        param: 'Culpa sit expedita rem eum perspiciatis nobis neque.',
        result: '\'test2\' should be a number',
      },
      'test3': {
        param: '47776',
        result: false,
      },
      'test4': {
        param: -89212,
        result: false,
      },
      'test5': {
        param: true,
        result: '\'test5\' should be a number',
      },
    }

    Object.keys(tests).forEach(key => {
      const test = tests[key]
      it(`should test param ${key} with value ${test.param}`, () => {
        expect(number(test.param, key)).toEqual(test.result)
      })
    })
  })
  describe('object', () => {
    const tests = {
      'test1': {
        param: {},
        result: false,
      },
      'test2': {
        param: [],
        result: '\'test2\' should be an object',
      },
      'test3': {
        param: '47776',
        result: '\'test3\' should be an object',
      },
      'test4': {
        param: new Date(),
        result: false,
      },
      'test5': {
        param: true,
        result: '\'test5\' should be an object',
      },
    }

    Object.keys(tests).forEach(key => {
      const test = tests[key]
      it(`should test param ${key} with value ${test.param}`, () => {
        expect(object(test.param, key)).toEqual(test.result)
      })
    })
  })
  describe('array', () => {
    const tests = {
      'test1': {
        param: [],
        result: false,
      },
      'test2': {
        param: {},
        result: '\'test2\' should be an array',
      },
      'test3': {
        param: '47776',
        result: '\'test3\' should be an array',
      },
      'test4': {
        param: new Array(),
        result: false,
      },
      'test5': {
        param: true,
        result: '\'test5\' should be an array',
      },
    }

    Object.keys(tests).forEach(key => {
      const test = tests[key]
      it(`should test param ${key} with value ${test.param}`, () => {
        expect(array(test.param, key)).toEqual(test.result)
      })
    })
  })
})
