# Kerberos מול NTLM

## בקצרה

NTLM שואל כל שרת בנפרד "מי אתה?", ו-Kerberos נותן כרטיס שמוכיח את זה. בגלל ההבדל הזה, ב-NTLM התוקף מעביר (relay) את האימות הלאה, וב-Kerberos הוא מחפש כרטיסים לגנוב או לזייף.

שני הפרוטוקולים הם הבסיס של אימות ב-Active Directory, ורוב מתקפות ה-AD מנצלות אחד מהם. כשמבינים את ההבדל, מבינים למה כל מתקפה עובדת, ולא רק איך מריצים אותה.

## מה ההבדל?

- **טכני:** NTLM זה פרוטוקול challenge-response. השרת שולח אתגר, הלקוח עונה עם תשובה שמבוססת על ה-hash של הסיסמה, והשרת מאמת אותה מול ה-DC. Kerberos עובד עם כרטיסים וצד שלישי שסומכים עליו (ה-KDC שב-DC): הלקוח מקבל TGT, איתו מקבל service ticket לכל שירות, ומציג אותו לשירות.
- **פשוט:** NTLM זה כמו להראות תעודה ולהמתין שהשומר יתקשר לבדוק. Kerberos זה כרטיס כניסה חתום שמראים בדלת.

## איך זרימת Kerberos עובדת?

1. **AS-REQ / AS-REP:** הלקוח מוכיח זהות ל-KDC ומקבל TGT, מוצפן במפתח של `krbtgt`.
2. **TGS-REQ / TGS-REP:** הלקוח מציג את ה-TGT ומבקש כרטיס לשירות מסוים (לפי SPN), ומקבל service ticket, מוצפן במפתח של חשבון השירות.
3. **AP-REQ:** הלקוח מציג את הכרטיס לשירות, והשירות מאמת אותו בלי לפנות ל-DC.

## איך זרימת NTLM עובדת?

הלקוח מבקש גישה, השרת שולח challenge, הלקוח עונה עם response שמחושב מה-NT hash, והשרת מעביר ל-DC לאימות (pass-through).

## שאלות נפוצות

- **מי מאמת את מי?** ב-NTLM רק השרת מאמת את הלקוח (אין mutual authentication). ב-Kerberos יש אפשרות ל-mutual authentication.
- **מתי המערכת משתמשת ב-NTLM?** כשאין Kerberos: גישה לפי כתובת IP במקום שם, אין SPN, ה-DC לא נגיש, חשבונות מקומיים, או מחשב שאינו מחובר לדומיין.
- **איזה מהם בטוח יותר?** Kerberos, אבל אי אפשר להגיד "בטוח" בלי הקשר: לכל אחד יש מתקפות מוכרות.

## מתקפות לפי פרוטוקול

### NTLM

1. **Pass-the-Hash:** ה-NT hash מספיק לאימות, בלי הסיסמה.
2. **NTLM relay:** תוקף מעביר את האימות של קורבן לשרת אחר (`ntlmrelayx`) ומתחבר ל-SMB או ל-LDAP בשם הקורבן.
3. **Poisoning:** [Responder](../tools/responder.md) ב-LLMNR/NBT-NS מושך אימותים, ואז cracking אופליין של NetNTLMv2.
4. **Coercion:** PetitPotam, PrinterBug ושיטות אחרות מאלצות מכונה להתאמת מול התוקף, ואז relay.

### Kerberos

1. **Kerberoasting:** כל משתמש בדומיין יכול לבקש service ticket לחשבון עם SPN, ולשבור את הסיסמה שלו אופליין.
2. **AS-REP roasting:** חשבונות בלי pre-authentication חושפים נתון לשבירה אופליין.
3. **Golden ticket:** עם ה-hash של `krbtgt` אפשר לזייף TGT לכל משתמש.
4. **Silver ticket:** עם ה-hash של חשבון שירות אפשר לזייף service ticket רק לאותו שירות.
5. **Pass-the-Ticket / Overpass-the-Hash:** שימוש בכרטיס גנוב, או הפיכת hash לכרטיס.
6. **Delegation abuse:** unconstrained, constrained ו-RBCD.

## פרטים שחשוב להכיר

- **למה relay עובד בקלות ב-NTLM ולא ב-Kerberos?** ב-NTLM התשובה לא קשורה ליעד מסוים, אלא אם יש signing או channel binding. כרטיס Kerberos מוצפן לשירות ספציפי.
- **הגנות ל-NTLM:** SMB signing, LDAP signing ו-channel binding, EPA, ביטול LLMNR/NBT-NS, צמצום או ביטול NTLM, ו-Protected Users.
- **הגנות ל-Kerberos:** סיסמאות חזקות או gMSA לחשבונות שירות, הצפנת AES במקום RC4, שינוי תקופתי של סיסמת `krbtgt` (פעמיים), הקשחת delegation וניטור בקשות TGS חריגות (למשל אירוע 4769 עם הצפנת RC4 ו-SPN חריג).
- **פרט מדויק:** מפתח RC4 ב-Kerberos שווה ל-NT hash, ולכן Overpass-the-Hash עובד.
- **סנכרון זמן:** Kerberos דורש סטייה קטנה (ברירת מחדל: 5 דקות).
- **פורט:** Kerberos על 88.

## לעומק: המפתחות והכרטיסים

- **`krbtgt`** זה חשבון מובנה ומושבת. כל התפקיד שלו הוא להשאיל את המפתח שלו ל-KDC, שמצפין וחותם איתו כל TGT. לכל דומיין יש אחד משלו, וה-hash שלו שמור ב-`NTDS.dit` בכל domain controller.
- **TGT מכיל** את הזהות והקבוצות שלך (ה-PAC), תוקף ו-session key. אף פעם לא את הסיסמה.
- **ה-session key** אקראי, וה-KDC יוצר אותו בהתחברות. עותק אחד נכנס לתוך ה-TGT (נעול עם `krbtgt`), ואחד מגיע אלייך (נעול עם המפתח שלך).
- **Golden מול silver:** ההבדל הוא לא זמן אלא **איזה מפתח נגנב**. `krbtgt` נותן TGT מזויף ואת כל הדומיין. מפתח של חשבון שירות או מחשב נותן כרטיס שירות מזויף לשירות הזה בלבד, וה-KDC לא רואה אותו, אז ה-DC לא רושם כלום.

| שירות ב-SPN | מה כרטיס אליו פותח |
|---|---|
| `CIFS` | שיתופי קבצים |
| `HOST` | משימות מתוזמנות וניהול כללי |
| `HTTP` | PowerShell remoting, אפליקציות ווב עם Kerberos |
| `LDAP` (על DC) | גישה לדירקטורי, כולל DCSync |
| `MSSQLSvc` | מסד הנתונים |

**LDAP** לא מתחרה ב-Kerberos או ב-NTLM: זו הדרך לקרוא ולכתוב לדירקטורי. מזדהים אליו עם אחד מהם (או simple bind בטקסט גלוי, שחייבים איתו TLS).

## LSASS

`lsass.exe` בודק התחברויות ושומר סודות בזיכרון בשביל single sign-on, ולכן עם local admin תוקף מנסה להעתיק את הזיכרון שלו. [Mimikatz](../tools/mimikatz.md) ‏(של Benjamin Delpy) הוא הכלי המוכר ביותר, אבל גם רכיבים חתומים של Windows ו-Sysinternals יכולים ליצור dump ‏("living off the land"). **הגנה וזיהוי:** Credential Guard, ‏LSA protection ‏(PPL), והתרעה על כל תהליך שפותח את LSASS.

## לסיכום

- NTLM מאמת בכל פעם מחדש, ולכן אפשר להעביר אותו. Kerberos מאמת פעם אחת ונותן כרטיסים, ולכן מחפשים אותם.
- ב-NTLM גונבים את האימות, וב-Kerberos מזייפים את הכרטיס.
