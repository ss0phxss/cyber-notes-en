# OS Internals for Security

## תהליך ו-thread

**תהליך** מקבל מרחב כתובות וירטואלי משלו. ה-**Threads** שבתוכו חולקים את הקוד, הנתונים וה-heap, אבל **לכל thread יש מחסנית ואוגרים משלו**.

## User mode ו-kernel mode

זו רמת ההרשאה של המעבד: user mode זה ring 3, ‏kernel mode זה ring 0. קוד של משתמש לא יכול לגעת בחומרה או בזיכרון של הקרנל, ואם הוא קורס רק התהליך מת. קריסה בקרנל מפילה את כל המערכת.

## System calls

ככה קוד של משתמש מבקש מהקרנל לעשות משהו. המספר נכנס לאוגר, פקודה מיוחדת עוברת ל-ring 0 בנקודת כניסה קבועה, הקרנל בודק פרמטרים והרשאות, עושה ומחזיר.

## זיכרון וירטואלי

ה-**MMU** מתרגם כתובות וירטואליות לפיזיות בעזרת **page tables** שמערכת ההפעלה מנהלת. הסיבה העיקרית היא **בידוד**: תהליך לא יכול לקרוא או לדרוס זיכרון של תהליך אחר. זה גם מאפשר להעביר דפים לדיסק.

## Page faults

ה-MMU לא מצליח לתרגם (אין מיפוי, או שההרשאה לא מתאימה), אז המעבד מעביר את השליטה לקרנל.

| מצב | תוצאה |
|---|---|
| דף חוקי שעוד לא הוקצה לו זיכרון | הקרנל מקצה (**minor** fault) |
| דף חוקי שנמצא כרגע בדיסק | הקרנל טוען אותו (**major** fault, איטי) |
| גישה לא מותרת (לא ממופה, או כתיבה ל-read only) | **Segfault** |

רוב ה-page faults תקינים לגמרי. ולאבטחה: NX ו-guard pages של המחסנית עובדים דרך faults, וחלק מהאקספלויטים לקרנל עוצרים את הקרנל ב-fault חוקי כדי לנצח race.

## ASLR ו-PIE

**ASLR** מגריל איפה יושבים המחסנית, ה-heap והספריות בזמן הטעינה, ואז אקספלויט לא יודע כתובות מראש.

**PIE** זו אופציית קומפילציה שמאפשרת להזיז גם את **הקוד של התוכנה עצמה**. בלי PIE הבינארי יושב בכתובת קבועה (בדרך כלל `0x400000` בלינוקס 64 ביט) גם כש-ASLR פעיל, ואפשר להשתמש ב-gadgets שלו ל-ROP בלי שום leak.

איך עוקפים ASLR: **דליפת מידע** (כתובת אחת פחות ההיסט הידוע נותנת את הבסיס), **brute force** כשהאנטרופיה נמוכה (32 ביט, שרתים עם fork), או בינארי **בלי PIE**.

ראו גם [Memory Protection](../offensive-security/vulnerability-research/memory-exploitation/memory-protection.md).

## בדקו את עצמכם

קודם תענו בקול, ואז תפתחו.

<details><summary>1. מה ההבדל בין process ל-thread?</summary>

תהליך זה מכל עם זיכרון ומשאבים משלו; ה-threads מריצים את הקוד שבתוכו וחולקים את הזיכרון, ולכל אחד מחסנית משלו.

</details>

<details><summary>2. מה זה זיכרון וירטואלי, ולמה לכל תהליך מרחב כתובות משלו?</summary>

ה-MMU מתרגם כתובות. מרחבים נפרדים מבודדים תהליכים אחד מהשני.

</details>

<details><summary>3. User mode מול kernel mode?</summary>

רמת הרשאה של המעבד. קוד משתמש מוגבל; הקרנל יכול הכל, וקריסה שם מפילה את המערכת.

</details>

<details><summary>4. מה זה system call?</summary>

השער המבוקר מ-user mode לקרנל. EDR משגיח עליו, ו-direct syscalls מנסים לעקוף את ה-hooks ב-user mode.

</details>

<details><summary>5. מה זה process injection?</summary>

לגרום לתהליך אחר להריץ את הקוד שלכם, כדי להסתתר או להשתמש בגישה שלו.

</details>

<details><summary>6. מה זה DLL search order hijacking?</summary>

שמים DLL במקום שהתוכנה מחפשת בו לפני שהיא מגיעה לאמיתי.

</details>

<details><summary>7. Hard link מול symlink?</summary>

Hard link זה עוד שם לאותו מידע. Symlink זה קובץ קטן שמצביע על נתיב, והוא יכול להישבר.

</details>

<details><summary>8. מה זה race condition ו-TOCTOU?</summary>

התוצאה תלויה בתזמון. TOCTOU: משהו משתנה בין הבדיקה לשימוש.

</details>

<details><summary>9. מה עושים setuid ו-setgid?</summary>

התוכנה רצה עם ההרשאות של בעל הקובץ (או הקבוצה), אז באג בה יכול לתת אותן.

</details>

<details><summary>10. fork מול exec?</summary>

fork מעתיק את התהליך; exec מחליף את התוכנה ושומר על ה-PID.

</details>

<details><summary>11. מה זה handle ב-Windows?</summary>

הפניה לאובייקט של הקרנל. handle חזק לתהליך אחר נותן לקרוא, לכתוב או ליצור בו threads.

</details>

<details><summary>12. מה ב-registry חשוב ל-persistence?</summary>

מפתחות Run, שירותים ועוד מקומות שמופעלים אוטומטית.

</details>

<details><summary>13. איך מנצלים משתני סביבה?</summary>

למשל LD_PRELOAD טוען קודם את הספרייה שלכם, ותיקייה שאפשר לכתוב אליה בתחילת PATH חוטפת פקודות.

</details>

<details><summary>14. מפני מה מגנים ASLR ו-DEP?</summary>

ASLR מסתיר כתובות; DEP/NX לא נותן להריץ נתונים כקוד. שניהם נגד אקספלויטים של זיכרון.

</details>

<details><summary>15. הרשאות קבצים ב-Windows מול Linux?</summary>

בלינוקס: בעלים, קבוצה ואחרים, עם קריאה, כתיבה והרצה (ועוד ACL אם רוצים). ב-Windows: רשימות ACL על כל אובייקט.

</details>
