# Python

```
# Simple demonstration of string operations

def main():
    s = "Hello, Sophia!"
    print("Original:", s)
    print("Upper:", s.upper())
    print("Split words:", s.split())
    print("Length:", len(s))
    print("Formatted:", f"{s} - length {len(s)}")

if __name__ == "__main__":
    main()
```

יש כאן עבודה עם מחרוזות.

בעצם כאן כל פעם מודפס אותו המשתנה טקסט, אבל בתצורה אחרת, הכל באמצעות פונקציות מובנות בפייטון.

```
# Simple Person class with methods

from datetime import date

class Person:
    def __init__(self, first_name: str, last_name: str, birth_year: int):
        self.first_name = first_name
        self.last_name = last_name
        self.birth_year = birth_year

    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"

    def age(self) -> int:
        return date.today().year - self.birth_year

def main():
    p = Person("Sophia", "S.", 1995)
    print("Full name:", p.full_name())
    print("Age (approx):", p.age())

if __name__ == "__main__":
    main()
```

כאן הדגש הוא על המחלקות.

בעצם כאן אנחנו יוצרים מחלקה, מאחסנים נתוניים ואז עובדים עם אותם הנתונים. מחלקה זו תבנית לייצירת אובייקטים, מבקרה הזה Person עם שדות - `first_name`, `last_name`, ו-`birth_year.`

ה-full\_name() זו שיטה שמחזירה את השם המלא של כל משתמש שנוסף למחלקה. כנל age שמחשב עת הגיל. בסקרייפט אחננו יצרנו אובייקט ואז הדפסנו את השם ואת הגיל שלו.

ה-`str` כאן הוא type hint.
המשמעות של `def full_name(self) -> str:` היא: *הפונקציה תחזיר מחרוזת (*`str`*)*.

שולחים פינג כל 120 שניות ומדווחים עם הזמן המדויק ואם עבד או נכשל.

הסקריפט בודק platform.system() אם מערכת הפעלה היא וינדוס או לינוקס כדי לדעת איזה ארגומנטים להשתמש בהם.

אחרי זה מריץ את פקודת הפינג באמצעות subprocess.run, אם ה-es.returncode == 0 אז הפינג הצליח. אם כן, הוא גם מדפיס את הזמן ואת הכתובת ואת הסטטוס של הפינג..

המשמעות של `def ping(host: str) -> bool:` היא: הפרמטר `host` אמור להיות מחרוזת, והפונקציה מחזירה ערך בוליאני (`True`/`False`).

הסקריפט כאן מדגים הרצת פקודה במכונה מקומית לינוקס/ויינדוס ואז מקריא את הפלט.

כאן הסקריפט בעבודה צמודה עם הספרייה requests מעניק אפשרות לשלוח בקשות HTTP.

שאלה: מה עושה הקטע הקוד

תשובה קצרה ונכונה: זה מבטיח שהפונקציה `main()` תרוץ רק כאשר הקובץ רץ כ־תוכנית עיקרית (script), ולא תרוץ אם הקובץ מוזן (import) ממודול אחר.

מה זה `__name__`?

ב‑Python, כל קובץ שמפורש הוא *מודול*. הפייתון נותן לכל מודול משתנה מיוחד בשם `__name__`.

אם מריצים את הקובץ ישירות (למשל `python myscript.py`) אז `__name__` מקבל את הערך המחרוזתי `"__main__"`.

כנל אם מישהו אחר מייבא את הקובץ ( `import myscript`) אז `__name__` יהיה השם של המודול (`"myscript"`), לא `"__main__"`.
