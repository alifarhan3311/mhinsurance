# Motion components

See them all at `/dev/motion` while `npm run dev` is running.

| Component | Props | With reduced motion |
|---|---|---|
| `SplitTextReveal` | `children` (text), `as`, `delay` | Plain text |
| `FadeUp` | `as`, `delay` | Shown in place |
| `StaggerGrid` + `StaggerItem` | `as` | Shown in place |
| `ParallaxImage` | `name`, `sizes`, `priority`, `className` | Still photo |
| `PinnedSteps` | `aside`, `steps` | Same, since it only uses sticky positioning |
| `CounterUp` | `value` | Final number |
| `MagneticButton` | `children`, `className` | Button stays still |
| `MarqueeCarriers` | `items`, `renderItem`, `pauseLabel`, `playLabel` | Still, wrapped row |
| `PageTransition` | `children(location)` | Page changes at once |

Parallax and magnetic effects are off under 1024px. `MotionProvider` runs Lenis smooth scroll and turns it off for reduced motion. Read the setting anywhere with `useMotion().reduced`.
