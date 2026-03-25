# Grid graph viewer

A component for visualisation of a graph in a grid. Each element has a cell which has some x, y and size.
It receives a data structure where for some position a component is rendered. Actually the component receives it's x, y, offsetX, offsetY, cellSize and additional props and is it's responsibility to render self with that information.

There are some pre-defined generic components like Icon or Line.


The following example would render 3 icons, each of different size in a cell of size 40x40. These cells would be connected by Line.

Example:
````
  <GridGraphViewer
    data={[
      {
        pos: { x: 0, y: 1 },
        comp: Icon,
        props: {
          image: require('@leveris/library-common/assets/icons/shield-green.svg'),
          iconSize: 16,
        },
      },
      {
        pos: { x: 1, y: 1 },
        comp: Line,
        props: {
          length: 2,
        },
      },
      {
        pos: { x: 3, y: 1 },
        comp: Icon,
        props: {
          image: require('@leveris/library-common/assets/icons/poa-doc.svg'),
          iconSize: 20,
        },
      },
      {
        pos: { x: 4, y: 1 },
        comp: Line,
        props: {
          length: 2,
        },
      },
      {
        pos: { x: 6, y: 1 },
        comp: Icon,
        props: {
          image: require('@leveris/library-common/assets/icons/gmail.svg'),
          iconSize: 24,
        },
      },
    ]}
    cellSize={40}
  />
```
