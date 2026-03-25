/* global expect */
import { Map, List, fromJS } from 'immutable'

import * as selectors from './selectors'
import { REDUCER_NAME } from './reducer'

describe('common/authenticator/selector', () => {
  let state = {}
  beforeEach(() => {
    state = {
      root: {
        [REDUCER_NAME]: fromJS({
          result: 'REQUIRED',
          nextSMSAfter: 0,
          startAuthProcessRequesting: false,
          startAuthProcessLoaded: true,
          startAuthProcessError: false,
          activeScenario: {
            code: 'SMS',
            steps: [
              {
                details: [
                  {
                    code: 'SMS',
                    order: 0,
                    pinPositions: [],
                  },
                ],
              },
            ],
            idAuthProcess: '221',
          },
          availableScenarios: [
            {
              code: 'SMS',
              steps: [
                {
                  details: [
                    {
                      code: 'SMS',
                      order: 0,
                      pinPositions: [],
                    },
                  ],
                },
              ],
              idAuthProcess: '221',
            },
          ],
        }),
      },
    }
  })

  describe('getAvailableScenarios', () => {
    it('should be empty', () => {
      state = {
        root: {
          [REDUCER_NAME]: Map(),
        },
      }
      const data = selectors.getAvailableScenarios(state)
      expect(List.isList(data)).toBeTruthy()
      expect(data.isEmpty()).toBeTruthy()
    })

    it('should be return correct data', () => {
      const data = selectors.getAvailableScenarios(state)
      expect(List.isList(data)).toBeTruthy()
      expect(data.isEmpty()).toBeFalsy()
      expect(data.toJS()).toEqual([
        {
          code: 'SMS',
          steps: [
            {
              details: [
                {
                  code: 'SMS',
                  order: 0,
                  pinPositions: [],
                },
              ],
            },
          ],
          idAuthProcess: '221',
        },
      ])
    })
  })
  describe('getActiveScenario', () => {
    it('should be empty', () => {
      state = {
        root: {
          [REDUCER_NAME]: Map(),
        },
      }
      const data = selectors.getActiveScenario(state)
      expect(Map.isMap(data)).toBeTruthy()
      expect(data.isEmpty()).toBeTruthy()
    })

    it('should be return correct data', () => {
      const data = selectors.getActiveScenario(state)
      expect(Map.isMap(data)).toBeTruthy()
      expect(data.isEmpty()).toBeFalsy()
      expect(data.toJS()).toEqual({
        code: 'SMS',
        steps: [
          {
            details: [
              {
                code: 'SMS',
                order: 0,
                pinPositions: [],
              },
            ],
          },
        ],
        idAuthProcess: '221',
      })
    })
  })

  describe('getAvailableScenarios', () => {
    it('should be empty', () => {
      state = {
        root: {
          [REDUCER_NAME]: Map(),
        },
      }
      const data = selectors.getAvailableScenarios(state)
      expect(List.isList(data)).toBeTruthy()
      expect(data.isEmpty()).toBeTruthy()
    })

    it('should be return correct data', () => {

      const data = selectors.getAvailableScenarios(state)
      expect(List.isList(data)).toBeTruthy()
      expect(data.isEmpty()).toBeFalsy()
      expect(data.toJS()).toEqual([
        {
          code: 'SMS',
          steps: [
            {
              details: [
                {
                  code: 'SMS',
                  order: 0,
                  pinPositions: [],
                },
              ],
            },
          ],
          idAuthProcess: '221',
        },
      ])
    })
  })
  describe('getStartProcessApiStateObject', () => {
    it('should be empty', () => {
      state = {
        root: {
          [REDUCER_NAME]: Map({
            startAuthProcessRequesting: false,
            startAuthProcessLoaded: false,
            startAuthProcessError: false,
          }),
        },
      }
      const data = selectors.getStartProcessApiStateObject(state)
      expect(data.startAuthProcessLoaded).toBeFalsy()
    })

    it('should be return correct data', () => {
      const data = selectors.getStartProcessApiStateObject(state)
      expect(data.startAuthProcessLoaded).toBeTruthy()
    })
  })
})
