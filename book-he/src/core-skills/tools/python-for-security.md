# Python for Security

Python הוא הדבק של עבודת אבטחה: משתמשים בו כדי לבצע אוטומציה של העבודות הקטנות שאף כלי לא עושה בשבילכם, לנתח את הפלט של כלים אחרים, ולבדוק רעיון במהירות. השיעור הזה נותן חמישה סקריפטים קטנים ושימושיים ואת ההרגלים שהופכים אותם לאמינים.

## 1. הכנה

```bash
python3 --version
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install requests
```

**סביבה וירטואלית** (virtual environment) שומרת על הספריות של כל פרויקט בנפרד, כך שפרויקט אחד לא יכול לשבור אחר.

## 2. הספרייה הסטנדרטית שתשתמשו בה הכי הרבה

| מודול | שימוש |
|---|---|
| `requests` (צד שלישי) | לשלוח בקשות HTTP, עם sessions, cookies ו-timeouts |
| `socket` | חיבורי רשת ברמה נמוכה |
| `argparse` | אפשרויות שורת פקודה לסקריפט שלכם |
| `json` | קריאה וכתיבה של JSON |
| `re` | ביטויים רגולריים |
| `pathlib` | עבודה עם קבצים ותיקיות |
| `concurrent.futures` | הרצת עבודה במקביל, עם הגבלה |
| `xml.etree.ElementTree` | ניתוח XML (למשל פלט של Nmap) |
| `base64` | קידוד ופענוח |
| `logging` | הודעות לוג נכונות במקום `print` |

## 3. סקריפט 1: בדיקת פורטים עם threads (רק על ה-hosts שלכם)

```python
import socket
import sys
from concurrent.futures import ThreadPoolExecutor


def is_open(host: str, port: int, timeout: float = 1.0) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(timeout)
        return sock.connect_ex((host, port)) == 0


def main(host: str, ports: list[int]) -> None:
    with ThreadPoolExecutor(max_workers=50) as pool:
        for port, open_ in pool.map(lambda p: (p, is_open(host, p)), ports):
            if open_:
                print(f"{host}:{port} open")


if __name__ == "__main__":
    main(sys.argv[1], list(range(1, 1025)))
```

על מה לשים לב: **timeout** על כל חיבור, **הגבלה על מספר ה-workers**, ובדיקת חיבור פשוטה (אותו רעיון כמו ה-connect scan של Nmap, ראו [Nmap](nmap.md)). הריצו אותו רק מול `127.0.0.1` או מול hosts שבבעלותכם.

## 4. סקריפט 2: להשוות מה שני חשבונות יכולים לקרוא

הסקריפט הזה הופך לאוטומטי את הבדיקה הידנית ממעבדת [Burp Suite](burp-suite.md): האם משתמש B מקבל `200` עבור אובייקטים ששייכים למשתמש A?

```python
import os
import requests

BASE = "http://localhost:3000"
TOKEN_A = os.environ["TOKEN_A"]   # the owner's token
TOKEN_B = os.environ["TOKEN_B"]   # a different user's token


def status(token: str, object_id: int) -> int:
    response = requests.get(
        f"{BASE}/rest/basket/{object_id}",
        headers={"Authorization": f"Bearer {token}"},
        timeout=10,
    )
    return response.status_code


for object_id in range(1, 11):
    a = status(TOKEN_A, object_id)
    b = status(TOKEN_B, object_id)
    flag = "  <-- check: B can read it" if b == 200 and a != 200 else ""
    print(f"id={object_id} A={a} B={b}{flag}")
```

על מה לשים לב: **ה-tokens מגיעים ממשתני סביבה**, אף פעם לא מהקוד. קראו את התוצאות ידנית אחר כך. סקריפט מוצא מועמדים, ואתם מאשרים אותם.

## 5. סקריפט 3: רשימת פורטים פתוחים מ-XML של Nmap

```python
import sys
import xml.etree.ElementTree as ET

root = ET.parse(sys.argv[1]).getroot()
for host in root.findall("host"):
    address = host.find("address").get("addr")
    for port in host.findall("ports/port"):
        if port.find("state").get("state") == "open":
            service = port.find("service")
            name = service.get("name") if service is not None else "?"
            print(f"{address}:{port.get('portid')}/{port.get('protocol')} {name}")
```

הריצו אותו על הקובץ `lab-scan.xml` מהשיעור על Nmap. **הערת אבטחה:** `ElementTree` מתאים לקבצים שלכם, אבל עבור XML ממקור לא מהימן השתמשו בספרייה `defusedxml`, שמגנה מפני טריקים זדוניים ב-XML.

## 6. סקריפט 4: לקרוא את התוכן של JWT (בדיקה בלבד)

```python
import base64
import json
import sys


def b64url_decode(part: str) -> bytes:
    return base64.urlsafe_b64decode(part + "=" * (-len(part) % 4))


header, payload, *_ = sys.argv[1].split(".")
print(json.dumps(json.loads(b64url_decode(header)), indent=2))
print(json.dumps(json.loads(b64url_decode(payload)), indent=2))
```

**פענוח (decoding) הוא לא אימות (verifying).** הסקריפט מראה לכם את ה-claims (מי המשתמש, תאריך התפוגה, התפקיד). הוא לא אומר שום דבר על כך שהחתימה תקפה.

## 7. סקריפט 5: לחפש בתיקייה דברים שנראים כמו secrets

```python
import re
import sys
from pathlib import Path

PATTERNS = {
    "AWS access key id": re.compile(r"AKIA[0-9A-Z]{16}"),
    "Private key header": re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
    "Hard-coded secret": re.compile(r"(?i)(?:api[_-]?key|secret|password)\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
}

for path in Path(sys.argv[1]).rglob("*"):
    if not path.is_file() or path.stat().st_size > 1_000_000:
        continue
    try:
        text = path.read_text(errors="ignore")
    except OSError:
        continue
    for name, pattern in PATTERNS.items():
        for match in pattern.finditer(text):
            print(f"{path}: {name}")
```

על מה לשים לב: הוא מדלג על קבצים גדולים, לא מדפיס את ה-secret עצמו, ויהיו בו **false positives**. עברו על התוצאות ומיינו אותן. הריצו אותו על הפרויקטים שלכם ותקנו כל דבר אמיתי. אם מתגלה secret אמיתי, **החליפו אותו (rotate)**, כי מחיקה שלו מהגרסה האחרונה לא מסירה אותו מההיסטוריה.

## 8. הרגלים שהופכים סקריפטים לאמינים

- **Timeouts בכל מקום** (`requests.get(..., timeout=10)`). סקריפט בלי timeout יכול להיתקע לנצח.
- **טפלו בשגיאות** (`try/except` סביב קריאות רשת) ואמרו מה נכשל.
- **הגבילו מקביליות וקצב**, כדי לא להעמיס על יעד.
- **השתמשו ב-`argparse`** במקום לערוך את הסקריפט לכל יעד.
- **לעולם אל תכתבו secrets בקוד.** השתמשו במשתני סביבה.
- **כתבו לוג, לא רק print**, ברגע שסקריפט גדל מעבר למספר שורות קטן.
- **שמרו על סקריפטים קטנים ובעלי מטרה אחת.** שלבו ביניהם ב-shell.
- **הוסיפו type hints ו-docstring קצר.** העצמי העתידי שלכם יודה לכם.
- **בדקו קודם על יעד מעבדה**, ושמרו הערה על מה כל סקריפט מורשה לגעת בו.
- **היזהרו עם `subprocess` ו-`eval`.** לעולם אל תעבירו קלט לא מהימן ל-shell.

## 9. תרגול

1. הוסיפו `argparse` לסקריפט 1 כך שיקבל host, טווח פורטים ו-timeout.
2. הרחיבו את סקריפט 3 כך שידפיס שורה אחת לכל host עם כל הפורטים הפתוחים שלו.
3. כתבו סקריפט שקורא רשימת כתובות URL מקובץ ומדפיס לכל אחת את קוד הסטטוס ואת ה-header `Server` (רק לאתרים שבבעלותכם או ליעדי מעבדה).
4. שלבו שני סקריפטים: הריצו Nmap, שמרו XML, נתחו אותו, ופרסמו סיכום.
5. כתבו בדיקת `pytest` לפונקציה `b64url_decode`.

## 10. להמשך הלמידה (חינמי)

- [The Python Tutorial (python.org)](https://docs.python.org/3/tutorial/): ההקדמה הרשמית.
- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com/): חינמי לקריאה אונליין, מעשי וידידותי למתחילים.
- [תיעוד Requests](https://requests.readthedocs.io/): הכול על HTTP ב-Python.
- [תיעוד המודול socket](https://docs.python.org/3/library/socket.html): ספר העזר לרשתות ברמה נמוכה.
- [Black Hat Python, מהדורה שנייה (No Starch Press)](https://nostarch.com/black-hat-python2E): ספר בתשלום שצולל לעומק של Python לאבטחה התקפית, אחרי שאתם בטוחים בבסיס.
