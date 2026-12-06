# Request Smuggling

A request smuggling attack is basically bypassing a validation mechanism that exists in the server, or in the frontend proxy, and so sending an illegitimate request hidden inside a legitimate request in order to get around a control.

The goal here is to reach a state where both our proxy, which we'll call "the front server" that validates the requests, and the back server validate the requests differently and out of sync, which makes it possible to "smuggle" requests.

There are a few main techniques, for example:

### Technique 1 - [CL.TE](http://cl.te) - Content-Length+Transfer-Encoding:

The two headers Content-Length and Transfer-Encoding are headers that tell the server how to read a request it receives.

Content-Length tells the server exactly how many bytes to read,

Transfer-Encoding: Chunked tells the server that the request will arrive in chunks, and at the end of each chunk there will be a 0 that marks the end.

But if both headers are in the same request, it's likely that the front side will rely on Content-Length and the back server will rely on Transfer-Encoding.

![](../../../../../assets/aa691ed99826.png)

In the following example you can see this split. The front server (a WAF, for example) sees that it's 130 bytes, meaning it thinks this whole thing is a single request, and it doesn't take the chunking into account.

The back server, on the other hand, will read the Transfer-Encoding, and the moment it spots a 0 in the request it will know the first request is over, and the following lines are already a different request.

### Technique 2 - TE.CL - Transfer-Encoding+Content-Length:

Almost identical to the previous technique, but this time it's the other way around. The front server (proxy) reads the Transfer-Encoding first and treats the request as chunked, and the back server reads the whole request.

![](../../../../../assets/206e5ded5c95.png)

In this case, the front server will see the Transfer-Encoding and read the whole request, until it sees the 0 that marks the end of a request, as text, so it won't be suspicious of a new method that suddenly shows up in the middle of the request.

The back server, on the other hand, will read the Content-Length, think that this is the end of the request, and then read the rest as a new request.

### Technique 3 - TE.TE - Transfer-Encoding+Transfer-Encoding:

This one is a different technique that focuses specifically on Transfer-Encoding, and on the fact that the two servers check it differently. The different handling happens mainly because the same header appears twice, but one of them is malformed, which can "confuse" the servers and so cause a different response from the front server and the back server.

![](../../../../../assets/2342328ad648.png)

Request Smuggling attack using WebSockets:

[![Logo](../../../../../assets/ddfb330434a3.png)HTTP/2 Request SmugglingTryHackMe](https://tryhackme.com/room/http2requestsmuggling)

[![Logo](../../../../../assets/ddfb330434a3.png)Request Smuggling: WebSocketsTryHackMe](https://tryhackme.com/room/wsrequestsmuggling)
