# Path Traversal מאפס

Path traversal (נקרא גם directory traversal, "מעבר בין תיקיות") הוא מצב שבו תוקף גורם לתוכנית לפתוח קובץ **מחוץ** לתיקייה שהיא אמורה להישאר בתוכה. השיעור הזה בונה את הרעיון מאפס, מראה את שלוש הטעויות שמתכנתים עושים כשהם מנסים לעצור את ההתקפה, ומסתיים בתרגילים פתורים. סקירה קצרה יותר נמצאת בעמוד [Path Traversal](../knowledge/web/web-attacks/server-side-attacks/path-traversal.md), והרשימה הארוכה של הווריאציות נמצאת ב[מדריך הדפוסים](path-traversal-patterns.md).

## 1. מהו נתיב (path)?

נתיב הוא הכתובת של קובץ במחשב:

```text
/home/sophia/notes.txt
```

קראו אותו משמאל לימין: מתחילים מהראש (`/`), נכנסים ל-`home`, אחר כך ל-`sophia`, והקובץ הוא `notes.txt`. תיקיות נמצאות בתוך תיקיות, כמו קופסאות בתוך קופסאות.

## 2. שני חלקים מיוחדים בנתיב

| חלק | משמעות | דוגמה |
|---|---|---|
| `..` | "עלו תיקייה אחת למעלה" | מתוך `/home/sophia/`, הנתיב `..` מוביל אל `/home/` |
| `/` בתחילת הנתיב | "זהו נתיב **מוחלט**: מתחילים מהראש לגמרי, בלי קשר למקום שבו אני נמצא עכשיו" | `/etc/passwd` תמיד מתייחס לאותו קובץ |

זה כל מה שצריך. כמעט כל באג של path traversal נובע משני החלקים האלה.

## 3. התיקייה המותרת

רוב התוכנות שמגישות קבצים אמורות להישאר בתוך **תיקייה אחת**, שנקראת **תיקיית הבסיס** (base directory). לדוגמה:

> "לקרוא רק קבצים בתוך `/srv/sandbox/`. שום דבר אחר."

מחוץ לתיקייה הזאת נמצאים הדברים החשובים: קבצי סיסמאות, מפתחות, הגדרות, ושאר המערכת. תיקיית הבסיס היא **גבול שהתוכנית צריכה לאכוף בעצמה**, כי מערכת ההפעלה תפתח בשמחה כל קובץ שהמשתמש של התוכנית יכול להגיע אליו.

## 4. איך הבריחה עובדת

המשתמש מספק שם קובץ, והתוכנית פותחת אותו.

```text
Normal use:
  user asks for:   hello.txt
  program opens:   /srv/sandbox/hello.txt          fine

Now the user sends something else:
  user asks for:   ../../etc/passwd
  program opens:   /srv/sandbox/../../etc/passwd
```

עברו על זה צעד אחר צעד:

```text
start in   /srv/sandbox/
..         goes up to  /srv/
..         goes up to  /
etc        goes into   /etc/
passwd     the file    /etc/passwd
```

התוכנית סמכה על השם שהגיע מהמשתמש, והקובץ שנפתח נמצא מחוץ לתיקייה המותרת. זהו path traversal.

## 5. איך מתכנתים מנסים לעצור את זה, ולמה זה נכשל

ההגנה הרגילה היא בדיקה של השם לפני פתיחת הקובץ. שלוש הבדיקות הבאות הן בדיקות של מתחילים, ותפגשו אותן שוב ושוב.

### טעות 1: "פשוט אמחק את `../` מהשם"

```python
name = name.replace("../", "")
```

הפונקציה `replace` רצה **פעם אחת** על הטקסט. לכן שולחים שם שבו החלק האסור מוסתר **בתוך עותק אחר של עצמו**:

```text
....//
```

הבדיקה מסירה את ה-`../` שבאמצע. מה שנשאר הוא `..` ואחריו `/`, כלומר שוב `../`. שלב הניקוי **בנה** את הערך המסוכן.

כדי לעלות שתי תיקיות, חוזרים על הדפוס. `....//` אחד לכל תיקייה שרוצים לעלות, ואחריו היעד:

```text
....//....//etc/passwd
```

איך הבדיקה רואה את זה, ומה נשאר:

```text
sent:             ....//....//etc/passwd
the check removes the hidden "../" in each group
after cleaning:   ../../etc/passwd
```

**כמעט-הצלחה נפוצה.** `//.....//` *לא* עובד. מספרו את התווים (`/ / . . . . . / /`): ה-`../` היחיד שבו נמצא במיקומים 5 עד 7, ומחיקתו משאירה `//..../`, שאינו `../`. המתכון הוא `..` + `../` + `/`, כלומר החלק האסור ממוקם באמצע עצמו.

### טעות 2: "אבדוק איך הנתיב מתחיל"

```python
if not path.startswith("/srv/sandbox"):
    refuse()
```

יש כאן שני חורים:

1. **ה-traversal יכול לבוא אחרי הקידומת.** הנתיב `/srv/sandbox/../../etc/passwd` *מתחיל ב-* `/srv/sandbox`, ולכן הוא עובר, ואז חלקי ה-`..` יוצאים משם בחזרה.
2. **ההשוואה היא בין אותיות, לא בין תיקיות.** גם `/srv/sandbox_evil/x` מתחיל באותיות `/srv/sandbox`, ולכן תיקייה *שכנה* עם שם דומה עוברת גם היא.

### טעות 3: "חיבור נתיבים הוא בטוח"

```python
os.path.join("/srv/sandbox", user_input)
```

אפשר לצפות שזה פשוט יחבר את שני החלקים. אבל `os.path.join` מסתכלת קודם על החלק השני, **ואם הוא מתחיל ב-`/`, היא מתייחסת אליו ככתובת שלמה וזורקת את החלק הראשון**:

```python
os.path.join("/srv/sandbox", "etc/passwd")    # "/srv/sandbox/etc/passwd"
os.path.join("/srv/sandbox", "/etc/passwd")   # "/etc/passwd"   <- the base is gone
```

הפונקציה שבונה את הנתיב קובעת אילו תעלולים עובדים:

| קוד | האם `/` בתחילת הנתיב בורח מהבסיס? |
|---|---|
| `os.path.join(BASE, name)` | **כן**: החלק המוחלט מחליף הכול |
| `Path(BASE) / name` | **כן**: `pathlib` מתנהגת באותה דרך |
| `BASE + "/" + name` | **לא**: הטקסט פשוט מודבק, ולכן `/etc/passwd` הופך ל-`.../base//etc/passwd`, שנשאר בתוך הבסיס (כדי לעלות צריך `../`) |

## 6. הלקח הגדול

לשלוש הטעויות יש אותה צורה:

> **הבדיקה מסתכלת על הנתיב כטקסט, לפני שהוא מפורש. מערכת ההפעלה הולכת אחר כך בנתיב אחר מזה שהבדיקה אישרה.**

| תעלול | מה הבדיקה רואה | לאן המערכת מגיעה בפועל |
|---|---|---|
| `....//` | נקודות תמימות | `../` אחרי הניקוי |
| `/etc/passwd` בתוך `join` | שם קובץ רגיל | שורש מערכת הקבצים; הבסיס נזרק |
| `/srv/sandbox/../../x` | מתחיל בקידומת המותרת | אל מחוץ לתיקייה |
| `/srv/sandbox_evil/x` | מתחיל באותיות המותרות | תיקייה אחרת |

לכן הגישה הבטוחה היא **לתת למערכת לפרש את הנתיב קודם**, ואז לבדוק לאן הוא הגיע:

```python
from pathlib import Path

BASE = Path("/srv/sandbox").resolve()

def open_safely(user_input: str):
    full = (BASE / user_input).resolve()      # "where does this REALLY go?"
    if not full.is_relative_to(BASE):         # "is that inside the allowed folder?"
        raise ValueError("bad path")
    return full.read_bytes()
```

- `.resolve()` עוקבת אחרי כל `..` ואחרי כל קיצור דרך (symlink) ומחזירה את הכתובת הסופית האמיתית.
- `is_relative_to()` משווה **שמות תיקיות שלמים**, לא אותיות, ולכן `sandbox_evil` לא מתאים. (היא קיימת ב-Python 3.9 ומעלה.)
- עבור `/etc/passwd`, הפונקציה `resolve()` מחזירה `/etc/passwd`, שאינו בתוך `BASE`, ולכן הוא נדחה.

בקוד ישן יותר אפשר לראות `os.path.realpath(...)` ואחריה `startswith(BASE + os.sep)`. המפריד בסוף חיוני: בלעדיו מקבלים את חור התיקייה השכנה מטעות 2.

## 7. עוד מושג אחד: symlinks

**Symlink** הוא קובץ קיצור דרך: נתיב שמצביע למקום אחר. אם תוקף יכול להניח symlink *בתוך* התיקייה המותרת שמצביע אל *מחוצה לה*, אז הליכה "בתוך" התיקייה מובילה החוצה. לכן בדיקה בטוחה חייבת **לפתור גם קיצורי דרך**. בדיקה שעובדת רק על טקסט לא יכולה לראות אותם, ו-`resolve()` יכולה.

## 8. דרך של שלוש שאלות לסקירת קוד

כשמראים לכם קוד שפותח קובץ לפי קלט של משתמש, שאלו:

1. **איפה הטקסט של המשתמש נכנס?** (השם שהוא שולח)
2. **איפה התוכנית משתמשת בו כדי לפתוח קובץ?**
3. **מה קורה באמצע?** חפשו:
   - `replace(...)` שמסיר `../` (טעות 1)
   - בדיקות `startswith(...)` (טעות 2)
   - `os.path.join(...)` או `Path / ...` עם קלט של משתמש (טעות 3)
   - בדיקה שנעשית **לפני** שהטקסט עובר פענוח, נורמליזציה או resolve

אם הבדיקה והפתיחה לא מסכימות על המשמעות של הנתיב, מצאתם את הבאג.

**ציינו את התנאי המקדים.** כשמדווחים על באג, אומרים מה הוא דורש:

| באג | מה הוא דורש |
|---|---|
| `/` בתחילת הנתיב עם `join` | כלום: עובד בכל מקום |
| `startswith` בלי מפריד | קובץ או תיקייה שכנים עם קידומת תואמת |
| בריחה דרך symlink | דרך ליצור symlink בתוך תיקיית הבסיס |

## 9. בדיקה מהירה

ענו על כל שאלה בעצמכם לפני שפותחים את התשובה.

**Q1.** אתם ב-`/srv/sandbox/`. לאיזה קובץ מצביע `../secret.txt`?

<details>
<summary>תשובה</summary>

`/srv/secret.txt`. עלייה מ-`/srv/sandbox/` מגיעה ל-`/srv/`.
</details>

**Q2.** מה מחזירה `os.path.join("/srv/sandbox", "/etc/passwd")`, ולמה?

<details>
<summary>תשובה</summary>

`/etc/passwd`. החלק השני מתחיל ב-`/`, שמשמעותו "מתחילים מהראש", ולכן `join` זורקת את החלק הראשון.
</details>

**Q3.** בדיקה מריצה `name.replace("../", "")` פעם אחת. איזה קלט מנצח אותה כדי לעלות תיקייה אחת?

<details>
<summary>תשובה</summary>

`....//`. הבדיקה מוחקת את ה-`../` שבאמצע, ונשארים `..` + `/`, כלומר `../`.
</details>

**Q4.** במשפט אחד: מה הרעיון שמאחורי כמעט כל באג של path traversal?

<details>
<summary>תשובה</summary>

הבדיקה מסתכלת על הנתיב לפני שהמערכת מפרשת אותו, והמערכת הולכת אחר כך בנתיב אחר מזה שהבדיקה אישרה.
</details>

## 10. תרגילים פתורים

בכל תרגיל, חשבו קודם את ה-payload. ספרו תיקיות, כתבו מה התוכנית תבנה, ועברו על זה צעד אחר צעד.

### תרגיל 1: `join` ובדיקת `..`

```python
import os
BASE = "/srv/app/uploads"

def download(filename):
    if ".." in filename:
        raise ValueError("bad path")
    return open(os.path.join(BASE, filename), "rb").read()
```

אי אפשר להשתמש ב-`..`. איזה קלט בודד קורא את `/etc/passwd`?

<details>
<summary>תשובה</summary>

**`/etc/passwd`**

```text
check:   contains ".."?   No. It passes.
join:    os.path.join("/srv/app/uploads", "/etc/passwd")
         the second part starts with "/", so the first part is thrown away
         = "/etc/passwd"
open:    /etc/passwd      outside the base folder
```

תשובה שגויה נפוצה היא `/srv/app/uploads//etc/passwd`. גם היא מתחילה ב-`/`, ולכן `join` שומרת אותה כמו שהיא, אבל שני לוכסנים נחשבים לאחד, כך שזה `/srv/app/uploads/etc/passwd`, שנמצא **בתוך** תיקיית ה-uploads. לא חוזרים על הבסיס: פשוט נוקבים ביעד.

**למה זה חשוב:** הבדיקה חסמה תעלול אחד (`..`) ולא התחשבה באחר (`/` בתחילת הנתיב). כשרואים blocklist, שואלים באיזו דרך *אחרת* אפשר לצאת.

**תיקון:**

```python
from pathlib import Path
BASE = Path("/srv/app/uploads").resolve()

def download(filename):
    full = (BASE / filename).resolve()
    if not full.is_relative_to(BASE):
        raise ValueError("bad path")
    return full.read_bytes()
```
</details>

### תרגיל 2: מסנן של מעבר אחד וחיבור טקסט פשוט

```python
BASE = "/srv/app/uploads"

def load(name):
    name = name.replace("../", "").replace("..\\", "")
    return open(BASE + "/" + name).read()
```

כאן הקוד משתמש ב-`BASE + "/" + name`, ולכן התעלול של `/` בתחילת הנתיב לא עובד, וצריך לעלות. מה שולחים כדי להגיע ל-`/etc/passwd`?

(`"..\\"` היא הצורה של `../` ב-Windows. ב-Windows מפרידים בין תיקיות בלוכסן אחורי (backslash), ובמחרוזת של Python לוכסן אחורי אמיתי נכתב פעמיים. המחבר מסיר גם את הצורה הזאת, וזה רומז שהאפליקציה אולי רצה ב-Windows. זה לא משפיע על payload בלי לוכסנים אחוריים.)

<details>
<summary>תשובה</summary>

**`....//....//....//etc/passwd`**

שלב 1: ספרו את התיקיות ב-`/srv/app/uploads`. מ-`uploads` אל `app`, מ-`app` אל `srv`, מ-`srv` אל `/`: **שלוש קפיצות**.

שלב 2: `....//` אחד לכל קפיצה, ואחריו היעד.

שלב 3: עקבו אחרי מה שהתוכנית בונה.

```text
you send:             ....//....//....//etc/passwd
after the filter:     ../../../etc/passwd
the program builds:   /srv/app/uploads/../../../etc/passwd

walk it:  /srv/app/uploads
          .. -> /srv/app
          .. -> /srv
          .. -> /
          etc/passwd -> /etc/passwd      outside the base folder
```

**אל תקלידו את הבסיס בעצמכם.** התוכנית כבר מוסיפה `/srv/app/uploads/`. אם שולחים `/srv/app/uploads/....//....//....//etc/passwd`, הבסיס מופיע פעמיים ושלוש הקפיצות שלכם רק עולות בחזרה מהתיקיות העודפות שהוספתם, וכך מגיעים שוב לתוך תיקיית ה-uploads. ההרגל: כתבו `החלק של התוכנית + החלק שלכם` ועקבו אחרי כל המחרוזת.

**בדקו את הרעיון:** בלי מסנן בכלל, עם `open(BASE + "/" + name)` ו-`BASE` = `/var/www/files` (שלוש תיקיות), `../../../etc/passwd` רגיל מספיק, כי אין צורך בהסוואה.
</details>

### תרגיל 3: בדיקה חכמה יותר עם חור

```python
import os
BASE = "/srv/app/data"

def read(rel):
    full = os.path.realpath(os.path.join(BASE, rel))
    if not full.startswith(BASE):
        abort(403)
    return open(full).read()
```

הפונקציה `realpath` כבר פותרת `..` ו-symlinks, ולכן התעלולים מקודם לא עובדים. עדיין יש חור בשורות האחרונות. איזה סוג של שם עובר את הבדיקה אבל נמצא מחוץ לתיקיית ה-data?

<details>
<summary>תשובה</summary>

**שכן ששמו מתחיל באותן אותיות**, כמו `/srv/app/data-backup`, `/srv/app/data123`, ואפילו קובץ כמו `/srv/app/data.db`. `startswith` משווה **אותיות**, לא תיקיות, ולכן היא לא יכולה להבדיל בין `data/` ל-`data-backup/`.

Payload (אם קיים קובץ `db.sql` ב-`/srv/app/data-backup/`): `../data-backup/db.sql`

```text
join:        /srv/app/data/../data-backup/db.sql
realpath:    /srv/app/data-backup/db.sql
startswith:  begins with "/srv/app/data"?   YES (letters match)
open:        reads the backup file          outside the data folder
```

**זה באג מותנה.** הוא דורש ששכן כזה קיים. זה עדיין שווה דיווח, כי:

- זה יכול להיות **קובץ**, לא רק תיקייה: `data.db`, `data.env`, `database.yml`.
- האפליקציה עשויה **ליצור** בעצמה תיקיות כאלה (תיקיות לכל משתמש כמו `data_alice`).
- תכונה אחרת (העלאה, "יצירת פרויקט", חילוץ ארכיון) עשויה לאפשר לתוקף ליצור אחת.
- זה באג רדום גם אם היום אין כזה.

**תיקון:** להוסיף מפריד (`full.startswith(BASE + os.sep)`) או, עדיף, `Path.is_relative_to(BASE)`, שמשווה שמות תיקיות שלמים.

אם אי אפשר לנצל שום דבר בקטע קוד, אומרים את זה. "בעיקר בטוח: `realpath` מנטרל traversal, נתיבים מוחלטים ו-symlinks; הסיכונים שנותרו הם X ו-race קטן בין הבדיקה לפתיחה" היא מסקנה תקפה וחזקה.
</details>

תרגילים על סדר קידוד (encoding), ארכיונים ו-symlinks, ו"האם זה בטוח?" מכוסים בדפוסים שב[מדריך השטח](path-traversal-patterns.md).

## 11. מקריאת קובץ ועד השפעה אמיתית

Path traversal בורח מ**גבול הקבצים**. מה שהוא נותן לכם תלוי בשאלה אם אפשר לקרוא, לכתוב, או לגרום לאפליקציה להריץ משהו.

### רמה 1: קריאת קבצים

קריאה מחוץ לתיקייה כבר רצינית, בגלל מה שנמצא שם:

| יעד | מה הוא יכול לחשוף |
|---|---|
| `/etc/passwd` | רשימת המשתמשים (ההוכחה הרגילה לכך שהבאג קיים) |
| קוד המקור וההגדרות של האפליקציה עצמה | סיסמאות שנכתבו בקוד, מפתחות סודיים, באגים נוספים |
| קבצי `.env` | סיסמאות מסד נתונים, מפתחות API |
| `/proc/self/environ` | משתני הסביבה של האפליקציה הרצה, לרוב סודות |
| `/proc/self/cmdline`, `/proc/self/cwd/` | איך האפליקציה הופעלה ואיפה היא יושבת |
| תיקיית `~/.ssh/` של משתמש | מפתחות פרטיים |
| מפתח החתימה של framework (למשל `SECRET_KEY` של Flask) | היכולת לזייף session cookies |

בפועל "בריחה" היא לרוב **שרשרת של ניצחונות קטנים**: קוראים את קוד המקור, מוצאים סוד, ומשתמשים בסוד במקום אחר.

### רמה 2: כתיבת קבצים

אם האפליקציה מאפשרת למשתמש גם **לכתוב או להעלות** לנתיב שאפשר לעבור בו (traversal), קבצים יכולים לנחות במקום שבו משהו יריץ אותם: מודול שהאפליקציה טוענת, תבנית (template), סקריפט הפעלה, קובץ `authorized_keys` של SSH. **Traversal בצירוף כתיבה הוא בדרך כלל ממצא קריטי של הרצת קוד מרחוק.** Traversal לקריאה בלבד מדורג בדרך כלל כחמור (high).

### רמה 3: לגרום לאפליקציה *להריץ* תוכן ("log poisoning")

חלק מהטקסט שהתוקף שולט בו מגיע לתוך קבצים שהשרת כותב בעצמו, כמו access log (כותרות הבקשה נרשמות). אם path traversal גורם לאפליקציה **לטעון את הקובץ הזה כקוד**, הטקסט שהושתל הופך לקוד. זה נקרא **log poisoning** (הרעלת לוגים), וזה לא באג נפרד: זה משהו שעושים *אחרי* שמצאו traversal.

התנאי המרכזי שאנשים מפספסים:

| מה האפליקציה עושה עם הקובץ | תוצאה |
|---|---|
| **מציגה** אותו (`open(f).read()`, מחזירה טקסט) | רואים את הטקסט שהושתל. שום דבר לא רץ. זו חשיפת מידע |
| **מריצה או מפרשת** אותו (`include`/`require` של PHP, `exec`, `import`, רינדור תבניות) | התוכן שהושתל רץ |

לכן log poisoning מפורסם במאמרי local-file-inclusion של PHP (ה-`include` של PHP מריץ כל PHP שבתוך הקובץ) וכמעט לא רלוונטי לפונקציית Python שרק קוראת ומחזירה טקסט. ב-Python זה ידרוש משהו כמו `exec(open(path).read())`, import דינמי, או `render_template_string(file_text)`.

גם בלי הרצה, **קריאת לוגים** מדליפה דברים: session tokens ב-URLs, כתובות IP של משתמשים אחרים, מפתחות במחרוזות query. מקומות אחרים שיכולים להחזיק טקסט מושתל עובדים באותה דרך: `/proc/self/environ`, קבצי session, קבצי mail spool וקבצים שהועלו.

**הגנות:** לתקן את באג השורש כדי שהתוקף לא יוכל להצביע על הקובץ; לעולם לא לבצע `include`, `exec`, `import` או template על נתיב שנגזר מקלט של משתמש; לשמור לוגים מחוץ לאזור הנגיש עם הרשאות מחמירות; להריץ את האפליקציה כמשתמש שלא יכול לקרוא אותם.

### רמה 4: סוג אחר של "sandbox"

אם ה-sandbox הוא *מפרש Python* מוגבל (למשל `eval` בלי builtins) ולא גבול של קבצים, בריחה פירושה לטפס החוצה דרך האובייקטים של Python עצמה. זו טכניקה נפרדת מ-path traversal.

### מחברים הכול יחד

```text
Path traversal  ->  read arbitrary files
      |
      +-> write/upload through traversal  ->  code execution
      +-> reach a file the app then executes (log, session, template)  ->  code execution
```

כשמדווחים על traversal, מציינים את ההוכחה, את **ההשפעה הריאלית** (מה אפשר לקרוא, והאם אפשר לכתוב או להריץ משהו), ואת התיקון.

## 12. תיקון נכון

- **קודם resolve, ואז בדיקת הכלה**: `(BASE / name).resolve()` ו-`is_relative_to(BASE)`.
- **עדיף לא לבנות נתיבים מקלט של משתמש בכלל**: למפות מזהה או שם מתוך allow-list לקובץ שהאפליקציה מכירה.
- **להשתמש בכלי העזר הבטוחים של ה-framework**: `send_from_directory` של Flask בודקת הכלה (`send_file` עם נתיב שנבנה לא בודקת), ו-`werkzeug.utils.secure_filename` מצמצמת שם קובץ בודד שהועלה לשם בטוח.
- **להריץ עם הרשאות מינימליות (least privilege)** כך שגם traversal מוצלח יגיע לאזור קטן.
- **להרחיק סודות** מהמשתמש של האפליקציה.
- **לבדוק**: להוסיף מקרי בדיקה ל-`../`, לנתיב מוחלט, לצורות מקודדות ולתיקייה שכנה.

## 13. תרגול

1. כתבו מחדש כל דוגמה פגיעה שלמעלה עם `resolve()` ו-`is_relative_to()`, וכתבו בדיקה ששולחת `../`, `/etc/passwd`, `....//` ונתיב של תיקייה שכנה.
2. תרגלו על יעדים שנבנו למטרה הזאת: **מעבדות ה-path traversal** ב-Web Security Academy של PortSwigger (בחינם).
3. קחו אפליקציית ווב קטנה משלכם ורשמו כל מקום שבו שם שסיפק משתמש מגיע ל-`open`, ל-`send_file`, לרשימת תיקייה או לחילוץ ארכיון.

## 14. להמשך לימוד

- [Path Traversal (OWASP)](https://owasp.org/www-community/attacks/Path_Traversal).
- [File path traversal, PortSwigger Web Security Academy](https://portswigger.net/web-security/file-path-traversal): הסברים ומעבדות חינמיות.
- [תיעוד `pathlib`](https://docs.python.org/3/library/pathlib.html) ו[תיעוד `os.path`](https://docs.python.org/3/library/os.path.html): ההתנהגות המדויקת של `join`, `resolve` ו-`is_relative_to`.
