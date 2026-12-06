# JSON

**JSON** = **JavaScript Object Notation** - a text format for exchanging data. It's easy to read and easy for machines to process. It's used to pass data structures between server and client, to store configurations, and in APIs.

---

### Basic structure (the idea)

A structure of keys and values (object / dictionary) and arrays.

Pure data, no functions, no runtime state.

Example:

```
{
  "name": "Maya",
  "age": 29,
  "isAdmin": false,
  "skills": ["python", "javascript"],
  "address": {
    "city": "Tel Aviv",
    "zip": "61000"
  }
}
```

---

### Types allowed in JSON

Numbers - integers or decimals (there are no separate int/float types).

Strings - always inside double quotes `"..."`.

Booleans - `true` / `false`.

Objects - `{ "key": value, ... }`.

Matrices/lists (arrays) - `[ value1, value2, ... ]`.

null - means no value.

---

### Important syntax rules

Keys and strings must be in **double quotes** (`"`).

You can't add **comments** in a standard JSON file.

Commas separate values; a comma after the last item in an object/array (trailing comma) is not allowed - in the standard version it isn't permitted.

Numbers can't have a leading `+` or `0x` (hex) - only standard decimal format.

---

### A practical example: an API returns JSON

A GET request to `/api/user/1` → response:
<!-- The source ends here with no example. -->

---

### How to work with JSON in common languages

#### JavaScript (browser / Node)
<!-- The source has no content under this heading. -->

#### Python
<!-- The source has no content under this heading. -->

---

## MIME type

`application/json` - Content-Type

---

### When is JSON used?

- APIs (REST, AJAX) - data between client and server.
- Configuration files (in some projects).
- Simple data storage (not for large amounts without a DB).
- Communication between services (microservices) - sometimes with other protocols (for example gRPC uses a different protocol).

---

### **JWT** = **JSON Web Token**

This is a digital token that holds information securely and allows identity verification (authentication) and permissions (authorization) without storing information on the server.

- **Header** — information about the token type and the signing algorithm (for example HS256).
- **Payload** — the data itself (for example user\_id, email, role).
- **Signature** — a cryptographic signature that makes sure the token wasn't changed.

---

#### How it works

The user signs up/logs in → the server creates a JWT with the user's details.

The server sends the token to the client.

On every further request, the client sends the JWT in the header `Authorization: Bearer <token>`.

The server checks the signature and identifies the user without needing to store a session.
