/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { Stepper } from './Stepper.jsx'

describe('<Stepper />', () => {
  describe('componentDidMount()', () => {
    it('should init the stepper', () => {
      const initSpy = jest.fn()
      const steps = [{ name: 'test', title: 'test', form: { fields: [] } }]

      shallow(
        <Stepper
          name="name"
          steps={steps}
          initStepper={initSpy}
          setActiveStep={() => {}}
          resetStepper={() => {}}
          updateInputValue={() => {}}
          setFormNotSubmitting={() => {}}
          submitStep={() => {}}
          resetStep={() => {}}
          resetStepField={() => {}}
          removeForm={() => {}}
          dispatch={() => {}}
          currentStepIndex={1}
        />
      )
      expect(initSpy).toHaveBeenCalledWith('name', steps)
    })
  })

  describe('render()', () => {
    it('should rendered nothing without props', () => {
      const wrapper = shallow(<Stepper
        setActiveStep={() => {}}
        updateInputValue={() => {}}
        setFormNotSubmitting={() => {}}
        submitStep={() => {}}
        resetStepper={() => {}}
        resetStep={() => {}}
        resetStepField={() => {}}
        removeForm={() => {}}
        initStepper={() => {}}
        dispatch={() => {}}
        name={'test'}
        currentStepIndex={1}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
