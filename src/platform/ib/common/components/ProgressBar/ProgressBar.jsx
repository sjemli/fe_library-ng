import React, { Component } from 'react'
import { PropTypes } from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import ProgressStepper from '@leveris/library-progress-stepper'
import FormattedMessage from '@leveris/library-formatted-message'
import commonMessages from '@leveris/library-common/messages/common'

/**
 * Prepare steps for progress bar
 * @param {ImmutablePropTypes.list} stepsProgress
 * @returns {ReactElement}
 */
export default class ProgressBar extends Component {
  static propTypes = {
    stepsProgress: ImmutablePropTypes.listOf(
      PropTypes.shape({
        code: PropTypes.string,
        finished: PropTypes.bool,
        current: PropTypes.bool,
      })
    ).isRequired,
  }

  /**
   * Main render
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
    } = this.props

    const currentIndex = stepsProgress.findIndex(step => step.get('current'))

    return (
      <ProgressStepper
        currentStepIndex={currentIndex}
        steps={
          stepsProgress.map(step => {
            const code = step.get('code')
            const finished = step.get('finished')

            return {
              name: code,
              title: code,
              description: finished && <FormattedMessage {...commonMessages.done} />,
            }
          }).toArray()
        }
      />
    )
  }
}
