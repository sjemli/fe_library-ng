import DatePicker from '.'

const docs = {
  modifiers: {
    knob: {
      knobType: 'selectKnob',
      options: DatePicker.WIDTH_MODIFIER,
    },
    type: 'string/Array',
    leaders: [
      {
        label: DatePicker.WIDTH_MODIFIER.S,
        value: 'Input size S',
      },
      {
        label: DatePicker.WIDTH_MODIFIER.M,
        value: 'Input size M',
      },
      {
        label: DatePicker.WIDTH_MODIFIER.L,
        value: 'Input size L',
      },
      {
        label: DatePicker.WIDTH_MODIFIER.XL,
        value: 'Input size XL',
      },
      {
        label: DatePicker.WIDTH_MODIFIER.FULL,
        value: 'Input size FULL',
      },
    ],
  },
  endOfDay: {
    type: 'bool',
    leaders: [
      {
        label: 'true',
        value: 'Add one day to selected date in the background',
      },
    ],
  },
  useMonthCalendar: {
    knob: {
      knobType: 'checkboxKnob',
    },
    type: 'bool',
    leaders: [
      {
        label: 'true',
        value: 'Shows only months in calendar',
      },
      {
        label: 'false',
        value: 'Shows full calendar',
      },
    ],
  },
  align: {
    type: 'Object',
    leaders: [
      {
        label: 'points',
        value: 'Array - Align sourceNode (calendar box) with targetNode (input box)',
      },
      {
        label: '-  points[0]',
        value: 'sourceNode (calendar box)',
      },
      {
        label: '-  points[1]',
        value: 'targetNode (input box)',
      },
      {
        label: '-  tl',
        value: 'Top left',
      },
      {
        label: '-  bl',
        value: 'Bottom left',
      },
      {
        label: '-  tr',
        value: 'Top right',
      },
      {
        label: '-  br',
        value: 'Bottom right',
      },
      {
        label: 'offset',
        value: 'Array - offset calendar box by x and y',
      },
    ],
  },
}

export default [
  {
    component: DatePicker,
    name: 'DatePicker',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props: {
      modifiers: DatePicker.WIDTH_MODIFIER.L,
      disabled: false,
      inputProps: {},
      calendarProps: {},
      datePickerProps: {},
      align: {
        // align top left point of sourceNode with bottom left point of targetNode
        points: ['tl', 'bl'],
        // the offset DatePicker by 0px in x and 4px in y,
        offset: [0, 4],
      },
      useMonthCalendar: false,
      endOfDay: false,
    },
  },
]

