import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import Button, { BUTTON_OPTIONS } from '@leveris/library-button'
import Icon from '@leveris/library-icon'
import Table from '@leveris/library-table'

import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'

import FormattedMessage from '@leveris/library-formatted-message'
import { isDefined } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'

import { MAIN_BLOCK_NAME } from '../constants'
import messages from './messages'

const BLOCK_NAME = `${MAIN_BLOCK_NAME}-file-list`
const bem = createBem(BLOCK_NAME)

const COLUMNS = {
  NAME: 'name',
  ICON: 'icon',
  BUTTONS: 'buttons',
}

/**
 * Files list component
 */
export class FilesList extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER

  static propTypes = {
    list: ImmutablePropTypes.list,
    listClassName: PropTypes.string,
    disabled: PropTypes.bool,
    onChange: PropTypes.func,
    error: PropTypes.oneOfType([
      PropTypes.bool,
      PropTypes.shape({
        message: PropTypes.shape({
          defaultMessage: PropTypes.string,
          id: PropTypes.string,
        }),
        args: PropTypes.object,
      }),
    ]),
    optionalButtons: PropTypes.node,
  }

  static defaultProps = {
    disabled: false,
    list: List(),
    isMutliple: false,
    onChange: () => {},
    listClassName: undefined,
    error: undefined,
    optionalButtons: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleDeleteClick = bindFunction(this.handleDeleteClick, this)
  }

  /**
   * Handle delete button click
   *
   * @param  {String} fileId
   */
  handleDeleteClick(fileId) {
    const { list, onChange } = this.props
    const updatedList = list.filter(item => item.get('id') !== fileId)

    onChange(updatedList)
  }

  /**
   * Prepare table body
   *
   * @param  {Immutable.List} data
   * @return {Array}
   */
  prepareTableBody(data) {
    const {
      disabled,
      error = {},
      optionalButtons,
    } = this.props

    const {
      args: {
        fileNames = [],
        shouldDisplayInList,
      } = {},
      message,
    } = error

    return data.map(item => {
      const file = item.get('file')
      const {
        name,
      } = file

      const hasError = fileNames.indexOf(name) !== -1 && shouldDisplayInList
      const rowClassName = hasError
        ? bem('row', 'error')
        : bem('row')

      const icon = this.renderIcon(hasError)

      const data = [
        {
          key: COLUMNS.ICON,
          className: bem('cell', COLUMNS.ICON),
          data: icon,
          width: Table.COLUMN_WIDTH.XS,
        },
        {
          key: COLUMNS.NAME,
          type: Table.COLUMN_TYPES.TEXT,
          className: bem('cell', COLUMNS.NAME),
          data: (
            <Fragment>
              <div>{name}</div>
              {
                hasError && (
                  <FormattedMessage
                    {...message}
                    values={error.args}
                    className={bem('error-message')}
                    tagName={'div'}
                  />
                )
              }
            </Fragment>
          ),
        },
      ]

      if (!disabled || isDefined(optionalButtons)) {
        const deleteButton = !disabled && (
          <Button
            className={bem('button', 'delete')}
            option={BUTTON_OPTIONS.ALERT_LINK}
            onClick={bindFunction(this.handleDeleteClick, this, item.get('id'))}
          >
            <FormattedMessage {...messages.deleteButtonLabel} />
          </Button>
        )

        data.push({
          key: COLUMNS.BUTTONS,
          type: Table.COLUMN_TYPES.TEXT,
          className: bem('cell', COLUMNS.BUTTONS),
          align: Table.ALIGN.RIGHT,
          data: (
            <Fragment>
              {optionalButtons}
              {deleteButton}
            </Fragment>
          ),
        })
      }

      return {
        key: String(item.get('id')),
        className: rowClassName,
        data,
      }
    }).toJS()
  }

  /**
   * Render icon
   * @param {boolean} hasError
   *
   * @returns {ReactElement}
   */
  renderIcon(hasError) {
    return (
      <Icon
        size={Icon.SIZES.S}
        icon={hasError
          ? Icon.ICONS.CLOSE
          : Icon.ICONS.TICK
        }
      />
    )
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const { list, listClassName } = this.props

    return (
      <div className={listClassName} >
        <Table
          className={bem()}
          options={{
            tbodyClassName: bem('tbody'),
          }}
          data={{
            body: this.prepareTableBody(list),
          }}
        />
      </div>
    )
  }
}

export default FilesList
