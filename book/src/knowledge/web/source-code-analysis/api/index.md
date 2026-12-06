# API

API stands for Application Programming Interface. It's a technology that allows services and applications to share their external information with third parties, in a controlled and orderly way.

### How does it work?

Say there's an application whose purpose is to show recommended restaurants in the city of Acre and to show users the photos of the restaurants from Google's satellite. To pull information from Google's satellites, the application uses API requests and pulls specific information for the clients.

The API works with a Response and a Request.

If a user wants to see details about a restaurant called "Uri Buri", an HTTP request will be sent from the application to the satellite servers through the API.

The request will look like this:

```
GET https://api.google_satelite.com/v1/current?restaurant=UriBuri
```

The response will include information that lets the user get to those photos and view them, and for example know the exact location:

![](../../../../assets/fc03b8bcd0ca.png)

---

**Can we always use an API to get any information we want? Does that mean that if I want to pull information from, for example, Facebook, I can just use an API?**

Well, no. Not everyone can access all the information they want. To limit access to specific applications and users only, there's a concept called an API Key.

The purpose of an API key is to be a unique security measure that makes sure that the specific user or application is accessing specific resources, and not somebody else.

### How do you get a key?

There are two types of keys: a per-application key and a per-user key. A per-application key is issued when the application is written, for whoever develops it, in order to identify their specific application when sending requests.

A per-user key is a personal key created for each end user who uses some API for their needs. For example, in the case of OAUTH, the user authenticates through an API that verifies their details against the databases of big companies like Google, so it's very important to keep a unique personal API key for each user.

---

### So what types of API exist?

![](../../../../assets/2ac895a0cd9e.png)

In general, APIs are useful not only on the WEB, but across the whole tech world.

We'll expand on each type and use later.

### WEB Services APIs

The most common and widely used type is **REST**.

Its purpose is to allow access to resources by sending an HTTP packet with the request to the specific URI of the API.

For example, if we send the following request, we'll get the information in an abstract form, the way we want it.
<!-- The source ends here with no example. -->

Basically it's a regular HTTP request that can use methods like GET, POST, PUT, DELETE.

This type is used in mobile applications, websites, information systems and more.

There's a term called RESTful API. It's an implementation of REST in a format that applies its principles.

The other well-known type, though relatively old, is **SOAP**.

It uses organized XML files with strict rules. This API is very useful for large organizations, banks, governments, the military, because it allows precision.

Another, newer method, developed by Facebook, is **GraphQL**.

It allows pulling SQL queries. When a user wants to access certain information through this type of API, they send a query to the GraphQL server, the server talks to the DB and returns the information to the client using JSON.

This type is mostly useful in large systems with large databases.

JSON RPC or XML RPC are communication protocols that allow two computers (a client and a server) to talk to each other by sending requests in JSON or XML format. With these protocols you can perform fast and orderly operations. They're useful in server-based services that require intermediate communication, integration with other systems and network components.

A method for getting information in real time is **WebSocket/Streaming API**.

With it you can stream information in real time: if there's a change, it's received by the client without sending another request.

Mostly useful in live-broadcast applications, chat systems, real-time trading

### OS APIs

This type of API allows programs to access the functions and resources of the systems they run on. Every operating system provides its own API to allow access to a variety of features the system provides. These APIs allow developers working with different operating systems to access resources on the system, such as the camera, files and more..

### HARDWARE APIs

Used by programs to communicate and interact with hardware. These APIs are mostly useful when working with equipment like cameras, sensors, printers and more.

### PAYMENTS API

A type of API whose purpose is to allow integration with payment services like APPLEPAY or PAYPAL.

---

[![Logo](../../../../assets/6a635c824a09.svg)OWASP API Security Project | OWASP FoundationOWASP Foundation](https://owasp.org/www-project-api-security/)

### Common API weaknesses:

1 - The ability to access resources and data of other users through unauthorized access (for example by modifying a packet, GET /users/123 instead of GET /users/100)

2 - Lack of authentication of user identity (the ability to access remote resources without a password or with an old token)

3 - The ability to change fields and details by editing JSON, for example (giving yourself admin permissions)

4 - No limit on the number of requests sent by a single user (risk of DOS or resource abuse)

5 - Exploitation through SSRF

6 - Using a third-party API without checking and validating the information

7 - An API KEY that is insecure\/easy to forge

---
