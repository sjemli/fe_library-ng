/* global expect, jest */

import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { Authorization } from './Authorization'

describe('<Authorization />', () => {
  let wrapper,
    validateAuthProcess,
    startAuthProcess,
    setActiveScenario,
    setActiveScenarioAuthStep,
    getScenarios,
    addNotification,
    resetAuthorization,
    closeModal,
    recallRequest
  beforeEach(() => {
    validateAuthProcess = jest.fn()
    startAuthProcess = jest.fn()
    setActiveScenario = jest.fn()
    setActiveScenarioAuthStep = jest.fn()
    getScenarios = jest.fn()
    addNotification = jest.fn()
    resetAuthorization = jest.fn()
    closeModal = jest.fn()
    recallRequest = jest.fn()

    const required = {
      authContext: 'IB',
      validateAuthProcess,
      startAuthProcess,
      setActiveScenario,
      setActiveScenarioAuthStep,
      getScenarios,
      addNotification,
      resetAuthorization,
      closeModal,
      recallRequest,
      idAuthProcess: '1234567asdfg',
      selectScenarioComponent: () => {},
      formButtonsComponent: () => {},
      finishProcessCallback: () => {},
    }
    wrapper = shallow(
      <Authorization
        {...required}
      />
    )
  })

  it('should be render with required props only', () => {
    expect(toJson(wrapper)).toMatchSnapshot()
    // expect(validateAuthProcess).not.toBeCalled()
    expect(startAuthProcess).not.toBeCalled()
    // expect(setActiveScenario).not.toBeCalled()
    // expect(getScenarios).toBeCalled()
    // expect(setActiveScenarioAuthStep).not.toBeCalled()
    // expect(addNotification).not.toBeCalled()
    // expect(resetAuthorization).not.toBeCalled()
    // expect(closeModal).not.toBeCalled()
    // expect(recallRequest).not.toBeCalled()
  })
})
