
## 2024-05-24 - Hoisting Static Configurations Out of Render Loop
**Learning:** This codebase frequently defines static UI configuration arrays (like `tabs`, `scenes`, `templates`, and `types` with objects/icons) directly inside component render functions. Because they are recreated on every render, it triggers deep object equality issues and unnecessary memory allocations.
**Action:** When working on new or existing components in this app, proactively extract these static data arrays out of the component scope into module-level `SCREAMING_SNAKE_CASE` constants.
