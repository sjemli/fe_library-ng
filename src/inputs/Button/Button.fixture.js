import Button from '.'

const docs = {
  formStatusProps: {
    type: 'Object',
    leaders: [
      {
        label: 'submitting: true',
        value: 'sets button in submitting state',
      },
      {
        label: 'submitting: false',
        value: 'initial state of button',
      },
    ],
  },
  children: {
    knob: {
      knobType: 'textKnob',
    },
    type: 'node',
    leaders: [
      {
        label: '<FormattedMessage />',
        value: 'Text on button',
      },
    ],
  },
  submittingText: {
    knob: {
      knobType: 'textKnob',
    },
    type: 'node',
    leaders: [
      {
        label: '<FormattedMessage />',
        value: 'Text that shows while "submitting = true"',
      },
    ],
  },
  option: {
    knob: {
      knobType: 'selectKnob',
      options: Button.BUTTON_OPTIONS,
    },
    type: 'string',
    leaders: [
      {
        label: Button.BUTTON_OPTIONS.PRIMARY,
        value: 'Primary button style',
      },
      {
        label: Button.BUTTON_OPTIONS.SECONDARY,
        value: 'Secondary button style',
      },
      {
        label: Button.BUTTON_OPTIONS.LINK,
        value: 'Link button style',
      },
      {
        label: Button.BUTTON_OPTIONS.ALERT,
        value: 'Alert button style',
      },
      {
        label: Button.BUTTON_OPTIONS.ALERT_LINK,
        value: 'Alert link button style',
      },
    ],
  },
  modifiers: {
    knob: {
      knobType: 'selectKnob',
      options: {
        NO_HORIZONTAL_PADDING: 'no-horizontal-padding',
        no_modifier: ' ',
      },
    },
    type: 'string',
    leaders: [
      {
        label: Button.MODIFIERS.NO_HORIZONTAL_PADDING,
        value: 'Render Button with no horizontal padding',
      },
    ],
  },
  type: {
    knob: {
      knobType: 'selectKnob',
      options: {
        button: 'button',
        submit: 'submit',
        reset: 'reset',
      },
    },
    type: 'string',
    leaders: [
      {
        label: 'button',
        value: 'type button',
      },
      {
        label: 'submit',
        value: 'type submit - submits form',
      },
      {
        label: 'reset',
        value: 'type reset',
      },
    ],
  },
}

export default [
  {
    component: Button,
    name: 'Button',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props: {
      option: Button.BUTTON_OPTIONS.PRIMARY,
      disabled: false,
      submittingText: 'Submitting text',
      formStatusProps: {
        submitting: false,
      },
      children: 'Button',
      modifiers: ' ',
      type: 'button',
    },
  },
  {
    component: Button,
    name: 'Button - Submitting',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props: {
      option: Button.BUTTON_OPTIONS.PRIMARY,
      disabled: false,
      submittingText: 'Submitting text',
      formStatusProps: {
        submitting: true,
      },
      children: 'Button',
      modifiers: '',
      type: 'button',
    },
  },
]
