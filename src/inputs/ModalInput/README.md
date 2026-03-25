# Modal input component
Container for picker inputs. Displaying input and clicking on this input opens popup window.

## example
```
import ModalInput from '@leveris/library-modal-input'
...
<ModalInput
  renderInputValue={this.renderInputValue} // optional function for displaying value
  formProps={formProps}
  onSubmit={this.handleSubmit}
>
  ... // modal content
</ModalInput>
```
