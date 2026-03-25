import Radio from '.'

const docs = {
  option: {
    knob: {
      knobType: 'selectKnob',
      options: Radio.RADIO_OPTIONS,
    },
    type: 'string',
    leaders: [
      {
        label: Radio.RADIO_OPTIONS.SIMPLE,
        value: 'Render Button with no horizontal padding',
      },
      {
        label: Radio.RADIO_OPTIONS.BUTTON,
        value: 'Render Button with no horizontal padding',
      },
    ],
  },
}

export default [
  {
    component: Radio,
    name: 'Radio',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props: {
      inputName: 'radio',
      label: 'label',
      secondaryLabel: 'Secondary Label',
      option: Radio.RADIO_OPTIONS.SIMPLE,
      disabled: false,
      inline: false,
      value: 'value',
      initialValue: false,
      inputClassName: 'inputClassName',
      labelClassName: 'labelClassName',
      groupClassName: 'groupClassName',
      noValidation: false,
    },
  },
]
