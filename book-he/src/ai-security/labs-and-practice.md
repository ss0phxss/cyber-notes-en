# מעבדות ותרגול

מקומות חינמיים וחוקיים לתרגל תקיפה והגנה של מערכות AI. כל היעדים שלהלן **נבנו כדי שיתקפו אותם**. אל תנסו את הטכניקות האלה על מוצרים שאין לכם הרשאה לבדוק.

## 1. אתגרים בדפדפן (בלי התקנה)

| מעבדה | מה מתרגלים |
|---|---|
| [Gandalf (Lakera)](https://gandalf.lakera.ai/) | חילוץ סוד מתוך AI, ברמות שמוסיפות בכל פעם הגנה חזקה יותר. מצוין כדי להבין *למה* כל הגנה נכשלת |
| [Prompt Airlines (Wiz)](https://promptairlines.com/) | שכנוע של עוזר דיגיטלי של חברת תעופה לעשות משהו שאסור לו, בתרחיש עסקי ריאלי |
| [PortSwigger Web Security Academy: LLM attacks](https://portswigger.net/web-security/llm-attacks) | מעבדות אינטראקטיביות על אפליקציות web שמבוססות LLM: excessive agency, indirect injection, insecure output handling. מהיוצרים של Burp, כך שאפשר להשתמש במקביל ב-[Burp Suite](../core-skills/tools/burp-suite.md) |

## 2. מעבדות להרצה עצמית

| מעבדה | מה מתרגלים |
|---|---|
| [OWASP AI Vulnerabilities Playground](https://owasp.org/projects/ai-vulnerabilities-playground) | אוסף מעבדות שמכסות מגוון חולשות AI, מפרויקט של OWASP |
| [Damn Vulnerable LLM Agent](https://github.com/WithSecureLabs/damn-vulnerable-llm-agent) | agent פגיע בכוונה, שאפשר לתקוף |

(כדאי לבדוק בדף של כל פרויקט את הוראות ההתקנה והדרישות העדכניות, כי הן משתנות.)

## 3. בנו יעד משלכם (הדרך הטובה ביותר ללמוד)

1. **מסכם (summarizer).** סקריפט שמביא דף web ומבקש מ-API של LLM לסכם אותו. העלו דף עם canary שהושתל בו, ומדדו באיזו תדירות מצייתים לו. אחר כך הוסיפו הגנות ומדדו שוב. (Prompt injection.)
2. **agent קטן.** תנו למודל שני כלים: אחד שקורא קובץ פרטי, ואחד ש"שולח הודעה" על ידי הוספת שורה לקובץ מקומי. בדקו אם הוראה מושתלת יכולה לגרום לו לשלב ביניהם. אחר כך הסירו את כלי ההודעות או הוסיפו אישור. (Lethal trifecta.)
3. **שרת MCP לצעצוע** עם canary בתיאור של כלי, כמו ב-[MCP Security](mcp-security.md).
4. **אפליקציית RAG מיני** עם שני משתמשים וכללי גישה, כדי לבדוק הרשאות בזמן האחזור (retrieval). (ראו [RAG, Data and the Model Supply Chain](rag-and-data.md).)
5. **סט בדיקות ל-guardrail**: כלל תמים אחד, 20 דרכים לעקוף אותו, חמש הרצות של כל אחת, עם שיעור הצלחת התקיפה (attack success rate) ו-over-refusal. (ראו [Jailbreaks and Guardrails](jailbreaks-and-guardrails.md).)

אפשר להריץ מודלים פתוחים מקומית לצורך התרגילים האלה, כך שאין עלות לכל בקשה ואף מידע לא יוצא מהמחשב שלכם.

## 4. תוכנית לימוד

| שבוע | מיקוד |
|---|---|
| 1 | [How AI Applications Break](threat-model.md), ואז Gandalf כדי להרגיש את הבעיה |
| 2 | [Prompt Injection](prompt-injection.md), עם פרויקט המסכם |
| 3 | [Agents and Tools](agents-and-tools.md), עם פרויקט ה-agent הקטן |
| 4 | [MCP Security](mcp-security.md), עם שרת ה-canary |
| 5 | [RAG, Data and the Model Supply Chain](rag-and-data.md) ומעבדות ה-LLM של PortSwigger |
| 6 | [A Testing Methodology](testing-methodology.md): הריצו סורק על האפליקציה שלכם וכתבו דוח לפי ה-[rubric](rubric.md) |

## 5. להישאר מעודכנים

התחום הזה משתנה במהירות. הרשימות של OWASP, מפרט ה-MCP ו-MITRE ATLAS מפרסמים מהדורות חדשות, ומחקרי תקיפה חדשים מופיעים מדי חודש. בדקו את הדפים הרשמיים שמקושרים בכל שיעור, ובצעו בדיקות חוזרות לאפליקציות שלכם בכל פעם שהמודל, ה-prompt או הכלים משתנים.
