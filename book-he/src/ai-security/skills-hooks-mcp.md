# Skills, Hooks, MCP והמבנה של Claude

הדוגמה פה היא Claude Code (agent שכותב קוד). ב-agents אחרים יש את אותם רעיונות עם שמות אחרים.

## המבנה של פרויקט

```text
my-project/
├── CLAUDE.md              # instructions loaded into every session
├── .mcp.json              # MCP servers shared with the project
└── .claude/
    ├── settings.json      # permissions and hooks
    ├── skills/
    │   └── deploy/
    │       └── SKILL.md   # one skill
    └── agents/
        └── reviewer.md    # one subagent
```

יש גם תיקייה אישית `~/.claude/` שעובדת בכל הפרויקטים.

| חלק | מה זה | מתי זה פועל |
|---|---|---|
| **CLAUDE.md** | הערות קבועות על הפרויקט | תמיד ב-context |
| **Skill** | מדריך ששמרתם לסוג אחד של משימה | נטען כשהמשימה מתאימה לתיאור |
| **Hook** | פקודה שלכם שרצה לבד כשקורה משהו | בכל פעם, גם אם המודל לא רוצה |
| **MCP server** | תקע שמוסיף ל-agent כלים חדשים | כשהמודל מפעיל אחד מהכלים |
| **Subagent** | עוזר עם context משלו | כשמעבירים אליו משימה |
| **Permissions** | מה מותר להריץ בלי לשאול | נבדק לפני שכלי רץ |

## Skills

תיקייה עם `SKILL.md`: תיאור קצר, ואז ההוראות.

```markdown
---
name: deploy
description: Use when the user asks to deploy the app.
---
1. Run the tests.
2. Build the image.
3. Ask before pushing.
```

בהתחלה ה-agent רואה רק את התיאור; השאר נטען כשצריך, וככה חוסכים context.

## Hooks

קוד שרץ כשקורים אירועים כמו `PreToolUse`, ‏`PostToolUse`, ‏`UserPromptSubmit`, ‏`SessionStart` ו-`Stop`.

```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash",
        "hooks": [ { "type": "command", "command": "./check-command.sh" } ] }
    ]
  }
}
```

זה מריץ בדיקה לפני כל פקודת shell. ‏hook מסוג `PreToolUse` שיוצא עם קוד 2 חוסם את הקריאה. **Skill או CLAUDE.md זו בקשה; hook זו אכיפה.**

## MCP ‏(Model Context Protocol)

דרך אחת אחידה לחבר כלים ומידע: כותבים שרת פעם אחת ומשתמשים בו מכל agent שמדבר MCP. הוא יכול לרוץ מקומית (תהליך במחשב שלכם) או מרחוק (ב-HTTP).

```json
{
  "mcpServers": {
    "tickets": { "command": "node", "args": ["tickets-server.js"] }
  }
}
```

## איפה הסיכון

| חלק | סיכון |
|---|---|
| Hooks | מריצים פקודות אמיתיות על המחשב. repository ששכפלתם יכול להביא hooks משלו |
| MCP servers | תוכנה של צד שלישי עם הגישה שלכם; תיאורי כלים יכולים להסתיר הוראות |
| Skills ו-CLAUDE.md | טקסט שמכוון את ה-agent: תקראו לפני שאתם סומכים על repository |
| Permissions | כלל אישור רחב מדי מבטל את הבדיקה של בן אדם |

**לפני שפותחים עם agent פרויקט של מישהו שלא מכירים:** קוראים את `.claude/`, ‏`.mcp.json` ו-`CLAUDE.md`. ראו גם [MCP Security](mcp-security.md).
