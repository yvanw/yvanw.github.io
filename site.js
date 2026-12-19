// Where "Get Radius" leads. Empty until there is a public TestFlight or store
// link: the pages then say that Radius is in early testing.
const GET_APP_URL = "";

const token = (() => {
  const c = (new URLSearchParams(location.search).get("c") || "").toLowerCase();
  return /^[a-z2-9]{8,16}$/.test(c) ? c : null;
})();

const $ = (id) => document.getElementById(id);

document.querySelectorAll("[data-get-app]").forEach((el) => {
  if (GET_APP_URL) { el.href = GET_APP_URL; el.hidden = false; }
});
document.querySelectorAll("[data-early]").forEach((el) => { el.hidden = !!GET_APP_URL; });
