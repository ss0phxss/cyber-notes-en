# IDOR

An IDOR attack, or by its full name INSECURE DIRECT OBJECT REFERENCE, is a situation where regular users or "anonymous unauthenticated" ones have access and the ability to reach resources that are supposed to be available to privileged users. What does that mean?

If an admin user wants to do some action, like deleting another user from the system, they can do it by sending a packet. In a perfect world, the regular, simple user isn't supposed to get access and the ability to perform this action. If there's an IDOR, it may be that the simple user can do this action after all. This happens when there's no validation of user permissions.

When can this happen, and how do you do it in penetration tests?

Given high privileges, you perform an action that should be accessible only to holders of those privileges.

You capture the request of this action in a tool like Burp Suite Repeater.

You switch to a user with low privileges.

You send the same request with the simple user's permissions.

If the action was performed, that's the sign that we have an IDOR in the system.

What's different about this attack from an UNAUTHORIZED ACCESS attack?

The difference is that in this attack we're not supposed to edit the packet. The idea is to find "holes" that can be exploited without too much intervention from the user. The goal is to identify parts of the application that don't require authentication at all.
