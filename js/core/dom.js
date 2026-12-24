export const $ = (selector, root=document) => root.querySelector(selector);
export const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
export function on(selector, event, handler, root=document) {
  const element = typeof selector === "string" ? $(selector, root) : selector;
  if (!element) return () => {};
  element.addEventListener(event, handler);
  return () => element.removeEventListener(event, handler);
}
export function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}
