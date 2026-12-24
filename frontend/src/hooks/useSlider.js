import { useCallback, useEffect, useRef } from 'react';
import Core from 'smooothy';

/**
 * Endless draggable slider built on Smooothy. Slides must be equally wide.
 * `onUpdate(slides)`, defined outside the component, runs on every frame with `{ element, offset }` for each slide,
 * where an offset of 0 is the first position and 1 is one slide to its right.
 * Give `ref` to the element that holds the slides. `move(n)` moves by n slides, and
 * `show(index)` brings one slide to the first position.
 */
export function useSlider({ disabled, onUpdate }) {
  const ref = useRef(null);
  const slider = useRef(null);

  useEffect(() => {
    if (disabled) return undefined;
    const wrapper = ref.current;
    const core = new Core(wrapper, {
      lerpFactor: 0.18,
      // One slide width of dragging moves one slide.
      onResize: ({ config, viewport }) => {
        config.dragSensitivity = 1 / (viewport.itemWidth || 1);
      },
      onUpdate: ({ items, parallaxValues }) =>
        onUpdate?.(items.map((element, index) => ({ element, offset: parallaxValues[index] }))),
    });
    slider.current = core;

    let frame;
    const loop = () => {
      core.update();
      frame = requestAnimationFrame(loop);
    };
    loop();

    // Links and photos must not start the browser's own drag, or open after one.
    let startX = 0;
    const onPointerDown = (event) => {
      startX = event.clientX;
    };
    const onDragStart = (event) => event.preventDefault();
    const onClick = (event) => {
      if (event.detail && Math.abs(event.clientX - startX) > 6) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    wrapper.addEventListener('pointerdown', onPointerDown);
    wrapper.addEventListener('dragstart', onDragStart);
    wrapper.addEventListener('click', onClick, true);

    return () => {
      cancelAnimationFrame(frame);
      wrapper.removeEventListener('pointerdown', onPointerDown);
      wrapper.removeEventListener('dragstart', onDragStart);
      wrapper.removeEventListener('click', onClick, true);
      core.virtualScroll.destroy();
      core.destroy();
      slider.current = null;
    };
  }, [disabled, onUpdate]);

  const move = useCallback((count) => {
    const core = slider.current;
    if (core) core.target = Math.round(core.target) - count;
  }, []);

  const show = useCallback((index) => {
    const core = slider.current;
    if (core?.parallaxValues) core.target = Math.round(core.current - core.parallaxValues[index]);
  }, []);

  return { ref, move, show };
}
