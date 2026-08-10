# Accessibility Assignment Notes

## 1. Components Built From Scratch

For this assignment, I implemented three accessible React components from scratch:

- Modal
- Tabs
- Disclosure

The components were implemented without using a component library.

---

## 2. Modal

### Accessibility features

The custom Modal implements:

- `role="dialog"`
- `aria-modal="true"`
- `aria-labelledby`
- Escape key to close the dialog
- Focus moves into the dialog when it opens
- Focus is trapped inside the dialog
- Focus is restored to the previously focused element when the dialog closes
- Clicking the backdrop closes the dialog
- Keyboard navigation with Tab and Shift+Tab

### Implementation

Focus management was implemented manually using:

- `useRef`
- `useEffect`
- `document.activeElement`
- `keydown` event listeners

---

## 3. Tabs

### Accessibility features

The custom Tabs implements:

- `role="tablist"`
- `role="tab"`
- `role="tabpanel"`
- `aria-selected`
- `aria-controls`
- `aria-labelledby`
- Roving tabindex using `tabIndex={0}` and `tabIndex={-1}`
- Arrow Right / Arrow Left navigation
- Home / End navigation
- Keyboard focus management

### Keyboard behavior

- Arrow Right moves to the next tab.
- Arrow Left moves to the previous tab.
- Arrow Right and Arrow Left wrap around.
- Home moves to the first tab.
- End moves to the last tab.

Keyboard focus is managed manually using React refs.

---

## 4. Disclosure

### Accessibility features

The custom Disclosure implements:

- A native button for keyboard accessibility
- `aria-expanded`
- `aria-controls`
- `aria-labelledby`
- A controlled panel
- `hidden` when the panel is closed

The button can be operated using Enter and Space because it is a native HTML button.

---

# 5. shadcn/ui Investigation

After implementing the components from scratch, I installed shadcn/ui and added:

- Dialog
- Tabs

The generated components are located in:

```text
src/components/ui/