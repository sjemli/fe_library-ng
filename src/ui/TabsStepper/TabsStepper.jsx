import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import Pill from '@leveris/library-ui-pill'
import Anchor from '@leveris/library-anchor'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import messages from './messages'

const BLOCK_NAME = 'lib-tabs-stepper'
const bem = createBem(BLOCK_NAME)

/**
 * Tabs Stepper
 */
export class TabsStepper extends PureComponent {
  static propTypes = {
    steps: PropTypes.arrayOf(
      PropTypes.shape({
        onClick: PropTypes.func,
        name: PropTypes.string,
        title: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
        description: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
        className: PropTypes.string,
        titleClassName: PropTypes.string,
        subLabelClassname: PropTypes.string,
      })
    ),
    currentStepIndex: PropTypes.number,
    showDescriptionUnderStepTitle: PropTypes.bool,
  }

  static defaultProps = {
    steps: [],
    currentStepIndex: 0,
    showDescriptionUnderStepTitle: false,
  }

  /**
   * Renders component
   * @returns {ReactElement}
   */
  render() {
    const {
      steps,
      currentStepIndex,
      showDescriptionUnderStepTitle,
    } = this.props

    return (
      <div className={BLOCK_NAME}>
        {steps.map((step, index) => {
          const {
            name,
            className,
            title,
            titleClassName,
            description,
            descriptionClassName,
            onClick,
          } = step

          const isPrev = index < currentStepIndex
          const modifiers = [
            index === 0 && 'first',
            index === currentStepIndex && 'active',
            isPrev && 'prev',
            index > currentStepIndex && 'next',
            steps.length === index + 1 && 'last',
          ]

          const stepClasses = composeClassName(
            bem('step', modifiers),
            className,
          )

          const pillClasses = bem('step-pill', modifiers)

          const ContentComponent = isPrev
            ? Anchor
            : 'div'

          const titleClasses = composeClassName(
            bem('step-title', modifiers),
            titleClassName,
          )

          const descriptionClasses = composeClassName(
            bem('step-description', modifiers),
            descriptionClassName,
          )

          return (
            <div
              key={name}
              className={stepClasses}
            >
              <ContentComponent
                className={bem('step-content')}
                onClick={onClick}
              >
                <Pill
                  className={pillClasses}
                >
                  <FormattedMessage {...messages.stepTitle}
                    values={{ num: index + 1 }}
                  />
                </Pill>
                <div className={titleClasses}>
                  {title}
                </div>
                {showDescriptionUnderStepTitle && (
                  <div className={descriptionClasses}>
                    {description}
                  </div>
                )}
              </ContentComponent>
            </div>
          )
        })}
      </div>
    )
  }
}

export default TabsStepper
