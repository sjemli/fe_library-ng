import PropTypes from 'prop-types'

import { objectValues } from '@leveris/library-utils/object'

import Table from './Table'

export const generatedTableColumnPropType = PropTypes.shape({
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
  headerMessage: PropTypes.obejct,
  header: PropTypes.node,
  type: PropTypes.oneOf(objectValues(Table.COLUMN_TYPES)),
  align: PropTypes.oneOf(objectValues(Table.ALIGN)),
  prop: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  formatter: PropTypes.func,
  formatterParams: PropTypes.array,
})

export const GeneratedTableExtendedRowPropType = PropTypes.shape({
  item: PropTypes.any,
})
