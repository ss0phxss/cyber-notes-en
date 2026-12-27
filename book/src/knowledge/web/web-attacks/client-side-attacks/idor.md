# IDOR

An IDOR attack, or by its full name INSECURE DIRECT OBJECT REFERENCE, is a situation where regular users or "anonymous unauthenticated" ones have access and the ability to reach resources that are supposed to be available to privileged users. What does that mean?

If an admin user wants to do some action, like deleting another user from the system, they can do it by sending a packet. In a perfect world, the regular, simple user isn't supposed to get access and the ability to perform this action. If there's an IDOR, it may be that the simple user can do this action after all. This happens when there's no validation of user permissions.

When can this happen, and how do you do it in penetration tests?

Given high privileges, you perform an action that should be accessible only to holders of those privileges.

You capture the request of this action in a tool like [Burp Suite](../../../../core-skills/tools/burp-suite.md) Repeater.

You switch to a user with low privileges.

You send the same request with the simple user's permissions.

If the action was performed, that's the sign that we have an IDOR in the system.

What's different about this attack from an UNAUTHORIZED ACCESS attack?

The difference is that in this attack we're not supposed to edit the packet. The idea is to find "holes" that can be exploited without too much intervention from the user. The goal is to identify parts of the application that don't require authentication at all.

## The check and the action look at different things

A request can pass a permission check on one ID (say, a `user_id` in the **body**) and then act on a record chosen by another ID (in the **URL**). If nobody checks who owns that record, one user can change another user's data.

**To test it:** use two accounts you own, and try mixing the IDs.

**Words:** IDOR and BOLA are the same problem (someone else's object). BFLA is calling a function you are not allowed to call at all.

## My favourite trick: replay with another token

I take the Burp requests made by one user and replay **all of them** with another user's token. Tadaaaa: whatever still answers with the first user's data is broken access control.

1. Log in as user A and click through every feature, so Burp records it.
2. Log in as user B and copy their token or cookie.
3. Replay A's requests with B's token (by hand in Repeater, or all at once with the Autorize or Auth Analyzer extension).
4. Compare: status, length and whose data came back. A `200` alone is not proof.

Do it with two accounts you own, and be careful with requests that change or delete things.
