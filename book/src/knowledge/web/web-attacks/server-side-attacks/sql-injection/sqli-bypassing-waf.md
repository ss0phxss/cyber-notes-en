# SQLi Bypassing WAF

WAF mechanisms rely on normalization and signatures to detect and block SQLi, but there are cases where the WAF's normalization process, or its rules, stretch/change/remove characters in a way that lets an attacker bypass the rules and get a forged SQL query through to the server.

#### Main bypass methods (in short)

**Non-normalization** - Inserting characters/splits that cause the WAF to "cut" or replace part of the string, after which valid text remains.

**HTTP Parameter Pollution (HPP)** - Splitting/duplicating parameters in the request so that the application groups/interprets them differently than the WAF does, and so executes pieces that aren't blocked.

**HTTP Parameter Fragmentation (HPF)** - Splitting the keyword (like `union select`) into different parts across parameters/fields so that the WAF doesn't recognize it as a signature.

**Alternative encoding** - Using URL-encoding, unicode escapes, case variations, or combinations of encodings to bypass string-dependent rules.

**Using alternative SQL methods or synonyms** - Swapping functions/words with identical semantics (for example `substring` vs `mid`, `ascii` vs `ord`, etc.) to bypass signatures.

[SQL Injection Bypassing WAF | OWASP Foundation](https://owasp.org/www-community/attacks/SQL_Injection_Bypassing_WAF)
