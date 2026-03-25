# Dropdown button library component
# Examples
## Simple dropdown button
Dropdown button for multiple actions
```jsx
<DropdownButton
  menuTitle={<FormattedMessage {...dropdownButtonTitle} />}
  menuItems={[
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

## Optional dropdown button
Dropdown button for one or more actions, same usage as simple dropdown button but if only one action is passed, simple button is renderd.
