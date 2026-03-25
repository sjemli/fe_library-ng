import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Map } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import { isFunction, isDefined } from '@leveris/library-utils/common'
import {
  showOrEmpty,
  composeClassName,
} from '@leveris/library-utils/components'
import formatters from '@leveris/library-formatters'

import Leaders from './Leaders'

const BLOCK_NAME = 'pc-generated-leaders'
const bem = createBem(BLOCK_NAME)

/**
 * Generated leaders
 *
 * @property {Array} leadersGroups - array of array of objects
 * @property {Object} messages - react intl messages
 * @property {Immutable.Map} item - data object item where from which props are taken
 * @property {string} className - base class name for leaders
 * @property {string} labelClassName - class name for leader labels
 * @property {string} valuesClassName - class name for leader values
 *
 * @example
 *   // leaders groups definitions
 *   // each array of leaders is a group of leaders separated
 *   // visualy by a margin of size-m
 *   const LEADER_GROUPS = [
 *    [
 *      {
 *        id: LEADERS.TEXT,
 *        prop: DETAIL_PROPS.TEXT,
 *      },
 *    ],
 *    [
 *      {
 *        id: LEADERS.FEE,
 *        prop: DETAIL_PROPS.FEE,
 *        type: LIB_LEADER_TYPE.CURRENCY,
 *        formatterParams: [
 *          [DETAIL_PROPS.CURRENCY],
 *          [FormattedCurrency.SIZE_MODIFIERS.M],
 *          true,
 *        ]
 *      },
 *    ],
 *    [
 *      {
 *        id: LEADERS.LINK
 *        prop: DETAIL_PROPS.ITEM_NAME,
 *        type: LIB_LEADER_TYPE.LINK,
 *        formatterParams: [
 *          'somePathTo.someDetail',
 *          [DETAIL_PROPS.LINK_ID],
 *          'id',
 *        ]
 *      },
 *      {
  *        id: LEADERS.ITEM_LINK_ID
  *        prop: DETAIL_PROPS.ITEM_LINK_ID,
  *        type: LIB_LEADER_TYPE.LINK,
  *        formatterParams: [
  *          'somePathTo.someDetail',
  *          [DETAIL_PROPS.ITEM_LINK_ID],
  *          'id',
  *        ],
  *        // optional parameter
  *        // default value is false
  *        // if parameter hideEmpty is true
  *        // and prop is empty, this leader is hidden
  *        hideEmpty: true,
  *      },
  *      {
 *        id: LEADERS.CUSTOM_FORMAT,
 *        prop: DETAIL_PROPS.TYPE,
 *        formatter: (type, item) => {
 *          const typeMsg = (
 *            <FormattedMessage
 *              {...messages[`type-${type}`]}
 *            />
 *          )
 *
 *          return (
 *            <Fragment>
 *              {item.get(DETAIL_PROPS.CODE)}
 *              {' ('}
 *              {typeMsg}
 *              {')'}
 *            </Fragment>
 *          )
 *        }
 *      },
 *      {
 *        id: LEADERS.MSG,
 *        prop: DETAIL_PROPS.ENABLED,
 *        formatter: value => {
 *          const msg = value
 *            ? messages.enabled
 *            : messages.disabled
 *          return <FormattedMessage {...msg} />
 *        }
 *      },
 *      {
 *        id: LEADERS.SOME_DATE_TIME,
 *        prop: DETAIL_PROPS.DATE_TIME,
 *        type: LIB_LEADER_TYPE.DATE_TIME,
 *      },
 *      {
 *        id: LEADERS.DATE_ONLY,
 *        prop: DETAIL_PROPS.DATE,
 *        type: LIB_LEADER_TYPE.DATE,
 *      },
 *    ]
 *  ]
 *
 *   // messages example
 *   // Generated Leaders search for `leader-${id}` message
 *   //
 *   defineMessages({
 *     [`leader-${LEADERS.FEE}`]: {
 *       id: '...',
 *       description: 'Leader for fee',
 *       defaultMessage: 'Fee',
 *     },
 *     [`leader-${LEADERS.DATE_ONLY}`]: {
 *       id: '...',
 *       description: 'Leader for date only',
 *       defaultMessage: 'Date only example',
 *     },
 *   })
 *
 *   // component render
 *   return (
 *     <GeneratedLeaders
 *       leadersGroups={LEADER_GROUPS}
 *       messages={messages}
 *       item={itemWIthDetailPropsAttributes}
 *       className="base-class-name-for-leaders"
 *     />
 *   )
 *
 */
export default class GeneratedLeaders extends Component {
  static propTypes = {
    leadersGroups: PropTypes.array,
    messages: PropTypes.object,
    className: PropTypes.string,
    labelClassName: PropTypes.string,
    valuesClassName: PropTypes.string,
    item: ImmutablePropTypes.map,
  }

  static defaultProps = {
    leadersGroups: [],
    messages: {},
    className: BLOCK_NAME,
    labelClassName: undefined,
    valuesClassName: undefined,
    item: Map(),
  }

  /**
   * Renders component
   * @returns {ReactElement}
   */
  render() {
    const {
      leadersGroups,
      messages,
      item,
      className,
      labelClassName,
      valuesClassName,
    } = this.props

    const localBem = createBem(className)
    const classes = composeClassName(
      bem(),
      localBem(),
    )

    return (
      <div className={classes}>
        {leadersGroups.filter(group => group).map((leaders, index) => {
          const leadersValues = leaders.filter(leader => leader).map(leader => {
            const {
              id,
              prop,
              type,
              formatter,
              formatterParams = [],
              hideEmpty = false,
              label,
            } = leader

            const value = item
              ? (
                Array.isArray(prop)
                  ? item.getIn(prop)
                  : item.get(prop)
              )
              : undefined

            const formatFunc = formatter || formatters[type]

            if (!hideEmpty || (hideEmpty && isDefined(value) && value !== '')) {
              return {
                id,
                label: label || <FormattedMessage {...messages[`leader-${id}`]} />,
                className: composeClassName(
                  bem('leader', id),
                  localBem('leader', id),
                ),
                value: showOrEmpty(
                  value,
                  isFunction(formatFunc)
                    ? formatFunc(value, item, ...formatterParams)
                    : undefined
                ),
              }
            }
          })

          return (
            <Leaders
              key={`leaders-${index}`}
              className={bem('leaders', index)}
              labelClassName={labelClassName}
              valuesClassName={valuesClassName}
              values={leadersValues}
            />
          )
        })}
      </div>
    )
  }
}
