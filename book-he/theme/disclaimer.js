// Shows the lab-and-CTF-only disclaimer under the title of every page, in the language of the edition.
(function () {
  var isHe = (document.documentElement.lang || "").toLowerCase().indexOf("he") === 0;
  var lead = isHe ? "לשימוש במעבדה ובתחרויות CTF בלבד." : "Lab and CTF use only.";
  var body = isHe
    ? " כל מה שבעמוד הזה מיועד למכונות שלכם או למכונות שקיבלתם רשות מפורשת לבדוק: מכונה וירטואלית משלכם, תחרויות CTF, וחדרים ב-HackTheBox וב-TryHackMe. לעולם אל תריצו משהו מזה על מערכת שאין לכם אישור לבדוק. \uD83D\uDE09"
    : " Everything on this page is for machines you own or are explicitly allowed to test: your own VM, CTFs, HackTheBox and TryHackMe rooms. Never run any of it against a system you don’t have permission for. \uD83D\uDE09";

  var main = document.querySelector(".content main");
  if (!main) return;
  var box = document.createElement("blockquote");
  box.className = "disclaimer";
  var strong = document.createElement("strong");
  strong.textContent = lead;
  box.appendChild(strong);
  box.appendChild(document.createTextNode(body)); // static text, added with textContent-style DOM APIs
  var h1 = main.querySelector("h1");
  if (h1 && h1.parentNode === main) main.insertBefore(box, h1.nextSibling);
  else main.insertBefore(box, main.firstChild);
})();
