# GDB

GDB זה ה-debugger הסטנדרטי בלינוקס. איתו אפשר **להריץ תוכנה בשליטה**: לעצור אותה איפה שרוצים, לראות רגיסטרים וזיכרון, להתקדם הוראה הוראה, ולראות בדיוק מה קרה כשהיא קרסה. הוא בן הזוג של [Ghidra](ghidra.md) לניתוח דינמי.

## 1. התקנה

- **Linux:** `sudo apt install gdb gcc` (Debian/Ubuntu).
- **macOS:** ב-macOS מודרני GDB לא נוח. תשתמשו ב-VM של Linux, או בקונטיינר (בהמשך). ה-debugger של Apple הוא `lldb`, עם רעיונות דומים ופקודות אחרות.
- **קונטיינר ל-Mac או לכל מחשב:**

```bash
docker run --rm -it --cap-add=SYS_PTRACE --security-opt seccomp=unconfined ubuntu:24.04 bash
apt update && apt install -y gdb gcc
```

הדגלים הנוספים נותנים ל-debugger לעקוב אחרי תהליכים ולכבות את הרנדומיזציה של הכתובות (ASLR) בתוך הקונטיינר.

**לא חובה אבל עוזר מאוד:** תוסף ל-GDB כמו **GEF**, ‏**pwndbg** או **PEDA** מציג בצורה נוחה את הרגיסטרים, המחסנית (stack) והקוד בכל פעם שההרצה נעצרת. תתקינו אחד לפי עמוד הפרויקט שלו.

## 2. קומפילציה עם מידע לדיבוג

```bash
gcc -g -O0 -o demo demo.c
```

`-g` מוסיף שמות ומספרי שורות, ו-`-O0` מכבה אופטימיזציה, ככה שהקוד תואם למקור. כשמנתחים בינאריים בלי קוד מקור עובדים עם ה-assembly במקום.

## 3. הפקודות החשובות

| פקודה | קיצור | מה היא עושה |
|---|---|---|
| `gdb ./demo` | | הפעלת GDB על תוכנה |
| `run` / `run arg1` | `r` | הפעלת התוכנה (עם ארגומנטים) |
| `break main` / `break file.c:12` / `break *0x401136` | `b` | הצבת breakpoint על פונקציה, שורה או כתובת |
| `info breakpoints` | `i b` | רשימת ה-breakpoints |
| `continue` | `c` | המשך עד ה-breakpoint הבא |
| `next` | `n` | הרצת שורת מקור אחת, בלי להיכנס לקריאות (*over*) |
| `step` | `s` | הרצת שורת מקור אחת, תוך כניסה לקריאות (*into*) |
| `nexti` / `stepi` | `ni` / `si` | אותו דבר, **הוראה** אחת בכל פעם |
| `finish` | | הרצה עד שהפונקציה הנוכחית חוזרת |
| `backtrace` | `bt` | הצגת מחסנית הקריאות |
| `print var` / `print/x var` | `p` | הצגת משתנה (עשרוני או הקסדצימלי) |
| `set var x = 5` | | שינוי משתנה בזמן ריצה |
| `info registers` | `i r` | הצגת כל הרגיסטרים |
| `x/8gx $rsp` | | בדיקת זיכרון: 8 מילים "ענקיות" (giant, 8 בתים) בהקסדצימלי במצביע המחסנית |
| `x/s 0x...` | | הצגת המחרוזת שבכתובת |
| `x/10i $rip` | | הצגת 10 ההוראות הבאות |
| `disassemble` | `disas` | הצגת ה-assembly של הפונקציה הנוכחית |
| `set disassembly-flavor intel` | | שימוש בתחביר Intel (קל יותר לאנשים רבים) |
| `watch var` | | עצירה בכל פעם שמשתנה משתנה |
| `display expr` | | הצגת ביטוי בכל פעם שההרצה נעצרת |
| `info proc mappings` | | הצגת פריסת הזיכרון של התהליך |
| `layout asm` / `layout regs` | | ממשק טקסט במסך מפוצל (לחצו `Ctrl+x` ואז `a` כדי לצאת) |
| `quit` | `q` | יציאה מ-GDB |

פורמטים של זיכרון עבור `x/`: מספר (count), פורמט (`x` הקסדצימלי, `d` עשרוני, `s` מחרוזת, `i` הוראה), וגודל (`b` בית, `h` חצי מילה, `w` מילה, `g` giant). כלומר `x/16xb` הם 16 בתים בהקסדצימלי.

## 4. מעבדה 1: מעבר צעד אחר צעד בתוכנה

שמרו בשם `demo.c`:

```c
#include <stdio.h>

int add(int a, int b) {
    int total = a + b;
    return total;
}

int main(void) {
    int x = 7;
    int y = 5;
    int result = add(x, y);
    printf("Result: %d\n", result);
    return 0;
}
```

1. `gcc -g -O0 -o demo demo.c`
2. `gdb ./demo`
3. `break main`, ואז `run`.
4. הריצו `next` כמה פעמים והשתמשו ב-`print x` וב-`print y`.
5. בקריאה ל-`add`, השתמשו ב-`step` כדי להיכנס **פנימה**. הריצו `bt` כדי לראות את מחסנית הקריאות, ו-`info registers` כדי לראות את הרגיסטרים.
6. הריצו `finish` כדי להגיע עד שחזרה מ-`add`, ורשמו את הערך שהיא מחזירה.
7. נסו `disassemble`, קראו את ה-assembly של `add`, והתאימו כל הוראה לשורת מקור.

אתם אמורים להיות מסוגלים להסביר במילים שלכם מה קרה למחסנית כשקראו ל-`add`.

## 5. מעבדה 2: ניתוח קריסה (ב-VM של המעבדה שלכם)

כאן רואים איך קוראים קריסה, וזה הצעד הראשון בכל חקירה של פגיעות בזיכרון.

שמרו בשם `crash.c`:

```c
#include <string.h>

void copy(const char *s) {
    char buf[16];
    strcpy(buf, s);   /* no bounds check: unsafe on purpose, for the lab */
}

int main(int argc, char **argv) {
    if (argc > 1) copy(argv[1]);
    return 0;
}
```

1. קמפלו: `gcc -g -O0 -fno-stack-protector -o crash crash.c` (הדגל מכבה את ה-stack canary כדי שיהיה קל לראות את ההשפעה).
2. הריצו עם קלט קצר: `./crash hello` לא עושה שום דבר נראה לעין.
3. הריצו עם קלט ארוך: `./crash $(python3 -c 'print("A"*200)')`. התוכנה קורסת עם *segmentation fault*.
4. פתחו אותה ב-GDB: `gdb ./crash`, ואז `run $(python3 -c 'print("A"*200)')`.
5. GDB נעצר בקריסה. תסתכלו על: `bt`, ‏`info registers`, ‏`x/8gx $rsp`. תראו `0x4141...` (האות `A` היא `0x41`) במקום שהיה בו קודם משהו שימושי.
6. הסבירו מה ה-`A`-ים דרסו, ולמה התוכנה קרסה כשהפונקציה חזרה.
7. עכשיו קמפלו מחדש **בלי** `-fno-stack-protector`, הריצו שוב והשוו. איזו הודעה מקבלים, ואיזו הגנה גרמה לה?

זה כל הרעיון מאחורי המאמר על canaries: בדיקה שמזהה את הדריסה *לפני* שמשתמשים בכתובת החזרה ההרוסה. ראו [הנדסה לאחור ופגיעות בזיכרון](../../knowledge/offensive-security/vulnerability-research/reverse-engineering-memory.md).

## 6. טריקים שימושיים

- **Core dumps:** `ulimit -c unlimited`, הריצו את התוכנה שקורסת, ואז `gdb ./prog core` כדי לבדוק אותה אחר כך.
- **מעקב אחרי תהליכי בן:** `set follow-fork-mode child`.
- **סשן שחוזר על עצמו:** שימו פקודות בקובץ והריצו `gdb -x commands.gdb ./prog`.
- **ASLR:** ‏GDB מכבה אותו כברירת מחדל כדי שהכתובות יישארו יציבות בין הרצות. תזכרו שבהרצה אמיתית זה אחרת.
- **בדיקת הגנות:** הכלי `checksec` (או הפקודה `checksec` ב-GEF או ב-pwndbg) מציג NX, PIE, canary ו-RELRO של בינארי.

## 7. טעויות נפוצות

- **לשכוח `-g`** ואז להתפלא למה אין שמות משתנים.
- **לבלבל בין `next` ל-`step`.** `next` מדלג על קריאות, `step` נכנס אליהן.
- **לקרוא כתובות בלי להכיר את ה-endianness.** ב-x86 הבתים נשמרים בסדר הפוך (little-endian), ולכן ערך שמודפס כבתים נראה הפוך.
- **לדבג build עם אופטימיזציה** ולהתבלבל כשהשורות קופצות.

## 8. תרגול

1. תעשו שוב את מעבדה 1 עם לולאה בתוכנה שלכם, והשתמשו ב-`watch` כדי לעצור כשמשתנה הלולאה מגיע לערך מסוים.
2. תעשו שוב את מעבדה 2 וכתבו תשובה לשאלה "מה שולט בקריסה": איזה רגיסטר, איזה ערך, איזו הוראה.
3. קחו את הבינארי `check` משיעור [Ghidra](ghidra.md). עצרו ב-`strcmp` ובדקו את הארגומנטים שלה עם `x/s`. השוו את מה שאתם רואים למה ש-Ghidra אמרה לכם.

## 9. להמשך לימוד (חינמי ורשמי)

- [תיעוד GDB (sourceware.org)](https://sourceware.org/gdb/documentation/): הבית הרשמי של המדריך.
- [Debugging with GDB, המדריך המקוון](https://sourceware.org/gdb/current/onlinedocs/gdb.html/): התחילו מהפרק *Sample Session*.
- [Beej's Quick Guide to GDB](https://beej.us/guide/bggdb/): הדרכה קצרה וידידותית שמקמפלת תוכנה קטנה ומתקדמת בה צעד אחר צעד.
- [Opensource.com: the GNU Project Debugger](https://opensource.com/article/21/1/gnu-project-debugger): מדריך מעשי ליסודות שמכסה גם את ממשק הטקסט ואת watchpoints.
- בתוך GDB, `help` ו-`help <command>` מסבירים כל פקודה.
