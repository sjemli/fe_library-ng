import Stepper from './Stepper'
import './Stepper.scss'

import reducer, {
  REDUCER_NAME,
} from './reducer'
import middleware from './middleware'
import StepperFooterButtons from './StepperFooterButtons'
import StepperModal from './StepperModal'
import { stepperPropType } from './propTypes'
import { setStepperValidation } from './utils'

export {
  REDUCER_NAME,
  reducer,
  middleware,
  StepperFooterButtons,
  stepperPropType,
  setStepperValidation,
  StepperModal,
  Stepper,
}

export default Stepper
