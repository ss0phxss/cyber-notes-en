# Environment

.env files are environment files, which let you store for the application its settings, variables, DB, all the "secrets" that can't be stored in the code itself.

Environments can be divided into a few types:

Development environment - a local environment for developing the code.

Testing environment - an environment that simulates production.

Production environment - the users' environment.

Each environment uses different data, different databases and sometimes also different permissions.

The environment is very relevant in secure code, because it's how you can keep all the "secret" data, through environment variables.

Environment variables are variables that the system keeps outside the code, but that are accessible from within the code.

For example - in a .env file you can store information like this:

![Example of a .env file](../../../assets/0196ea9724b6.png)

And in the code itself you pull out this confidential information like this:

![Reading the variable in code](../../../assets/5157410b6a39.png)

So what's actually dangerous? If your .env file is exposed to the public - you're toast!!!

DEBUG mode:

app.run(debug=True)

If the application runs in DEBUG mode, a ton of sensitive information can be extracted, such as the source code, environment variables, session information and memory values. Attackers exploit this by causing a crash.

`GET /crash?input=0`

By sending an unacceptable request, the server can return a detailed response about the crash and about the code:
<!-- The source ends here with no example. -->
