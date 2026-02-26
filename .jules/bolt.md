## 2025-05-21 - [React Render Optimization]
**Learning:** Heavy components (like those with `framer-motion`) and static lists inside a parent that updates state frequently (like `MainContent` with `activeTab`) cause unnecessary re-renders. Hoisting static data and wrapping components in `React.memo` effectively mitigates this without complex architectural changes.
**Action:** Always check for static arrays defined inside components and move them out. Use `React.memo` for components rendered in a layout that has frequent local state updates.
