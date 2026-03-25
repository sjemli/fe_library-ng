import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { List, fromJS } from 'immutable'

import ValidationMessage from '@leveris/library-validation-message'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import { BUTTON_OPTIONS } from '@leveris/library-button'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import { isNil, isDefined } from '@leveris/library-utils/common'
import { objectValues } from '@leveris/library-utils/object'
import { isNumber } from  '@leveris/library-utils/math'

import {
  setLocalId,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'

import FileList from './FileList'
import FileInput from './FileInput'
import { MAIN_BLOCK_NAME } from './constants'

const FILE_NAME_MAX_CHARS = 50
const BLOCK_NAME = MAIN_BLOCK_NAME
const bem = createBem(BLOCK_NAME)

/**
 * FileMultiUpload component:
 *
 * @example
 * import FileMultiUpload from '@leveris/library-file-multiupload'
 *
 * ...
 *
 * <FileMultiUpload
 *   inputName={'multiuploadName'}
 *   groupClassName={'multiupload-group'}
 *   label={'New files'}
 *   addButtonLabel={'ADD FILES'}
 *   secondaryLabel={'Max. N files'}
 *   modifiers={WIDTH_MODIFIER.XL}
 *   accept={['.xml','image/*']}
 *   maxFiles={7}
 *   multiple={true}
 *   formOptions={{
 *     validationOptions: {
 *       required: true,
 *     },
 *   }}
 * />
 */
export class FileMultiUpload extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER

  static propTypes = {
    formProps: PropTypes.object,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    labelClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    addButtonLabel: PropTypes.node,
    groupClassName: PropTypes.string,
    listClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    addButtonClassName: PropTypes.string,
    addButtonOption: PropTypes.oneOf(objectValues(BUTTON_OPTIONS)),
    noValidation: PropTypes.bool,
    multiple: PropTypes.bool,
    onChange: PropTypes.func,
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
    disabled: PropTypes.bool,
    maxFiles: PropTypes.number,
    accept: PropTypes.array,
    fileNameMaxChars: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    description: PropTypes.node,
  }

  static defaultProps = {
    label: undefined,
    secondaryLabel: undefined,
    labelClassName: undefined,
    secondaryLabelClassName: undefined,
    addButtonLabel: undefined,
    groupClassName: undefined,
    listClassName: undefined,
    validationClassName: undefined,
    addButtonClassName: undefined,
    addButtonOption: BUTTON_OPTIONS.PRIMARY,
    noValidation: undefined,
    maxFiles: undefined,
    multiple: true,
    disabled: false,
    onChange: () => {},
    formProps: {
      onChange: () => {},
    },
    accept: [],
    modifiers: WIDTH_MODIFIER.FULL,
    fileNameMaxChars: FILE_NAME_MAX_CHARS,
    description: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleInputFilesChange = bindFunction(this.handleInputFilesChange, this)
    this.handleListFilesChange = bindFunction(this.handleListFilesChange, this)
    this.onFileListChanged = bindFunction(this.onFileListChanged, this)

    setLocalId(this)

    this.state = {
      filesList: List([]),
    }
  }

  /**
   * Handle input file change
   *
   * @param {ImmutablePropTypes.list} filesList
   */
  handleInputFilesChange(filesList) {
    const { filesList: inputFilesList } = this.state

    const newList = filesList.map(file => fromJS({
      id: file.get('id'),
      file: this.applyFileNameLengthLimit(file.get('file')),
    }))

    const mergedFilesList = inputFilesList.concat(newList)

    this.setState({
      filesList: mergedFilesList,
    }, this.onFileListChanged)
  }

  /**
   * Handle input file change
   *
   * @param {ImmutablePropTypes.list} filesList
   */
  handleListFilesChange(filesList) {
    this.setState({
      filesList,
    }, this.onFileListChanged)
  }

  /**
   * When fileList changed
   */
  onFileListChanged() {
    const {
      formProps: {
        onChange: formPropsOnChange,
      },
      onChange,
    } = this.props

    const { filesList } = this.state
    const files = filesList.toJS().map(fileItem => fileItem.file)

    formPropsOnChange(files)
    onChange(files)
  }

  /**
   * Shortens filename if maxFileNameLength is set
   *
   * @param {File} file
   * @returns {File}
   */
  applyFileNameLengthLimit(file) {
    const {
      fileNameMaxChars,
    } = this.props

    if (!isDefined(fileNameMaxChars) || !isNumber(fileNameMaxChars) || fileNameMaxChars <= 0) {
      return file
    }

    const namePart = file.name.split('.').shift()

    if (namePart.length <= fileNameMaxChars) {
      return file
    }

    var newFileName = file.name.replace(namePart, namePart.substring(0, fileNameMaxChars))

    const {
      type,
      lastModified,
    } = file

    const fileOptions = {
      type,
      lastModified,
    }

    return new File([ file ], newFileName, fileOptions)
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps = {},
      label,
      secondaryLabel,
      addButtonLabel,
      validationClassName,
      noValidation,
      labelClassName,
      secondaryLabelClassName,
      addButtonClassName,
      listClassName,
      groupClassName,
      addButtonOption,
      modifiers,
      disabled,
      multiple,
      maxFiles,
      accept,
      description,
    } = this.props

    const {
      error,
      requirement,
      valid = true,
    } = formProps

    const { filesList } = this.state

    const classNamesProps = {
      formProps,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      noValidation,
      modifiers,
    }

    const {
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
    } = composeClassNames(classNamesProps, BLOCK_NAME)

    const groupClasses = composeClassName(
      groupFullClassName,
      disabled && bem('group_disabled'),
    )

    return (
      <div className={groupClasses}>
        {(label || secondaryLabel) &&
          <div className={bem('label-container')}>
            <label
              className={labelFullClassName}
              htmlFor={this.localId}
            >
              <span className={bem('requirement')}>
                {requirement}
              </span>
              {label}
            </label>

            <label className={secondaryLabelFullClassName}>
              {secondaryLabel}
            </label>
          </div>
        }

        {!!filesList.size && (
          <FileList
            list={filesList}
            listClassName={listClassName}
            onChange={this.handleListFilesChange}
            disabled={disabled}
            error={error}
          />
        )}

        {!noValidation && !valid && !error?.args?.shouldDisplayInList &&
           <div className={bem('validation-container')}>
             <ValidationMessage
               show={!valid}
               error={error}
               className={validationClassName}
             />
           </div>
        }

        { (isNil(maxFiles) || (filesList.size < maxFiles)) && !disabled && (
          <div className={bem('upload')}>
            <FileInput
              option={addButtonOption}
              accept={accept}
              buttonLabel={addButtonLabel}
              buttonClassName={addButtonClassName}
              onChange={this.handleInputFilesChange}
              multiple={multiple}
            />
            {description && (
              <span className={bem('description')}>{description}</span>
            )}
          </div>
        )}
      </div>
    )
  }
}

export default FileMultiUpload
