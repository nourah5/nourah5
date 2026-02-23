## 2024-05-22 - Unnecessary Child Re-renders in MainContent
**Learning:** The `MainContent` component re-renders all its heavy children (`Timeline`, `TemplateGrid`, `SelfLearningGraph`) whenever the `activeTab` state changes, even though these children do not depend on `activeTab`. This causes significant unnecessary work.
**Action:** Always check parent components for state changes that trigger re-renders of heavy static children. Wrap such children in `React.memo` and hoist static data outside component definitions.
