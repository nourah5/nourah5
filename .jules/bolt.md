## 2024-05-22 - Static Data Arrays in Render
**Learning:** This codebase frequently defines static data arrays (e.g., `tabs`, `scenes`, `templates`) inside component render functions.
**Action:** Always check for and hoist these arrays outside the component to prevent unnecessary reallocations and child re-renders.
