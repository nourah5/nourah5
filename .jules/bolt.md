## 2025-02-18 - Optimization of Static Children in State-Heavy Parent
**Learning:** Components like `SelfLearningGraph` (framer-motion) and `Timeline` (list) were re-rendering unnecessarily when the parent `MainContent` updated its internal state (tab switching), even though they received no props. `React.memo` effectively prevented this without architectural changes.
**Action:** Check for state-heavy parent components that render static children and apply `React.memo` or split components to isolate state.
