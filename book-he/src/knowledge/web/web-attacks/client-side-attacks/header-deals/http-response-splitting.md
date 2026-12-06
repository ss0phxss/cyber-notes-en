# HTTP Response Splitting

מצב שבו קלט של המשתמש מוזן ישירות לשדה של כותרת- HTTP header, או למקום אחר ב-response, וכשאותות שבירת שורה (CRLF - `\r\n`) לא מסוננים, ניתן להכניס שבירת שורה ואז ליצור תגובת HTTP חדשה או כותרות חדשות, זאת אומרתת "לשבור" תגובה אחת לשתיים.

דוגמא:

נניח שיש נקודת קצה שמקבלת פרמטר url ושולחת אותו חזרה תחת Location:

```
GET /redirect?url=whatever_example.com%0d%0a[INJECTED-HEADER]:%20value HTTP/1.1
Host: vulnerable.example.com
User-Agent: Researcher
```

> הערה: `%0d%0a` מייצג בקידוד URL את רצף ה-CRLF (Carriage Return + Line Feed) , כלומר שבירת שורה. כאן הצגתי במקום ערך שניתן לנצל - את התגית `[INJECTED-HEADER]` .

כפי שבטח כבר הבנתם, אם הקוד בצד השרת מריץ משהו כזה, בלי סינון תויים, בלי רג׳קס

```
header("Location: " + url_parameter);
```

אז ערך הפרמטר יוכנס ישירות לשורת ה-header. התוצאה יכולה להראות כמו משהו כזה:

```
HTTP/1.1 302 Found
Location: whatever_example.com
[INJECTED-HEADER]: value
Content-Type: text/html
...
```

במצב קיצוני יותר אפשר גם להוביל למשהו כזה:

```
HTTP/1.1 302 Found
Location: attacker.example.com
Content-Type: text/html

HTTP/1.1 200 OK
Set-Cookie: session=attacker_cookie
Content-Type: text/html

<body>...</body>
```

פקטה נוספת, בתוך הפקטה המקורית שכוללת בתוכה כל מה שנרצה...

---

### כיצד לזהות:

מקומות שבהם קלט משתמש מוכנס ישירות ל־`Location`, `Set-Cookie`, `X-Forwarded-For`, או שורות סטטוס.

בדיקת האם הספרייה/פונקציה שמציבה כותרות מונעת CR/LF בערכים (חלק מהפלטפורמות זורקות שגיאה אם מזהות `r`/`\n\`).

נרמול (decode) לפני בדיקה, למשל גם קידודי `%0d`, `%0a`, `\u000d`.

לוגים שמראים כותרות בלתי-צפויות או תגובות שהכילו יותר ממקטע כותרות אחד.

---

### Checklist in Code Review

האם כל שימוש ב־`header()` / `setHeader()` מקבל קלט מבוקר?

האם מוסיפים user input ל־Location, Set-Cookie או ל־status line? אם כן — האם יש whitelist/validation?

האם יש בדיקות נגד `\r`/`\n`/encoded variants (e.g., `%0d`, `%0a`, `\u000d`)?

האם השרת/פרוקסי/וורכאפ מתעדכנים ומונעים פרשנות לא בטוחה?

האם יש ניטור על תגובות לא תקינות או שינויי כותרות חשודים?
