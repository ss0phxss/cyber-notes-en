# Python for Security

Python זה הדבק של עבודת אבטחה: משתמשים בו כדי להפוך לאוטומטיות את העבודות הקטנות שאף כלי לא עושה בשבילכם, לנתח פלט של כלים אחרים, ולבדוק רעיון מהר. בשיעור הזה יש חמישה סקריפטים קטנים ושימושיים, וההרגלים שעושים אותם אמינים.

## 1. הכנה

```bash
python3 --version
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install requests
```

**סביבה וירטואלית** (virtual environment) שומרת את הספריות של כל פרויקט בנפרד, כדי שפרויקט אחד לא ישבור אחר.

## 2. מה מהספרייה הסטנדרטית תשתמשו בו הכי הרבה

| מודול | שימוש |
|---|---|
| `requests` (צד שלישי) | לשלוח בקשות HTTP, עם sessions, cookies ו-timeouts |
| `socket` | חיבורי רשת ברמה נמוכה |
| `argparse` | אפשרויות שורת פקודה לסקריפט שלכם |
| `json` | לקרוא ולכתוב JSON |
| `re` | ביטויים רגולריים |
| `pathlib` | עבודה עם קבצים ותיקיות |
| `concurrent.futures` | להריץ עבודה במקביל, עם הגבלה |
| `xml.etree.ElementTree` | לנתח XML (למשל פלט של Nmap) |
| `base64` | קידוד ופענוח |
| `logging` | הודעות לוג כמו שצריך במקום `print` |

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

שימו לב: **timeout** על כל חיבור, **הגבלה על מספר ה-workers**, ובדיקת חיבור פשוטה (אותו רעיון כמו ה-connect scan של Nmap, ראו [Nmap](nmap.md)). תריצו אותו רק על `127.0.0.1` או על hosts ששלכם.

## 4. סקריפט 2: להשוות מה שני חשבונות יכולים לקרוא

הסקריפט הזה עושה אוטומטית את הבדיקה הידנית ממעבדת [Burp Suite](burp-suite.md): משתמש B מקבל `200` על אובייקטים ששייכים למשתמש A?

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

שימו לב: **ה-tokens מגיעים ממשתני סביבה**, אף פעם לא מהקוד. אחר כך תקראו את התוצאות בעצמכם. סקריפט מוצא מועמדים, ואתם מאשרים.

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

תריצו אותו על הקובץ `lab-scan.xml` מהשיעור על Nmap. **הערת אבטחה:** `ElementTree` בסדר לקבצים שלכם, אבל ל-XML ממקור שלא סומכים עליו תשתמשו בספרייה `defusedxml`, שמגנה מטריקים זדוניים ב-XML.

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

**לפענח (decoding) זה לא לאמת (verifying).** הסקריפט מראה לכם את ה-claims (מי המשתמש, מתי זה פג, מה התפקיד). הוא לא אומר כלום על זה שהחתימה תקפה.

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

שימו לב: הוא מדלג על קבצים גדולים, לא מדפיס את ה-secret עצמו, ויהיו בו **false positives**. תעברו על התוצאות ותמיינו. תריצו אותו על הפרויקטים שלכם ותתקנו כל דבר אמיתי. אם יוצא secret אמיתי, **תחליפו אותו (rotate)**, כי למחוק אותו מהגרסה האחרונה לא מוחק אותו מההיסטוריה.

## 8. הרגלים שעושים סקריפטים אמינים

- **Timeouts בכל מקום** (`requests.get(..., timeout=10)`). סקריפט בלי timeout יכול להיתקע לנצח.
- **תטפלו בשגיאות** (`try/except` סביב קריאות רשת) ותגידו מה נכשל.
- **תגבילו מקביליות וקצב**, כדי לא להפיל יעד.
- **תשתמשו ב-`argparse`** במקום לערוך את הסקריפט לכל יעד.
- **אף פעם אל תכתבו secrets בקוד.** תשתמשו במשתני סביבה.
- **תכתבו לוג, לא רק print**, ברגע שהסקריפט גדל מעבר לכמה שורות.
- **תשמרו על סקריפטים קטנים שעושים דבר אחד.** תחברו ביניהם ב-shell.
- **תוסיפו type hints ו-docstring קצר.** אתם בעתיד תגידו תודה.
- **קודם תבדקו על יעד מעבדה**, ותרשמו במה כל סקריפט מורשה לגעת.
- **תיזהרו עם `subprocess` ו-`eval`.** אף פעם אל תעבירו קלט לא מהימן ל-shell.

## 9. תרגול

1. תוסיפו `argparse` לסקריפט 1 כדי שיקבל host, טווח פורטים ו-timeout.
2. תרחיבו את סקריפט 3 כדי שידפיס שורה אחת לכל host עם כל הפורטים הפתוחים שלו.
3. כתבו סקריפט שקורא רשימת כתובות URL מקובץ ומדפיס לכל אחת את קוד הסטטוס ואת ה-header `Server` (רק לאתרים שלכם או ליעדי מעבדה).
4. תחברו שני סקריפטים: תריצו Nmap, תשמרו XML, תנתחו אותו, ותוציאו סיכום.
5. כתבו בדיקת `pytest` לפונקציה `b64url_decode`.

## 10. להמשך הלמידה (חינמי)

- [The Python Tutorial (python.org)](https://docs.python.org/3/tutorial/): ההקדמה הרשמית.
- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com/): חינם לקריאה אונליין, מעשי ונוח למתחילים.
- [תיעוד Requests](https://requests.readthedocs.io/): הכל על HTTP ב-Python.
- [תיעוד המודול socket](https://docs.python.org/3/library/socket.html): ספר העזר לרשתות ברמה נמוכה.
- [Black Hat Python, מהדורה שנייה (No Starch Press)](https://nostarch.com/black-hat-python2E): ספר בתשלום שנכנס לעומק של Python לאבטחה התקפית, אחרי שאתם סגורים על הבסיס.
