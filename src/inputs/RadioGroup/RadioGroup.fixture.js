import React from 'react'
import RadioGroup from '.'
import Radio from '@leveris/library-radio'

const radio = (
  <Radio
    label={'Radio Label'}
    option={Radio.RADIO_OPTIONS.BUTTON}
    disabled={false}
    inline
  />)

export default [
  {
    component: RadioGroup,
    name: 'RadioGroup',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'radio-group',
      label: 'label',
      secondaryLabel: 'Secondary Label',
      disabled: false,
      children: [
        radio,
        radio,
        radio,
      ],
    },
  },
]
