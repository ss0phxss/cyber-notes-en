# WEB ATTACKS

**מה זה מתקפות ווב?**
מתקפות ווב הן ניסיונות לנצל חולשות באתר או באפליקציה שמריצים בדפדפן או בשרת. המטרה יכולה להיות גניבת מידע, קבלת שליטה, פגיעה בזמינות, או קבלת גישה לרשת פנימית.

---

#### מתקפות WEB:

| Client‑Side מתקפות | Server‑Side מתקפות |
|---|---|
| XSS (Cross‑Site Scripting) | SQL Injection |
| CSRF (Cross‑Site Request Forgery) | Remote Code Execution (RCE) |
| Clickjacking | Path Traversal |
| Malicious file downloads | Broken Authentication / Broken Access Control |
| DOM Manipulation | Server‑Side Request Forgery (SSRF) |
| Drive‑by downloads | Command Injection |
| Man‑in‑the‑Browser (MitB) | Unrestricted File Upload |
| Supply‑chain/script injection | XML External Entity (XXE) |

#### מתקפות LLM:

- Prompt injection
- Data poisoning
- Model stealing / Extraction
- Jailbreaking
- Leakage of sensitive data from training set
- Abuse of tool‑execution integrations

#### מתקפות Cloud:

- Misconfiguration
- Account takeover / Credential compromise
- Privilege escalation
- Lateral movement
- Resource hijacking / Cryptojacking
- Data exfiltration
- Supply‑chain compromise
- Insecure APIs / Broken authentication
- Server‑side misconfig leading to public exposure (DB/Storage exposed)
- Side‑channel attacks

---

### מתקפות Client‑Side

**איפה?** בדפדפן של המשתמש או במכשיר הלקוח.

**איך?** באמצעות קוד זדוני שמגיע מהאתר (JavaScript, תכנים מוטמעים), קישורים פישינג, או סקריפטים חיצוניים.

**דוגמאות:** XSS (Cross‑Site Scripting), CSRF (Cross‑Site Request Forgery), קבצים זדוניים, מניפולציית DOM.

**סיכון עיקרי:** חשיפת סשנים, פרטי משתמשים, הרצת קוד לא רצוי בצד הלקוח.

### מתקפות Server‑Side

**איפה?** בתשתית ובקוד שמריצים על השרת (API, DB, שירותים פנימיים).

**איך?** ניצול תיקונים חסרים, קוד פגיע, שאילתות לא מטוהרות, תצורת שרת גרועה.

**דוגמאות :** SQL Injection, Remote Code Execution, Path Traversal, Broken Authentication.

**סיכון עיקרי:** גישה לנתונים רגישים, שליטה על השרת, פגיעה במשתמשים רבים.

---

## מתקפות על מודלי שפה LLM - מה לדעת בקצרה

טכניקות נפוצות: Prompt injection (הזרקת הוראות זדוניות בתוך קלט), data poisoning (הזנת נתונים רעילים לשלב האימון), ו-model stealing (ניסיון לשחזר את המודל או את המידע שבו).

**השלכות:** דליפת מידע רגיש, ביצוע פעולות לא רצויות דרך המודל, שיבוש אמינות תוצאות.

**מנגנוני הגנה בסיסיים:** סינון קלט/פלט, בקרת גישה ל-API, ניתוק יכולות ביצוע (sandboxing), ניטור ובדיקה של נתוני אימון.

---

## גם ענן חשוב בהקשר הזה

**מרוכזות סיכונים:** שירותים מרוכזים בענן מחזיקים כמויות גדולות של נתונים וגישה ליכולות מחשוב, פגיעה יכולה להשפיע על הרבה משתמשים בו זמנית.

**יתרונות להגנה:** עדכונים אוטומטיים, כלי ניתוח וניטור, אפשרויות ל-IAM מתקדמות, סגמנטציה של רשתות ויכולת התאוששות מהירה.

**חולשות ייחודיות:** תצורות שגוייה (misconfiguration), חשבונות שירות עם הרשאות יתר, חשיפה של מפתחות API או סודיים.

**מה לבדוק בענן:** בקרת זהויות והרשאות, ניהול סודות, רישום וניטור, מדיניות גישה מבוססת צורך‑לדעת.

---

## סיכום קצר — נקודות מעשיות

- הגנה יעילה צריכה להתמודד גם עם האיום בצד הלקוח וגם עם זה שבשרת.
- מודלי שפה מוסיפים שכבת סיכון חדשה — יש לטפל בקלט ובגישה למודל.
- ענן נותן כלים חזקים אך גם דורש משמעת בתצורה ובניהול הרשאות.
- התחלה טובה: עדכונים שוטפים, סינון קלט, חומת יישומים (WAF), רישום אירועים וניהול הרשאות קפדני.
