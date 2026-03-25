import React, { memo, useCallback, useMemo, Fragment } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import CommonPropTypes from '@leveris/library-common/PropTypes'

import TableRow from './TableRow'
import TableCell from './TableCell'

/**
 * Functional table extended row component
 * @param {Object} props
 * @return {ReactElement}
 */
export const TableExpandedRowFn = ({
  // eslint-disable-next-line no-unused-vars
  changable,
  blockName,
  className,
  children,
  expandedRow,
  renderExpandedRow: ExpandedRowCompnent,
  expandedRowProps,
  onExpandedClick,
  onClick,
  ...props
}) => {
  const bems = useMemo(() => ({
    bem: createBem(`${blockName}-expanded`),
    baseBem: createBem(`${blockName}__tr`),
  }), [ blockName ])
  const classes = useMemo(() => composeClassName(
    bems.baseBem(undefined, [ expandedRow && 'opened' ]),
    className,
  ), [ bems, expandedRow, className])

  const handleTableRowClick = useCallback(() => {
    onExpandedClick()
    onClick()
  }, [ onExpandedClick, onClick ])

  return (
    <Fragment>
      <TableRow
        {...props}
        blockName={blockName}
        className={classes}
        onClick={onClick && handleTableRowClick}
      >
        {children}
      </TableRow>
      {expandedRow && (
        <TableRow
          blockName={blockName}
          className={bems.bem()}
        >
          <TableCell
            expanded
            blockName={blockName}
            className={bems.bem('cell')}
            colSpan={children.length}
          >
            <div className={bems.bem('detail')}>
              <ExpandedRowCompnent
                {...expandedRowProps}
              />
            </div>
          </TableCell>
        </TableRow>
      )}
    </Fragment>
  )
}

TableExpandedRowFn.propTypes = {
  className: PropTypes.string,
  blockName: PropTypes.string,
  changable: PropTypes.bool,
  expandedRow: PropTypes.bool,
  renderExpandedRow: CommonPropTypes.component,
  expandedRowProps: PropTypes.object,
  onClick: PropTypes.func,
  onExpandedClick: PropTypes.func,
  children: PropTypes.node,
}

TableExpandedRowFn.defaultProps = {
  blockName: 'table',
  changable: true,
  expandedRow: false,
  className: undefined,
  children: false,
  expandedRowProps: {},
  renderExpandedRow: () => false,
  onClick: undefined,
  onExpandedClick: () => {},
}

export default memo(TableExpandedRowFn, ({ changable }) => !changable)
