# Burp Suite

Burp Suite is an **intercepting proxy**: it sits between your browser and a web application, so you can see every request and response, change them, and send them again. It is the central tool for manual web and API testing.

![How Burp Suite sits between browser and server](../../assets/burp-how-it-works.png)

*Image: DataSpace Academy*

## 1. Setup

1. Download **Burp Suite Community Edition** (free) from PortSwigger and install it. The free edition is enough to learn everything in this lesson. The paid Professional edition adds the automated vulnerability scanner and removes some limits, such as how fast Intruder can run (PortSwigger's site compares the editions).
2. Start it, choose **Temporary project**, then **Use Burp defaults**.
3. The proxy listens on `127.0.0.1:8080` by default.
4. Easiest browser setup: **Proxy tab > Intercept > Open browser**. This opens Burp's built-in browser, already configured to use the proxy and to trust Burp's certificate, so HTTPS sites work without extra steps.

(You can also point your normal browser at `127.0.0.1:8080` and install Burp's CA certificate, but the built-in browser avoids the fiddly part.)

## 2. The tabs you'll use

| Tab | What it does | Use it for |
|---|---|---|
| **Proxy** | Intercept and view traffic. *HTTP history* lists everything that passed through | Capturing a flow, finding the interesting request |
| **Target** | The *Site map* of everything seen, and the **Scope** | Mapping the app and keeping Burp inside your scope |
| **Repeater** | Edit and resend one request as many times as you like | Your main workhorse: change one thing, read the response |
| **Intruder** | Sends many variations of a request | Testing lists of values, such as IDs or parameters |
| **Decoder** | Encode and decode (Base64, URL, hex and others) | Reading tokens and encoded values |
| **Comparer** | Show the differences between two responses | Spotting a subtle change |
| **Extensions** | Add features from the BApp Store | Authorization testing, JWT handling and more |

## 3. The workflow

1. **Set scope first.** In *Target > Site map*, right-click your target host and choose **Add to scope**. Then limit the proxy history to in-scope items so you don't drown in noise.
2. **Browse the app normally** through Burp. Log in, use every feature, and let the site map fill up.
3. **Find the interesting request** in *HTTP history*: logins, anything with an ID, anything that changes data.
4. **Right-click > Send to Repeater.** Change one thing, press **Send**, and read the response.
5. **Write down what you learned**, then try the next idea.

![Burp Proxy intercept tab](../../assets/burp-intercept.png)

*Image: PortSwigger, the Intercept tab*

## 4. Lab: test for an object-level access problem (IDOR)

Use **OWASP Juice Shop**, an intentionally vulnerable app that runs on your own machine.

**Step 1.** Start it:

```bash
docker run --rm -p 3000:3000 bkimminich/juice-shop
```

**Step 2.** In Burp's built-in browser, open `http://localhost:3000`. Register an account, log in, add something to your basket and open the basket.

**Step 3.** In *Proxy > HTTP history*, find the request that loads your basket. It looks like `GET /rest/basket/<number>` and carries an `Authorization: Bearer ...` header.

**Step 4.** Right-click it > **Send to Repeater**. Change the number in the path to a different one and press **Send**.

**Step 5.** Read the result. If the server returns **another user's** basket while you're logged in as yourself, you've found an object-level authorization flaw: the server checks that you're logged in, but not that the basket belongs to you. (This is a known challenge in Juice Shop, so you can confirm your finding in its score board.)

**Step 6.** Write the finding as you would in a report: title, steps, impact, fix (an ownership check on the server for every request). See [Web and API Penetration Testing](../../knowledge/web/web-api-pentesting.md).

## 5. Intruder: the four attack types

You mark one or more **payload positions** in a request and give Intruder lists of values.

| Attack type | How it uses the lists |
|---|---|
| **Sniper** | One list, one position at a time. The best choice for testing a single parameter |
| **Battering ram** | One list, the same value in every position at once |
| **Pitchfork** | One list per position, walked together in parallel (first with first, second with second) |
| **Cluster bomb** | One list per position, every combination |

Use it only on targets you're allowed to test, at a sensible speed. In the free edition, Intruder is deliberately slowed down.

## 6. Good habits

- **Stay in scope.** Never test hosts you weren't given.
- **Turn intercept off** when you don't need it, or the browser will seem to hang.
- **Name and color your Repeater tabs** and add comments, so you can find your work later.
- **Test with two accounts** for access-control issues, and note which request came from which.
- **Save evidence**: copy the exact request and response for every finding, and redact secrets before sharing.
- **Don't run automated scans against production** without explicit agreement.

## 7. Extensions worth knowing

From the **BApp Store** (the *Extensions* tab), look at: an authorization-testing extension (to replay requests as another user), a JWT editor, and a logger. Read an extension's description and reviews before installing, because extensions run inside your proxy with access to everything you capture.

## 8. Common mistakes

- Not setting scope, then testing the wrong host.
- Changing three things at once, so you can't tell which one mattered.
- Forgetting to check the response in full (headers and body), not just the status code.
- Trusting a status code alone. Some apps return `200` with an error message in the body.

## 9. Practice

1. Repeat the lab on a second Juice Shop endpoint with an ID in it, and write the result in report form.
2. Use **Decoder** to read the payload of the bearer token from the lab. What claims does it contain, and is anything sensitive in it? (Decoding is not verifying the signature.)
3. Do the free **Web Security Academy** labs on access control and authentication with Burp.
4. Use *Comparer* on two responses that look the same and find the difference.

## 10. Learn more (free and official)

- [Burp Suite getting started (PortSwigger documentation)](https://portswigger.net/burp/documentation/desktop/getting-started).
- [Repeater](https://portswigger.net/burp/documentation/desktop/tools/repeater) and [Intruder](https://portswigger.net/burp/documentation/desktop/tools/intruder) documentation.
- [Web Security Academy](https://portswigger.net/web-security): free, from the makers of Burp, with guided learning paths and labs you solve using Burp.
- [Getting started with the Web Security Academy](https://portswigger.net/web-security/getting-started): the recommended order.
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/): the practice app used above.
