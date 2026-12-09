# Path Traversal

Exploiting a situation where no access restrictions were defined between client and server on access to the resources on the server.

How does it happen?

For example, there's a URI that the server accesses in order to show us something on the site's page, an image for example.

<https://insecure-website.com/loadImage?filename=image123.png>

![](../../../../assets/2b8d6e30dbd4.png)

If no restrictions were placed on the client, we can use the following characters to exploit the weakness: `../`. These characters act as a kind of step down to the folder that comes before the current location, and so on. If we go back enough folders, we can reach critical files and read them.

<https://insecure-website.com/loadImage?filename=../../../etc/passwd>

Here we actually managed to reach the passwd file, which is normally accessible only with high privileges and in general should be very restricted.

Why does it make sense that we can read these super-secret files? Because when we send a query to read files, we do define it from the client side, but the one who actually executes it is the server itself, and it has the permissions to access all of its resources.

Of course, in most cases it isn't this easy to pull off. Restrictions are often defined, but those too can be bypassed in one way or another.

For example:

....//....//....//etc/passwd (non recursive sequences)

..%252f..%252f..%252fetc/passwd (URL encoding)

../../../etc/passwd%00.png (null byte)

These paths let us bypass existing restrictions. It doesn't always work, but it's nice when it does ☺

[https://gist.github.com/SleepyLctl/63a2da730a3d5abce5013f0f510b1fe2gist.github.com](https://gist.github.com/SleepyLctl/63a2da730a3d5abce5013f0f510b1fe2)

## Go deeper

A step-by-step lesson with worked exercises is in [Path Traversal from Zero](../../../../core-skills/path-traversal.md), and the long list of variations is in the [Patterns Field Guide](../../../../core-skills/path-traversal-patterns.md).
