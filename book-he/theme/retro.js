// Builds the 2005-style banner, the face box and quick search, and the "poke" button.
// Everything is made with DOM APIs and textContent, never innerHTML.
(function () {
  var isHe = (document.documentElement.lang || "").toLowerCase().indexOf("he") === 0;
  var root = typeof path_to_root === "undefined" ? "" : path_to_root;

  // the site has a single look, so drop any dark theme saved earlier
  var html = document.documentElement;
  ["rust", "coal", "navy", "ayu"].forEach(function (t) { html.classList.remove(t); });
  html.classList.add("light");

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function link(href, text, className) {
    var a = el("a", className, text);
    a.href = root + href;
    return a;
  }

  var page = document.getElementById("mdbook-page-wrapper");
  if (page) {
    var header = el("div", "fb-header");
    var logo = link("index.html", "", "fb-logo");
    logo.dir = "ltr";
    logo.appendChild(el("b", "", "["));
    logo.appendChild(document.createTextNode("TheSophKophBook"));
    logo.appendChild(el("b", "", "]"));
    header.appendChild(logo);
    var nav = el("nav");
    [["index.html", "home"],
     ["my-writings/digital-whisper/index.html", "writing"],
     ["knowledge/software/index.html", "knowledge"],
     ["roadmaps/shortcuts/index.html", "roadmaps"],
     ["core-skills/index.html", "playbooks"],
     ["ai-security/index.html", "ai security"]].forEach(function (item) {
      nav.appendChild(link(item[0], item[1]));
    });
    header.appendChild(nav);
    page.insertBefore(header, page.firstChild);
  }

  var sidebar = document.getElementById("mdbook-sidebar");
  if (sidebar) {
    sidebar.appendChild(el("div", "fb-face"));
    var form = el("form", "fb-search");
    var input = el("input");
    input.type = "text";
    input.setAttribute("aria-label", isHe ? "חיפוש" : "quick search");
    form.appendChild(input);
    var row = el("div");
    row.appendChild(el("span", "", isHe ? "חיפוש מהיר" : "quick search"));
    var go = el("button", "fb-btn", "go");
    go.type = "submit";
    row.appendChild(go);
    form.appendChild(row);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var toggle = document.getElementById("mdbook-search-toggle");
      var wrapper = document.getElementById("mdbook-search-wrapper");
      var bar = document.getElementById("mdbook-searchbar");
      if (!toggle || !wrapper || !bar) return;
      if (wrapper.classList.contains("hidden")) toggle.click();
      bar.value = input.value;
      bar.focus();
      bar.dispatchEvent(new KeyboardEvent("keyup"));
      window.scrollTo(0, 0);
    });
    sidebar.appendChild(form);
  }

  var poke = document.getElementById("poke");
  if (poke) {
    var count = 0;
    var out = document.getElementById("poke-result");
    poke.addEventListener("click", function () {
      count += 1;
      out.textContent = isHe ? "🐾 עשיתם פוק לחתולה " + count + " פעמים" : "🐾 You poked the cat " + count + (count === 1 ? " time" : " times");
    });
  }
})();
