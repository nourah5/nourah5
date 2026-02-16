## 2024-05-22 - Next.js Performance Optimization
**Learning:** Large components with multiple independent state variables (like `Sidebar` settings) cause unnecessary re-renders of all sections when one changes.
**Action:** Extract independent sections into memoized sub-components and move static data outside the component scope.
