# ColoredWidget library component

Component can be used to render colored widgets.

### Usage

1. Here is an example of basic usage with KeyPerformanceIndicator and GeneratedLeaders

```js
import React, { Component } from 'react'
import { fromJS } from 'immutable'
import ColoredWidget from '@leveris/library-widgets-colored-widget'
import { GeneratedLeaders } from '@leveris/library-leaders'
import KeyPerformanceIndicator from '@leveris/library-ui-key-performance-indicator'


class ExampleComponent extends Component {
  render() {
    return (
      <ColoredWidget
        title={'Example title'}
        backgroundColor={ColoredWidget.COLORS.LIME}
        topContent={(
          <KeyPerformanceIndicator
            title={'Key performance indicator'}
            value={'100'}
            additionalValue={'Key performance indicator additional value'}
          />
        )}
        footerButtons={(
          <Button
            option={Button.BUTTON_OPTIONS.SECONDARY}
          >
            {'Do something'}
          </Button>
        )}
      >
        <GeneratedLeaders
          leadersGroups={[[
            {
              id: 'id',
              prop: 'prop',
              label: 'Label',
            },
          ]]}
          item={fromJS({
            prop: 'test',
          })}
        />
      </ColoredWidget>
    )
  }
}
```

#### Props

|Prop Name|Description|Type|Default value|
|----|----|----|----|
|modifiers|Style modifiers|Array of strings|[]|
|backgroundColor|Widget background color|string|grey|
|topContent|Content of top colored element|React.node|undefined|
|EmptyContent|Empty element for developers content|React.node|undefined|
