// Filters the keymap tables of a quick ref page as you type.
// Without JavaScript the filter stays hidden and every row is shown.
(function () {
  "use strict";

  const input = document.getElementById("filter");
  const empty = document.getElementById("filter-empty");
  if (!input || !empty) return;

  input.closest(".filter").hidden = false;
  const sections = Array.from(document.querySelectorAll("[data-filter-section]"));
  const compact = (text) => text.toLowerCase().replace(/\s+/g, "");
  // Only the keys themselves, not the "or" between alternatives.
  const keysOf = (cell) => Array.from(cell.querySelectorAll("kbd, code"), (el) => el.textContent).join("");

  function apply() {
    const query = input.value.trim().toLowerCase();
    const queryKeys = compact(query);
    let shown = 0;

    for (const section of sections) {
      let visible = 0;
      for (const row of section.querySelectorAll("tbody tr")) {
        const cells = row.cells;
        // Keys are matched without spaces ("space f f" finds Space f f),
        // the description as plain text.
        const match =
          query === "" ||
          compact(keysOf(cells[0])).includes(queryKeys) ||
          cells[1].textContent.toLowerCase().includes(query);
        row.hidden = !match;
        if (match) visible += 1;
      }
      section.hidden = visible === 0;
      shown += visible;
    }

    empty.hidden = shown > 0;
    empty.textContent = shown > 0 ? "" : `No keymap matches “${input.value.trim()}”. Clear the filter to see all keys.`;
  }

  input.addEventListener("input", apply);

  document.addEventListener("keydown", (event) => {
    const typing = event.target instanceof HTMLElement &&
      (event.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName));
    if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      input.focus();
      input.select();
    } else if (event.key === "Escape" && event.target === input) {
      input.value = "";
      apply();
      input.blur();
    }
  });
})();
