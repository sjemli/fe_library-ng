import React from 'react'
import PropTypes from 'prop-types'

import { nodePropType } from '../propTypes'

/**
 * Tree item content
 * @param {Object} props
 * @param {Object} props.node
 * @param {string} props.className
 * @return {ReactElement}
 */
const TreeItemNodeContent = ({ node, className }) => {

  return (
    <div className={className}>
      {node.label}
    </div>
  )
}

TreeItemNodeContent.propTypes = {
  node: nodePropType.isRequired,
  className: PropTypes.string,
}

TreeItemNodeContent.defaultProps = {
  className: undefined,
}

export default TreeItemNodeContent
