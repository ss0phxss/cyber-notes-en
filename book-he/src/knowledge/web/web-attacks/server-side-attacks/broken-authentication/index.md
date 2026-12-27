# Broken Authentication

ה-Broken Authhentication היא קטגוריית פגיעויות שבה תהליכי אימות זהות או ניהול סשנים באפליקציה - לקויים. זה מאפשק גישה לחשבונות, לגנוב נקודות כניסה (session tokens), לעקוף MFA או לבצע התקפות wordlist/credential‑stuffing. זה קריטי כי מי שמשיג חשבון מקבל את כל ההרשאות שקשורות אליו!!!

למה זה קורה?

1 - מדיניות סיסמאות או ניהול חשבונות חלשה.

2 - חוסר הגנה מפני ניסיונות אוטומטיים כמו ברוט פורס.

3 - ניהול סשנים חלש, חשיפת ID ב-URL, מננגנון סשנים גרוע.

4 - אימות רב שלבי שלא מוגדר נכון או לא קיים.

---

מנגנוני הגנה ממתקפות שמטרגטות אימות:

אימות רב שלבי - MFA

ה-rate limiting

הגנה עם CAPTCHA

הגנות בקוקיז HttpOnly

---

## טכניקות לניצול:

### סיסמאות (Username + password)

איך עובד: המשתמש מזין שם משתמש וסיסמה; השרת בודק מול DB (hash+salt).

**ניצול Credential stuffing / password spraying** - שימוש ברשימות סיסמאות/combos שנדלפו כדי לנסות כניסות רבות.

**ניצול עם Brute‑force** - ניסיונות רבים לנחש סיסמה.

**ניצול Password reset abuse / account enumeration** - ניצול תהליך שחזור סיסמה חשוף או שמאפשר זיהוי משתמשים.

סימנים לזיהוי: עליייה בניסיונות כניסה, הודעות failed רבות מאותו IP/טווח, הודעות על שינויים/שחזור לא מזוהים.

מניעה: אימות רב‑שלבי **חובה** (MFA), rate limits, CAPTCHAs , lockouts חכמים + התראות, NIST, מניעת account enumeration (תשובות אחידות).

---

### Session cookies / session IDs

איך עובד: אחרי אימות, השרת יוצר מזהה סשן המאוחסן ב-cookie.

**ניצול Session fixation** - תוקף מכריח קורבן להשתמש ב‑session id שנמצא בשליטתו ואז מתחבר אחרי שהקורבן התחבר.

**ניצול Session hijacking / theft** - גניבת cookies (XSS, sniffing אם לא Secure/HttpOnly).

**ניצול Session replay** - שימוש חוזר ב‑session id לאחר דליפה.

סימנים: התחברויות עם session id שמזוהה ממקור חשוד, פעילות מוזרה תחת session פעיל.

מניעה: Set-Cookie Secure, HttpOnly, SameSite;
לא להעביר IDs ב‑URL; rotate session id אחרי login/privilege change;
לגרום ל‑logout/expiry; fingerprinting לחשודות (IP/device) בזהירות.

---

### Tokens (Bearer tokens, API keys)

איך עובד: השרת מנפיק טוקן שמייצג הרשאה; לקוח שולח אותו ב‑Authorization header.

**ניצול Token leakage** (לוגים, URL או repo ציבורי).

**ניצול Token replay / reuse** אם אין מנגנון קצווב /בדיקת שימוש.

**ניצול Insufficient token validation** (לא בודקים expiry/issuer/audience).

סימנים: שימושים לא רגילים מטוקן מסוים, טוקנים שנמצאו בקונטקסטים ציבוריים.

מניעה: שמירת טוקנים חסויה, שימוש ב‑refresh tokens, חתימת טוקנים ובדיקה קפדנית, הוספת binding (IP/device) בזהירות.

---

### Authentication Logic

איך עובד: השגת enumeration כתוצאה מלוגיקה שגויה של תהליך אימות.

**הודעות שגיאה שונות (Errror Message)** - מצב בו מערכת מחזירה ערך שמצביע על קיום המשתמש.

**הבדלים בזמן תגובה** - אינדיקציה לפי הזמן שלוקח למערכת לעבד אימות, לדוגמא אם משתמש לא קיים, המערכת לא תבדוק אם הסיסמה נכונה או לא, מה שיקטין את זמן העיבוד משמעותית.

**הבדלי קוד HTTP -** משתמש לא קיים מקבל על דף 404, לעומת משתמש קייים עם 200/401.

**תהליכי שחזור סיסמה/הרשמה** - טופס שחזור סיסמה מגיב אחרת על משתמש לא קיים.

סימנים: מספר כשלונות לוגין מאותו IP או מאותו טווח, דפוסי ניסיונות קבועים.

מניעה: הודעות אחידות, אחידות זמן תגובה/Dummy Hashing.

---

### JWT (JSON Web Tokens)

איך עובד: טוקן חתום (או מוצפן) שמכיל הרשאות (claims).

**ניצול Token theft / replay**.

**ניצול Misconfiguration vulnerabilities** - בדיקות שגויות של signature, שימוש באלגוריתמים לא בטוחים או אלגוריתם 'none' (בעיות קונפיג).

**ניצול Claims tampering** אם החתימה לא מאומתת.

סימנים: טוקנים שמופיעים ברשומות ציבוריות, טוקנים עם תוקף ארוך מדי.

מניעה: תמיד בודקים חתימה ו‑alg; תוקף קצוב (exp); שימוש ב‑opaque tokens אם אפשר; החלפת טוקנים (rotation) ועליית תוקף קצרה; אימות audience/issuer.

---

### Basic / Digest HTTP Authentication

איך עובד: Basic שולח credentials מוצפנים ב‑base64 (לא מאובטח אם לא TLS). ה-Digest משתמש באתגר/תגובה אבל יש בעיות משלו.

**ניצול Sniffing** ב‑HTTP (Basic חשוף ללא TLS).

**ניצול Replay / brute forcing** ב‑headers.

סימנים: כניסות חשודות דרך header, תעבורה HTTP לא מוצפנת.

מניעה: תמיד ב‑HTTPS; עדיף schemes מודרניים (tokens) ו-MFA.

---

### OAuth / OpenID Connect / SSO

איך עובד: צד שלישי (Authorization server) מאמת ומשגר token/authorization code; האפליקציה בודקת ומנפיקה session.

**ניצול Open redirect / flawed callback handling** - הפניית המשתמש ל-redirect URI זדוני לקבלת code.

**ניצול Authorization code interception / replay** אם לא מוגן PKCE.ֿ

**ניצול Token leakage** (insecure storage).

סימנים: הפניות redirect לא מוכרות, tokens שמופיעים ב‑referrers/logs.

מניעה: שימוש ב‑PKCE, אישור redirect URIs מדויקים (לא wildcards), שימוש ב‑state parameter, זמן חיים קצר ל-codes/tokens.

---

### Multi‑Factor Authentication (MFA)

איך עובד: מוסיף גורם (TOTP, SMS, push, U2F) מעבר לסיסמה.

**ניצול MFA fatigue / push bombing** - מטרידים משתמש להאשר נוספות עד שיאשר מטעות.

**ניצול SIM swap** - השתלטות על מספר טלפון לקבלת קוד SMS.

**ניצול SS7 / intercept** בעיות ברשת הסלולרית.

סימנים: בקשות MFA חוזרות, בקשות מאזורים חדשים.

מניעה: אי שימוש ב‑SMS כסולו (עדיף TOTP/U2F/push), הימנעות ממנגננון 'remember this device' רופף, הגבלת מספר ניסיונות לאימות.

---

### Client certificates (mTLS)

איך עובד: משתמש/מכשיר מציג תעודת לקוח מאושרת ב‑TLS.

**גניבת פרטיות המפתח/הסרת הגנה על קבצים**.

**הנפקת תעודות מזויפות אם CA פנימי נפגע**.

סימנים: חיבור מתעודה לא צפויה, תעודה שפג תוקפה.

מניעה: ניהול חזק של CA והנפקות, אחסון מפתחות חסוי (HSM), ניתוק תעודות מוצפנות בזמן גניבה.

---

### Passwordless

איך עובד: שליחת (magic links / email links / one‑time codes) לינק/קוד אימות לבעל הדוא״ל כדי להיכנס.
ניצול נפוץ:

- **Link leakage** (logs/referrer/email forwarding).
- **Account enumeration via passwordless flows**.
- **Replay** אם הקוד לא חד‑פעמי/לא מוגבל בזמן.

סימנים: כניסות מרובות עם אותו לינק/קוד, לינקים מופיעים בלוגים.

מניעה: חד‑פעמיות + תוקף קצר, bound to client (IP/device fingerprint) בזהירות, אי חשיפה של לינקים ב‑referrer/logs.

---

### Federated identities / Social login

איך עובד: משתמש נכנס דרך Google/Facebook וכו׳; האפליקציה סומכת על provider.
ניצול נפוץ:

- **Account takeover via compromised social account**.
- **Mis‑mapping identities**

סימנים: כניסות חדשות בחשבונות ללא היסטוריה

מניעה: verifier של provider token, מנגנון קישור חשבונות זהיר, MFA חובה.

---

### Biometric authentication

איך עובד: שימוש בטביעת אצבע/פנים כגורם אימות (בצד לקוח בדרך כלל).
ניצול נפוץ:

**ניצול Spoofing** (באמצעים פיזיים/דיוק) - תלוי בהטמעה.

**ניצול Fallback mechanisms** - אם הביומטרי נכשל יש לרוב PIN או סיסמה חלופית.

סימנים: ניסיונות רבים; שימוש ב-fallback.

מניעה: liveness checks.

---

### CAPTCHA / anti‑automation measures

איך עובד: מונעים כניסות אוטומטיות שנוצרות על‑ידי בוטים.
ניצול נפוץ:

**ניצול Bypass automation** (שירותי OCR/ML או פרוקסי של CAPTCHA solving).

**ניצול Vulnerable implementation** (אפשר לעקוף אם ה‑CAPTCHA לא מחובר לסשן).

מניעה: שימוש ב‑CAPTCHA חכם במשולב עם rate limits ו‑behavioral analysis.

---

### Application logic / custom flows

איך עובד: לוגיקה שאינה סטנדרטית לאימות (קופונים, invite links).
ניצול נפוץ:

**Guessable tokens / predictable codes**.

**Replay / reuse** אם לא חד‑פעמי.

מניעה: שימוש ב‑tokens קריפטוגרפיים אקראיים, תוקף קצוב, חד‑פעמיות, ולידציה בשרת.

---

### Device / certificate binding (Device fingerprints)

איך עובד: קישור token/session למאפיינים מכשיריים (IP, UA, device id).
ניצול נפוץ:

**נייצול Spoofing fingerprint** אם המאפיינים קלים לזיוף.

**ניצול False positives** שיחסום משתמש חוקי בשינוי רשת.

מניעה: השתמשו בשילוב מאפיינים קשים לזיוף, ואל תהפכו זאת לבלתי עבירה (כמו קפיצה בין רשתות).
