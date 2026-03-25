import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'
import { Map } from 'immutable'

import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction } from '@leveris/library-utils/common'
import { filterInputProps } from '@leveris/library-utils/props'

import { composeClassNames } from '@leveris/library-utils/inputUtils'

import ValidationMessage from '@leveris/library-validation-message'
import { Button, BUTTON_OPTIONS } from '@leveris/library-button'

const baseClassName = 'file-upload'

/**
 * File Upload Component
 */
export class FileUpload extends Component {
  static BUTTON_OPTIONS = BUTTON_OPTIONS

  static propTypes = {
    option: PropTypes.oneOf(Map(BUTTON_OPTIONS).toArray()),
    accept: PropTypes.array,
    active: PropTypes.bool,
    noValidation: PropTypes.bool,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    inputClassName: PropTypes.string,
    formProps: PropTypes.object,
    disabled: PropTypes.bool,
    fileName: PropTypes.string,
    setFileName: PropTypes.func,
    multiple: PropTypes.bool,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    onChange: PropTypes.func,
  }

  static defaultProps = {
    option: BUTTON_OPTIONS.SECONDARY,
    accept: [],
    active: false,
    noValidation: false,
    groupClassName: '',
    validationClassName: '',
    inputClassName: '',
    formProps: {},
    disabled: undefined,
    fileName: '',
    setFileName: undefined,
    multiple: false,
    modifiers: '',
    onChange: undefined,
  }

  /**
   * Binds handlers
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.doFileClick = bindFunction(this.doFileClick, this)
    this.onFileChange = bindFunction(this.onFileChange, this)
    this.onBlur = bindFunction(this.onBlur, this)
    this.buttonComponent = null
    this.inputNode = createRef()
  }

  /**
   * Handles file selection
   * @param {event} event
   */
  onFileChange(event) {
    event.preventDefault()
    const {
      setFileName,
      formProps,
      multiple,
      onChange,
    } = this.props

    const files = [ ...event.target.files ]

    if (files.length) {
      if (multiple) {
        if (formProps && isFunction(formProps.onChange)) {
          formProps.onChange(files)
        }

        if (isFunction(setFileName)) {
          setFileName(files.map(file => file.name))
        }

      } else {
        const file = files[0]

        if (formProps && isFunction(formProps.onChange)) {
          formProps.onChange(file)
        }

        if (onChange && isFunction(onChange)) {
          onChange(file)
        }

        if (isFunction(setFileName)) {
          setFileName(file.name)
        }
      }
    }
  }

  /**
   * Handles on blur
   */
  onBlur() {
    const {
      formProps,
    } = this.props

    // a hack to check if the user has opened the file browser
    window.setTimeout(() => {
      if (this.buttonComponent && document.activeElement !== this.buttonComponent.node) {
        if (formProps && isFunction(formProps.onBlur)) {
          formProps.onBlur()
        }
      }
    }, 100)
  }

  /**
   * Handles click on button and opens a file input
   */
  doFileClick() {
    this.inputNode.current.click()
  }

  /**
   * Renders file upload component
   * @returns {ReactElement}
   */
  render() {
    const {
      children,
      noValidation,
      disabled,
      formProps = {},
      fileName,
      multiple,
      accept,
      validationClassName,
      inputClassName,
      option,
      groupClassName,
      modifiers,
    } = this.props

    const {
      error,
      valid = true,
    } = formProps

    const classNamesProps = {
      formProps,
      groupClassName,
      noValidation,
      modifiers,
    }

    const {
      groupFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, baseClassName)

    return (
      <div className={groupFullClassName}>

        <input
          type="file"
          ref={this.inputNode}
          style={{ display: 'none' }}
          {...filterInputProps(formProps)}
          onChange={this.onFileChange}
          // value needs to be manualy updated and not updated via props
          // because of security settings in browsers
          value=""
          multiple={multiple}
          accept={accept.join(',')}
          className={inputClassName}
        />

        <Button
          type="button"
          className={inputFullClassName}
          ref={component => this.buttonComponent = component}
          disabled={disabled}
          option={option}
          onClick={this.doFileClick}
          onBlur={this.onBlur}
        >
          {children}
        </Button>

        <div className={`${baseClassName}__file-name`}>{fileName}</div>

        <div className={`${baseClassName}__validation-container`}>
          {!noValidation &&
            <ValidationMessage
              show={!valid}
              error={error}
              className={validationClassName}
            />
          }
        </div>
      </div>
    )
  }

}

export default FileUpload
