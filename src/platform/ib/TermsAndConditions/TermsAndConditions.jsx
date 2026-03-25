import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'
import FormattedMessage from '@leveris/library-formatted-message'
import Button from '@leveris/library-button'

import ProgressBar from '../common/components/ProgressBar'
import messages from './messages'

const BLOCK_NAME = 'sign-up-custom-tac'
const getClasses = createBem(BLOCK_NAME)

/**
 * Terms and conditions onboarding step
 */
class TermsAndConditions extends Component {

  static propTypes = {
    idProcess: PropTypes.string.isRequired,
    executeProcessStep: PropTypes.func.isRequired,
    onboardingDoneCallback: PropTypes.func.isRequired,
    stepsProgress: ImmutablePropTypes.list,
  }

  static defaultProps = {
    stepsProgress: List(),
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleContinue = bindFunction(this.handleContinue, this)
  }

  /**
   * Execute process step
   */
  handleContinue() {
    const {
      idProcess,
      executeProcessStep,
      onboardingDoneCallback,
    } = this.props

    executeProcessStep(idProcess, {}, onboardingDoneCallback)
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
    } = this.props

    return (
      <div className={getClasses()}>
        <div className={getClasses('container')}>

          <div className={getClasses('box')}>

            <FormattedMessage
              tagName="h1"
              className={getClasses('title')}
              {...messages.title}
            />

            <ProgressBar stepsProgress={stepsProgress} />

            <FormattedMessage
              tagName="div"
              className={getClasses('acceptance-text')}
              {...messages.acceptanceText}
            />

            <div className={getClasses('footer')}>
              <Button
                type="button"
                className={getClasses('button', 'continue')}
                onClick={this.handleContinue}
              >
                <FormattedMessage {...messages.continue} />
              </Button>
            </div>

          </div>
        </div>
      </div>
    )
  }
}

export default TermsAndConditions
