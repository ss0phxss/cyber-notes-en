# Header Spoofing

עריכת הבקשה ברמת ההאדרים מאפשרת לעקוף הגנות ולגרום לשרת לחשוב שהבקשה הינה לגיטימית, אף אם קודם נחסמה. זה אפשרי מכיוון שהרבה אלגוריתמים ופונקציות מוודאות ולידיות של בקשה באמצעות בדיקה האדרים, כגון X FORWARDED FOR ועוד, מאפשרים לשרת לדעת מאיפה הגיעו הבקשות. במידה והגיעו מאותה כתובת לדוגמא, הוא יחסום, אך אם נערוך בכל בקשה את הכתובת ונשנה מעט, השרת יחשוב שהיא לגיטימית ואינה תחסם.

![](../../../../../assets/391c5ddcd298.png)

- `X-Host`
- `X-Forwarded-Server`
- `X-HTTP-Host-Override`
- `Forwarded`

In [Burp Suite](../../../../../core-skills/tools/burp-suite.md), you can use the [Param Miner](https://portswigger.net/bappstore/17d2949a985c4b7ca092728dba871943) extension's "Guess headers" function to automatically probe for supported headers using its extensive built-in wordlist.

## להאמין ל-`X-Forwarded-For`

את ה-header הזה הלקוח יכול לכתוב. אם השרת לוקח את הערך **השמאלי** בתור ה-IP של הלקוח ומשתמש בו לרשימת IP מותרים, אפשר לעבוד על הרשימה.

**איך בודקים:** שולחים ערך מומצא ורואים אם האפליקציה מחזירה אותו או מתנהגת אלייך אחרת.

**תיקון:** לקחת את הכתובת מהחיבור עצמו, או מערך שה-proxy שאתם סומכים עליו קבע, ולאמת את מי שפונה עם חתימה או mTLS. כתובת IP זה לא זהות.
