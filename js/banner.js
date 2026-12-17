/* Centres the ticker words vertically inside the banner.
   Every font puts its capital letters at a slightly different height inside a line,
   so we measure the real font and nudge the words so the capitals sit in the middle. */
(function () {
  var items = document.querySelectorAll(".banner__item");
  if (!items.length) return;

  function centre() {
    var probe = items[0];
    var cs = getComputedStyle(probe);
    var ctx = document.createElement("canvas").getContext("2d");
    ctx.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    var m = ctx.measureText(probe.textContent);
    if (!m.fontBoundingBoxAscent && m.fontBoundingBoxAscent !== 0) return;     // old browser: leave as is

    var size = parseFloat(cs.fontSize);                      // line-height is 1em
    var fa = m.fontBoundingBoxAscent, fd = m.fontBoundingBoxDescent;
    var baseline = (size - (fa + fd)) / 2 + fa;              // baseline distance from the top of the line box
    var capMid = baseline - m.actualBoundingBoxAscent / 2;   // middle of the capital letters
    var shift = size / 2 - capMid;                           // how far to move them to reach the middle
    items.forEach(function (n) { n.style.setProperty("--ty", shift.toFixed(2) + "px"); });
  }

  centre();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(centre);
  window.addEventListener("resize", centre);
})();
