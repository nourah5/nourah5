## 2026-02-02 - [Static Data in Render Loop]
**Learning:** Found multiple components (`Timeline`, `TemplateGrid`) defining static data arrays inside the render function. This breaks referential equality and causes unnecessary allocations on every render.
**Action:** Always hoist constant data outside the component or use `useMemo`. When data is truly static and component takes no props, `React.memo` + hoisted data is the most effective optimization.
