## 2024-04-11 - Static Array Hoisting & Memoization Anti-pattern
**Learning:** Found multiple instances where static data arrays (e.g., tabs, scenes, templates, types) were defined inside React render functions. In addition, the `SelfLearningGraph` component contains heavy `framer-motion` animations but wasn't memoized, causing unnecessary re-renders when parent states change.
**Action:** Always scan for static arrays within component bodies and hoist them out into screaming-snake-case constants. Wrap pure components containing expensive animations with `React.memo`.
