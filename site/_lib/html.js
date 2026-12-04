const entities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function render(value) {
  if (value == null || value === false) return "";
  if (typeof value !== "string" && Symbol.iterator in Object(value)) {
    return Array.from(value, render).join("");
  }
  return (
    value.unsafeHTML ?? String(value).replace(/[&<>"']/g, (c) => entities[c])
  );
}

export function html(strings, ...values) {
  return { unsafeHTML: String.raw({ raw: strings }, ...values.map(render)) };
}
