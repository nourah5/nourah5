## 2025-05-23 - [Recurring Pattern: Static Data Inside Components]
**Learning:** Multiple components (Timeline, TemplateGrid, MainContent) define static data arrays inside the render function. This causes array reallocation on every render and breaks shallow prop comparison for children if passed down.
**Action:** Always inspect component bodies for static data arrays and hoist them outside the component definition.
