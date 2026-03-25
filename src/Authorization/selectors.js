import { createSelector } from 'reselect'

import {
  getActiveScenario,
  getActiveScenarioAuthStep,
  getAvailableScenarios,
  getActiveAuthSteps,
  getStartProcessApiStateObject,
  getLastUpdate,
  getLoadScenariosApiStateObject,
  getCurrentStep,
  getHints,
  getStatus,
} from './common/authorization/selectors'

export default createSelector([
  getLastUpdate,
  getAvailableScenarios,
  getActiveAuthSteps,
  getActiveScenario,
  getActiveScenarioAuthStep,
  getStartProcessApiStateObject,
  getLoadScenariosApiStateObject,
  getCurrentStep,
  getStatus,
  getHints,
], (
  lastUpdate,
  availableScenarios,
  activeAuthSteps,
  activeScenario,
  activeAuthStep,
  startProcessApiStateObject,
  loadScenariosApiStateObject,
  currentStep,
  status,
  hints
) => ({
  lastUpdate,
  availableScenarios,
  activeAuthSteps,
  activeScenario,
  startProcessApiStateObject,
  currentStep,
  hints,
  status,
  ...loadScenariosApiStateObject,
}))
