import { $ } from "../core/dom.js";
export function initCountdown() {
  const target = new Date("2027-01-01T00:00:00");
  const tick = () => {
    const diff = Math.max(0, target.getTime() - Date.now());
    const values = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60
    };
    for (const [id, value] of Object.entries(values)) {
      const node = $(`#${id}`);
      if (node) node.textContent = String(value).padStart(2, "0");
    }
  };
  tick();
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
}
