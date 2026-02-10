# BOLT'S JOURNAL - CRITICAL LEARNINGS ONLY

Format: `## YYYY-MM-DD - [Title]
**Learning:** [Insight]
**Action:** [How to apply next time]`

## 2024-05-22 - [Sidebar Performance Pattern]
**Learning:** The `Sidebar` component caused unnecessary re-renders of all sections (Project Type, Aspect Ratio, etc.) when a single state changed (e.g., Resolution). This was due to defining static data arrays inside the component and lack of memoization for independent sub-sections.
**Action:** Always move static data outside the component scope and wrap independent UI sections in `React.memo` to prevent cascading re-renders.
