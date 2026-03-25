import React, { useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'

import { Card, CardBox } from '@leveris/library-card'
import Checkbox from '@leveris/library-checkbox'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import {
  isDefined,
} from '@leveris/library-utils/common'

const bem = createBem('lib-option-card')

const OPTION_CARD_PROPS = {
  ENABLED: 'enabled',
  DATA: 'data',
}

/**
 * Option card input
 * Component can show "subform" inside card as input in other form and handle data onChange
 * @param {Object} props
 * @return {ReactElement}
 */
const OptionCard = props => {
  const {
    formProps: {
      value: {
        [OPTION_CARD_PROPS.ENABLED]: enabled,
        [OPTION_CARD_PROPS.DATA]: data,
      } = {},
      value = {},
      onChange,
      ...formProps
    } = {},
    title,
    description,
    contentComponent: ContentComponent,
    contentComponentProps,
    className,
  } = props

  /**
   * if there is no enabled/initial value set value as object with {enabled: false}
   */
  useEffect(() => {
    // eslint-disable-next-line no-unused-expressions
    enabled ?? onChange?.({
      ...value,
      [OPTION_CARD_PROPS.ENABLED]: false,
    })
  }, [onChange, enabled, value])

  /**
   * Set enabled status on checkbox change
   */
  const handleChange = useCallback(
    () => {
      const status = !enabled
      onChange({
        ...(status ? value : {}), // add value for enabled status only
        [OPTION_CARD_PROPS.ENABLED]: status,
      })
    },

    [onChange, value, enabled],
  )

  /**
   * Set data on change inside content component
   */
  const handleContentFormChange = useCallback(
    data => {
      onChange({
        ...value,
        [OPTION_CARD_PROPS.DATA]: data,
      })
    },
    [onChange, value],
  )

  const shouldExpand = enabled && isDefined(ContentComponent)
  // make sure checkbox has inline style
  const checkboxClassName = composeClassName(bem('check'), 'inputs_inline')

  const classNames = composeClassName(bem(), className)

  return (
    <Card
      className={classNames}
      modifiers={[
        Card.MODIFIER.NO_ANIMATION,
        Card.WIDTH_MODIFIER.FULL,
      ]}
    >
      <CardBox
        className={bem('box')}
      >
        <div className={bem('container', shouldExpand === false && 'collapsed')}>
          <div className={checkboxClassName}>
            <Checkbox
              labelClassName={bem('checkbox-label')}
              noValidation
              onChange={handleChange}
              checked={enabled}
              className="inputs_inline"
            />
          </div>
          <div className={bem('header')} onClick={handleChange}>
            <h2 className={bem('title')}>{title}</h2>
            <div className={bem('description')}>{description}</div>
          </div>
          {shouldExpand && (
            <>
              <div className={bem('space')} />
              <div className={bem('content')}>
                <ContentComponent
                  onChange={handleContentFormChange}
                  formProps={formProps}
                  data={data}
                  {...contentComponentProps}
                />
              </div>
            </>
          )}
        </div>
      </CardBox>
    </Card>
  )
}

OptionCard.propTypes = {
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  formProps: PropTypes.object,
  contentComponent: PropTypes.elementType,
  contentComponentProps: PropTypes.object,
}

OptionCard.defaultProps = {
  description: undefined,
  formProps: {
    value: {
      [OPTION_CARD_PROPS.ENABLED]: false,
    },
  },
  contentComponent: undefined,
  contentComponentProps: {},
}

OptionCard.OPTION_CARD_PROPS = OPTION_CARD_PROPS

export default OptionCard
