import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '../utils/components'
import { objectValues } from '../utils/object'
import {
  BLOCK_NAME,
  CELL_TYPE,
  CELL_ALIGN,
} from './constants'

/**
 * Table cell component
 */
export class TableCell extends PureComponent {

  static propTypes = {
    data: PropTypes.node.isRequired,
    cellType: PropTypes.oneOf(objectValues(CELL_TYPE)).isRequired,
    align: PropTypes.oneOf(objectValues(CELL_ALIGN)),
  }

  static defaultProps = {
    align: CELL_ALIGN.LEFT,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      data,
      className,
      cellType,
      align,
    } = this.props

    const blockName = `${BLOCK_NAME}-cell`
    const classes = composeClassName(
      blockName,
      className,
      composeModifiersClassName(blockName, [ cellType, align !== CELL_ALIGN.LEFT && align])
    )

    return (
      <div className={classes}>
        {data}
      </div>
    )
  }
}

export default TableCell
