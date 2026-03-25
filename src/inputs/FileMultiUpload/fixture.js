import FileMultiUpload from '.'

export default [
  {
    component: FileMultiUpload,
    name: 'FileMultiUpload',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'FileMultiUpload',
      label: 'Label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        FileMultiUpload.WIDTH_MODIFIER.L,
      ],
      disabled: false,
    },
  },
]
