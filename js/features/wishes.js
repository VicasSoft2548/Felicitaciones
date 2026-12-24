import { $, toast } from "../core/dom.js";
export function initWishes() {
  const form = $("#wish-form"), input = $("#wish-input"), list = $("#wish-list");
  if (!form || !input || !list) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    const li = document.createElement("li");
    li.textContent = value;
    list.prepend(li);
    input.value = "";
    toast("¡Tu deseo quedó agregado!");
  });
}
