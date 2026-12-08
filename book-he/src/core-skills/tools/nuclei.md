# Nuclei

Nuclei הוא סורק מהיר שמונע על ידי **templates** (תבניות): קובצי YAML קטנים שכל אחד מהם מתאר בדיקה אחת (בקשה לשלוח, ואיך נראית תשובה פגיעה). הוא מתאים במיוחד ל**בעיות מוכרות, חשיפות והגדרות שגויות**, ולהפיכת ממצא ששחזרתם ידנית לבדיקה שאפשר לחזור עליה.

## 1. הכנה

- **התקנה:** `brew install nuclei` (macOS), או הורדת קובץ הרצה מדף ה-GitHub של הפרויקט, או בנייה עם Go.
- **קבלת templates:** ההרצה הראשונה מורידה את ספריית ה-templates של הקהילה. כדי לעדכן אותה אחר כך:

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

### דגלים שכדאי להכיר (נבדקו מול התיעוד הרשמי)

| דגל | מטרה |
|---|---|
| `-u` / `-l` | יעד, או קובץ של יעדים |
| `-t` | קובץ template או תיקייה |
| `-tags` | להריץ templates עם התגיות האלה (מופרדות בפסיקים) |
| `-etags` (`-exclude-tags`) | **לדלג** על templates עם התגיות האלה |
| `-id` (`-template-id`) | להריץ templates לפי ה-ID שלהם |
| `-severity` | סינון לפי חומרה (למשל `high,critical`) |
| `-rl` (`-rate-limit`) | מספר מקסימלי של בקשות לשנייה (ברירת המחדל היא 150, ולכן כדאי להוריד אותו ליעדים שבריריים) |
| `-o` | כתיבת התוצאות לקובץ |
| `-jsonl` | פלט התוצאות כשורות JSON |
| `-silent` | להציג ממצאים בלבד |
| `-debug` | להדפיס כל בקשה וכל תשובה (חיוני בכתיבת templates) |
| `-stats` | להציג סטטיסטיקות סריקה |
| `-validate` | לבדוק שה-templates תקינים |
| `-dast` | להריץ את ה-templates של fuzzing (DAST) |

**היו מכוונים.** הרצה של *כל* ה-templates מול יעד היא רועשת ולפעמים מסוכנת. בחרו templates לפי תגית וחומרה, הגדירו rate limit סביר, והשתמשו ב-`-etags` כדי להוציא קטגוריות מסוכנות כמו `dos` ו-`intrusive`.

## 3. האנטומיה של template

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

| סוג | מתאים ל |
|---|---|
| `status` | קוד הסטטוס של HTTP |
| `word` | מחרוזת מילולית אחת או יותר |
| `regex` | ביטוי רגולרי |
| `size` | אורך התשובה |
| `binary` | תבנית הקסדצימלית |
| `dsl` | ביטוי שמשלב כמה תנאים |

אפשרויות שימושיות: `part: header` או `part: body`, `condition: and` או `or`, ו-`negative: true` (להתאים רק אם משהו **חסר**).

### Extractors: שליפת נתונים

Extractors (`regex`, `kval`, `json`, `xpath`, `dsl`) תופסים ערכים מהתשובה, כמו מספר גרסה, כדי שיופיעו בפלט.

## 4. מעבדה: לכתוב ולבדוק template משלכם

תכתבו בדיקה לחשיפה מוכרת ב-**OWASP Juice Shop** (הוא מפרסם תיקיית `/ftp` בכוונה).

**שלב 1.** הפעילו את היעד: `docker run --rm -p 3000:3000 bkimminich/juice-shop`

**שלב 2.** קודם עשו את זה **ידנית** (בדפדפן או ב-Burp): פתחו את `http://localhost:3000/ftp`. שימו לב בדיוק מה מבדיל את התשובה הזאת מדף רגיל. אוטומציה של משהו שלא הבנתם ידנית היא הדרך שבה נולדים false positives.

**שלב 3.** שמרו את זה כ-`juice-ftp.yaml`:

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

**שלב 4.** הריצו אותו עם דגל ה-debug כדי לראות מה נשלח ומה התקבל:

```bash
nuclei -u http://localhost:3000 -t juice-ftp.yaml -debug
```

אתם אמורים לקבל ממצא אחד.

**שלב 5. הוכיחו שהוא לא מופעל על משהו אחר.** הפעילו שרת web פשוט והריצו עליו את אותו template:

```bash
docker run -d --rm --name lab-web -p 8081:80 nginx
nuclei -u http://localhost:8081 -t juice-ftp.yaml
```

אתם אמורים לקבל **אפס** ממצאים. זה ה-**negative test** (בדיקה שלילית) שלכם. template שעובר רק בדיקה חיובית הוא לא גמור.

**שלב 6.** שאלו את עצמכם: האם אתר אמיתי כלשהו יכול להחזיר `200` ולהכיל את הטקסט `acquisitions.md` בלי להיות חשוף? אם כן, הדקו את ה-matcher (מחרוזת ייחודית נוספת, או בדיקת header).

**ניקוי:** `docker stop lab-web`.

## 5. כתיבת templates טובים

- **שני אותות בלתי תלויים.** קוד סטטוס לבדו, או מילה נפוצה אחת לבדה, מתאימים לדפים דומים. שלבו סטטוס, מחרוזת ייחודית, ובמקום שזה מועיל גם content-type או header.
- **התאימו את הדבר שמוכיח את הבעיה**, לא תופעת לוואי שלה.
- **בדקו על יעד פגיע ועל יעד בטוח.** חיובי ושלילי.
- **שמרו על צמצום.** template אחד, בדיקה אחת.
- **קבעו חומרה ישרה** ותיאור ברור, כדי שמי שקורא את התוצאה יבין אותה.
- **השתמשו ב-`-debug`** כדי לראות בדיוק מה קרה כש-template מתנהג לא נכון.
- **ודאו שה-template באמת נטען.** הריצו אותו עם `-debug` או `-stats` ואשרו שהוא רץ, במקום להניח ש"אין תוצאות" אומר "לא פגיע".

## 6. Workflows ו-fuzzing

- **Workflows** משרשרים templates כך שבדיקה מאוחרת רצה רק אם בדיקה מוקדמת התאימה (למשל, לזהות מוצר, ואז להריץ את הבדיקות של אותו מוצר).
- **templates של DAST/fuzzing** (הדגל `-dast`) מזריקים ערכי בדיקה לפרמטרים של בקשות שנתגלו, וזה הולך מעבר לבדיקות של נתיב קבוע. הם שולחים יותר תעבורה, ולכן השתמשו בהם בזהירות ורק על יעדים מורשים.

## 7. טעויות נפוצות

- להריץ את כל ספריית ה-templates מול host שביר או מול פרודקשן.
- templates עם matcher אחד שמופעלים על הכול.
- לא לבדוק אף פעם את המקרה השלילי.
- לא לעדכן templates, ואז לפספס בדיקות חדשות יותר (או לסמוך על ישנות מאוד).
- להתייחס לתוצאה כאל מוכחת. אמתו ידנית לפני שמדווחים.

## 8. תרגול

1. הקשיחו את ה-template שלכם בהוספת matcher של header מסוג `content-type`.
2. כתבו template שני לחשיפה אחרת ב-Juice Shop שמצאתם ידנית ב-Burp.
3. הריצו את ה-template שלכם גם מול Juice Shop וגם מול nginx, וכתבו את שתי התוצאות בטבלה (צפוי מול בפועל).
4. הפכו ממצא ששחזרתם ב-[Burp Suite](burp-suite.md) ל-template של Nuclei.

## 9. להמשך הלמידה (חינמי ורשמי)

- [Running Nuclei, התיעוד הרשמי](https://docs.projectdiscovery.io/tools/nuclei/running): כל דגל.
- [Nuclei templates: introduction](https://docs.projectdiscovery.io/templates/introduction).
- [Template structure](https://docs.projectdiscovery.io/templates/structure).
- [ספריית ה-templates של הקהילה ב-GitHub](https://github.com/projectdiscovery/nuclei-templates): קראו templates אמיתיים כדי ללמוד את הדפוסים.
