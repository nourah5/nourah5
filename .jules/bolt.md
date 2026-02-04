## 2025-02-24 - Static Data Anti-Pattern
**Learning:** Multiple components (Timeline, TemplateGrid, MainContent) define large static data arrays inside the render scope, leading to unnecessary memory allocation and reference instability.
**Action:** When touching components, proactively identify static data and hoist it outside the component or memoize it to improve render performance.
