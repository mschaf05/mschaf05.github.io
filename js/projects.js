/* Projects page: sliding filter banner, project sub-list, picture grid and project pages.
   The address bar follows along (#research, #research/irli-poster) so links can be shared. */
(function () {
  var FILTERS = window.MS_FILTERS;
  var PROJECTS = window.MS_PROJECTS;

  var banner = document.getElementById("banner");
  var list = document.getElementById("filter-list");
  var sub = document.getElementById("sub");
  var content = document.getElementById("pcontent");
  var mobile = window.matchMedia("(max-width: 760px)");

  var state = { filter: "all", project: null, expanded: false };   // expanded = the project list is pulled out

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function inFilter(p, f) { return f === "all" || p.categories.indexOf(f) !== -1; }
  function projectsFor(f) { return PROJECTS.filter(function (p) { return inFilter(p, f); }); }
  function findProject(id) { return PROJECTS.filter(function (p) { return p.id === id; })[0] || null; }
  function validFilter(f) { return FILTERS.some(function (x) { return x.id === f; }); }

  /* ----- build the filter rows once ----- */
  FILTERS.forEach(function (f) {
    var li = el("li");
    var b = el("button", "filter-row", f.label);
    b.type = "button";
    b.setAttribute("data-filter", f.id);
    b.addEventListener("click", function () { onFilterClick(f.id); });
    li.appendChild(b);
    list.appendChild(li);
  });

  /* ----- address bar <-> state ----- */
  function readHash() {
    var parts = decodeURIComponent(location.hash.replace(/^#/, "")).split("/");
    var f = validFilter(parts[0]) ? parts[0] : "all";
    var p = parts[1] ? findProject(parts[1]) : null;
    if (p && !inFilter(p, f)) p = null;
    return { filter: f, project: p ? p.id : null, expanded: !!p };
  }
  function go(filter, project, expanded, scroll) {
    var hash = "#" + filter + (project ? "/" + project : "");
    if (location.hash !== hash) history.pushState(null, "", hash);
    state = { filter: filter, project: project, expanded: expanded };
    render(scroll !== false);
  }

  /* Click once: highlight the filter and show its pictures.
     Click the same filter again: pull the project list out (click a third time to tuck it away). */
  function onFilterClick(id) {
    if (id === "all") return go("all", null, false);
    var hasItems = projectsFor(id).length > 0;
    if (state.filter !== id) return go(id, null, mobile.matches && hasItems);   // phones show the list straight away
    if (!hasItems) return;
    if (!state.expanded) return go(id, state.project, true, false);
    go(id, null, false);                                                       // collapse, back to the pictures
  }
  window.addEventListener("popstate", function () { state = readHash(); render(true); });

  /* ----- filter panel: banner + sub-list ----- */
  function updatePanel() {
    var activeLi = null;
    list.querySelectorAll(".filter-row").forEach(function (r) {
      var on = r.getAttribute("data-filter") === state.filter;
      r.setAttribute("aria-current", on ? "true" : "false");
      if (on) activeLi = r.parentNode;
    });

    var panelW = list.offsetWidth;
    var open = state.expanded && state.filter !== "all" && projectsFor(state.filter).length > 0;
    // the grey-green bar slides to the chosen filter and reaches further once the list is pulled out
    banner.style.top = activeLi.offsetTop + "px";
    banner.style.height = activeLi.offsetHeight + "px";
    banner.style.width = (open ? panelW * 2.1 : panelW * 1.24) + "px";

    // the projects inside the chosen filter
    sub.classList.remove("is-open", "is-up");
    sub.replaceChildren();
    sub.style.top = sub.style.bottom = "";
    if (!open) return;

    projectsFor(state.filter).forEach(function (p) {
      var b = el("button", "sub-item", p.title);
      b.type = "button";
      b.setAttribute("aria-current", p.id === state.project ? "true" : "false");
      b.addEventListener("click", function () { go(state.filter, p.id, true); });
      sub.appendChild(b);
    });

    if (!mobile.matches) {
      var idx = FILTERS.map(function (f) { return f.id; }).indexOf(state.filter);
      var below = FILTERS.map(function (f) { return f.id; }).indexOf("creative");
      var rowTop = activeLi.offsetTop, rowBottom = rowTop + activeLi.offsetHeight;
      var panelH = list.parentNode.clientHeight;
      // filters under "Creative design" open upward (above the highlighted bar); any list that
      // would run off the bottom of the menu does too
      var up = idx > below || rowBottom + sub.offsetHeight > panelH;
      if (up) {
        sub.classList.add("is-up");
        sub.style.bottom = (panelH - rowTop) + "px";
      } else {
        sub.style.top = rowBottom + "px";
      }
    }
    requestAnimationFrame(function () { sub.classList.add("is-open"); });
  }

  /* ----- right-hand content ----- */
  function renderGrid() {
    var items = projectsFor(state.filter);
    if (!items.length) {
      content.replaceChildren(el("p", "empty", "Nothing here yet – check back soon."));
      return;
    }
    var wrap = el("div", "pgrid");
    items.forEach(function (p) {
      var cat = state.filter === "all" ? p.categories[0] : state.filter;
      var a = el("a", "rect");
      a.href = "#" + cat + "/" + p.id;
      a.setAttribute("aria-label", p.title);
      var img = el("img");
      img.src = p.image; img.alt = p.alt || ""; img.loading = "lazy"; img.decoding = "async";
      a.appendChild(img);
      a.appendChild(el("span", "rect__title", p.title));
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        go(cat, p.id, true);
      });
      wrap.appendChild(a);
    });
    content.replaceChildren(wrap);
  }

  function box(title, bodyNode) {
    var s = el("section", "box");
    s.appendChild(el("h3", null, title));
    s.appendChild(bodyNode);
    return s;
  }
  function picBox(src, alt) {
    var s = el("div", "box box--pic");
    var img = el("img"); img.src = src; img.alt = alt || ""; img.loading = "lazy";
    s.appendChild(img);
    return s;
  }

  function linkBox(links) {
    var wrap = el("div", "linkbtns");
    links.forEach(function (l) {
      var a = el("a", "btn", l.label + " \u2197");
      a.href = l.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      wrap.appendChild(a);
    });
    return box("Links", wrap);
  }
  function embedBox(e) {
    var holder = el("div", "embed" + (e.tall ? " embed--tall" : ""));
    function load() {
      var f = el("iframe");
      f.src = e.src; f.title = e.title; f.loading = "lazy";
      f.setAttribute("allowfullscreen", "");
      holder.replaceChildren(f);
    }
    if (e.click) {
      var b = el("button", "embed__go", "Click to launch the interactive demo");
      b.type = "button";
      b.addEventListener("click", load);
      holder.appendChild(b);
    } else load();
    var s = box(e.title, holder);
    if (e.link) {
      var a = el("a", "btn btn--small", "Open in a new tab \u2197");
      a.href = e.link; a.target = "_blank"; a.rel = "noopener noreferrer";
      s.appendChild(a);
    }
    return s;
  }

  function videoBox(v) {
    var s = el("div", "box box--pic box--video" + (v.tall ? " is-tall" : ""));
    var m = el("video");
    m.src = v.src; m.poster = v.poster || ""; m.controls = true; m.loop = true; m.muted = true;
    m.preload = "auto"; m.autoplay = true; m.defaultMuted = true; m.setAttribute("playsinline", ""); m.setAttribute("aria-label", v.title || "");
    s.appendChild(m);
    return s;
  }

  function renderGallery(p) {
    var art = el("article", "detail");
    var title = el("section", "box box--title");
    title.appendChild(el("h2", null, p.title));
    art.appendChild(title);
    var g = el("div", "gallery");
    [p.image].concat(p.images || []).forEach(function (src) {
      var f = el("div", "box box--pic");
      var img = el("img"); img.src = src; img.alt = p.title; img.loading = "lazy";
      f.appendChild(img); g.appendChild(f);
    });
    art.appendChild(g);
    content.replaceChildren(art);
  }

  function renderProject(p) {
    if (p.gallery) return renderGallery(p);
    var art = el("article", "detail");
    var hero = el("div", "detail__hero");
    var himg = el("img"); himg.src = p.image; himg.alt = p.alt || "";
    hero.appendChild(himg);
    art.appendChild(hero);

    var grid = el("div", "detail__grid");
    var left = el("div", "detail__col");
    var right = el("div", "detail__col");

    var title = el("section", "box box--title");
    title.appendChild(el("h2", null, p.title));
    left.appendChild(title);
    left.appendChild(box("Project outline", el("p", null, p.outline)));
    if (p.date) {
      var d = el("div", "dateline");
      d.appendChild(el("p", "dateline__big", p.date[0]));
      d.appendChild(el("p", null, p.date[1]));
      left.appendChild(box("Date & duration", d));
    }

    if (p.skills && p.skills.length) {
      var ul = el("ul");
      p.skills.forEach(function (s) { ul.appendChild(el("li", null, s)); });
      right.appendChild(box("Skills learned", ul));
    }

    (p.embeds || []).forEach(function (e) { left.appendChild(embedBox(e)); });
    (p.videos || []).forEach(function (v) { right.appendChild(videoBox(v)); });
    if (p.links && p.links.length) right.appendChild(linkBox(p.links));

    // extra pictures alternate between the two columns, as in the layout
    (p.images || []).forEach(function (src, i) {
      (i % 2 === 0 ? left : right).appendChild(picBox(src, p.title));
    });

    if (p.outcome) right.appendChild(box("Outcome", el("p", null, p.outcome)));

    grid.appendChild(left);
    grid.appendChild(right);
    art.appendChild(grid);
    content.replaceChildren(art);
  }

  function render(scroll) {
    updatePanel();
    var p = state.project ? findProject(state.project) : null;
    content.classList.toggle("is-detail", !!p);
    content.classList.toggle("has-sub", !p && state.expanded && state.filter !== "all" && projectsFor(state.filter).length > 0);
    if (p) renderProject(p); else renderGrid();
    if (scroll) window.scrollTo(0, 0);
  }

  window.addEventListener("resize", function () { updatePanel(); });
  state = readHash();
  render(false);
})();
