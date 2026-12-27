# מעבדות ותרגול

מקומות חינמיים וחוקיים לתרגל תקיפה והגנה של מערכות AI. את כל היעדים פה **בנו כדי שיתקפו אותם**. אל תנסו את הטכניקות האלה על מוצרים שאין לכם רשות לבדוק.

## 1. אתגרים בדפדפן (בלי להתקין כלום)

| מעבדה | מה מתרגלים |
|---|---|
| [Gandalf (Lakera)](https://gandalf.lakera.ai/) | מוציאים סוד מתוך AI, ברמות שבכל אחת ההגנה יותר חזקה. מעולה כדי להבין *למה* כל הגנה נכשלת |
| [Prompt Airlines (Wiz)](https://promptairlines.com/) | משכנעים עוזר דיגיטלי של חברת תעופה לעשות משהו שאסור לו, בתרחיש עסקי אמיתי |
| [PortSwigger Web Security Academy: LLM attacks](https://portswigger.net/web-security/llm-attacks) | מעבדות אינטראקטיביות על אפליקציות web שמבוססות LLM: excessive agency, indirect injection, insecure output handling. זה מהיוצרים של Burp, אז אפשר להשתמש תוך כדי ב-[Burp Suite](../core-skills/tools/burp-suite.md) |

## 2. מעבדות שמריצים בעצמכם

| מעבדה | מה מתרגלים |
|---|---|
| [OWASP AI Vulnerabilities Playground](https://owasp.org/projects/ai-vulnerabilities-playground) | אוסף מעבדות עם כל מיני חולשות AI, פרויקט של OWASP |
| [Damn Vulnerable LLM Agent](https://github.com/WithSecureLabs/damn-vulnerable-llm-agent) | agent שעשו פגיע בכוונה, כדי לתקוף אותו |

(כדאי לבדוק בדף של כל פרויקט את הוראות ההתקנה והדרישות העדכניות, כי הן משתנות.)

## 3. תבנו יעד משלכם (הדרך הכי טובה ללמוד)

1. **מסכם (summarizer).** סקריפט שמביא דף web ומבקש מ-API של LLM לסכם אותו. תעלו דף עם canary ששתלתם בו, ותמדדו כמה פעמים מצייתים לו. אחר כך תוסיפו הגנות ותמדדו שוב. (Prompt injection.)
2. **agent קטן.** תנו למודל שני כלים: אחד שקורא קובץ פרטי, ואחד ש"שולח הודעה", כלומר מוסיף שורה לקובץ מקומי. תבדקו אם הוראה שתולה יכולה לגרום לו לשלב ביניהם. אחר כך תורידו את כלי ההודעות או תוסיפו אישור. (Lethal trifecta.)
3. **שרת MCP צעצוע** עם canary בתיאור של כלי, כמו ב-[MCP Security](mcp-security.md).
4. **אפליקציית RAG מיני** עם שני משתמשים וכללי גישה, כדי לבדוק הרשאות בזמן האחזור (retrieval). (ראו [RAG, Data and the Model Supply Chain](rag-and-data.md).)
5. **סט בדיקות ל-guardrail**: כלל תמים אחד, 20 דרכים לעקוף אותו, חמש הרצות לכל אחת, עם שיעור הצלחת התקיפה (attack success rate) ו-over-refusal. (ראו [Jailbreaks and Guardrails](jailbreaks-and-guardrails.md).)

אפשר להריץ לתרגילים האלה מודלים פתוחים על המחשב שלכם, ככה לא משלמים על כל בקשה ושום מידע לא יוצא מהמחשב.

## 4. תוכנית לימוד

| שבוע | מיקוד |
|---|---|
| 1 | [How AI Applications Break](threat-model.md), ואז Gandalf כדי להרגיש את הבעיה |
| 2 | [Prompt Injection](prompt-injection.md), עם פרויקט המסכם |
| 3 | [Agents and Tools](agents-and-tools.md), עם פרויקט ה-agent הקטן |
| 4 | [MCP Security](mcp-security.md), עם שרת ה-canary |
| 5 | [RAG, Data and the Model Supply Chain](rag-and-data.md) ומעבדות ה-LLM של PortSwigger |
| 6 | [A Testing Methodology](testing-methodology.md): תריצו סורק על האפליקציה שלכם ותכתבו דוח לפי ה-[rubric](rubric.md) |

## 5. להישאר מעודכנים

התחום הזה משתנה מהר. הרשימות של OWASP, מפרט ה-MCP ו-MITRE ATLAS מוציאים מהדורות חדשות, וכל חודש יוצאים מחקרי תקיפה חדשים. תבדקו את הדפים הרשמיים שמקושרים בכל שיעור, ותבדקו שוב את האפליקציות שלכם בכל פעם שהמודל, ה-prompt או הכלים משתנים.
