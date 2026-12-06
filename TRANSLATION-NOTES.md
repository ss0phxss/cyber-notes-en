# Translation notes (pilot)

Judgment calls made while translating, so you can overrule any of them.

## Approach
- Faithful translation, keeping the author's casual voice. No content added.
- Code, payloads, commands and URLs are left exactly as in the source.
- Standard English industry terms (XSS, race condition, ARP, SOP, ...).

## Source typos / unclear spots, and what I did
| Page | Source | Decision |
|---|---|---|
| CSRF | "Same Policy Origin" | Wrote **Same-Origin Policy (SOP)**, the standard name. |
| CSRF | "What does that mean? ... we can always exploit the attack" | Kept the meaning, softened to "put to use". Worth a re-read by you. |
| Command Injection | newline written as `n\` | Wrote `\n`. |
| Command Injection | "BLIND OS Injection" ends with "for example:" and no example | Kept the sentence, left an invisible HTML comment. Add the example if you have one. |
| SQL Injection | "ננונה / נכונה" typo | Translated as "true". |
| SQL Injection | `'+OR+1=1+--'` | Kept, added "(the `+` signs are URL-encoded spaces)". |
| SQL Injection | "This is what a regular query looks like:" has nothing after it | Kept, left an invisible HTML comment. |
| Reverse Engineering | Page is an unfinished draft ("Not ready!!!") | Translated as written, marked **Draft** at the top. Headings with no body are turned into an outline. |
| Reverse Engineering | "גחמגחמ" (keyboard mash) | Rendered as "blah blah". You may want to delete it. |
| Reverse Engineering | "winbdg", "PETREE" | Wrote **WinDbg** and **PE-tree** (tool names). |

## Still to decide
- Book title and author line in `book/book.toml` are placeholders.
- Images currently point at the original GitBook/Medium URLs. Those can expire, so they should be downloaded into the repo before publishing.

## Pages left in Hebrew (to be translated by Sophia)
A safety check stopped the translator on these three pages, so they are copied over untouched from the original:
- `book/src/knowledge/offensive-security/evasions.md`
- `book/src/knowledge/offensive-security/privilege-escalation.md`
- `book/src/knowledge/networking/network-exploitations.md`

## Networking and Domain pages (translated directly)
- **Networking intro:** marked Draft ("I haven't finished, and I haven't even started either"). Typos fixed silently: OSFP -> OSPF, "דנאמי" -> Dynamic. Kept as written, but technically off: UDP is called a "wireless protocol" (it is connectionless, not wireless); SOCKS is placed at layer 5.
- **Protocols:** translated in full. The bypass/exfiltration paragraph was one run-on block in the source and stays one block.
- **Domain intro:** marked Draft, same note as above. The RID list became a table. Kept as written: "NTLM ... DC pulls the password from the AD, or from the SAM table, or alternatively." (sentence ends there), and the Kerberos service-ticket explanation. The Kerberos diagram image was downloaded separately because its alt text contains brackets.

## Images
- 198 images were downloaded into `book/src/assets/` (about 39 MB) and all links were rewritten to the local copies.
- One image could not be downloaded because the original link is dead (404): the Google thumbnail in `knowledge/networking/network-exploitations.md` (OSI packet encapsulation). It was already broken in the GitBook original. Replace it when you translate that page.

## Additions from "מאפס למאה.docx"
The Word document turned out to be an earlier, longer copy of these notes: about 88% of its paragraphs already appear in the book. Only these small gaps were added, to both editions:
- **Linux, kernel memory section:** the five questions that had no answers (SLAB/SLUB/SLOB, `COPY_FROM_USER`, IOCTL, MMAP, `TASK_STRUCT`) now have the document's answers. The SLUB sentence is cut off in the document, so it is cut off here too (invisible comment left).
- **Embedded, Modbus:** port 502, master/slave, no authentication, encryption or session management. The document's follow-on sentence about buffer overflow is cut off there as well.
- **Networking, VLAN:** why VLANs are used, and how the VLAN ID tag works.

Not added: the longer Active Directory certificate-services write-up (a safety check stopped translators on similar content, left for Sophia to add), personal reminders, bare video/room links, and the document's 134 images (none matches the book's images byte-for-byte; they may be re-saved copies of the same screenshots).

## Domain Exploitation: ESC15 (AD CS) extended section
The document's extended ESC15 section (five attack paths, impact, how it is carried out) is now in **both** editions: the Hebrew text unchanged in `book-he`, and an English translation in `book`, both placed after the "CERTIFICATE ENROLLMENT" line. Kept as in the source: the sentence that says taking over a CA is "almost impossible to detect", and the tool descriptions (Certify, Rubeus, Impacket), which are the author's wording.

## AV / EDR page
`knowledge/offensive-security/av-edr-detection.md` (English only) was written from the pasted AV/EDR notes. It keeps the foundations (AV vs. EDR, how products monitor programs) and the blue-team detection indicators. The pasted bypass techniques and code were left out on purpose, in line with the earlier safety stop on the Evasions page.
