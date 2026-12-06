# Secure Input&Output

## Input validation (server-side)

מה זה??
בדיקה וסינון של כל קלט שמגיע מהלקוח בצד השרת: סוג, אורך, פורמט ותוכן. המטרה היא לא לסמוך על הדפדפן, מהסיבה הפשוטה שכל מה שהלקוח שולח יכול להיות זדוני.

(קוד Node.js/Express)

```
// מקבל username ו-age
app.post('/submit', (req, res) => {
  const username = req.body.username;
  const age = Number(req.body.age);
  if (typeof username !== 'string' || username.length < 3 || username.length > 30) {
    return res.status(400).send('Invalid username');
  }
  if (!Number.isInteger(age) || age < 0 || age > 120) {
    return res.status(400).send('Invalid age');
  }
  // המשך עיבוד בטוח
});
```

בשביל מה זה צריך:
מונע שורה ארוכה של בעיות: SQL injection, XSS, overflow, לוגיקה שבורה (למשל userId לא תקין), בקשות שמורידות עומס על המערכת. זה השלב הראשון של הגנה.

עקיפה:
שליחת קלט בצורות לא צפויות: מחרוזות ארוכות במיוחד, קידודים אלטרנטיביים (UTF-8/UTF-16), תווים בלתי נראים, JSON/parameter pollution (אותו פרמטר כמה פעמים), קידוד כפול, binary payloads.

דוגמא:
שם שדה שמצפים לו כ-ID יכול לקבל מחרוזת `"../../etc/passwd"` או JSON במקום מספר - זה ניסיון לשנות לוגיקה. ההגנה: לכפות טיפוס ונרמליזציה לפני שימוש.

## Context-aware output encoding/escaping

מה זה?
ברגע שרוצים לקבל תוכן ממשתמש, צריך לברוח/להצפין את הקלט הבלתי אמין בהתאם להקשר שבו הוא יופיע: בתוך HTML body, בתוך תגיות attributes, בתוך JavaScript inline, בתוך CSS, או בתוך URL. כל הקשר דורש escaping שונה.

דוגמה שמראה הבדל (HTML body מול attribute)

בשביל מה זה צריך
מונע XSS מסוגים שונים: ה-same input יכול להיות בטוח בהקשר אחד ומסוכן בהקשר אחר.

עקיפה:
מחפשים נקודות שבה עשו escaping לא נכון או עשו escaping של הקשר אחד במקום אחר (למשל ברחו כמו HTML במקום JS). גם שימוש ב-innerHTML במקום טקסט רגיל בדפדפן הוא הזדמנות.

## URL/URI encoding

מה זה
קידוד תווים ב-UTF‑8, כדי לשים נתונים בתוך query string או path בצורה בטוחה. בדפדפן זה encodeURIComponent, בצד שרת יש לפענח ולוודא.

דוגמה:

בשביל מה זה?
מונע שבירת מבנה ה-URL, תזוזה לא רצויה בין נתיבים, ואפשרות להחדיר תווים שמקשים על לוגיקה בצד שרת.

עקיפה:
ביצוע double-encoding או לשלוח תווים בנוסח שונה (UTF variations) כדי לעקוף בדיקות.

[![Logo](../../../assets/0e31647005ab.png)HTML URL Encoding ReferenceW3Schools](https://www.w3schools.com/tags/ref_urlencode.ASP)

## HTML escaping

מה זה
החלפת תווים מיוחדים (<, >, &, ", ') בתווי HTML כדי להציג טקסט במקום להריץ אותו כמו HTML/JS.

דוגמה:

input: `<script>alert(1)</script>`
HTML escaped: `&lt;script&gt;alert(1)&lt;/script&gt;`
.בדפדפן זה יוצג מחרוזת ולא ירוץ

בשביל מה זה?
מונע XSS reflective/stored כשמציגים טקסט שהגיע מהמשתמש בתוך גוף HTML.

עקיפה:
משתמשים ב-event handlers בתוך attributes, או מקומות שבהם לא נעשה escaping (למשל innerHTML או תבניות ישנות).
גם קידודים שונים (UTF־7 בעבר) שימשו בעבר לעקיפה של escaped layers.

[![Logo](../../../assets/0b71074259b5.png)Html Escape/Unescape - W3cubToolstools.w3cub.com](https://tools.w3cub.com/html-escape-unescape)

*Originally published on Medium: [Bypass XSS filter using HTML Escape](https://medium.com/@adonkidz7/bypass-xss-filter-using-html-escape-f2e06bebc8c3)*

## Attribute escaping

מה זה?
escape של נתונים שנכנסים לתוך תכונות תגיות (attributes). צריך לברוח ממרכאות, תווי שליטה ותווים שעשויים לחשוף את ה-attribute ולרוץ כ-JS (onmouseover וכו').

דוגמה

בשביל מה זה צריך
כדי שלא יתאפשר להכניס `"` או `'` שיסתימו את ה-attribute ויגרמו להרצת JS בתוך אותו תג.

עקיפה:
לשים תווים שמשבשים את ה-attribute ואז להוסיף `onclick="…"` או `onmouseover` כדי להריץ קוד.

## JavaScript encoding

מה זה
הצפנה/הטמעה של נתונים בתוך קוד JavaScript ככה שהנתונים לא יהפכו לקוד שאאפשר להריץ. שימוש ב-JSON.stringify כשמכניסים נתונים ל-JS במקום להרכיב מחרוזות ידנית. העיקר: לא להכניס JS לא מוסמך לתוך קובץ JS בלי encoding.

דוגמה מאובטחת:

דוגמה לא מאובטחת (אינליין עם קונקטינציה):

בשביל מה זה
כדי להעביר נתונים מהשרת לדפדפן בלי לאפשר הרצת JS שנשלח על ידי תוקף. JSON-encode מוודא שהערכים מיוצגים כמחרוזות/מספרים ולא כקוד.

עקיפה:
מחפשים נקודות שבהן מפתחים עושים string concatenation ויוצרים inline JS עם קלט משתמש.
הם ינסו להכניס `"); alert(1); ("` או להוציא JSON מהמגרש עם תווים מסוכנים.

## CSS escaping / validation

מה זה:
מניעת הכנסת קלט משתמש ישירות לקטעי CSS (style attribute, style block) בלי בדיקה. CSS יכול להכיל פונקציות שמריצות דברים (URL() שיכולה להעביר resource), ולכן הכנסת נתונים ל-style דורשת escaping או whitelist.

דוגמה בעייתית:

אם USER\_INPUT מכיל `javascript:…` או path זדוני זה בעייתי.

בשביל מה צריך :
כדי למנוע חשיפת מידע דרך CSS או ניצול של תכונות CSS כדי לבצע exfiltration או ליטול advantage (למשל שימוש ב: url(data:…)).

עקיפה:
שליחת ערכים שמנוצלים בפונקציות CSS (url, expression - בגרסאות ישנות של IE) או ניסיון להכניס תווים שמפרקים את המחרוזת.

## Canonicalization / normalization

מה זה??
תהליך איחוד הייצוג של הקלט לצורה "נורמלית" לפני בדיקה: המרת Unicode composed/decomposed לצורה אחידה, הסרת קידודים כפולים, המרת ייצוגים שונים של אותו תו.

דוגמה:
אות Hebr. עם ניקוד יכול להיות מיוצג בשתי צורות שונות ב-Unicode;
נורמליזציה (NFC/NFD) מאחדת את הייצוג.

בשביל מה זה :
כדי שמערכות בדיקה לא יפספסו תןוי התחמקות שמופיעים בצורתם הלא סטנדרטית.
בלי נורמליזציה תוקף יכול להזין תו שנראה כמו 'a' אבל שונה בקוד כדי לעקוף שמות שחסומים.

עקיפה:
alternate Unicode code points, zero-width characters, homograph attacks (תווים שנראים דומה), double-encoding.
