# Playbooks

מדריכים צעד אחר צעד. כל אחד מהם לוקח אתכם מ"הותקן" ל"אפשר להשתמש בזה במשימה אמיתית", עם מעבדה שאפשר להריץ על המחשב שלכם.

| כלי | בשביל מה | שיעור |
|---|---|---|
| **Ghidra** | קריאה והבנה של תוכנות מקומפלות (ניתוח סטטי, decompiling) | [Ghidra](tools/ghidra.md) |
| **IDA** | disassembly ו-decompile של בינאריים | [IDA](tools/ida.md) |
| **GDB** | הרצת תוכנה צעד אחר צעד ובדיקת הזיכרון והרגיסטרים (ניתוח דינמי) | [GDB](tools/gdb.md) |
| **Burp Suite** | ליירט ולשנות תעבורת web, הכלי המרכזי לבדיקות web | [Burp Suite](tools/burp-suite.md) |
| **Nmap** | גילוי hosts, פורטים פתוחים ושירותים | [Nmap](tools/nmap.md) |
| **Nuclei** | בדיקות מהירות מבוססות תבניות לבעיות מוכרות והגדרות שגויות | [Nuclei](tools/nuclei.md) |
| **Python** | אוטומציה של המשימות הקטנות שאף כלי לא עושה בשבילכם | [Python for Security](tools/python-for-security.md) |

## איפה כל כלי משתלב

| שלב | כלים |
|---|---|
| הבנת **יעד רשת** | Nmap, ואחריו Nuclei |
| הבנת **אפליקציית web** | Burp Suite (ידני), Nuclei (בעיות מוכרות), Python (אוטומציה) |
| הבנת **בינארי** | Ghidra (לקרוא אותו), GDB (להריץ אותו) |

סקירה קלה יותר של כל אלה נמצאת ב-[כלים, Python ו-AI](../knowledge/software/tools-python-ai.md). את הרעיונות שמאחורי כלי ה-reverse engineering תמצאו ב-[הנדסה לאחור ופגיעות בזיכרון](../knowledge/offensive-security/vulnerability-research/reverse-engineering-memory.md).

## כללי יסוד לכל מעבדה

- **תשתמשו רק ביעדים שלכם, או שמותר לכם במפורש לבדוק.** לתרגול זה אומר: מכונה וירטואלית (VM) או קונטיינרי Docker שלכם, אפליקציות פגיעות בכוונה (OWASP Juice Shop, ‏DVWA), ‏PortSwigger Web Security Academy, ‏`scanme.nmap.org` (שפרויקט Nmap מספק בדיוק בשביל זה), ופלטפורמות CTF ומעבדות.
- **תעבדו בסביבה שאפשר לזרוק.** VM או קונטיינר שאפשר למחוק.
- **תתעדו תוך כדי עבודה**: הפקודה המדויקת, מה ציפיתם שיקרה, ומה קרה באמת. ככה אפשר לשחזר את התוצאה.
- **תקראו לפני שמריצים.** אם אתם לא יודעים מה דגל עושה, חפשו את זה קודם (`man <tool>`, `<tool> --help`).
