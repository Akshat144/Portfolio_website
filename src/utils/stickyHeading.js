/**
 * Tracks sticky section headings and toggles `.is-overlapping` as soon as a
 * heading reaches its sticky top position beneath the navbar. Caches each
 * heading's unshrunk height so smoothly collapsing the eyebrow and reducing
 * font-size never shifts content below or causes oscillation.
 */
export function bindStickyOverlap(getPairs) {
  let states = new WeakMap();

  const getState = (head) => {
    let state = states.get(head);
    if (!state) {
      state = { baseHeight: 0, needsMeasure: true };
      states.set(head, state);
    }
    return state;
  };

  const getStickyTop = (head) => {
    const parsed = parseFloat(window.getComputedStyle(head).top);
    if (Number.isFinite(parsed)) return parsed;
    return window.innerWidth <= 640 ? 50 : 60;
  };

  const measure = (head, state) => {
    const prevMinHeight = head.style.minHeight;
    head.style.minHeight = '';
    const rect = head.getBoundingClientRect();
    state.baseHeight = rect.height;
    state.needsMeasure = false;
    head.style.minHeight = prevMinHeight;
  };

  const update = () => {
    getPairs().forEach(({ head, active = true }) => {
      if (!head) return;

      const state = getState(head);
      if (!active) {
        head.classList.remove('is-overlapping');
        head.style.minHeight = '';
        state.needsMeasure = true;
        return;
      }

      const isOverlapping = head.classList.contains('is-overlapping');
      if (!isOverlapping && state.needsMeasure) {
        measure(head, state);
        if (state.baseHeight > 0) {
          head.style.minHeight = `${state.baseHeight}px`;
        }
      }

      const stickyTop = getStickyTop(head);
      const hRect = head.getBoundingClientRect();
      const stuckAtTop = hRect.top <= stickyTop + 1;

      if (stuckAtTop && !isOverlapping && state.baseHeight > 0) {
        head.style.minHeight = `${state.baseHeight}px`;
      }

      head.classList.toggle('is-overlapping', stuckAtTop);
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
