# eslint-plugin-jsx-a11y onMouseDown Test

Minimal reproduction repository to demonstrate the behavior of `eslint-plugin-jsx-a11y` v6.10.2 with `onMouseDown` handlers.

Uses ESLint 9 with flat config format.

## Setup

```bash
npm install
```

## Run ESLint

```bash
npm run lint
```

## Expected Behavior

The following code should trigger accessibility warnings:

```jsx
<div onMouseDown={() => console.log('mouse down')}>Mouse down</div>
```

Expected rules to trigger:
- `jsx-a11y/no-static-element-interactions` - Static HTML elements with event handlers require a role
- `jsx-a11y/click-events-have-key-events` - Visible, non-interactive elements with click handlers must have at least one keyboard listener

## Test File

See `src/App.jsx` for the test component.
