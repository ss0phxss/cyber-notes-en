# LAMBDA

One of the services the cloud gives its customers is the lambda service (an AWS service).

What is serverless?

A service that lets you perform actions without managing a server, without having one at all. Its purpose is to prevent using up resources for no reason, like servers that don't need to be running and can be replaced. Basically serverless lets us perform certain actions without a server working for us in real time.

Lambda lets you run code functions without managing a server, through some trigger. It's event-based: when it receives a change that it's set to be activated by, it calls a function that communicates with the relevant resource.

What actually happens is that lambda creates a container for a function, separated from other users. Lambda is made of:

Code - a zip file with the code for the function.

Memory - there are several memory settings you can configure, from 128MB to 2GB.

The role - settings and permissions that were defined for the function.

Execution policy - a definition of what can trigger the function.

The purpose of lambda is to provide a response to actions that happen in various services and affect them (cause a change), such as adding information to a DB, sending a specific request, a scheduled task, a change in the value of some resource.

How a lambda environment operates:

1 - Some trigger activates lambda.

2 - Lambda spins up an environment (container), or uses an existing AWS container to run the function. (The environment includes dependencies, IAM roles, runtime and more…)

3 - The bootstrap (software defined in the environment) is responsible for connecting the event that happened (the trigger) to the code (the handler). That event is, as it were, the variable and value that's fed into our code.

4 - After the function finishes running, the system (container) stays on for a while.

![](../../../assets/591b10c677d5.png)

It's important to note that even though lambda comes up in an isolated environment, it isn't completely secure. It all depends on whoever creates the lambda: if they take care of their code's security, they create a secure environment, and if not - the environment can be exploited.

[LAMBDA security.docx](https://688383584-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FeQ8eNIbyfo5XQ28ydUNK%2Fuploads%2FSvDVYLdppz6uWw5lrW8T%2FLAMBDA%20security.docx?alt=media&token=f531de4f-e924-4dca-95af-c4c4d450e836)
