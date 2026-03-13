## 2025-03-13 - Static Array Hoisting and Memoization
**Learning:** Re-defining static arrays inside React components combined with expensive children (like Framer Motion graphs) causes unnecessary re-renders when parent local state (like active tabs) changes.
**Action:** Always hoist static arrays outside of component scope as constants and wrap expensive stateless children in `React.memo()` to optimize rendering performance.
