import { $ } from "../core/dom.js";
export function initControls() {
  $("#print-btn")?.addEventListener("click", () => window.print());
}
