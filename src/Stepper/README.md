# Stepper

## StepperModal
Modal with stepper with steps in sidebar.

### usage
It is like modal
```jsx
{modalWithStepper && (
  <StepperModal
    id={'MY_STEPPER'} // used as modal_id and stepper name
    // other props are for stepper itself
    steps={steps} // step definitions
    ...
  />
)}
```

**Real example**
```jsx
<StepperModal
  id={id}
  dataState={{
    loaded,
    error,
    requesting,
  }}
  steps={steps}
  header={header}
  subheader={subheader}
  props={{ // additional props for steps
    detail,
    isNew,
    someCodelist: this.getCodelist(),
  }}
/>
```
