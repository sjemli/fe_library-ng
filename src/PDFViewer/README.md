# PDFViewer library component

Component can be used to render PDF file directly on the web page.

### Usage

1. Here is an example of basic usage for files loaded from DMS

```js
import React, { Component, Fragment, createRef } from 'react'
import PDFViewer from '@leveris/library-pdf-viewer'
import { createDownloadUrl, createCombinedId } from '@leveris/library-download'

class FakeComponent extends Component {
  constructor() {
    super(...arguments)
    this.containerRef = createRef()
  }

  render() {
    const { idDocument, idFile } = this.props

    const combinedId = createCombinedId(idDocument, idFile)

    return (
      <Fragment>
        <div ref={this.containerRef}>
          <PDFViewer
            file={createDownloadUrl(combinedId)}
            containerRef={this.containerRef} // to get pdf document 100% width of the container
          />
        </div>
      </Fragment>
    )
  }
}
```

2. Here is an example of basic usage when file is an instance of Blob

```js
import React, { Component, Fragment, createRef } from 'react'
import PDFViewer from '@leveris/library-pdf-viewer'

class FakeComponent extends Component {
  constructor() {
    super(...arguments)
    this.containerRef = createRef()
  }

  render() {
    return (
      <Fragment>
        <div ref={this.containerRef}>
          <PDFViewer
            file={{
              size: 85409,
              type: 'application/octet-stream',
            }}
            containerRef={this.containerRef} // to get pdf document 100% width of the container
          />
        </div>
      </Fragment>
    )
  }
}
```

#### Props

|Prop Name|Description|Type|Default value|
|----|----|----|----|
|file|file url (created using download functionality for file loaded from DMS) or Blob instance|string or object(Blob instance)| |
|containerRef|React reference for DOM node|Object|undefined|
|loadingComp|Loading component|React.node|`<LoadStatus loading />`|
|errorComp|Error component|React.node|`<LoadStatus error />`|
|noDataComp|No data component|React.node|`<EmptyList ...someProps />`|
|renderMode|Render mode ('canvas', 'svg', 'none')|string|'svg'|
|documentClassName|Class name for pdf document|string|undefined|
|width|Width of the container|number|Calculates from containerRef|
|options|See react-pdf documentation [![react-pdf](https://img.shields.io/npm/v/react-pdf.svg)](https://www.npmjs.com/package/react-pdf)|Object|{}|
