# Widget colums component
Component to put content in widget in colums

## example
```
import WidgetColumns from '@leveris/library-widget-zero-height-group'
...
<WidgetColumns
  columns={[
    {
      id: 'leaders-1',
      content: (
        <Leaders
          values={leaders1}
        />
      ),
    },
    {
      id: 'leaders-2',
      content: (
        <Leaders
          values={leaders2}
        />
      ),
    },
  ]}
/>
```
