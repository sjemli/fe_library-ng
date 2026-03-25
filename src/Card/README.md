# Card component

# Examples
## Simple card
Card with title, header status indicator, only one content column and footer
```jsx
<SimpleCard
  title={'Title'} {/* ReactElement */}
  header={<Status />}
  footer={<Button>{'This is footer button'}</Button>}
>
  // content ...
</SimpleCard>
```

## Multi card
Card component with multiple columns and one title and one footer
CardBox for each child
It supports multiple child
It also supports array as children (but you must specify key for each child)

```jsx
  <MultiCard
    title={'Card title (one for all columns '}
    header={<Status />}
    footer={(<Button>{'This is footer button'}</Button>)}
    modifiers={[Card.WIDTH_MODIFIER[2]]}
    className={'class-name-for-card'}
  >
    <div>{'Content of first column'}</div>
    <div>{'Content of second column'}</div>
  </MultiCard>
```
Multi card also accept modifiers for more (or less) columns.
The size of the card does not have to be the same as the number of children
```jsx
  <MultiCard
    title={'Card title (one for all columns '}
    header={<Status />}
    footer={(<Button>{'This is footer button'}</Button>)}
    modifiers={[Card.WIDTH_MODIFIER[4]]}
  >
    <div>{'Content of first column'}</div>
    <div>{'Content of second column'}</div>
    <div>{'Content of third column'}</div>
  </MultiCard>
```

## Colored card
For colored card just create style and set background to card or cardbox
OR use some predefined color modifier of Card or CardBox
```jsx
<SimpleCard
  // ...
  modifiers={[Card.COLOR_MODIFIER.ORANGE]}
>
  // content ...
</SimpleCard>
```
```jsx
<Card>
  <CardBox
    modifiers={[CardBox.COLOR_MODIFIER.ORANGE]}
  >
    // content ...
  </CardBox>
</SimpleCard>
```
## Card footer buttons
Component for card footer buttons.
Automatically decide if use single button, 2 buttons or button with dropdown button according to number of passed buttons.
```jsx
<CardFooterButtons
  buttons={[
    {
      id: '1',
      title: <FormattedMessage {...button1} />,
      onClick: () => {},
    },
    {
      id: '2',
      title: <FormattedMessage {...button2} />,
      onClick: () => {},
    },
    {
      id: '3',
      title: <FormattedMessage {...button3} />,
      onClick: () => {},
      option: CardFooterButtons.BUTTON_OPTIONS.ALERT_LINK,
    },
  ]}
/>
```
