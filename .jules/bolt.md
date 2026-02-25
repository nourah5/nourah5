## 2024-05-23 - [Prevent Unnecessary Re-renders]
**Learning:** `MainContent` component re-renders on every tab switch, causing all heavy child components to re-render. Hoisting static data arrays and wrapping stateless children in `React.memo` effectively prevents this.
**Action:** Always check if child components re-render when parent state changes, especially for UI-heavy components like graphs or grids. Hoist static arrays outside component scope.
