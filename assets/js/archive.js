// Archive search and tag filter. Without JavaScript the full list still shows.
(function () {
  var form = document.querySelector(".archive-search");
  var input = document.getElementById("archive-q");
  var status = document.querySelector(".archive-status");
  var items = Array.prototype.slice.call(document.querySelectorAll(".archive .post-list > li"));
  var years = Array.prototype.slice.call(document.querySelectorAll(".archive .year"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".tag-filter .tag"));
  if (!form || !input) return;
  form.hidden = false;

  var params = new URLSearchParams(location.search);
  var state = { q: params.get("q") || "", tag: params.get("tag") || "" };
  input.value = state.q;

  function apply(push) {
    var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (li) {
      var hay = li.getAttribute("data-search") || "";
      var tags = (li.getAttribute("data-tags") || "").split(" ");
      var ok = (!state.tag || tags.indexOf(state.tag) !== -1) &&
        words.every(function (w) { return hay.indexOf(w) !== -1; });
      li.hidden = !ok;
      if (ok) shown++;
    });
    years.forEach(function (y) {
      y.hidden = !y.querySelector(".post-list > li:not([hidden])");
    });
    chips.forEach(function (c) {
      if ((c.getAttribute("data-tag") || "") === state.tag) c.setAttribute("aria-current", "true");
      else c.removeAttribute("aria-current");
    });
    var filtered = state.q || state.tag;
    status.textContent = filtered
      ? (shown === 0 ? "No posts match." : shown + " of " + items.length + " posts")
      : "";

    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.tag) p.set("tag", state.tag);
    var url = location.pathname + (p.toString() ? "?" + p.toString() : "");
    history[push ? "pushState" : "replaceState"](state, "", url);
  }

  input.addEventListener("input", function () { state.q = input.value.trim(); apply(false); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  chips.forEach(function (c) {
    c.addEventListener("click", function (e) {
      e.preventDefault();
      var t = c.getAttribute("data-tag") || "";
      state.tag = state.tag === t ? "" : t;
      apply(true);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); input.focus(); }
  });
  window.addEventListener("popstate", function () {
    var p = new URLSearchParams(location.search);
    state = { q: p.get("q") || "", tag: p.get("tag") || "" };
    input.value = state.q;
    apply(false);
  });
  apply(false);
})();
