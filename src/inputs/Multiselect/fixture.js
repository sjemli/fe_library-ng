import Multiselect from '.'

const options = [
  { label: 'Option 1', value: 'value1' },
  { label: 'Option 2', value: 'value2' },
]

export default [
  {
    component: Multiselect,
    name: 'Multiselect',
    intl: true,
    url: '/',
    ui: true,
    props: {
      options,
      inputName: 'Multiselect',
      label: 'Label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        Multiselect.WIDTH_MODIFIER.L,
      ],
      disabled: false,
    },
  },
]

// inputName: PF_FORM_INPUTS.STATUS,
// label: formatMessage(messages[`input-${PF_FORM_INPUTS.STATUS}`]),
// options: this.getStatusOptions(),
// groupClassName: `${BASE_CLASS_NAME}__multiselect-search`,
// inputClassName: `${BASE_CLASS_NAME}__input_${PF_FORM_INPUTS.STATUS}
//   ${BASE_CLASS_NAME}__multiselect-input`,
// showSelectAll: true,
// showTextTreshold: MULTISELECT_SHOW_TEXT_TRESHOLD,
// modifiers: Multiselect.WIDTH_MODIFIER.L,
