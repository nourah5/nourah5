
## 2025-02-28 - [Static Data Array Reallocation]
**Learning:** React functional components implicitly reallocate locally defined static data arrays (e.g. `tabs`, `scenes`, `templates`, `types`) on every render. This forces child components receiving these objects as props (or iterating over them) to see new references on each render, which can circumvent optimizations like `React.memo` and cause unnecessary re-renders.
**Action:** Always hoist static, non-dynamic arrays and objects outside of functional component scope to ensure referential equality across renders and avoid unnecessary garbage collection overhead.
