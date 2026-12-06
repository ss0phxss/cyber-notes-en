# Automated Recon

### איסוף עם כלים חיצוניים:

---

### WAPPALYZER

כלי שמגלה באיזה טכנולוגיות אתר אינטרנט מבוסס, לדוגמא מערכת ניהול (WordPress, Shopify...), ספריות JavaScript (React, jQuery), מערכות תשלום, שירותי אנליטיקה, שרתים ועוד. זה קיים בתור תוסף לדפדפן, וניתן גם להריץ אותו כ-CLI או דרך API לשימוש אוטומטי.

![](../../../../assets/6d17be365abe.png)

---

### GOBUSTER

כלי המאפשר סריקת directories (ספריות), subdomains וקבצים באתרי WEB.

איך הוא עובד:

יש לכלי הזה כמה מצבים שאפשר באמצעותם לסרוק אתרים.

והכלי משתמש ב-WORDLISTS, שזה קובץ טקסט שכולל בו המון מילים או שמות שהכלים שאנחננו משתמשים בהם יכולים לקחת ולהתאים לתבנית שאנחנו צריכים. ה-WORDLIST הגדול ביותר הוא rockyou שכולל בו רשימה של סיסמאות אפשריות שאפשר לנצל עם ביצוע brute force. ה-GOBUSTER משתמש ברשימות אלו בשביל למצוא תיקיות וכו׳.

תבנית הבקשה ב-GOBUSTER:

בנוסף אפשר להוסיף עוד flags שימושיים כגון:

![](../../../../assets/bc10d3f7e400.png)

חשוב לשים לב לכמה דברים שימושיים ביותר, ביניהם ה-x- שמטרתו להגדיר סיומת של קבצים שנחחפש, ו-k-, שמאפשר לנו ״לעקוף״ את השקופית הבאה, שמטרתה להודיע למשתמש שהחיבור לאתר אינו מוצפן. אם לא נגדיר את ה-k- והשקופית הזו תצוץ, הסריקה לא תביא לתוצאות!!

![](../../../../assets/007a5430a011.png)

MODES IN GOBUSTER:

DIR – מצב שמטרתו לסרוק directories (תיקיות) שיכולות להמצא על השרת ובהן נשמר מידע רלוונטי אודות האתר, התיקיות לא בהכרח אמורות להיות נגישות ללקוחחות, אלא יותר למפתח או המתחזק של האתר.

DNS – מצב שמאפשר לבצע ברוטפורס לחיפוש ה-subdomains אפשריים תחת הדומיין הראשי.

VHOST – מצב לסריקת הוסטים וירטואליים. מה זה אומר? לפעמים שרת אחד מארח עליו כמה אתרים וירטואליים וכך, על IP אחד יכולים להמצא הרבה אתרין אחחרים.

---

### WPSCAN

כלי המאפשר לבצע איסוף מידע על אתרים של wordpress (ממשק HOST לאתרים). באמצעות הכלי הזה ניתן לסרוק אתרים לפי קטגוריות מדוימות, כגון פלאגינים מיושנים, קבצים, סיסמאות חשופות, WAF.

![](../../../../assets/43cd202c5a7c.png)

**יכולות:**

1 - מזהה איזו גרסת WordPress רצה באתר.

2 - מאבחן פלאגינים ותבניות ומשווה אותם למאגר ה-CVE/פגיעויות.

3 - מבצע enumeration ומוצא שמות משתמשים, קבצי גיבוי חשופים ועוד (כולל אופציות ממוקדות כמו חיפוש פלאגינים פגיעים).

כדי לקבל גישה מלאה למאגר הפגיעויות המעודכן WPScan משתמש ב־API token — מומלץ להירשם לקבלת מפתח חינמי לשימוש אישי. בלי הטוקן היכולת למצוא פגיעויות עלולה להיות מוגבלת.

[![Logo](../../../../assets/05a7ea724b33.png)wpscan man | Linux Command LibraryLinux Command Library](https://linuxcommandlibrary.com/man/wpscan)

סריקה פשוטה:

לבצע enumeration של פלאגינים פגיעים ותבניות פגיעות:

(vp = vulnerable plugins, vt = vulnerable themes).

---

### NIKTO

כלי סריקה שמאפשר לסרוק דומיינים לגרסאות, מתודות HTTP, מיסקונפיגורציות, קבצים דיפולטיים, חולשות נפוצות ועוד..

![](../../../../assets/326fefdab23f.png)

---

### NUCLEI

[![Logo](../../../../assets/b5e52454b813.png)GitHub - projectdiscovery/nuclei: Nuclei is a fast, customizable vulnerability scanner powered by the global security community and built on a simple YAML-based DSL, enabling collaboration to tackle trending vulnerabilities on the internet. It helps you find vulnerabilities in your applications, APIs, networks, DNS, and cloud configurations.GitHub](https://github.com/projectdiscovery/nuclei)

כלי שמיועד למצוא CVEs בצורה אוטומטית. הוא עובד עם קבצי templates שכתובים ב-YAML, שמגדירים מה לבדוק, למשל אם אתר חשוף ל־SQL Injection, XSS או דליפת מידע. ֿ

ה-Switches :

![](../../../../assets/50bbc9ccd2c7.png)

---

### AMASS

כלי של OWASP שמיועד ל-**מיפוי וקטורי התקיפה**  וגילוי נכסים חיצוניים של ארגונים, בעיקר סאבדומיינים, כתובות IP, ASNs ורשומות DNS שונות. הוא אוסף מידע ממקורות OSINT רבים, מריץ בדיקות אקטיביות (DNS/ברוט-פורס) וממזג הכל למסד נתונים שמאפשר ניתוח...

הכלי הזה לא רלוונטי לסריקת ווב על אתר בודד באינטנרט הפתוח, אלא יותר בארגונים סגורים.

הכלי מאפשר -

1 - יצירת מפות גרפיות של החיבורים ושל הרשת עצמה.

2 - נכסים חשופים לרשת חיצונית.

3 - למצוא סאבדומיינים.

[![Logo](../../../../assets/b5e52454b813.png)GitHub - owasp-amass/amass: In-depth attack surface mapping and asset discoveryGitHub](https://github.com/owasp-amass/amass)

[![Logo](../../../../assets/6a635c824a09.svg)OWASP Amass - Attack Surface Management and Asset Discovery Tool | OWASP FoundationOWASP Foundation](https://owasp.org/www-project-amass/)

הפקודה הבסיסית והשימושית ביותר היא:
