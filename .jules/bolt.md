## 2024-05-18 - Hoisting static data and pure component memoization
**Learning:** Found several components creating static data arrays inside their render scope and a purely presentational framer-motion graph not memoized.
**Action:** Always verify if complex or data-heavy UI components can have their static configurations hoisted outside the component body. Used `React.memo` for visually intense components like `SelfLearningGraph` to prevent cascading re-renders across the dashboard layout.
