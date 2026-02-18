## 2026-02-18 - [Static Configuration & Memoization]
**Learning:** Significant performance gains were achieved by extracting large static configuration arrays (e.g., scene definitions, aspect ratios) from the render body of heavy components like `Timeline` and `Sidebar` and wrapping them in `React.memo`. These unnecessary allocations were causing excessive garbage collection and re-renders in the complex Studio interface.
**Action:** Always verify if complex UI components are defining static data inside their body and extract it to module scope.
