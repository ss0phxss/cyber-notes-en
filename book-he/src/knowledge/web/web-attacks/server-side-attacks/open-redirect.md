# Open Redirect

נקודת קצה שמקבלת URL חיצוני (למשל פרמטר `next`/`redirect`) ומבצעת redirect אליו בלי ולידציה מספיקת, ככה שניתן להוביל משתמש לאתר חיצוני רשעי.

```
https://example.com/login?next=https://attacker.com/malicious
```

ככה זה נראה בצד השרת:

```
redirect_to(request.GET['next'])
```

דוגמאות נוספות שבהן בא לידיי ביטוי Open Redirect:

```
https://site.com/login?ReturnURL=https%3A%2F%2Fsite.com%2Fmy-account

https://site.com/form-complete?return=%2Fcompleted

https://site.com/api/v2/redirect?url=https%3A%2F%2Fsite.com%2F404
```

[![Logo](../../../../assets/b5e52454b813.png)GitHub - danielmiessler/SecLists: SecLists is the security tester's companion. It's a collection of multiple types of lists used during security assessments, collected in one place. List types include usernames, passwords, URLs, sensitive data patterns, fuzzing payloads, web shells, and many more.GitHub](https://github.com/danielmiessler/SecLists)

---

### אוקיי אז: שלב אחריי שלב איך למצוא Open Redirect:

**שלב ראשון - זיהוי נקודת כניסה**

מחפשים פרמטרים ב-URL שמנוהלים כ-redirect: שמות נפוצים: `return`, `next`, `url`, `redirect`, `continue`.

מוצאים דף או פעולה שמבצעת redirect (לדוגמה אחרי login או אחרי השלמת טופס).

**שלב שני - בדיקה ראשונית**

בודקים האם הפרמטר כבר מכיל URL מקודד כמו `https%3A%2F%2Fsite.com%2Fmy-account` (זה אומר שהאפליקציה מצפה ל-URL מלא).

מחליפים את הכתובת המקודדת בכתובת אחרת (למשל `https%3A%2F%2Fattacker.com`) — אם ה‑redirect עובד והמשתמש נשלח ליעד החדש - זוהה open‑redirect.

**שלב שלישי - בדיקה שניונית**

אם הפרמטר נראה כמו path מקודד (`%2Fcompleted`), נחליף אותו ב-URL מלא (מקודד).

אם זה לא מפעיל redirect לכתובת חיצונית, ננסה את שיטת authentication syntax.

***מה זה?***

שיטת authentication syntax ברעיונה היא שהדפדפנים מפרשים כתובות מסוג `https://username@host` ככה שמה שאחרי ה-`@` הוא ה‑host.

אם השרת בונה `https://site.com` + `<param>`, אפשר לשלוח `@attacker.com` כפרמטר. התוצאה שבראיה של המשתמש הדומיין נראה כמו `site.com` אבל הדפדפן באמת מבצע בקשה ל־`attacker.com`.

לדוגמא

בקשת GET:

`GET /form-complete?return=%40attacker-website.com`

השרת עושה:

`res.redirect('https://site.com' + redirectPath)`

ה-Location שמוחזר:

`https://site.com@attacker-website.com`

הדפדפן יבצע בקשה ל-`attacker-website.com` - תאדאם. התקפת פישינג אפשרית

**למה זה עובד:** ה־`@` מפריד userinfo מהמארח בלוגיקה של URL; אם השרת מחבר מחרוזות בלי ולידציה, המשתמש לא שם לב שההפניה היא לדומיין זדוני.

**שלב רביעי - עקיפת הגנות**

> לפני כל ניסיון כדאי לפענח (`decodeURIComponent`) את הערך כדי להבין מה השרת מקבל בפועל.

**Includes domain (בדיקה שמחפשת רק** `site.com`**)**

אם השרת בודק האם המחרוזת מכילה `site.com`, שולחים כתובת חיצונית שבה `site.com` מופיע כמחלקת query:

השרת יראה `site.com` בתוך המחרוזת, אבל היעד בפועל הוא `attacker-website.com`.

**Starts with domain (בדיקה האם מתחיל ב‑site.com)**

אם השרת דוחה ערכים שאינם מתחילים ב-`https://site.com`, נשתמש בטריק של ה‑`@`:

הערך מתחיל ב-`https://site.com` אבל בפועל מוביל ל-`attacker-website.com`.

**Blacklist של** `http://` **או** `https://` **בלבד**

אם מסננים בדיוק את המחרוזת `http://`/`https://`, אפשר לנסות לצרף סלאש נוסף:

תלוי בפרסר/normalize של השרת, זה יכול לעבור את הסינון ולהיות מפורש כיעד חיצוני
