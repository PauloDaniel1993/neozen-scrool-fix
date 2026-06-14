const GROUP_SELECTOR =
  '#tabbrowser-tabs[orient="vertical"] tab-group:not([split-view-group]):not([collapsed])';

const WHEEL_LINE_PIXELS = 16;

function findScrollableGroup(event) {
  const path = event.composedPath?.() ?? [];

  for (const node of path) {
    if (!node || node.nodeType !== Node.ELEMENT_NODE) continue;
    if (node.matches?.(GROUP_SELECTOR)) return node;

    const group = node.closest?.(GROUP_SELECTOR);
    if (group) return group;
  }

  const target = event.target;
  return target?.closest?.(GROUP_SELECTOR) ?? null;
}

function normalizeDelta(event, group) {
  let delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;

  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
    delta *= WHEEL_LINE_PIXELS;
  } else if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    delta *= group.clientHeight;
  }

  return delta;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function onWheel(event) {
  if (event.ctrlKey || event.defaultPrevented) return;

  const group = findScrollableGroup(event);
  if (!group) return;

  const maxScrollTop = group.scrollHeight - group.clientHeight;
  if (maxScrollTop <= 1) return;

  const delta = normalizeDelta(event, group);
  if (!delta) return;

  const nextScrollTop = clamp(group.scrollTop + delta, 0, maxScrollTop);
  if (nextScrollTop === group.scrollTop) return;

  group.scrollTop = nextScrollTop;
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation?.();
}

document.addEventListener("wheel", onWheel, { capture: true, passive: false });

window.addUnloadListener?.(() => {
  document.removeEventListener("wheel", onWheel, { capture: true });
});
