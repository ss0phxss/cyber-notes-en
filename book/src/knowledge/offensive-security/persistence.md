# Staying In a Network (Persistence)

**Persistence** means getting back in after a reboot, a logout or a password change.

| Where | Techniques |
|---|---|
| **Windows** | Run keys, scheduled tasks, new services, startup folder, WMI event subscriptions, DLL hijacking |
| **Linux** | cron, systemd units, `authorized_keys`, shell startup files |
| **Domain** | New or changed accounts, group membership, [Golden Ticket](../domain/kerberos-vs-ntlm.md) |
| **Cloud and SaaS** | Extra access keys, new roles, app consent, a [Golden SAML](../web/web-attacks/server-side-attacks/broken-authentication/sso-oauth-oidc-saml.md) key |
| **Web server** | A web shell in an upload folder |

**Command and control (C2)** is how you talk to the foothold: the machine usually calls **out** to you, often over HTTPS, at intervals.

## How defenders find it

Look for what was **added**. On a lab machine of your own:

```powershell
reg query HKCU\Software\Microsoft\Windows\CurrentVersion\Run
schtasks /query /fo LIST /v
```

```bash
crontab -l
systemctl list-unit-files --state=enabled
cat ~/.ssh/authorized_keys
```

Also watch for new accounts, new services, and regular outbound connections.

## Rules in an engagement

Use persistence only if the client agreed, note every change, and **remove all of it** at the end.
