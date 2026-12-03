// Both sections are present in the HTML. The buttons can narrow the list to one.
const toolbar = document.querySelector(".research-tools");
const buttons = [...toolbar.querySelectorAll("[data-filter]")];
const sections = [...document.querySelectorAll(".paper-group")];
const resultCount = document.getElementById("result-count");

for (const button of buttons) {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let total = 0;
    for (const section of sections) {
      section.hidden = filter !== "all" && section.dataset.group !== filter;
      if (!section.hidden) total += section.querySelectorAll("article").length;
    }
    for (const item of buttons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    resultCount.textContent = total === 1 ? "1 work" : `${total} works`;
  });
}
toolbar.hidden = false;
