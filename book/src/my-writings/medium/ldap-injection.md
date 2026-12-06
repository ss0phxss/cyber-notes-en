# LDAP injection

[![Logo](../../assets/7cfc948292fc.png)LDAP injectionMedium](https://medium.com/@shwajsophia/ldap-injection-5b4ab547846d)

LDAP Injection is one of the less known, but crucial logic flaw attacks, its similar in principle to SQL Injection, but it is targeting LDAP services instead the DBs. We’re going now deeply into the topic to understand how it works, what it means and how to perform it, obviously for educational purposes only………………………….

![](../../assets/c023973097a4.jpg)

### LDAP

- **So what is LDAP?**

LDAP is a protocol that manages directory information, which basically means it organizes and accesses information stored in a directory. A directory is like a specialized database optimized for reading, searching, and browsing information rather than complex updateswhich is perfect for handling things like user accounts, email addresses, group memberships, device information and so on…. The LDAP directories are built like trees:

![](../../assets/452d87aa5906.png)

**Why is LDAP Important?** Because it helps our environment in managing authentications, verifying users, allows SSO, manages AD and so on…
Most of the time, to work with LDAP, IT department/applications will use LDAP queries.

- **What are LDAP queries???**

LDAP search queries are a way to interact with LDAP directories, by enabling users to locate and manage specific information.
They allow you to search through users, groups, devices, and more, based on certain criteria. Its built like this:

**Base DN (Distinguished Name)**:
The starting point in the directory (for the search)

**Scope**:
Defines how deep we want to search from the base DN.

**Filter**:
The criteria. For example, to find entries with a name starting with “S,” you’d use a filter like `(cn=S*)`. Filters also allow combining conditions.

**Attributes**:
Specifies which details you want to see in the results, like usernames, email addresses, or department names.

An example for how LDAP query might look like:

LDAP services are often restricted from direct exposure, but they can sometimes be accessible over networks on ports 389 (for uncrypted) and 636 (for SSL/TLS). To interact with LDAP server directly from the network, tools like LDAPSEARCH from OpenLDAP, can help. This tool for example supports administrative functions, that most of the time managers and admins use, but it can be also used by people that look for vulnerabilities (in a bad way).

For example, if you’re looking for entries under “IT” you could search with LDAPSEARCH by using this command:

#### LDAP Injection

The main problem that let’s LDAP injection happen — allowing a user to input special characters and by this to abuse the logical flaws in the application.

- **Where LDAP injection is mostly exploited?**

LDAP injection is most commonly found in applications that interact with LDAP directories to authenticate users or manage permissions. For example login forms, URL parameters, search forms…

Imagine the logic behind the login form works like this:

1. The user enters their credentials like username and password.
2. The application uses these values to construct an LDAP query:

This query checks if the username and password match.

Now, if we enter “\*” for both the **username** and **password**, the query would look like this:

This basically would match **any username** and **any password**, because “\*” is a character that matches everything. As a result, we’ll be authenticated as a first user in the directory. To receive another user’s permissions, we can tipe “a\*”, which will find a username starting with a, or even “adm\*”, you’ve got the point.

#### Now for a Blind LDAP Injection…

As in blind SQL injection, this type of injection means we don’t expect a specific response, but observe whether the application responds differently to our query. For example, we can try to validate if a particular username exists in the directory by injecting code and observing if it changes the page response.

We can construct queries to determine if certain conditions are true or false.If we’re interested in finding a username that exists in the directories, we might check if the first letter of a username is “A”:

**Username**:\*) (username=A\*)

**Password**: \*

Which builds query:

If the response is different, it proves that there is at least one user with a username starting with “A”. We can repeat this for each letter to guess usernames character by character.

- BYEEEEE
