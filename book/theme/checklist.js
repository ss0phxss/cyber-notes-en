// Remember ticked checkboxes (per page) in this browser.
(function () {
  var key = "checklist:" + location.pathname;
  var boxes = document.querySelectorAll(".content input[type=checkbox]");
  if (!boxes.length) return;
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
  boxes.forEach(function (b, i) {
    b.disabled = false;
    if (saved[i]) b.checked = true;
    b.addEventListener("change", function () {
      saved[i] = b.checked;
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
    });
  });
})();
