import React, { useMemo } from 'react'
import { fromJS } from 'immutable'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

import CommonPropTypes from '@leveris/library-common/PropTypes'
import { isPlainObject } from '@leveris/library-utils/object'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import FormattedInterval from './FormattedInterval'
import { DATA_PROP_NAME } from './constants'

const bem = createBem('lib-formatted-interval-model')

/**
 * Formatted interval model component
 * Format interval from interval model {from, to}
 *
 * @param {Object} props
 * @param {Object} [props.className]
 * @param {Object} [props.tagName]
 * @param {Object|Immutable.Map} props.data
 * @param {Object} props.from
 * @param {ReactNode} props.from.component Rendable format component
 * @param {string} [props.from.valuePropName=value] Name of value prop
 * @param {Object} props.to
 * @param {ReactNode} props.to.component Rendable format component
 * @param {string} [props.to.valuePropName=value] Name of value prop
 *
 * @return {ReactElement}
 */
const FormattedIntervalModel = ({
  tagName,
  className,
  data,
  from: {
    component: FromComponent,
    valuePropName: fromValueName = 'value',
    className: fromClassName,
    ...fromProps
  },
  to: {
    component: ToComponent,
    valuePropName: toValueName = 'value',
    className: toClassName,
    ...toProps
  },
}) => {
  const immutableData = useMemo(() => {
    if (isPlainObject(data)) {
      return fromJS(data)
    }

    return data
  }, [ data ])
  const From = useMemo(() => {
    const props = {
      ...fromProps,
      className: composeClassName(
        bem('from'),
        fromClassName
      ),
      [fromValueName]: immutableData.get(DATA_PROP_NAME.FROM),
    }
    return (
      <FromComponent
        {...props}
      />
    )
  }, [ fromValueName, fromProps, immutableData, fromClassName ])
  const To = useMemo(() => {
    const props = {
      ...toProps,
      className: composeClassName(
        bem('to'),
        toClassName
      ),
      [toValueName]: immutableData.get(DATA_PROP_NAME.TO),
    }
    return (
      <ToComponent
        {...props}
      />
    )
  }, [ toValueName, toProps, immutableData, toClassName ])
  const classes = composeClassName(
    bem(),
    className,
  )

  return (
    <FormattedInterval
      className={classes}
      tagName={tagName}
      from={From}
      to={To}
    />
  )
}

FormattedIntervalModel.propTypes = {
  data: PropTypes.oneOfType([
    PropTypes.shape({
      from: PropTypes.any.isRequired,
      to: PropTypes.any.isRequired,
    }),
    ImmutablePropTypes.mapContains({
      from: PropTypes.any.isRequired,
      to: PropTypes.any.isRequired,
    }),
  ]).isRequired,
  from: PropTypes.shape({
    component: CommonPropTypes.component.isRequired,
    valuePropName: PropTypes.string,
    className: PropTypes.string,
  }).isRequired,
  to: PropTypes.shape({
    component: CommonPropTypes.component.isRequired,
    valuePropName: PropTypes.string,
    className: PropTypes.string,
  }).isRequired,
  className: PropTypes.string,
  tagName: PropTypes.string,
}

FormattedIntervalModel.defaultProps = {
  className: undefined,
  tagName: undefined,
}

export default FormattedIntervalModel
