// Link between the English and Hebrew editions: a button in the top bar and a link at the bottom of every page.
// English lives at the site root, Hebrew under /he/, with identical page paths.
(function () {
  if (typeof path_to_root === "undefined") return;
  var isHe = (document.documentElement.lang || "").toLowerCase().indexOf("he") === 0;
  var base = new URL(path_to_root, location.href);
  var rel = location.pathname.slice(base.pathname.length);
  var target = isHe ? new URL("../" + rel, base) : new URL("he/" + rel, base);
  var label = isHe ? "Read this book in English" : "קרא את הספר בעברית";
  var flag = isHe ? "🇬🇧" : "🇮🇱";

  // OX Agent: [javascript-xss-prevention] links are built with DOM APIs and textContent, never innerHTML, because the target URL comes from the address bar
  function makeLink(className, text) {
    var a = document.createElement("a");
    a.className = className;
    a.href = target.href;
    a.textContent = text;
    if (!isHe) { a.setAttribute("hreflang", "he"); a.setAttribute("lang", "he"); a.setAttribute("dir", "rtl"); }
    return a;
  }

  var main = document.querySelector(".content main");
  if (main) {
    var box = document.createElement("p");
    box.className = "lang-footer";
    box.appendChild(makeLink("", flag + " " + label));
    main.appendChild(box);
  }
  var bar = document.querySelector(".right-buttons");
  if (bar) {
    var top = makeLink("lang-top", isHe ? "EN" : "עב");
    top.title = label;
    bar.insertBefore(top, bar.firstChild);
  }
})();
