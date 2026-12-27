# RCE

ניצול RCE - Remote Code Execution זה בין הדברים היותר רצויים שיקרו בבדיקה. המשמעות של הניצול הזה היא הרצת קוד רשעי על גבי השרת בדרך כזו או אחרת.

סנרייו אפשרי:

העלאת קובץ לאתר שלא מוודא את התוכן של הקובץ, לא עושה ולידציה. הקובץ שהעלנו הוא קובץ PHP שכולל בו תוכן רשעי. ברגע שנגרום לשרת לגשת ולהריץ את הקובץ, נוכל לקבל בייסיקלי כל דבר שנרצה.

וקטורים נפוצים ל-RCE באפליקציות ווב:

- Command Injection
- Unsafe File Upload
- Vulnerable libraries
- Buffer Overflows
- Third-Party Components with RCE
- Remote eval()
