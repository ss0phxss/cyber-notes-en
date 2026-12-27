# EMBEDDED

מערכת **Embedded Linux** היא גרסה מותאמת, מצומצמת ויעילה של לינוקס, המיועדת להרצה על מכשירים בעלי משאבים מוגבלים — זיכרון קטן, מעבדים חלשים ושטח אחסון מוגבל. מערכות כאלה נפוצות ברכיבי תקשורת, בקרים תעשייתיים, מצלמות, מכשירי IoT ועוד. למרות שהמכשירים נראים "פשוטים", לעתים הם מריצים מערכות קריטיות (למשל רכיבי SCADA) ומנהלים תפקודים קריטיים בסביבה תעשייתית. בדרך כלל במערכת Embedded יש Shell, שירותים ספציפיים וחבילת תוכנה מינימלית — ולעתים רבות גם פגיעויות אופייניות עקב קושי בעדכון גרסאות, חוסר יכולת לניהול אבטחה מלא, ונסיבות ייצור ותחזוקה לא אחידות.

![Where embedded systems are found](../../assets/embedded-systems.png)

*תמונה: SaM Solutions*

---

### SCADA

מערכות SCADA (Supervisory Control And Data Acquisition) זו משפחה של מערכות שליטה ובקרה תעשייתיות המשמשות לניטור, שליטה ואיסוף נתונים מתהליכים תעשייתיים ותשתיות קריטיות — מים, חשמל, תחבורה, מפעלים, וכדומה. מערכות SCADA מאפשרות לאסוף נתונים מהשטח, לעבדם במחשבים מרכזיים, ולהנפיק פקודות לבקרים שמבצעים פעולות פיזיות בשטח.

![SCADA system components](../../assets/scada-components.png)

*תמונה: Revere*

#### רכיבי SCADA עיקריים

**החיישנים - Field Devices (Sensors / Actuators)**
חיישנים (טמפרטורה, לחץ, זרימה) ו״מבצעים״ (שסתומים, ממסרים) שמחזירים אותות אנלוגיים או דיגיטליים, לרוב מחוברים ל-I/O modules.

**ה-I/O Modules**
מודולים אנלוגיים/דיגיטליים שמקשרים בין חיישנים ל־PLC/RTU. מספקים המרה AD/DA, פילטרינג, isolation אופטי ו־conditioning לאותות.

**מערכות PLC / RTU**

**ה-PLC (Programmable Logic Controller):** בקר תעשייתי ב-real-time, נפוץ במפעלים.

**ה-RTU (Remote Terminal Unit):** מתמקד בתקשורת מרוחקת, איסוף טלמטריה ופקודות מרוחקות, נפוץ בתשתיות (כמו אנרגיה/מים).

ה-PLC/RTU מריצים לוגיקה שנכתבת בשפות לפי - IEC 61131‑3 (Ladder Diagram, Function Block, Structured Text, Instruction List, Sequential Function Chart).

**שרת ראשי - SCADA Server / Master Station**

שרת ראשי לאיסוף ופיקוח: אוסף מידע, מפעיל scripts/alarms, מציג נתונים ל־HMI ושומר ל־historian. מנהל סשנים ו‑polling אל ה־RTU/PLC.

**HMI (Human Machine Interface)**

ממשק גרפי להצגת תהליכים, תרשימים בזמן אמת, גרפים והפעלת פקודות ידניות. מחובר לשרת ה‑SCADA.

**Historian / Database**

מאגר אופטימיזציה לאחסון נתוני תהליך (time-series), sequence-of-events, alarms ונתונים ארכיביים לניתוח היסטורי ודיווחים.

**Communication Infrastructure**

מדיות: RS‑232, RS‑485, ProfiNet, EtherNet/IP, Fiber, Cellular (3G/4G), Microwave, Satellite. טופולוגיות: bus, ring, star, mesh. לעיתים נעשה שימוש ב־SCADA over TCP/IP.

### פרוטוקולים בסקאדה

**Modbus (RTU / TCP)**

זהו פרוטוקול פשוט מאוד. הוא עובד עם "קודים לפעולות" (Function Codes) כמו קריאת מצבים (Read Coils), קריאת רישומים (Read Holding Registers) או כתיבה לרישום בודד (Write Single Register). לכל מכשיר יש כתובת משלו (slave address ב-RTU או כתובת TCP עם Unit Identifier). הנתונים מתחלקים לסוגים שונים: coils (סיביות), discrete inputs, input registers (קריאה בלבד), ו‑holding registers (קריאה/כתיבה, 16 ביט). בגרסאות הישנות אין אימות או הצפנה, ואם מתרחשת תקלה המכשיר מחזיר קוד חריג.

הפרוטוקול הנפוץ ביותר ב-SCADA הוא MODBUS. הוא עובד בתצורת MASTER-SLAVE, על פורט 502. אין בו לא אימות, לא הצפנה ולא ניהול סשנים, מה שאומר שניתן לנצל את הפרוטוקול עם MITM פשוט. בנוסף הפרוטוקול חשוף ל-BUFFER OVERFLOW, <!-- המשפט במקור נקטע כאן. -->

**DNP3 (Distributed Network Protocol 3)**

פרוטוקול מתקדם יותר. תומך באירועים בינאריים ואנלוגיים, חותמות זמן, ורצף אירועים (Sequence of Events). אפשר גם לגרסאות מאובטחות להוסיף אימות וזה מתאים יותר לסביבה event-driven.

**IEC 60870 / IEC 61850**

סטנדרטים לתקשורת חשמלית ותחנות תעשייתיות. IEC 61850 מאפשר תקשורת מהירה בין ציוד תחנה באמצעות GOOSE (Generic Object Oriented Substation Events) ומאפשר לשלוח הוראות בזמן אמת. בנוסף, הוא תומך ב‑MMS שמאפשר תקשורת על TCP/IP.

**OPC / OPC UA**

תקן שמאפשר למערכות שונות "לדבר" אחת עם השנייה. OPC UA הוא גרסה מודרנית ומאובטחת יותר, עם הצפנה ואימות, ומספק ארכיטקטורת מידע עשירה ואחסון נתונים היסטוריים.

#### תוכנות ובקרי PLC/RTU

- שפות תכנות לפי **IEC 61131‑3**: Ladder Diagram (LD), Function Block Diagram (FBD), Structured Text (ST), Instruction List (IL), Sequential Function Chart (SFC).
- הבקרים מריצים firmware סגור או RTOS כמו VxWorks, FreeRTOS, QNX או Embedded Linux.
- כוללים watchdog timers שחוזרים למצב בטוח במקרה של תקלה, וכמה שכבות הגנה לכניסות/יציאות (input/output redundancy, safety interlocks).

[![Logo](https://brilliant.org/favicon.ico)Brilliant Premium | Learn Without Limitsbrilliantorg](https://brilliant.org/subscribe/?close_path=/welcome/where-to-start/)

---

### מכשור רפואי

מוניטור חולים כמו [Contec CMS8000](https://www.contecmed.com/productinfo/613024.html) הוא מחשב embedded: הוא קורא אק"ג, חמצן ולחץ דם ויכול לשלוח אותם ברשת קווית או אלחוטית לעמדה מרכזית. בינואר 2025 ‏CISA ו-FDA הזהירו שיש ב-firmware שלו גישה מרחוק נסתרת, שיכולה לשלוח החוצה מידע על חולים. **המסקנה:** שמים מכשירים כאלה ברשת מבודדת, ועוקבים עם מי הם מדברים.

גם תוכנה רפואית היא מטרה: [AI agents שניצלו zero day באפליקציית הדמיה רפואית](https://www.cybersecurity-help.cz/blog/5701.html) (MONAI Label, ‏path traversal שהוביל ל-root).

### Telecom

גם ציוד תקשורת זה embedded. תראו [איך תקשורת סלולרית וטלפונית עובדת](../networking/telecommunications.md).
