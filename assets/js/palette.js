// Palette dots in the header: switch colors and remember the choice.
(function () {
  var root = document.documentElement;
  var box = document.querySelector(".palette-switch");
  if (!box) return;
  var dots = Array.prototype.slice.call(box.querySelectorAll(".palette-dot"));
  box.hidden = false;

  function mark() {
    var current = root.getAttribute("data-palette") || "paper";
    dots.forEach(function (d) {
      d.setAttribute("aria-pressed", d.getAttribute("data-set") === current ? "true" : "false");
    });
  }
  dots.forEach(function (d) {
    d.addEventListener("click", function () {
      var p = d.getAttribute("data-set");
      root.setAttribute("data-palette", p);
      try { localStorage.setItem("palette", p); } catch (e) {}
      mark();
    });
  });
  mark();
})();
