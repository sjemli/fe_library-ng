# Library formatter form text component

## Install
```
yarn add @leveris/library-formatted-form-text
```
or
```
npm install @leveris/library-formatted-form-text
```

## Usage
Only label is required ReactNode prop
```javascript
<FormattedFormText
  label={<span>{'Some your label in text or ReactNode'}</span>}
  initialValue={<span>{'Your value in text or ReactNode'}</span>}
  className="your-class-name"
/>
```
or
```javascript
<FormattedFormText
  label={<span>{'Some your label in text or ReactNode'}</span>}
  value={<span>{'Your value in text or ReactNode'}</span>}
  className="your-class-name"
/>
```
If have value is render before initialValue
