# Nuclei

Nuclei זה סורק מהיר שעובד לפי **templates** (תבניות): קובצי YAML קטנים, שכל אחד מתאר בדיקה אחת (איזו בקשה לשלוח, ואיך נראית תשובה פגיעה). הוא טוב במיוחד ל**בעיות מוכרות, חשיפות והגדרות שגויות**, וגם כדי להפוך ממצא ששחזרתם ידנית לבדיקה שאפשר להריץ שוב.

## 1. הכנה

- **התקנה:** `brew install nuclei` (macOS), או להוריד קובץ הרצה מדף ה-GitHub של הפרויקט, או לבנות עם Go.
- **להביא templates:** בהרצה הראשונה הוא מוריד את ספריית ה-templates של הקהילה. כדי לעדכן אותה אחר כך:

```bash
nuclei -update-templates
```

ה-templates נשמרים בתיקייה `nuclei-templates` בתיקיית הבית שלכם.

## 2. הרצה

```bash
nuclei -u http://localhost:3000                 # one target
nuclei -l hosts.txt                             # many targets from a file
nuclei -u http://localhost:3000 -t path/to/template.yaml   # one specific template
```

### דגלים שכדאי להכיר (בדקתי מול התיעוד הרשמי)

| דגל | מה הוא עושה |
|---|---|
| `-u` / `-l` | יעד, או קובץ עם יעדים |
| `-t` | קובץ template או תיקייה |
| `-tags` | להריץ templates עם התגיות האלה (מופרדות בפסיקים) |
| `-etags` (`-exclude-tags`) | **לדלג** על templates עם התגיות האלה |
| `-id` (`-template-id`) | להריץ templates לפי ה-ID שלהם |
| `-severity` | לסנן לפי חומרה (למשל `high,critical`) |
| `-rl` (`-rate-limit`) | כמה בקשות מקסימום בשנייה (ברירת המחדל 150, אז כדאי להוריד ביעדים עדינים) |
| `-o` | לכתוב את התוצאות לקובץ |
| `-jsonl` | להוציא תוצאות כשורות JSON |
| `-silent` | להראות רק ממצאים |
| `-debug` | להדפיס כל בקשה וכל תשובה (חובה כשכותבים templates) |
| `-stats` | להראות סטטיסטיקות של הסריקה |
| `-validate` | לבדוק שה-templates תקינים |
| `-dast` | להריץ את ה-templates של fuzzing (DAST) |

**תהיו ממוקדים.** להריץ *את כל* ה-templates על יעד זה רועש ולפעמים מסוכן. תבחרו templates לפי תגית וחומרה, שימו rate limit הגיוני, ותשתמשו ב-`-etags` כדי להוציא קטגוריות מסוכנות כמו `dos` ו-`intrusive`.

## 3. ממה בנוי template

```yaml
id: example-check            # a unique name
info:                        # metadata
  name: Example check
  author: you
  severity: info             # info, low, medium, high, critical
  description: What this detects and why it matters
  tags: lab,exposure
http:                        # the protocol block (also dns, tcp, file, ssl, ...)
  - method: GET
    path:
      - "{{BaseURL}}/some/path"
    matchers-condition: and  # all matchers must be true
    matchers:
      - type: status
        status:
          - 200
      - type: word
        words:
          - "text that must appear"
```

### Matchers: איך ה-template מחליט

| סוג | על מה הוא מתאים |
|---|---|
| `status` | קוד הסטטוס של HTTP |
| `word` | מחרוזת אחת או יותר, כמו שהיא |
| `regex` | ביטוי רגולרי |
| `size` | אורך התשובה |
| `binary` | תבנית הקסדצימלית |
| `dsl` | ביטוי שמשלב כמה תנאים |

אפשרויות שימושיות: `part: header` או `part: body`, `condition: and` או `or`, ו-`negative: true` (להתאים רק אם משהו **חסר**).

### Extractors: שליפת נתונים

Extractors (`regex`, `kval`, `json`, `xpath`, `dsl`) תופסים ערכים מהתשובה, כמו מספר גרסה, כדי שיופיעו בפלט.

## 4. מעבדה: לכתוב ולבדוק template משלכם

תכתבו בדיקה לחשיפה מוכרת ב-**OWASP Juice Shop** (הוא חושף תיקיית `/ftp` בכוונה).

**שלב 1.** הריצו את היעד: `docker run --rm -p 3000:3000 bkimminich/juice-shop`

**שלב 2.** קודם תעשו את זה **ידנית** (בדפדפן או ב-Burp): פתחו את `http://localhost:3000/ftp`. שימו לב בדיוק מה שונה בתשובה הזאת מדף רגיל. אם עושים אוטומציה למשהו שלא הבנתם ידנית, ככה נולדים false positives.

**שלב 3.** שמרו את זה בתור `juice-ftp.yaml`:

```yaml
id: juice-shop-ftp-listing
info:
  name: Juice Shop exposed /ftp directory
  author: you
  severity: info
  description: Lab template. Detects the exposed /ftp directory listing in OWASP Juice Shop.
  tags: lab,exposure
http:
  - method: GET
    path:
      - "{{BaseURL}}/ftp"
    matchers-condition: and
    matchers:
      - type: status
        status:
          - 200
      - type: word
        part: body
        words:
          - "acquisitions.md"
```

**שלב 4.** הריצו אותו עם דגל ה-debug כדי לראות מה נשלח ומה חזר:

```bash
nuclei -u http://localhost:3000 -t juice-ftp.yaml -debug
```

אמור לצאת לכם ממצא אחד.

**שלב 5. תוכיחו שהוא לא נדלק על משהו אחר.** הרימו שרת web פשוט והריצו עליו את אותו template:

```bash
docker run -d --rm --name lab-web -p 8081:80 nginx
nuclei -u http://localhost:8081 -t juice-ftp.yaml
```

אמורים לצאת **אפס** ממצאים. זה ה-**negative test** (בדיקה שלילית) שלכם. template שעובר רק בדיקה חיובית עוד לא גמור.

**שלב 6.** תשאלו את עצמכם: יש אתר אמיתי שיכול להחזיר `200` עם הטקסט `acquisitions.md` בלי להיות חשוף? אם כן, תהדקו את ה-matcher (עוד מחרוזת ייחודית, או בדיקה של header).

**ניקוי:** `docker stop lab-web`.

## 5. כתיבת templates טובים

- **שני סימנים שלא תלויים אחד בשני.** קוד סטטוס לבד, או מילה נפוצה אחת לבד, מתאימים גם לדפים דומים. שלבו סטטוס, מחרוזת ייחודית, ואם זה עוזר גם content-type או header.
- **תתאימו את מה שמוכיח את הבעיה**, לא איזו תופעת לוואי שלה.
- **תבדקו על יעד פגיע ועל יעד בטוח.** חיובי ושלילי.
- **תשמרו על זה צר.** template אחד, בדיקה אחת.
- **תנו חומרה כנה** ותיאור ברור, כדי שמי שקורא את התוצאה יבין אותה.
- **תשתמשו ב-`-debug`** כדי לראות בדיוק מה קרה כש-template מתנהג לא נכון.
- **תוודאו שה-template באמת נטען.** הריצו אותו עם `-debug` או `-stats` וראו שהוא רץ, במקום להניח ש"אין תוצאות" זה "לא פגיע".

## 6. Workflows ו-fuzzing

- **Workflows** מחברים templates בשרשרת, כך שבדיקה מאוחרת רצה רק אם בדיקה קודמת התאימה (למשל, מזהים מוצר, ואז מריצים את הבדיקות של המוצר הזה).
- **templates של DAST/fuzzing** (הדגל `-dast`) מזריקים ערכי בדיקה לפרמטרים של בקשות שגילו, וזה יותר מבדיקות של נתיב קבוע. הם שולחים יותר תעבורה, אז תיזהרו איתם ורק על יעדים מורשים.

## 7. טעויות נפוצות

- להריץ את כל ספריית ה-templates על host שביר או על production.
- templates עם matcher אחד, שנדלקים על הכל.
- לא לבדוק אף פעם את המקרה השלילי.
- לא לעדכן templates, ואז לפספס בדיקות חדשות (או לסמוך על ישנות מאוד).
- להתייחס לתוצאה כאל משהו מוכח. תאמתו ידנית לפני שמדווחים.

## 8. תרגול

1. חזקו את ה-template שלכם עם matcher של header `content-type`.
2. כתבו template שני לחשיפה אחרת ב-Juice Shop שמצאתם ידנית ב-Burp.
3. הריצו את ה-template שלכם גם על Juice Shop וגם על nginx, וכתבו את שתי התוצאות בטבלה (מה ציפיתם ומה קיבלתם).
4. קחו ממצא ששחזרתם ב-[Burp Suite](burp-suite.md) והפכו אותו ל-template של Nuclei.

## 9. איפה ממשיכים ללמוד (חינמי ורשמי)

- [Running Nuclei, התיעוד הרשמי](https://docs.projectdiscovery.io/tools/nuclei/running): כל דגל.
- [Nuclei templates: introduction](https://docs.projectdiscovery.io/templates/introduction).
- [Template structure](https://docs.projectdiscovery.io/templates/structure).
- [ספריית ה-templates של הקהילה ב-GitHub](https://github.com/projectdiscovery/nuclei-templates): תקראו templates אמיתיים כדי ללמוד איך זה נראה.
