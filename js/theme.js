/* Shared theme handling: remembers the chosen theme for the visit
   and puts the matching video behind every page. */
(function () {
  var KEY = "ms_theme";          // sessionStorage = remembered until the tab closes.
                                 // Switch to localStorage to remember it between visits.
  var MS = (window.MS = window.MS || {});

  MS.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  MS.hasTheme = function () {
    try { var t = +sessionStorage.getItem(KEY); return t >= 1 && t <= 9; } catch (e) { return false; }
  };
  MS.getTheme = function () {
    try { var t = +sessionStorage.getItem(KEY); return t >= 1 && t <= 9 ? t : 1; } catch (e) { return 1; }
  };
  MS.setTheme = function (n) {
    try { sessionStorage.setItem(KEY, String(n)); } catch (e) {}
    document.documentElement.dataset.theme = String(n);
  };

  // kind: "home" (video with the name on it) or "back" (clean background for the other pages)
  MS.applyBackground = function (kind) {
    var bg = document.querySelector(".bg");
    if (!bg) return;
    var n = MS.getTheme();
    var video = bg.querySelector("video");
    var still = bg.querySelector("img");
    var base = "assets/themes/t" + n + "-" + kind;

    // theme 2's background is a still picture
    if (kind === "back" && n === 2) {
      video.pause();
      video.hidden = true;
      still.hidden = false;
      still.src = base + ".jpg";
      return;
    }

    still.hidden = true;
    video.hidden = false;
    video.muted = true;
    video.poster = base + ".jpg";
    video.src = base + ".mp4";
    if (!MS.reduceMotion) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
  };

  // every page except Home shows the clean background
  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-bg") === "back") MS.applyBackground("back");
  });
})();
