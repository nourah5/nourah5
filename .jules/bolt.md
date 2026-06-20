## 2024-06-20 - Memoizing Framer Motion Components
**Learning:** Wrapping a component with heavy `framer-motion` animations in `React.memo` is a very effective way to prevent unnecessary re-renders when the parent component state changes (such as switching tabs), which would otherwise cause noticeable performance overhead.
**Action:** When using `framer-motion` inside a component whose parent frequently updates its state, consider `React.memo` to optimize rendering and avoid performance bottlenecks.
