// Simple page search: looks for the typed word in each section's
// data-keywords, scrolls to the first match and highlights it.

const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const status = document.getElementById("searchStatus");

form.addEventListener("submit", function (event) {
  event.preventDefault();                       // stop the page from reloading

  const query = input.value.trim().toLowerCase();
  if (query === "") return;

  // Remove the highlight from any earlier search
  document.querySelectorAll(".search-hit").forEach(function (el) {
    el.classList.remove("search-hit");
  });

  // Find the first section whose keywords contain the query
  const sections = document.querySelectorAll("[data-keywords]");
  let match = null;
  sections.forEach(function (section) {
    if (!match && section.dataset.keywords.includes(query)) {
      match = section;
    }
  });

  if (match) {
    match.scrollIntoView({ behavior: "smooth", block: "start" });
    match.classList.add("search-hit");
    status.textContent = "Found a match for " + query + ".";
  } else {
    status.textContent = "No results for " + query + ".";
    alert("No results found for \"" + input.value + "\". Try: gallery, cards, or showcase.");
  }
});