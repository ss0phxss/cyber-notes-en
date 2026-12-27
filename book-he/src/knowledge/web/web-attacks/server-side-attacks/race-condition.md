# Race Condition

בעיית race מתרחשת כשהתנהגות נכונה דורשת סדר ביצוע (e.g. בדיקה → פעולה), ובין שתי הפעולות האלו נכנסות בקשות מקבילות שמפריעות זו לזו.

לדוגמא: שתי בקשות העברה בו‑זמנית שמצליחות לקרוא את יתרת החשבון לפני שאחת מהן מעדכנת אותה, ואז נעשים שני חיובים (double‑spend).

זה קורה כשהשרת/DB לא אוכף אטומיות/הסדר: בדיקות שקורות לפני פעולה (TOCTOU time‑of‑check to time‑of‑use) פתוחות לניצול

![](../../../../assets/2d85020b15a3.png)

הרעיון הוא לשלוח במקביל מספר בקשות שמשנות מצב (“buy”, “transfer”, “reserve”) כדי לנסות לנצל חוסר אטומיות בשרת. אם השרת לא מטפל באטומיות/נעילות, בקשות מקבילות עלולות ליצור מצב לא רצוי (double‑spend, כפילות order וכו').

#מה זה אטומיות בכלל...

> [Burp Suite 2023.9](https://portswigger.net/burp/releases#professional) adds powerful new capabilities to [Burp](../../../../core-skills/tools/burp-suite.md) Repeater that enable you to easily send a group of parallel requests in a way that greatly reduces the impact of one of these factors, namely network jitter. Burp automatically adjusts the technique it uses to suit the HTTP version supported by the server

---

### שלבי עבודה ב-Burp:

לזהות את הבקשה המשתנה (POST/PUT) שאחראית על הפעולה הקריטית.

להבטיח שכל הבקשות כוללות את אותו מצב/פרמטרים (כולל CSRF token אם נדרש).

להשתמש ב‑Turbo Intruder (או Intruder רגיל במידת הצורך) כדי לשלוח **הרבה בקשות בו‑זמנית**.

לצפות בתגובות ולבדוק האם המצב בשרת השתנה בדרך בלתי צפויה (בדיקת DB/state לאחר התקיפה).

ניסיון חוזר עם פרמטרים/קונפיגורציות שונות עד שמוצאים התנאי שמייצר race.

---

### פירוט צעד‑אחר‑צעד (סתם היה לי משעמם אז הנה)

1) לכידת הבקשה הרלוונטית

בגלישה לסביבת ה‑lab, מבצעים את הפעולה הרגילה (למשל “buy item” / “transfer money”) תוך כדי שה‑Proxy של Burp מאופשר.

ב‑Proxy → HTTP history מוצאים את הבקשה ה-POST/PUT שמייצרת את השינוי.

בודקים האם הבקשה כוללת: session cookie, CSRF token, פרמטרים חשובים (item id, amount וכו').

2) הכנה - קביעת הקלט שיישלח

מוודאים שיש בקשה בעלת token תקף. אם יש CSRF token המוטמע בטופס צריך להבטיח אותו בבקשה ששולחים במקביל. אופציות:

הכי פשוט למעבדה: לוקחיפ את הבקשה כפי שהיא (כוללת token) ושולחים אותה במקביל (כל הבקשות ישתמשו באותו token).

אם השרת דורש token פר‑בקשה: כותבים Macro/Session rule ב‑Burp כדי להוציא token טרי לפני כל בקשה, או משתמשים ב‑Turbo Intruder כדי לייצר token בכל בקשה (אסביר מאוחר יותר)).

3) לבחור בין Intruder ל‑Turbo Intruder

**הסטנדרט Burp Intruder**: יכול לעבוד,ף בוחרים Attack type מתאים (Battering ram לשלוח אותו payload שוב ושוב). מגבלות: קצב מוגבל, קשה להשיג לחצים גבוהים מאד.

**מתקדם Turbo Intruder**: מומלץ מאוד ל‑race conditions, מתוכנת לשליחת הרבה בקשות מקבילות (מפלטפורמת PortSwigger). משתמש בסקריפט python‑like להגדיר concurrency ו‑request body מדוייקיפ.

4) שימוש ב‑Intruder (מהיר)

Right‑click על הבקשה → **Send to Intruder**.

ואז Intruder → Positions: הסירי כל “positions” מיותרים והשאירי רק את כל הבקשה כקבוע (אם את רוצה לשלוח בקשות זהות).

סוג Attack type: **Battering ram** (שולח את אותו payload בכל פעם).

ה-Payloads → מוסיפים payload יחיד (או יותר לפי צורך).

ואז Options → Threads: מגדירים מספר threads גבוה (לדוגמה 20–50), זה מעלה את מקביליות הבקשות.

ובוחרים Start attack → מצפים, צריך לשים לב ל-HTTP status/response length/differences.

> חסרון: Intruder מוגבל בגרסאות חינמיות של Burp; Turbo Intruder עובד טוב יותר.

5) שימוש ב‑Turbo Intruder (מומלץ)

מתקינים את התוסף Turbo Intruder (אם לא מותקן).

Right‑click על הבקשה → **Send to Turbo Intruder**.

ייפתח עורך סקריפט. ההרצה הטיפוסית ב‑Turbo Intruder היא להעתיק את הבקשה כ‑template ולכתוב לולאה ששולחת N בקשות במקביל

דוגמת סקריפט בסיסית:

מכוונים את מספר ההשקות (`for i in range(200)`) ואת `engine.start(...)` לפי יהקיבולת פלוס מינוס. PortSwigger ממליצים סקריפטים של Turbo להמון בקשות.

**חשוב:** אם יש CSRF token שמשתנה בכל בקשה, צריך לכתוב לוגיקה בסקריפט שממבצע GET לטופס, מפענח את ה‑token ואז שולח את ה‑POST במספר ת׳רדים מקבילים, זה מורכב יותר אבל אפשרי.

6) מה לראות כדי לזהות שהצלחנוו?

תגובות שונות: חלק מהבקשות מחזירות 200 ואחרות 500/409/other — מצביע על מצב לא עקבי.

הבדל ב-response size או body message (e.g., “success” vs “insufficient stock”).

שינויים ב-state: אחרי התקיפה נבצע שאילתה/פעולה לקריאת מצב (למשל: בודקים מלאי, balance, מספר הזמנות).

אם מצאנו שה‑balance ירד פעמיים או שמספר orders גדול מהמצופה זו הצלחה.

חיפוש בקבצי UI/History: האם נוצרו שתי הזמנות במקום אחת, או האם פריט נמכר פעמיים.

---

#טיפייםםם

**שומרים על המשכיות token/cookie**: כל הבקשות שנרצה שיהיו זהות חייבות לכלול את אותו cookie/session.

**מתחילים ברמות נמוכות של concurrency** ומגבירים בהדרגה.

**תיעוד**: שומרים תגובות של Intruder/Turbo כדי להשוות.

**משתמשים בלוג/DB**: חלק מהאפליקצייות מזהות exploit ומציגות סימנים.

**בודקים encoding**: לודא שה‑body זהה (Content‑Length וכו'), Turbo Intruder ישלח בדיוק מה שנבקש.
