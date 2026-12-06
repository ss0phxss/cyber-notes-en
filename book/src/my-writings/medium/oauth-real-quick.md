# OAuth real quick

[![Logo](../../assets/7cfc948292fc.png)OAuth real quickMedium](https://medium.com/@shwajsophia/oauth-3500d6dc6f2d)

Whenever a user is signing into a new website, he’s providing information, creating a nickname and a password, but is it always the situation? Sometimes a user doesn’t want to go through all of these steps to enter a website, so he just chooses “continue with… Google/Facebook etc”.

![](../../assets/eda1b0f7143e.png)

This technology is pretty cool, but how is this possible and how that works? Let’s try to understand that together :)

**OAuth** is a protocol and an authorization framework, that allows applications to access a user resources without sharing their credentials, just with tokens to grant permissions.

**JWT (JSON Web Token)** is a compact, URL-safe token format used in OAuth for securely transmitting information between parties, often including user identity and permissions, encoded in a way that can be verified and trusted.

### *The flow of the process step by step*

**Authorization Request**:

- You visit a third-party website of some web-shop for example and choose to sign in with, for example, Google
- The website redirects you to Google’s OAuth 2.0 server to ask for permission to access your Google account information

**User Authentication**:

- Google will then ask you to give permission for the third-party website (web shop) to access your information that is vital for authentication

**Token Exchange**:

- The Google’s OAuth 2.0 replies to the third-party website with generated token

**Access Token**:

- The third-party website uses the access token to access the information you’ve authorized it to get from Google.
- The access token can be a JWT, which contains claims (pieces of information) about the user and the token itself.

Note: There is another way to get a token, which is by using Authentication code, I will touch this topic later.

Now after understanding the principles of the process, you should see how it looks like, pay attention to the URLs.

In the middle of the authorization you may have noticed the interesting URL, so let’s break it into components:

*accounts.google.com/o/oauth2/auth/oauthchooseaccount*
The google OAuth server that handles authentications

*operation=login*
What type of operation is needed to be preformed

*client\_id=21629905834-k1kjhgj0s2tp2a2jam4ljddms00*
*sttg.apps.googleusercontent.com*
The unique client id of the user that wants to login, obtained from Google Cloud

*redirect\_uri=https%3A%2F%2Fwebsite.com*
User being sent back to the website

*response\_type=id\_token*
Specifies that the response should include an ID token, which is a JWT, that contains user ID information

response\_type may vary, it can be either id\_token or code. Code is a temporary token that must be exchanged for an access token, between the client and a server.

- After granting permission, the authorization server (for example Google) redirects the user back to the application’s redirect URL with an authorization code in the query

- **Authorization Code**: A short-lived code that is exchanged for an access token. It provides a layer of security because the access token is obtained server-side, away from the user’s browser
- The application exchanges the authorization code for an access token by sending a request to the token endpoint of the authorization server. This request includes the authorization code, client ID, client secret, and redirect URI

- The authorization server responds with an access token (and optionally a refresh token) that the application can use to access the user’s information
