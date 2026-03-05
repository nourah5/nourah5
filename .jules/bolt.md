## 2024-05-24 - React Anti-Pattern: Static Data Allocation
**Learning:** A recurring anti-pattern in the codebase is defining static data arrays inside component render functions, leading to unnecessary reallocations on every render. Heavy `framer-motion` components are also re-rendering unnecessarily.
**Action:** Always hoist static data arrays outside component scopes as module-level constants (using SCREAMING_SNAKE_CASE). Wrap components with heavy animations or sub-trees in `React.memo()`.
