
import TabsStepper from '.'

const docs = {
  steps: {
    type: 'arrayOfObjects',
    leaders: [
      {
        label: 'onClick',
        value: 'function called on click',
      },
      {
        label: 'name',
        value: 'name used as key',
      },
      {
        label: 'title',
        value: 'title of tab, string or node, required',
      },
      {
        label: 'className',
        value: 'class of the tab',
      },
      {
        label: 'titleClassName',
        value: 'class of the title',
      },
      {
        label: 'subLabelClassName',
        value: 'class of the sublabel',
      },
    ],
  },
}

const props = {
  steps: [
    {
      name: 'step1',
      title: 'Step 1',
      description: 'Description 1',
    },
    {
      name: 'step2',
      title: 'Step 2',
      description: 'Description 2',
    },
    {
      name: 'step3',
      title: 'Step 3',
      description: 'Description 3',
    },
    {
      name: 'step4',
      title: 'Step 4',
      description: 'Description 4',
    },
  ],
}

export default [
  {
    component: TabsStepper,
    name: 'TabsStepper',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
