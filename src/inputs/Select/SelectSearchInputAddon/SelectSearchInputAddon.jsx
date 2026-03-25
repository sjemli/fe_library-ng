import React from 'react'
import PropTypes from 'prop-types'

import Line from '@leveris/library-line'
import Button from '@leveris/library-button'
import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'

import messages from './messages'

const bem = createBem('lib-select-select-search-input-addon')

/**
 * Select search input addon component
 * @param {Object} props
 * @return {ReactElement}
 */
export const SelectSearchInputAddon = ({
  onSelectAllClick,
  onClearClick,
  onEscape,
}) => {
  return (
    <div className={bem()}>
      <div className={bem('actions')}>
        <Button
          className={bem('select-all')}
          option={Button.BUTTON_OPTIONS.REAL_LINK}
          onClick={onSelectAllClick}
          onKeyDown={onEscape}
        >
          <FormattedMessage {...messages.selectAll} />
        </Button>
        <Button
          className={bem('clear')}
          option={Button.BUTTON_OPTIONS.ALERT_LINK}
          onClick={onClearClick}
          onKeyDown={onEscape}
        >
          <FormattedMessage {...messages.clear} />
        </Button>
      </div>
      <Line className={bem('line')} />
    </div>
  )
}

SelectSearchInputAddon.propTypes = {
  onClearClick: PropTypes.func,
  onSelectAllClick: PropTypes.func,
  onEscape: PropTypes.func,
}

SelectSearchInputAddon.defaultProps = {
  onClearClick: () => {},
  onSelectAllClick: () => {},
  onEscape: () => {},
}

export default SelectSearchInputAddon
