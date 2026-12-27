# SQL Injection

SQL is a query language that databases use to communicate with the server.

![](../../../../../assets/1f9522b1b243.png)

In general, to find weaknesses in SQL queries you can use a tool like SQLMAP, which is really good for wide scans, but for now we'll focus on understanding what this even is and how the attack is carried out.

SQL is a real language, so once we can use it, we can perform logical operations, such as boolean ones, to get a result we want. Say we want to log in to a site. It will ask us for a username and password, which it checks against its database using a SQL query. The server turns to the database and expects an answer: is there a username and password like the ones that were entered? If there is, true. If not, false. But what happens if, in the password field, we write `1=1`? That statement is always true, which makes the query true no matter what and gives us access. The string is `'+OR+1=1+--'` (the `+` signs are URL-encoded spaces).

Of course it's a bit more complicated than that, but this is the basis.

This is what a regular query looks like:

<!-- The source page ends this sentence with a colon and no example follows. -->

SQL is a language made up of a great many commands and variables, so we won't dig into it too much this time.

\*In SQL, comments come after the `--` sign. This matters to us, because with this character we can "make disappear" everything that comes after it.

- **In-band (Error/Union)** - The attacker gets the result directly in the application's response (the easiest to exploit).

The attack shows up wherever user input is combined into a SQL query and the query's result is returned directly to the user.

For example, the request `GET /products?category=Gifts` leads to the query:

`SELECT name, description FROM products WHERE category = 'Gifts'`

As part of a possible injection, you add:

`UNION SELECT username, password FROM users --`

The `UNION` command lets you combine data from different SQL tables.

- **Blind (Boolean / Time-based)** - There is no direct output; you infer the result from a change in the server's response or in its response time.

The query doesn't return any text directly, but you can change the logic so that a certain condition causes a different response (the site returns a different page, or it pauses). There are two techniques:

Time-based technique - you make the query pause for X amount of time. If the response is delayed, it means the condition is true. For example, on top of the regular query you add more logic that delays execution, and then you compare the result by how long it took.

Boolean technique - you add a condition that's either true or false, and a different response = true.

- **Out-of-band (OAST/OOB)** - An exploit that pulls data out through an external channel (DNS/HTTP) controlled by the attacker.
- **Second-order (Stored)** - Input that is saved in the system and exploited later, when it is combined into a different query.

A user enters a `display_name` into a data store through a form, and the developer saves the field in a seemingly safe way.

Later the system runs a query that uses this field to build reports, but does it with string concatenation instead of prepared statements, and so the stored value becomes a piece of malicious SQL.

[SQL Injection Cheat Sheet (invicti.com)](https://www.invicti.com/blog/web-security/sql-injection-cheat-sheet/)
