# IDA

![IDA logo](../../assets/ida-lady.png)

*הלוגו של IDA*

IDA ‏(של Hex-Rays) זה disassembler ו-decompiler, הכלי הכי ותיק ומוכר ב-reverse engineering. המדריך הזה לוקח אתכם מהתקנה ועד ה-crackme הראשון שלכם.

## 1. מתקינים IDA Free

מורידים את **IDA Free** מ-[hex-rays.com](https://hex-rays.com/ida-free). כדאי לדעת מה אין בו: רק לשימוש לא מסחרי, רק x86 ו-x86-64, ה-decompiler רץ בענן (צריך אינטרנט), ואין IDAPython.

## 2. בונים תוכנה לתרגול

שומרים בתור `crackme.c`:

```c
#include <stdio.h>
#include <string.h>

int check(const char *s) {
    const char *key = "tpqi";
    if (strlen(s) != 4) return 0;
    for (int i = 0; i < 4; i++)
        if (s[i] + 1 != key[i]) return 0;
    return 1;
}

int main(void) {
    char in[32] = {0};
    printf("Password: ");
    scanf("%31s", in);
    puts(check(in) ? "Correct!" : "Wrong");
    return 0;
}
```

מקמפלים בלי סמלים, לתוכנה של x86-64:

```bash
gcc -O0 -s -o crackme crackme.c
```

ב-Mac עם Apple Silicon: ‏`clang -arch x86_64 -O0 -o crackme crackme.c`. ומעכשיו לא מציצים בקוד: כאילו יש לכם רק את הבינארי.

## 3. מסתכלים לפני שפותחים IDA

קודם מריצים את התוכנה ורואים מה היא מבקשת ומה היא עונה על סיסמה לא נכונה. אחר כך אוספים רמזים זולים (ב-Linux; תוכנה שאתם לא מכירים מריצים רק ב-VM):

```bash
file crackme
```

```bash
strings crackme
```

```bash
ltrace ./crackme
```

```bash
strace ./crackme
```

```bash
objdump -d crackme
```

| כלי | מה הוא מגלה |
|---|---|
| `file` | סוג הקובץ, ארכיטקטורה, והאם הוא stripped (בלי שמות פונקציות) |
| `strings` | טקסט קריא שנמצא בתוך הקובץ |
| `ltrace` | קריאות לספריות, עם הארגומנטים. אם יש שם `strcmp`, אפשר לראות את הסיסמה |
| `strace` | קריאות מערכת: קבצים, רשת |
| `objdump -d` | האסמבלי, כטקסט |

בתוכנה שלנו `ltrace` מראה `strlen` אבל לא את המפתח, כי ההשוואה קורית בתוך התוכנה. פה פותחים IDA: לקרוא `objdump` ארוך בטרמינל זה קשה, וגרף הרבה יותר נוח.

## 4. טוענים

פותחים את IDA, בוחרים **New**, בוחרים את `crackme` ומאשרים את ה-loader והמעבד שהוא מציע. מחכים שבשורת הסטטוס יהיה כתוב **idle**. העבודה שלכם נשמרת בקובץ `.i64`, והקובץ המקורי לא משתנה.

## 5. מתמצאים

| חלון | מה רואים |
|---|---|
| **IDA View** | האסמבלי, כגרף או כרשימה (`Space` מחליף) |
| **Pseudocode** | ה-C אחרי decompile ‏(`F5`) |
| **Functions** | כל הפונקציות ש-IDA מצא |
| **Hex View** | הבתים עצמם |
| **Output** | הודעות |
| **Navigation band** | הפס הצבעוני: איפה אתם בקובץ |

### איך קוראים את ה-graph view

![תצוגת הגרף של IDA עם switch](../../assets/ida-graph-view.png)

*תצוגת הגרף של IDA (גרסה ישנה יותר)*

| מה רואים | מה זה אומר |
|---|---|
| קופסה | **Basic block**: פקודות שרצות אחת אחרי השנייה |
| חץ ירוק | הקפיצה המותנית בוצעה |
| חץ אדום | היא לא בוצעה |
| חץ כחול | יש רק לאן אחד ללכת |
| חץ שחוזר למעלה | בדרך כלל לולאה |
| הרבה קופסאות אחת ליד השנייה | הרבה פעמים `switch`. ‏IDA מסמן את זה עם `jumptable ... case N` |
| חלון **Graph overview** | מפה של כל הפונקציה: לוחצים כדי לזוז בה |

**טיפ:** מוצאים איפה הדרכים מתפצלות ושואלים מה החליט. בדרך כלל זה `cmp` או `test` ממש מעל הקפיצה.

## 6. מתחילים ממחרוזת

לוחצים `Shift+F12`. מוצאים את `Password:` או `Correct!` ולוחצים פעמיים. לוחצים `X` על השם כדי לראות מי משתמש בו, וקופצים לשם. אתם בלוגיקה הראשית.

## 7. עושים decompile ומשנים שמות

לוחצים `F5`. תראו שמות כמו `sub_1149` ו-`v4`. מתקנים אותם תוך כדי שמבינים:

1. מוצאים את הפונקציה שהתוצאה שלה מחליטה בין `Correct!` ל-`Wrong`.
2. שמים עליה את הסמן, לוחצים `N` וקוראים לה `check`.
3. לוחצים פעמיים כדי להיכנס, ומשנים את שם הארגומנט ל-`input`.

## 8. מבינים את הבדיקה

אמורים לראות השוואה של האורך ל-**4**, ואז לולאה שמשווה כל תו בקלט שלכם **ועוד 1** לתו במחרוזת שמורה. לוחצים פעמיים על המחרוזת: זה `tpqi`. מורידים 1 מכל אות ויש לכם את הסיסמה. מריצים ומנסים.

**השוואה תו אחרי תו:** יש תוכנות שבודקות את `input[0]`, אחר כך את `input[1]` וכן הלאה, כל אחד בקופסה משלו. הרבה פעמים IDA מציג את האות ליד המספר (או שלוחצים `R` על המספר). אוספים לפי הסדר ויש סיסמה.

## 9. רואים את זה רץ (רק ב-VM של מעבדה)

שמים breakpoint על ההשוואה עם `F2`, בוחרים debugger ב-**Debugger > Select debugger**, לוחצים `F9`, מקלידים 4 אותיות כלשהן ורואים איך הערכים משתנים. IDA Free עושה debug רק לתוכנות x86 ו-x64 מקומיות.

## מקשים

| מקש | מה עושה |
|---|---|
| `G` | קפיצה לכתובת או לשם |
| `Esc` / `Ctrl+Enter` | אחורה / קדימה |
| `X` | Cross references |
| `N` | שינוי שם |
| `Y` | שינוי טיפוס |
| `:` / `;` | הערה / הערה שחוזרת |
| `Tab` | מעבר בין אסמבלי ל-pseudocode |

## תרגול

תשנו את התוכנה: XOR במקום להוסיף 1, קמפלו שוב ופתרו רק מהבינארי. אחר כך נסו אתגרים למתחילים ב-[crackmes.one](https://crackmes.one/), בתוך VM.

עוד אחד לנסות (ב-VM, זו תוכנה של מישהו זר): [אתגר Level 1](https://github.com/CyberVerseCommunity/CVCChallenges/tree/main/Reverse%20Engineering/Level1) של Jay Vadhaiya, שכתב גם את המאמר שבקישור למטה.

## להמשך

- [Reverse engineering a binary with IDA Free](https://infosecwriteups.com/reverse-engineering-a-binary-with-ida-free-346cab16be9f) (באנגלית)
- [IDA basic usage (Hex-Rays)](https://docs.hex-rays.com/getting-started/basic-usage)
- [קורס IDA: פלייליסט](https://www.youtube.com/playlist?list=PLt9cUwGw6CYG2kmL5n6dFgi4wKMhgLNd7)
- [OpenSecurityTraining2](https://ost2.fyi/): קורסים חינמיים.
