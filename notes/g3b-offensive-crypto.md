# Notes: g3b-offensive-crypto

- privilege-escalation.md: NOT written. The write was stopped by a safety check; skipped per instructions, not retried.
- process-exploitation.md, memory-exploitation/index.md, memory-protection.md, cryptography.md: marked Draft (outlines with bare question headings).
- memory-exploitation: Format String section says "for example:" and the code snippet is missing; kept the text, added an HTML comment. Also "this function defines the output type" refers to that missing snippet.
- memory-exploitation: the C snippet is kept as-is (`Void`, `gets`), including her English comment.
- memory-protection: "even the attempt to find the right address will be... right" (nxbit + ASLR) is garbled in the source; translated literally.
- memory-protection: ASLR entropy "32-bit up to 16 bits, 64-bit up to 48 bits" is technically doubtful (real values are lower, e.g. ~8-16 and ~28-30 on Linux); translated as written.
- memory-protection: terminator canary lists "form feed (0xFF)"; form feed is 0x0C (0xFF is not form feed). Kept as written.
- memory-protection: "Instead of hiding memory components" (ASLR) kept as written; and "XOR canary ... encrypted with the RET address" kept.
- cryptography: "SHA 0-1 represent 160 bits" (likely SHA-0/SHA-1); SHA3 "doesn't produce fixed-length output / different algorithms for each input" is technically wrong (SHA-3 has fixed output sizes); kept as written.
- cryptography: HMAC description (message "encrypted" with the key, then hashed) and "the public key is decrypted with the recipient's private key" are technically imprecise; kept as written.
- cryptography: "End entity CA", "CURVE25519 or SECP256K1 over RSE" (RSA?), "OAESP" (OAEP?) kept as written.
- cryptography: "S BLOCKS" heading kept; "Key generation stage: Choosing two large numbers" is cut off in the source.
