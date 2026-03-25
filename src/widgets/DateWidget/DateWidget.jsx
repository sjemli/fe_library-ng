import React from 'react'
import moment from 'moment'

import FormattedMessage from '@leveris/library-formatted-message'
import { SimpleCard, Card } from '@leveris/library-card'
import { serverTime } from '@leveris/library-utils/time'
import { createBem } from '@leveris/library-utils/bem'

import { BASE_CLASS_NAME } from './constants'
import messages from './messages'

const bem = createBem(BASE_CLASS_NAME)

/**
 * Date widget
 * @return {ReactElement}
 */
const DateWidget = () => {
  const time = serverTime()

  if (!moment.isMoment(time)) {
    return false
  }

  const day = time.format('dddd')
  const date = time.date()
  const month = time.format('MMMM')
  const year = time.format('YYYY')

  return (
    <SimpleCard
      title={<FormattedMessage {...messages.widgetHeading} />}
      modifiers={[
        Card.COLOR_MODIFIER.PURPLE,
        Card.WIDTH_MODIFIER[1],
      ]}
    >
      <div className={bem('content')}>

        <h3 className={bem('day')}>
          {day}
        </h3>

        <div className={bem('date')}>
          {date}
        </div>

        <div className={bem('month-year')}>
          <FormattedMessage
            {...messages.monthYear}
            values={{
              month,
              year,
            }}
          />
        </div>
      </div>
    </SimpleCard>
  )
}

export default DateWidget
