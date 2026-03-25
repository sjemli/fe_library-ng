import React, { Component } from 'react'
import PropTypes from 'prop-types'

import DropdownButton from '@leveris/library-dropdown-button'
import FormattedMessage from '@leveris/library-formatted-message'
import WidgetDashboard from '@leveris/library-widget-dashboard'
import SectionLine from '@leveris/library-section-line'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import messages from './messages'

const BLOCK_NAME = 'ldb-lib-ui-widget-section'
const bem = createBem(BLOCK_NAME)
/**
 * Products widget section component
 * Product section for dashboards
 */
class WidgetSection extends Component {

  static propTypes = {
    label: PropTypes.node.isRequired,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    actions: PropTypes.array,
    initialProps: PropTypes.object,
  };

  static defaultProps = {
    actions: [],
    initialProps: undefined,
    className: undefined,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      label,
      className,
      children,
      actions,
    } = this.props

    const classes = composeClassName(BLOCK_NAME, className)

    return (
      <div className={classes}>
        <SectionLine
          className={`${BLOCK_NAME}__line`}
        >
          {label}
        </SectionLine>
        {actions.length > 0 && (
          <div className={bem('actions-button-wrapper')}>
            <DropdownButton
              menuTitle={(<FormattedMessage {...messages.action} />)}
              menuItems={actions}
              buttonOption={DropdownButton.BUTTON_OPTIONS.SECONDARY}
              align={DropdownButton.ALIGN.LEFT}
            />
          </div>
        )}
        <WidgetDashboard>
          {children}
        </WidgetDashboard>
      </div>
    )
  }
}

export default WidgetSection
