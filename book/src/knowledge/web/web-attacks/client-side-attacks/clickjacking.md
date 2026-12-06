# Clickjacking

An attack where someone puts an invisible layer, or a transparent layer, over a legitimate web page, covering real buttons. The user sees something legitimate and clicks, but the click lands on a hidden element that does something else, like sending a post, changing a setting, transferring ownership of content, or even approving a payment. Like everything good in cyber attacks, the success here is based on manipulating the user interface and on the fact that the browser automatically sends the same cookies and credentials the user is already logged in with.

![Clickjacking illustration](../../../../assets/2176b674b18c.png)

### How does it happen in practice?

The attacker builds a page where they load the target site inside an iframe, make the iframe transparent (opacity:0, or CSS with pointer-events: none for other cases) and place eye-catching elements on top of it. The moment the victim clicks the button they see, they're actually clicking the button of the embedded site underneath. There are variations like "likejacking" (getting a like out of someone without the user's knowledge), or "cursorjacking", where the cursor is moved or blurred to cause clicks in other places; there are even tricks tailored to mobile that use touch events and an overlay that react differently than on a desktop screen.

Possible effects range from hijacked actions (for example transferring money, deleting or sharing) to being used as a jump into social engineering: a user who believes they clicked a button on the trusted site can end up on a phishing page, grant permissions, or install something.

Practical prevention: the basic and essential thing is to prevent the possibility of our page being loaded inside an iframe of a foreign domain. Until not long ago the habit was to use an HTTP header called X-Frame-Options with the values DENY or SAMEORIGIN, and it still works in older browsers. Today the recommendation is to use Content-Security-Policy with the frame-ancestors policy, for example a header like Content-Security-Policy: frame-ancestors 'self', which tells the browser not to allow embedding elsewhere. It's important to understand that X-Frame-Options doesn't support every case and that the blocking has to come from the server.

If there's a real need to embed the site inside an iframe of a known domain, it's better to whitelist approved domains and not to allow dynamic values from the user.

On the client side, there are more useful layers of defense: requiring re-authentication (re-auth) or explicit confirmation before sensitive actions, and using SameSite cookies.
