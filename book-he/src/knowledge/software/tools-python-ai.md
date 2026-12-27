# כלים, Python ו-AI

## העיקר

### Burp Suite

proxy מיירט שיושב בין הדפדפן ליעד.

| רכיב | בשביל מה משתמשים בו |
|---|---|
| **Proxy** | לתפוס ולערוך בקשות בזמן אמת |
| **Repeater** | לשלוח שוב ולשחק עם בקשה אחת שוב ושוב (הכלי שהכי עובדים איתו) |
| **Intruder** | לעשות אוטומציה להרבה וריאציות של בקשה (fuzzing, enumeration) |
| **Scanner** | בדיקות אוטומטיות (במהדורת Professional) |
| **Collaborator** | זיהוי out-of-band, בשביל blind SSRF, blind injection וכאלה |
| **Decoder / Comparer** | להמיר נתונים ולמצוא הבדלים קטנים בין תשובות |
| **Extensions** | להוסיף יכולות, למשל לבדיקות הרשאות |

כדאי להכיר איך עובדים איתו: מגדירים proxy בדפדפן, מתקינים את התעודה של Burp בשביל HTTPS, מגדירים scope, גולשים באפליקציה כדי לבנות את מפת האתר, ואז עובדים ב-Repeater.

### Nmap

סורק רשת. צריך לדעת מה סוגי הסריקה **אומרים**, לא רק את הדגלים:

- **SYN scan** (`-sS`): שולח SYN, קורא את התשובה, ולא משלים את ה-handshake (מהיר, צריך הרשאות).
- **Connect scan** (`-sT`): handshake מלא דרך מערכת ההפעלה (עובד בלי הרשאות, יותר רועש).
- **UDP scan** (`-sU`): איטי, כי פורטי UDP פתוחים בדרך כלל לא עונים.
- **זיהוי שירות/גרסה** (`-sV`) ו-**סקריפטי ברירת מחדל** (`-sC`): מזהים מה רץ ומריצים בדיקות בטוחות. ב-**Nmap Scripting Engine (NSE)** יש הרבה יותר.
- **מצבי פורט**: open, closed, filtered (חומת אש זרקה את החבילה).
- ב-production תבחרו timing וקצב בזהירות, ותישארו בתוך ה-scope.

### Nuclei

סורק שעובד עם תבניות (templates). מכוסה ב-[DAST ובדיקות חדירה אג'נטיות](../offensive-security/dast-and-agentic.md): תבניות YAML, matchers, extractors, תגיות ופילטרים של חומרה. מה שכדאי להראות זה **כתיבת תבניות מדויקות** שלא יוצרות false positives.

### Python לאבטחה

המשימות המעשיות בדרך כלל קטנות. תכירו את `requests`, `socket`, `argparse`, `re`, `json`, `concurrent.futures` ואיך קוראים וכותבים קבצים.

בודק security headers, קצר מספיק כדי לכתוב אותו על לוח:

```python
import sys
import requests

EXPECTED = [
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
]

def check(url: str) -> None:
    response = requests.get(url, timeout=10, allow_redirects=False)
    print(f"{url} -> {response.status_code}")
    for header in EXPECTED:
        status = "present" if header in response.headers else "MISSING"
        print(f"  {header}: {status}")

if __name__ == "__main__":
    check(sys.argv[1])
```

מה כדאי להגיד עליו: יש בו **timeout**, הוא לא עוקב אחרי redirects בעיניים עצומות, ובודקים איתו רק יעדים שמותר לבדוק. הצעדים הבאים: לקרוא רשימה של URLs, לטפל בשגיאות, ולהריץ בקשות במקביל עם הגבלה.

### הנדסת AI לאבטחה

תכירו את המושגים האלה ברמה שאפשר לעבוד איתה:

- **שימוש ב-LLM API**: הודעות system ו-user, temperature, מגבלות tokens ועלות.
- **תכנון prompt**: משימה ברורה, מגבלות, דוגמאות, ו**פורמט פלט מובנה** שאפשר לפענח ולבדוק.
- **Tool/function calling**: המודל בוחר כלי וארגומנטים, הקוד שלכם מריץ אותו, והתוצאה חוזרת למודל. מי שאוכף מה מותר זה הקוד שלכם, לא המודל.
- **שליפה (RAG)**: שולפים מסמכים רלוונטיים ושמים אותם ב-prompt, כדי שהמודל יענה לפיהם.
- **הערכה (evaluation)**: סט בדיקות קבוע עם תשובות ידועות, ומדדים (דיוק, שיעור false-positive). "נראה שזה עבד" זו לא הוכחה.
- **סיכונים**: הזיות (hallucination), **prompt injection** (טקסט שאי אפשר לסמוך עליו שמנסה לתת למודל הוראות), דליפת מידע, ויותר מדי אמון בפלט של המודל. מה עושים: אימות, least privilege לכלים, ובן אדם שעובר על פעולות עם השפעה גדולה.

## בדקו את עצמכם

- **למה לבחור ב-connect scan של Nmap ולא ב-SYN?** כשאין הרשאות raw-socket, או כשחומת אש או IDS מתנהגים רע עם חיבורים חצי פתוחים.
- **איך תאיצו את בודק הפורטים שלכם?** thread pool או async I/O, עם הגבלה על כמה רצים במקביל ו-timeouts הגיוניים, ובלי לעבור על rate limits.
- **מה ההבדל בין `requests` ל-`socket` גולמי?** `requests` מטפל ב-HTTP בשבילכם (redirects, cookies, TLS). `socket` גולמי נותן שליטה מלאה, לפרוטוקולים מיוחדים.
- **איך מאמתים את מה ש-LLM אומר?** בודקים שוב מול המערכת האמיתית: מבקשים ראיות, משחזרים, ומשווים ל-ground truth.
- **מה תבנית nuclei ראשונה טובה לכתוב?** חשיפה ספציפית עם שני matchers שלא תלויים אחד בשני, שבדקתם על יעד פגיע ועל יעד בטוח.

## טעויות נפוצות

- **לשנן דגלים.** תלמדו מה דגל *עושה* ומתי הוא הבחירה הלא נכונה.
- **להריץ קוד שאתם לא מבינים שורה שורה.**
- **להאמין לממצא של AI בלי לבדוק.** מדווחים רק מה ש*אומת*.

## תרגול

1. תכתבו את בודק ה-headers מהזיכרון, ואז תרחיבו אותו שיקרא URLs מקובץ.
2. תכתבו סריקת Nmap אחת למחשב במעבדה, ותסבירו כל דגל שהשתמשתם בו.
3. תתארו בארבעה שלבים את הלולאה של agent שקורא לכלים, ותראו איפה הקוד שלכם אוכף מגבלות.

## להעמיק

לכל כלי יש שיעור מעשי משלו עם מעבדה: [Ghidra](../../core-skills/tools/ghidra.md), [GDB](../../core-skills/tools/gdb.md), [Burp Suite](../../core-skills/tools/burp-suite.md), [Nmap](../../core-skills/tools/nmap.md), [Nuclei](../../core-skills/tools/nuclei.md) ו-[Python לאבטחה](../../core-skills/tools/python-for-security.md). בשביל לתקוף ולבדוק מערכות AI, תראו [AI Security](../../ai-security/index.md).
