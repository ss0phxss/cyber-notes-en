# XSS in JSON

לא מוכן!!!

#### 

**מתקפות JSON‑based XSS** הן התקפות XSS שמנוצלות דרך טיפול לא נכון ב‑JSON בצד הלקוח/השרת. לא תמיד בגלל JS שמפרש JSON, אלא בגלל הדרך שבה מזריקים/משלבים/מפרשים מחרוזות JSON בתוך HTML או קוד JS.

הבעיה העיקרית לא בכך ש‑JSON.parse() מפרש קוד, אלא בכך שהמפתח משתמש בטכניקות לא טובות, כמו `eval`, `document.write`, innerHTML, או הכנסת JSON לתוך `<script>` מסוג לא נכון, ומאפשר לקוד זדוני לרוץ.

---

#### מתי זה קורה — תרחישים נפוצים

1. **הטמעה ישירה של JSON לתוך HTML על ידי concatenation**
   לדוגמה: השרת מחזיר מחרוזת JSON ו־HTML בונה שורה:

   ```
   <script>var data = {{ raw_json_from_server }};</script>
   ```

   אם ה־raw\_json לא הועבר כ־`JSON.stringify` בטוח, התוקף יכול להכיל תווים שיכנסו ל־DOM כקוד.
2. **שימוש ב‑**`eval()` **או** `new Function()` **על מחרוזת JSON**
   `JSON.parse()` בטוח יחסית, אבל `eval()` מריץ כל מה שבמחרוזת — לכן שימוש בו על JSON מסוכן.
3. **JSONP / callback functions**
   JSONP מחזיר JavaScript (not pure JSON) — אם ה־callback או המחרוזת לא מאומתים זה XSS קלאסי.
4. **הטמעה בתוך תגי** `<script>` **מסוג לא מתאים**
   אם שמים נתונים בתוך `<script type="text/javascript">` בלי לברור/להריץ `JSON.stringify` על השרת — סיכוי לסגירת תגית וזריקת script חדש.
5. **הצבה של JSON לתוך DOM באמצעות innerHTML / document.write**
   הכנסת מחרוזת JSON ישירות ל־innerHTML עלולה לפרש תגים/אירועים ולהפעיל JS.
6. **Framework/template pitfalls**
   שימוש ב‑templating שמכניס ערכים ל־HTML ללא escaping (כגון `{{{ }}}` ב־Handlebars או שימוש ב‑dangerouslySetInnerHTML ב‑React) עלול לאפשר JSON עם קטעי HTML/JS שירוצו.

---

#### דוגמה מצומצמת (רעיונית)

**פגיע:**

```
<!-- server embeds raw JSON -->
<script>
  var cfg = { user: "<%= raw_user_input %>" }; // raw_user_input = attacker payload
</script>
```

**מתוקן:**

או בצד השרת: השתמשו ב־`JSON.stringify(user)` כדי להבטיח הבריחה הנכונה לפני הטמעה בתוך `<script>`.

---

#### איך למנוע — כללים מעשיים

- **אל תשתמשו ב‑**`eval()` **על קלט חיצוני.** תמיד `JSON.parse()` לפענוח JSON.
- **כאשר מזריקים JSON לתוך HTML — השתמשו ב‑**`JSON.stringify()` **בצד השרת** והטמיעו בתוך `<script type="application/json">` ואז קריאת `textContent` ו‑`JSON.parse()` בצד הלקוח.
- **הימנעו מ‑innerHTML/document.write עם נתוני משתמש.** השתמשו ב־`textContent` או ב־DOM APIs בטוחים להצבה.
- **אל תשתמשו ב‑JSONP; העדיפו CORS + fetch + JSON.**
- **Escape / Normalize** — אם חייבים להטמיע מחרוזת בתוך JS סינטקס, בצעו escaping נכון או השתמשו בפונקציות ספריה שידועות בטוחות.
- **CSP (Content Security Policy)** — מתקן שכבה נוספת שמונע הרצת סקריפט לא חתום.
- **Framework safe APIs** — השתמשו בפיצ'רים מובנים של ה־framework שמופעלים לבטיחות (React/Angular/vue binding safe modes).
- **בדיקות SAST/DAST** — בדקו איפה JSON מועבר ישירות ל־HTML/JS.

---

#### נקודות חשובות לזכור

- `JSON.parse()` בפני עצמו לא מריץ קוד — הבעיה נובעת מהאופן שבו המחרוזת הוכנסה ל־HTML/JS או אם השתמשו ב־eval.
- Threat surface רחב: גם אם מקור ה‑JSON הוא API של האתר עצמו, אם יש דרך שמשתמשים אחרים מצליחים לשים שם קלט זדוני (לדוגמה שדות פרופיל), זה יכול להוביל ל־XSS.
- הפתרון הכי בטוח ברוב המקרים: *הימנע מהטמעה ישירה של JSON כקוד — העבר אותו כנתון נקי (textContent / application/json) ואז parse.*
