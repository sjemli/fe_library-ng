import React, { memo } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

import FormattedMessage from '@leveris/library-formatted-message'
import { GeneratedTable } from '@leveris/library-table'
import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'

import { UW_LOAN_PART_COLUMNS } from './constants'
import { UW_CURRENCY, UW_LOAN_PART_PROPS  } from '../../common/constants'
import { loanPartPropType } from '../../common/propTypes'
import messages from './messages'

const bem = createBem('uw-loan-parts-widget')

/**
 * Loan details widget
 *
 * @param {Object} props
 * @param {Immutable.Map} props.data
 * @param {Array} props.columns
 * @param {string} props.baseClassName
 * @param {Array} props.modifiers
 *
 * @returns {ReactElement}
 */
export const LoanPartsWidget = ({ data, columns, baseClassName, modifiers, ...props }) => (
  <Widget
    className={baseClassName}
    title={<FormattedMessage {...messages.widgetTitle} />}
    modifiers={modifiers}
    {...props}
  >
    <GeneratedTable
      baseClassName={bem('table')}
      itemPropId={UW_LOAN_PART_PROPS.LOAN_PART_TYPE}
      prefix={'loan-parts'}
      columns={columns}
      data={data.map(entry => entry.merge({
        currencyCode: UW_CURRENCY,
      }))}
    />
  </Widget>
)

LoanPartsWidget.propTypes = {
  data: ImmutablePropTypes.listOf(loanPartPropType).isRequired,
  columns: PropTypes.array,
  baseClassName: PropTypes.string,
  modifiers: PropTypes.array,
}

LoanPartsWidget.defaultProps = {
  columns: UW_LOAN_PART_COLUMNS,
  baseClassName: bem(),
  modifiers: [
    Widget.WIDTH_MODIFIER[15],
    Widget.HEIGHT_MODIFIER.auto,
    Widget.HORIZONTALLY_SCROLLABLE,
  ],
}

export default memo(LoanPartsWidget)
