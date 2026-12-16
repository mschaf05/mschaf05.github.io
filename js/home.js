/* Home page: theme picker (the 3x3 video) + first-visit welcome tabs. */
(function () {
  var MS = window.MS;
  var INTRO_KEY = "ms_intro_seen";   // localStorage = the tabs only show once per browser

  var picker = document.getElementById("picker");
  var gridVideo = picker.querySelector("video");
  var themeBtn = document.getElementById("theme-btn");

  function playGrid() {
    gridVideo.muted = true;
    if (!MS.reduceMotion) {
      var p = gridVideo.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  function openPicker() {
    picker.classList.add("is-shown");
    requestAnimationFrame(function () { picker.classList.remove("is-hidden"); });
    themeBtn.hidden = true;
    playGrid();
  }

  function closePicker() {
    picker.classList.add("is-hidden");
    themeBtn.hidden = false;
    setTimeout(function () {
      if (picker.classList.contains("is-hidden")) {
        picker.classList.remove("is-shown");
        gridVideo.pause();
      }
    }, 650);
  }

  picker.querySelectorAll("[data-theme]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      MS.setTheme(+btn.getAttribute("data-theme"));
      MS.applyBackground("home");
      closePicker();
    });
  });

  themeBtn.addEventListener("click", openPicker);

  /* ----- welcome tabs: three tabs, tap anywhere for the next ----- */
  function maybeIntro() {
    var seen = false;
    try { seen = localStorage.getItem(INTRO_KEY) === "1"; } catch (e) {}
    if (seen) return;

    var intro = document.getElementById("intro");
    var tabs = intro.querySelector(".intro__tabs");
    var catcher = intro.querySelector(".intro__catch");
    var step = 0;

    intro.hidden = false;
    tabs.dataset.step = "0";
    tabs.classList.add("is-off");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { tabs.classList.remove("is-off"); });   // slide in from the right
    });
    catcher.focus({ preventScroll: true });

    function onKey(e) { if (e.key === "Escape") finish(); }

    function finish() {
      tabs.dataset.step = "3";                                                    // slide away to the right
      try { localStorage.setItem(INTRO_KEY, "1"); } catch (e) {}
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { intro.hidden = true; }, 800);
    }

    catcher.addEventListener("click", function () {
      step += 1;
      if (step >= 3) finish(); else tabs.dataset.step = String(step);
    });
    document.addEventListener("keydown", onKey);
  }

  /* ----- start ----- */
  if (MS.hasTheme()) {
    MS.applyBackground("home");
    themeBtn.hidden = false;
  } else {
    openPicker();
    maybeIntro();
  }
})();
