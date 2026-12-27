# Notes: g9-secure-web-source-analysis

- secure-inputandoutput: many "example" lines (context-aware, URL encoding, attribute, JS secure/insecure, CSS) have no code in the source (blocks lost in export); kept the label, added the "source ends here" comment.
- secure-inputandoutput (Canonicalization): "אות Hebr." translated as "A Hebrew letter with niqqud"; kept as written.
- secure-inputandoutput (CSS): said `javascript:` in url() is a problem; CSS `expression` noted as old IE. Translated as written (javascript: URLs in CSS are mostly not exploitable in modern browsers).
- secure-inputandoutput (JS encoding): "הצפנה/הטמעה" (lit. encryption/embedding) used for encoding; translated as "Encoding/embedding".
- source-code-analysis/index: layers are numbered 1,2,3,4,6 (no 5); kept as in the source. Typos "Tetsing" fixed. "SAST/DAST ... code" kept as written. Two empty "example" spots marked with comments.
- source-code-analysis/index: "Error handling" bullet lacks bold in source; kept unbolded.
- api/index: GraphQL "allows pulling SQL queries" is technically doubtful (GraphQL is not SQL); translated faithfully.
- api/index: "SOAP ... allows precision", "JSON RPC / XML RPC" kept as written. REST example missing in source (comment added). "Uri Buri" and Acre kept as English transliteration.
- api/api-and-ajax: "בית הנייר" translated as "La Casa de Papel" with Hebrew name in parentheses; AJAX example calls it a "movie" site then "series" - kept.
- environment: final sentence ends with colon and no content (crash output image lost); comment added. "אכלת אותה" rendered as "you're toast".
- related-terms: "גניבת טיקטים" likely means "tokens" (or "tickets"); translated literally as "tickets" - flagged for author.
- related-terms: "C# ... נפוצה בפיצוח עבור ארגונים" ("common in cracking/exploitation for organizations") translated as "common in exploitation targeting organizations"; probably meant "development for organizations" - doubtful.
- related-terms: "JAVASCRIPT ... Used in code injection" kept as written. "Just kidding" for "סתם" after the disaster line.
- json: "Matrices/lists" is her word for arrays; kept. Empty sections (response example, JavaScript, Python code) have placeholder comments.
- http-methods: first code image is missing from source text; image kept with alt text.
