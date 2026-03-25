# CheckboxTree component
Component for viewing and interaction within tree structure of checkboxes

Values tree structure node contains only id and checked property.
Values are stored and returned as tree structure converted into string.

## example
```
import CheckboxTree from '@leveris/library-checkbox-tree'
...
<CheckboxTree
  inputName='inputName'
  formName='formName'
  expanded={expandedIds.toJS()}
  structureTree={treeStructure.toJS()}
  disabled={readOnly}
/>
```
