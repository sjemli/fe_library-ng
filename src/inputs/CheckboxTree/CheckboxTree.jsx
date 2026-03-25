import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import {
  updateInputProps,
} from '@leveris/form'

import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'
import { setLocalId } from '@leveris/library-utils/inputUtils'
import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'
import {
  isDefined,
  isUndefined,
  isFunction,
  isIntlMessage,
} from '@leveris/library-utils/common'
import FormattedMessage from '@leveris/library-formatted-message'
import Icon from '@leveris/library-icon'
import Button from '@leveris/library-button'
import Checkbox from '@leveris/library-checkbox'

import { checkboxTreePropType } from './propTypes'
import {
  NODE_PROPS,
  COLOR_MODIFIERS,
} from './constants'

const BLOCK_NAME = 'lib-checkbox-tree'
const bem = createBem(BLOCK_NAME)

const CHECKBOX_VALUES = {
  CHECKED: 'checked',
  UNCHECKED: 'unchecked',
  SOME: 'some',
}

const KEY_CODES = {
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
}

/**
 * Component for viewing and interaction within tree structure of checkboxes
 *
 * Values tree structure node contains only id and checked property.
 * Values are stored and returned as tree structure converted into string.
 *
 * Input structure example:
 * @example
 * {
 *   id: 'identifier',
 *   label: 'some label',
 *   description: 'some description',
 *   modifiers: [
 *     COLOR_MODIFIERS.ALERT
 *   ],
 *   renderHeader: (node) => {},
 *   renderDescription: (node) => {}
 *   meta: {},
 *   children: [
 *      {
 *       id: 'identifier',
 *       label: 'some label',
 *       description: 'some description',
 *       modifiers: [
 *         COLOR_MODIFIERS.ALERT
 *       ],
 *       renderHeader: (node) => {},
 *       renderDescription: (node) => {}
 *       meta: {},
 *       children: [
 *       ],
 *     }
 *   ]
 * }
 *
 */
class CheckboxTree extends Component {

  static COLOR_MODIFIERS = COLOR_MODIFIERS

  static propTypes = {
    structureTree: checkboxTreePropType.isRequired,
    updateInputProps: PropTypes.func.isRequired,
    nodeClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    descriptionClassName: PropTypes.string,
    checkboxClassName: PropTypes.string,
    expanded: PropTypes.array,
    onChange: PropTypes.func,
    formProps: PropTypes.object,
    initialValue: PropTypes.string,
    formName: PropTypes.string,
    value: PropTypes.string,
    disabled: PropTypes.bool,
    inputName: PropTypes.string,
  }

  static defaultProps = {
    key: '',
    inputName: '',
    formProps: {},
    initialValue: undefined,
    value: undefined,
    expanded: [],
    disabled: false,
    onChange: undefined,
    formName: undefined,
    nodeClassName: '',
    groupClassName: '',
    headerClassName: '',
    labelClassName: '',
    descriptionClassName: '',
    checkboxClassName: '',
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    const {
      expanded = [],
      structureTree,
    } = this.props

    const rootId = structureTree[NODE_PROPS.ID]

    this.state = {
      expanded: expanded.indexOf(rootId) === -1
        ? expanded.concat([rootId])
        : expanded,
    }

    setLocalId(this)

    this.handleOnClick = bindFunction(this.handleOnClick, this)
    this.handleToggleExpand = bindFunction(this.handleToggleExpand, this)
    this.handleKeyDown = bindFunction(this.handleKeyDown, this)
  }

  /**
   * Define initial value
   */
  componentDidMount() {
    const {
      structureTree,
      initialValue,
      formName,
      inputName,
      updateInputProps,
      formProps: {
        onChange: formPropsOnChange,
      } = {},
    } = this.props

    if (isUndefined(initialValue) && isFunction(formPropsOnChange) && isDefined(formName)) {
      const computedInitialValue = JSON.stringify(
        this.getAffectedSubtree(
          structureTree,
          {},
          structureTree[NODE_PROPS.ID],
          false
        )
      )

      updateInputProps(formName, inputName, { initialValue: computedInitialValue })
      formPropsOnChange(computedInitialValue)
    }
  }

  /**
   * Key down handler
   * @param {React.SyntheticEvent} event
   */
  handleKeyDown(event) {
    const {
      key,
      currentTarget: {
        id,
      },
    } = event

    if (key === KEY_CODES.ARROW_RIGHT || key === KEY_CODES.ARROW_LEFT) {
      this.handleToggleExpand(id)
    }
  }

  /**
   * Group checkbox onClick handler
   * @param {string} checkboxId
   * @param {Object} event
   */
  handleOnClick(checkboxId, event) {
    const {
      formProps: {
        onChange: formPropsChange,
        value: formPropsValue = '"{}"',
      },
      onChange,
      structureTree,
    } = this.props

    const val = JSON.parse(formPropsValue)
    const param = JSON.stringify(
      this.getAffectedSubtree(
        structureTree,
        val,
        checkboxId,
        event.target.checked
      )
    )

    if (isFunction(onChange)) {
      onChange(param)
    }
    if (isFunction(formPropsChange)) {
      formPropsChange(param)
    }
  }

  /**
   * Expand toggle handler
   * @param {string} id
   */
  handleToggleExpand(id) {
    this.setState(state => {
      const { expanded } = state

      return {
        expanded: expanded.indexOf(id) === -1
          ? [...expanded, id]
          : expanded.filter(item => item !== id),
      }
    })
  }

  /**
   * Traverse tree structure and update affected nodes
   * @param {Object} structNode
   * @param {Object} valNode
   * @param {string} targetParentId
   * @param {bool} newValue
   * @returns {Object}
   */
  getAffectedSubtree(structNode, valNode, targetParentId, newValue) {
    const structId = structNode[NODE_PROPS.ID]
    const structChildren = structNode[NODE_PROPS.CHILDREN] || []
    const valNodeChildren = valNode[NODE_PROPS.CHILDREN] || []

    return (structId === targetParentId || isUndefined(targetParentId))
      ? {
        ...valNode,
        id: structId,
        checked: structChildren.length === 0 ? newValue : undefined,
        children: structChildren.map(structChild => {
          const childValNode = valNodeChildren.filter(valChild =>
            valChild[NODE_PROPS.ID] === structChild[NODE_PROPS.ID])[0] || {}
          return this.getAffectedSubtree(structChild, childValNode, undefined, newValue)
        }),
      }
      : {
        ...valNode,
        checked: valNode.checked,
        children: structChildren.map(structChild => {
          const childValNode = valNodeChildren.filter(valChild =>
            valChild[NODE_PROPS.ID] === structChild[NODE_PROPS.ID])[0] || {}
          return this.getAffectedSubtree(structChild, childValNode, targetParentId, newValue)
        }),
      }
  }

  /**
   * Traverse tree structure and create hierarchy of ReactElements
   * @param {Object} structNode
   * @param {Object} valNode
   * @return {ReactElement}
   */
  getRenderedTree(structNode, valNode) {
    const {
      structureTree,
    } = this.props

    const rootId = structureTree[NODE_PROPS.ID]
    const structId = structNode[NODE_PROPS.ID]
    const structChildren = structNode[NODE_PROPS.CHILDREN] || []
    const isRootNode = rootId === structId
    const hasAnyChildren = structChildren.length > 0

    if (!hasAnyChildren && !isRootNode) {
      const leafChecked = valNode && valNode.checked
        ? CHECKBOX_VALUES.CHECKED
        : false
      const content = this.renderLeaf(structNode, leafChecked)
      return [leafChecked, content]
    }

    const childContent = structChildren.length > 0 && structChildren.map(structNode => {
      const childValNode = (valNode[NODE_PROPS.CHILDREN] || [])
        .filter(valChild => valChild[NODE_PROPS.ID] === structNode[NODE_PROPS.ID])[0] || {}
      return this.getRenderedTree(structNode, childValNode)
    })

    const [
      reducedCheckedValue,
      reducedChildContent,
    ] = this.getReducedAndAccumulatedChildContent(childContent)

    const content = this.renderNodeAndGroup(
      structNode, reducedCheckedValue, reducedChildContent
    )

    return [reducedCheckedValue, content]
  }

  /**
   * Reduce checked flag on first position into one and accumulate
   * nodes on second position of each element into result array of nodes
   * @param {Array<Array<string, ReactElement>>} childContent
   * @returns {Array<string, Array<ReactElement>>}
   */
  getReducedAndAccumulatedChildContent(childContent) {
    return Array.isArray(childContent) && childContent.reduce((acc, value) => {
      const [reductChecked, reductNodes] = acc
      const [checked, node] = value
      const resultNodes = Array.isArray(reductNodes)
        ? reductNodes
        : [reductNodes]

      if (
        (reductChecked === CHECKBOX_VALUES.CHECKED || reductChecked === true)
        && (checked === CHECKBOX_VALUES.CHECKED || checked === true)
      ) {
        return [CHECKBOX_VALUES.CHECKED, resultNodes.concat([node])]
      }

      if (
        (reductChecked === CHECKBOX_VALUES.UNCHECKED || reductChecked === false)
        && (checked === CHECKBOX_VALUES.UNCHECKED || checked === false)
      ) {
        return [CHECKBOX_VALUES.UNCHECKED, resultNodes.concat([node])]
      }

      return [CHECKBOX_VALUES.SOME, resultNodes.concat([node])]
    })
  }

  /**
   * Render group node and its children
   * @param {Object} node
   * @param {string} checked
   * @param {ReactElement} content
   * @returns {ReactElement}
   */
  renderNodeAndGroup(node, checked, content) {
    const {
      structureTree = {},
      nodeClassName,
      groupClassName,
    } = this.props

    const rootId = structureTree[NODE_PROPS.ID]
    const id = node[NODE_PROPS.ID]
    const modifiers = node[NODE_PROPS.MODIFIERS] || []
    const isRootNode = rootId === id
    const isExpanded = this.state.expanded.indexOf(id) !== -1
    const isIndeterminated = checked === CHECKBOX_VALUES.SOME
    const isChecked = checked === CHECKBOX_VALUES.CHECKED

    const nodeClasses = composeClassName(
      bem('node', [...modifiers, id]),
      nodeClassName,
    )

    const nodeHeadClasses = composeClassName(
      bem('head', [...modifiers, id]),
    )

    const nodeContentClasses = composeClassName(
      bem('content', [...modifiers, id]),
      groupClassName,
    )

    return (
      <div
        key={`node-${id}`}
        className={nodeClasses}
      >
        <div
          id={id}
          className={nodeHeadClasses}
          onKeyDown={this.handleKeyDown}
          tabIndex={isRootNode ? '0' : 1}
        >
          {this.renderCheckbox(node, isChecked, this.handleOnClick, isIndeterminated)}
          {!isRootNode && (
            <Button
              className={bem('toggle-button')}
              onClick={this.handleToggleExpand.bind(this, id)}
              option={Button.BUTTON_OPTIONS.REAL_LINK}
            >
              <Icon
                className={bem('toggle-icon', isExpanded && 'collapsed')}
                icon={Icon.ICONS.ARROW_DOWN_BLUE}
                size={Icon.SIZES.S}
              />
            </Button>
          )}
        </div>

        {isExpanded && (
          <div className={nodeContentClasses}>
            {content}
          </div>
        )}
      </div>
    )
  }

  /**
   * Render leaf node
   * @param {Object} node
   * @param {boolean} checked
   * @param {ReactElement} content
   * @returns {ReactElement}
   */
  renderLeaf(node, checked) {
    const {
      nodeClassName,
    } = this.props

    const id = node[NODE_PROPS.ID]
    const modifiers = node[NODE_PROPS.MODIFIERS] || []

    const nodeClasses = composeClassName(
      bem('node-last', [...modifiers, id]),
      nodeClassName,
    )

    return (
      <div
        key={id}
        className={nodeClasses}
      >
        {this.renderCheckbox(node, checked, this.handleOnClick)}
      </div>
    )
  }

  /**
   * Render single checkbox
   * @param {Object} data
   * @param {boolean} checked
   * @param {function} onClickHandler
   * @param {boolean} indeterminated
   * @returns {ReactElement}
   */
  renderCheckbox(data, checked, onClickHandler, indeterminated) {
    const {
      disabled,
      labelClassName,
      descriptionClassName,
      checkboxClassName,
    } = this.props

    const id = data[NODE_PROPS.ID]
    const label = data[NODE_PROPS.LABEL]
    const metaData = data[NODE_PROPS.META] || {}
    const description = data[NODE_PROPS.DESCRIPTION]
    const renderHeader = data[NODE_PROPS.CUSTOM_RENDER_HEADER]
    const renderDescription = data[NODE_PROPS.CUSTOM_RENDER_DESCRIPTION]
    const commonClassName = bem('checkbox', [id])
    const checkboxComponentLabelClassName = bem('checkbox-label', [id])

    const headerWrapperClasses = composeClassName(
      !disabled && bem('node-wrapper_has-checkbox'),
      bem('node-wrapper'),
    )

    const labelClasses = composeClassName(
      bem('node-label'),
      labelClassName,
    )

    const descriptionClasses = composeClassName(
      bem('node-description', [disabled && 'disabled', id]),
      descriptionClassName
    )

    const checkboxClases = composeClassName(
      commonClassName,
      checkboxClassName
    )

    return (
      <Fragment>
        {!disabled && (
          <Checkbox
            label={''}
            value={id}
            checked={checked}
            indeterminated={indeterminated}
            noValidation
            labelClassName={checkboxComponentLabelClassName}
            groupClassName={checkboxClases}
            validationContainerClassName={
              composeModifiersClassName(commonClassName, 'validation-container')
            }
            onChange={bindFunction(onClickHandler, this, id)}
            disabled={disabled}
          />
        )}
        <div className={headerWrapperClasses}>
          {isFunction(renderHeader)
            ? renderHeader({ ...metaData }, { ...data })
            : (
              <div className={labelClasses}>
                {isIntlMessage(label)
                  ? <FormattedMessage {...label} />
                  : label}
              </div>
            )
          }
        </div>

        {
          isFunction(renderDescription)
            ? renderDescription({ ...metaData }, { ...data })
            : description && (
              <div className={descriptionClasses}>
                {isIntlMessage(description)
                  ? <FormattedMessage {...description} />
                  : description
                }
              </div>
            )
        }
      </Fragment >
    )
  }

  /**
 * Component's render method
 * @returns {ReactElement}
 */
  render() {
    const {
      formProps: {
        value: formPropsValue = '"{}"',
      } = {},
      value,
      structureTree,
    } = this.props

    const valueToUse = isDefined(value) ? value : formPropsValue
    const content = this.getRenderedTree(structureTree, JSON.parse(valueToUse))[1]

    return (
      <div className={bem()}>
        {content}
      </div>
    )
  }
}

export default connect(undefined, {
  updateInputProps,
})(CheckboxTree)
