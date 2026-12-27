# איך נשארים ברשת (Persistence)

**Persistence** זה לחזור פנימה אחרי אתחול, התנתקות או החלפת סיסמה.

| איפה | טכניקות |
|---|---|
| **Windows** | מפתחות Run, משימות מתוזמנות, שירותים חדשים, תיקיית startup, ‏WMI event subscriptions, ‏DLL hijacking |
| **Linux** | cron, ‏systemd units, ‏`authorized_keys`, קבצי אתחול של shell |
| **Domain** | חשבונות חדשים או ששונו, חברות בקבוצות, [Golden Ticket](../domain/kerberos-vs-ntlm.md) |
| **ענן ו-SaaS** | מפתחות גישה נוספים, roles חדשים, אישור לאפליקציה, מפתח [Golden SAML](../web/web-attacks/server-side-attacks/broken-authentication/sso-oauth-oidc-saml.md) |
| **שרת ווב** | web shell בתיקיית העלאות |

**Command and control ‏(C2)** זו הדרך לדבר עם האחיזה: בדרך כלל המחשב מתקשר **החוצה** אליכם, לרוב ב-HTTPS, בפרקי זמן.

## איך המגינים מוצאים את זה

מחפשים מה **נוסף**. במחשב מעבדה משלכם:

```powershell
reg query HKCU\Software\Microsoft\Windows\CurrentVersion\Run
schtasks /query /fo LIST /v
```

```bash
crontab -l
systemctl list-unit-files --state=enabled
cat ~/.ssh/authorized_keys
```

עוקבים גם אחרי חשבונות חדשים, שירותים חדשים וחיבורים יוצאים קבועים.

## כללים במשימה

משתמשים ב-persistence רק אם הלקוח הסכים, מתעדים כל שינוי, ו**מסירים הכל** בסוף.
