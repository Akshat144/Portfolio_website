/**
 * Tracks sticky section headings and toggles `.is-overlapping` when content
 * moves behind the heading. Caches each heading's unshrunk height so smoothly
 * reducing font-size never shifts cards below or oscillates the overlap check.
 */
export function bindStickyOverlap(getPairs) {
  let states = new WeakMap();

  const getState = (head) => {
    let state = states.get(head);
    if (!state) {
      state = { baseHeight: 0, baseTriggerOffset: 0, needsMeasure: true };
      states.set(head, state);
    }
    return state;
  };

  const measure = (head, state, useTextBottom) => {
    const prevMinHeight = head.style.minHeight;
    head.style.minHeight = '';
    const rect = head.getBoundingClientRect();
    const rhWrap = head.querySelector('.rh-wrap');
    state.baseHeight = rect.height;
    state.baseTriggerOffset =
      useTextBottom && rhWrap
        ? rhWrap.getBoundingClientRect().bottom - rect.top
        : rect.height;
    state.needsMeasure = false;
    head.style.minHeight = prevMinHeight;
  };

  const update = () => {
    getPairs().forEach(({ head, content, active = true, useTextBottom = false, offset = -4 }) => {
      if (!head || !content) return;

      const state = getState(head);
      if (!active) {
        head.classList.remove('is-overlapping');
        head.style.minHeight = '';
        state.needsMeasure = true;
        return;
      }

      const isOverlapping = head.classList.contains('is-overlapping');
      if (!isOverlapping && state.needsMeasure) {
        measure(head, state, useTextBottom);
        if (state.baseHeight > 0) {
          head.style.minHeight = `${state.baseHeight}px`;
        }
      }

      const hRect = head.getBoundingClientRect();
      const triggerOffset = state.baseTriggerOffset || hRect.height;
      const triggerBottom = hRect.top + triggerOffset + offset;
      const targets = Array.isArray(content) ? content : [content];

      const overlapping = targets.some((el) => {
        if (!el) return false;
        const cRect = el.getBoundingClientRect();
        return cRect.top < triggerBottom && cRect.bottom > hRect.top;
      });

      if (overlapping && !isOverlapping && state.baseHeight > 0) {
        head.style.minHeight = `${state.baseHeight}px`;
      }

      head.classList.toggle('is-overlapping', overlapping);
    });
  };

  const handleResize = () => {
    states = new WeakMap();
    getPairs().forEach(({ head }) => {
      if (!head) return;
      if (!head.classList.contains('is-overlapping')) {
        head.style.minHeight = '';
      }
    });
    update();
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', handleResize);
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      handleResize();
    });
  }
  update();

  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', handleResize);
    getPairs().forEach(({ head }) => {
      if (head) head.style.minHeight = '';
    });
  };
}
