// StatNusa entry point: a tiny hash router. Each route renders one view into
// #app, then mounts that view's controls. State lives here and survives
// navigation, so a reader's year pick or province search is still there when
// they come back to a page.

import { VIEWS } from "./views.js";

const state = {
  homeTab: "population",
  econMetric: "growth",
  econYear: 2025,
  regionQuery: "",
  regionFilter: "All",
  regionSort: { key: "population", dir: -1 },
};

const app = document.getElementById("app");

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return VIEWS[hash] ? hash : "overview";
}

function markActiveNav(route) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === route);
  });
}

function render() {
  const route = currentRoute();
  const view = VIEWS[route];
  document.title = `StatNusa — ${view.title} · Indonesia in Numbers`;
  app.innerHTML = view.render(state);
  view.mount(app, state);
  markActiveNav(route);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
