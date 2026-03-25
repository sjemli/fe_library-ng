import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

export const stepperPropType = PropTypes.shape({
  currentStep: PropTypes.object,
  currentStepIndex: PropTypes.number,
  name: PropTypes.string,
  resetStep: PropTypes.func,
  resetStepField: PropTypes.func,
  setActiveStep: PropTypes.func,
  stepsData: ImmutablePropTypes.map,
  submitStep: PropTypes.func,
  onCancel: PropTypes.func,
  steps: PropTypes.array,
})

export const stepperStepPropType = PropTypes.shape({
  onClick: PropTypes.func,
  name: PropTypes.string,
  title: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
  description: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  className: PropTypes.string,
  titleClassName: PropTypes.string,
  subLabelClassname: PropTypes.string,
})
