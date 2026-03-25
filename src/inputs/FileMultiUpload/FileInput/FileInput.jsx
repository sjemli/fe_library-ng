import React, { Component, Fragment, createRef } from 'react'
import { FormattedMessage } from 'react-intl'
import PropTypes from 'prop-types'
import { List, Map } from 'immutable'

import commonMessages from '@leveris/library-common/messages/common'
import Button, { BUTTON_OPTIONS } from '@leveris/library-button'

import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { generateKey } from '@leveris/library-utils/math'

import { MAIN_BLOCK_NAME } from '../constants'

const BLOCK_NAME = `${MAIN_BLOCK_NAME}-file-input`
const bem = createBem(BLOCK_NAME)

/**
 * Get Immutable file list with ids
 *
 * @param {Array} files
 * @returns {ImmutablePropTypes.list}
 */
const getFilesList = files =>
  List(files.map(file => Map({
    id: generateKey(),
    file,
  })))

/**
 * File Input Component
 */
export default class FileInput extends Component {
  static BUTTON_OPTIONS = BUTTON_OPTIONS

  static propTypes = {
    option: PropTypes.oneOf(Object.values(BUTTON_OPTIONS)),
    accept: PropTypes.array,
    buttonLabel: PropTypes.node,
    buttonClassName: PropTypes.string,
    disabled: PropTypes.bool,
    multiple: PropTypes.bool,
    onChange: PropTypes.func,
  }

  static defaultProps = {
    buttonLabel: <FormattedMessage {...commonMessages.chooseFile} />,
    option: BUTTON_OPTIONS.SECONDARY,
    accept: [],
    onChange: () => {},
    disabled: undefined,
    buttonClassName: undefined,
    multiple: undefined,
  }

  /**
   * Binds handlers
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleFileDoubleClick = bindFunction(this.handleFileDoubleClick, this)
    this.handleFileChange = bindFunction(this.handleFileChange, this)

    this.inputNode = createRef()
  }

  /**
   * Handles file selection
   * @param {event} event
   */
  handleFileChange(event) {
    const { onChange } = this.props

    const files = [ ...event.target.files ]
    const filesList = getFilesList(files)

    onChange(filesList)
  }

  /**
   * Handles click on button and opens a file input
   */
  handleFileDoubleClick() {
    this.inputNode.current.click()
  }

  /**
   * Renders file upload component
   * @returns {ReactElement}
   */
  render() {
    const {
      disabled,
      accept,
      option,
      buttonLabel,
      buttonClassName,
      multiple,
    } = this.props

    return (
      <Fragment>
        <input
          type="file"
          ref={this.inputNode}
          className={bem('input')}
          onChange={this.handleFileChange}
          value=""
          multiple={multiple}
          accept={accept.join(',')}
        />

        <Button
          type="button"
          className={buttonClassName}
          ref={this.buttonComponent}
          disabled={disabled}
          option={option}
          onClick={this.handleFileDoubleClick}
        >
          {buttonLabel}
        </Button>
      </Fragment>
    )
  }
}
