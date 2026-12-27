# g8-web-serverside notes

- index: bullets were separate bold headings in source; kept as bold name + description. Dropped empty `####` spacers.
- rate-limit-bypass: trailing empty "###" heading dropped.
- 403-bypass: ends with a question ("what's the difference between 401 and 403?") and no answer; kept it, added invisible comment. Two GitHub link cards reduced to plain link text (dropped "Logo" image).
- broken-authentication: "Basic sends credentials encrypted in base64" - source says encrypted; base64 is encoding, not encryption. Translated faithfully.
- broken-authentication (mTLS prevention): source "ניתוק תעודות מוצפנות בזמן גניבה" (garbled, literally "disconnecting encrypted certificates at time of theft"); translated as "revoking certificates when they're stolen".
- broken-authentication: "NIST" listed alone in password prevention; kept as is. "Authentication Logic: how it works: achieving enumeration..." kept literal.
- pkce: source tables were flattened into plain text; rebuilt as two Markdown tables (6-step flow; with/without PKCE).
- unauthorized-access: source calls robots.txt a "directory (folder)"; it is a file. Translated faithfully. Fixed typo `robots.tst` to `robots.txt` in the checklist.
- ssrf: example uses the Petah Tikva municipality site; kept. `0127000000001` as an alternative form of 127.0.0.1 looks wrong (not a valid octal/other representation); kept as written. "addresses in the segment" kept literal (probably "in the same network segment").
- file-upload: `echo -e '\xFF\xD8\xFF' >> shell.php` appends magic bytes to the END of the file, while the text says "editing the first bytes"; kept as written. "Content Hijacking" section is vague; translated as written. Typo "דבאופסים" read as DevOps.
- xxe: two spots where an example/payload is missing in source ("the query looks like this:" and "During the exploit,"); kept sentences, added invisible comments. The explanation refers to a `<!DOCTYPE>` with entity `sophia` that never appears in the page.
- xxe: "מדרדרת קלט משתמש" (typo) read as "inserts user input".
- race-condition: "#מה זה אטומיות בכלל..." heading has no text under it; kept with comment, made `###`. "#טיפייםםם" became `### Tips`. Turbo Intruder "basic example script" missing; comment added. Source addresses the reader in feminine ("remove...") - rendered neutrally. "I was just bored so here you go" kept.
- race-condition: Intruder step says "Battering ram" and 20-50 threads; Turbo Intruder note "from the PortSwigger platform" kept as written.
- open-redirect: three payload examples missing (includes-domain, starts-with-domain, extra-slash); added invisible comments. Kept "taadaam" asides.
- sqli-bypassing-waf: "אי-נורמליזציה" translated as "Non-normalization".
