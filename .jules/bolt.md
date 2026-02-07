## 2024-02-07 - [Anti-Pattern: Inline Constants in Render]
**Learning:** Large constant arrays (like project types, aspect ratios) were defined inside components, causing reallocation on every render.
**Action:** Always hoist static data outside the component or use useMemo if derived from props.
