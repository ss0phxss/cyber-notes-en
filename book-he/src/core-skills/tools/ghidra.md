# Ghidra

Ghidra היא כלי reverse engineering חינמי בקוד פתוח של ה-NSA. נותנים לה תוכנה מקומפלת, והיא מראה אותה כ-**assembly** וכ-**קוד קריא שנראה כמו C** (ה-decompiler), וככה אפשר להבין מה היא עושה בלי קוד המקור.

![Ghidra](../../assets/ghidra-dragon.png)

*Ghidra artwork*

## 1. התקנה

1. התקינו את ה-**JDK** שהגרסה שלכם של Ghidra צריכה. בעמוד ה-Getting Started הרשמי כתוב כרגע **JDK 25 (64-bit)** לגרסה האחרונה. הדרישה משתנה בין מהדורות, אז תבדקו בעמוד לפי הגרסה שאתם מורידים. Python 3 זה אופציונלי, וצריך אותו רק לסקריפטים של Ghidra ב-Python (PyGhidra).
2. הורידו את Ghidra מעמוד הפרויקט הרשמי ב-GitHub (תחת *Releases*) ופתחו את הארכיון.
3. הפעילו עם `./ghidraRun` (Linux ו-macOS) או `ghidraRun.bat` (Windows).

## 2. תהליך העבודה בחמישה צעדים

1. **יוצרים פרויקט**: *File > New Project > Non-Shared Project*, בוחרים תיקייה ושם.
2. **מייבאים את הבינארי**: *File > Import File*. Ghidra מזהה לבד את הפורמט (ELF, PE, Mach-O) ואת הארכיטקטורה. אשרו את ברירות המחדל.
3. **פותחים אותו** ב-CodeBrowser (לחיצה כפולה על הקובץ) ובוחרים **Yes** כששואלים *Analyze*. השאירו את ה-analyzers של ברירת המחדל ותנו לניתוח להסתיים (יש סרגל התקדמות בפינה הימנית למטה).
4. **מוצאים את הקוד המעניין** (ראו בהמשך).
5. **עושים אותו קריא**: ככל שאתם מבינים מה קורה, משנים שמות, משנים טיפוסים ומוסיפים הערות.

## 3. החלונות שתשתמשו בהם

| חלון | מה הוא מציג | למה זה חשוב |
|---|---|---|
| **Symbol Tree** | פונקציות, imports, exports, labels | תתחילו מ-`main`, או מפונקציות מיובאות כמו `strcmp`, `connect`, `system` |
| **Listing** | ה-disassembly (הוראות assembly) | מה שהמעבד באמת מריץ |
| **Decompile** | קוד שנראה כמו C לפונקציה שבחרתם | הדרך הכי מהירה לקרוא לוגיקה |
| **Defined Strings** (*Window > Defined Strings*) | כל המחרוזות בבינארי | הודעות, כתובות URL, טקסט של שגיאות, ערכים קבועים בקוד |
| **Function Graph** (*Window > Function Graph*) | בלוקים בסיסיים כתרשים זרימה | רואים הסתעפויות ולולאות במבט אחד |
| **Data Type Manager** | טיפוסים ומבנים | מגדירים structs כדי שלפלט של ה-decompiler תהיה משמעות |

קיצורי המקלדת קצת משתנים בין גרסאות. תבדקו ב-*Edit > Tool Options > Key Bindings* מה יש בגרסה שלכם. הנפוצים: **G** קפיצה לכתובת או ל-label, **L** שינוי שם (label, פונקציה, משתנה), **;** הוספת הערה.

### חלון ה-decompiler, עם תוויות

![Labelled Ghidra listing and decompiler](../../assets/ghidra-annotated.png)

*תמונה: byte.how, "What're you telling me, Ghidra?"*

## 4. מעבדה: לקרוא תוכנה קטנה

תקמפלו תוכנה קטנה שכתבתם בעצמכם, ואז תבינו אותה רק מהבינארי.

**צעד 1.** שמרו את זה בתור `check.c`:

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char input[64];
    printf("Enter the access code: ");
    if (fgets(input, sizeof input, stdin) == NULL) return 1;
    input[strcspn(input, "\n")] = '\0';

    if (strcmp(input, "labubu-2026") == 0) {
        puts("Access granted");
    } else {
        puts("Access denied");
    }
    return 0;
}
```

**צעד 2.** קמפלו: `gcc -o check check.c` (ב-Mac, אם רוצים בינארי ELF, תשתמשו ב-VM של Linux או בקונטיינר).

**צעד 3.** ייבאו את `check` ל-Ghidra ונתחו אותו.

**צעד 4.** ב-**Symbol Tree** פתחו את *Functions* ובחרו `main`. קראו את חלון ה-**Decompile**. אתם אמורים לראות קריאה ל-`strcmp` ושתי הודעות.

**צעד 5.** עושים אותו קריא:
- לחצו על המשתנה המקומי שמחזיק את הקלט ולחצו **L** כדי לשנות את השם שלו ל-`input`.
- אם לפונקציה אין שם, לחצו עליה קליק ימני ותנו לה שם.
- הוסיפו על ההשוואה הערה עם **;**: "compares input to the hard-coded code".

**צעד 6.** פתחו את **Defined Strings** ומצאו את `Access granted`. קליק ימני על המחרוזת > *References* > *Show References to* כדי לקפוץ לקוד שמשתמש בה. המהלך הזה, "להתחיל ממחרוזת", הוא אחד הכי שימושיים בכל ה-reverse engineering.

**צעד 7.** בדקו את עצמכם: מה קוד הגישה? איפה מצאתם אותו? זה רעיון טוב לשמור אותו קבוע בקוד? (לא: כל מי שיש לו את הבינארי יכול למצוא אותו. מה עדיף? לעשות hash לקוד, או לבדוק אותו בצד השרת.)

## 5. טכניקות שכדאי לתרגל

- **תתחילו ממחרוזות ומ-imports.** מחרוזות מעניינות (שגיאות, כתובות URL) וקריאות API מעניינות (`strcmp`, `recv`, `system`) לוקחות אתכם ישר ללוגיקה.
- **תעקבו אחרי cross-references.** קליק ימני על משהו > *References > Show References to* מראה כל מי שמשתמש בו.
- **תשנו שמות תוך כדי.** פלט decompiler מלא ב-`local_28` אי אפשר לקרוא. שמות עם משמעות זה הרווח הכי גדול.
- **תשנו טיפוסים של משתנים** (ב-decompiler, קליק ימני > *Retype Variable*), ככה שלמשל מצביע יוצג כ-`char *`.
- **תגדירו מבנים** ב-Data Type Manager כשאתם מזהים מבנה בזיכרון שחוזר על עצמו.
- **תשתמשו ב-Function Graph** כדי להבין לולאות ותנאים.
- **תשוו עם GDB.** Ghidra מראה מה הקוד *אומר*. GDB מראה מה הוא *עושה* עם קלט אמיתי. ראו [GDB](gdb.md).

## 6. סקריפטים

ב-Ghidra יש **Script Manager** (*Window > Script Manager*) עם המון סקריפטים מובנים, ואפשר גם לכתוב משלכם ב-Java או ב-Python כדי להפוך ניתוח שחוזר על עצמו לאוטומטי, למשל רשימה של כל הקריאות לפונקציה מסוכנת.

## 7. טעויות נפוצות

- **לסמוך על ה-decompiler בעיניים עצומות.** זה ניחוש מושכל. כשמשהו נראה מוזר, תבדקו את ה-disassembly.
- **לדלג על הניתוח.** אם עונים "No" על *Analyze*, רוב המבנה השימושי חסר.
- **לקרוא הכל.** תתחילו מנקודת הכניסה או ממחרוזת, ותעקבו אחרי החוט.
- **לא לשמור את השמות ששיניתם.** תשמרו את הפרויקט הרבה (*File > Save*).

## 8. תרגול

1. עשו את המעבדה שלמעלה, ואז שנו את קוד הגישה ואת ההודעות, קמפלו מחדש ונתחו שוב. תוודאו שאתם עדיין מוצאים אותם.
2. כתבו תוכנה שנייה שקוראת מספר ומתפצלת לפיו. זהו את ה-`if`, את ההשוואה ואת שני המסלולים ב-Function Graph.
3. קמפלו תוכנה שקוראת ל-`strcpy` לתוך buffer קטן (רק ב-VM של מעבדה). מצאו את הקריאה ב-Ghidra והסבירו למה הפונקציה נחשבת לא בטוחה. תשוו עם הסיכומים על פגיעות בזיכרון ב-[הנדסה לאחור ופגיעות בזיכרון](../../knowledge/offensive-security/vulnerability-research/reverse-engineering-memory.md).
4. נסו "crackme" למתחילים מאתר CTF או ממעבדות ציבוריות (הם בנויים בדיוק לזה), ותרשמו את השיטה שלכם.

## 9. להמשך לימוד (חינמי ורשמי)

- [אתר הפרויקט של Ghidra](https://ghidra-sre.org/): הורדות ותיעוד.
- [מדריך Ghidra Getting Started](https://github.com/NationalSecurityAgency/ghidra/blob/master/GhidraDocs/GettingStarted.md): מה בדיוק צריך להתקין לכל גרסה, ואיך מתחילים.
- [Ghidra cheat sheet](https://ghidra-sre.org/CheatSheet.html): קיצורי המקלדת והפעולות העיקריות בעמוד אחד.
- [קוד המקור והגרסאות של Ghidra ב-GitHub](https://github.com/NationalSecurityAgency/ghidra): כולל העזרה המובנית וסקריפטים לדוגמה.
- [What're you telling me, Ghidra?](https://byte.how/posts/what-are-you-telling-me-ghidra/): הסבר על כל חלון.
- [סרטון קצר על Ghidra](https://www.instagram.com/reel/Df98bjlGRmv/).
