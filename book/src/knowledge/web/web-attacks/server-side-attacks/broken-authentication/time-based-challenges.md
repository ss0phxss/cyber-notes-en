# Time Based Challenges

Exploiting a TIME BASED CHALLENGE is based on exploiting an algorithm that exists behind the scenes on the server, for example in an authentication process and so on. The exploit relies on the fact that in certain cases the response you get will arrive in a different amount of time than other responses, which is an indication of an anomaly.

For example, when trying to enumerate users on a network, through brute forcing usernames (with a very long password). The server returns a quick response for users that don't exist, whereas for users that do exist the server returns a response only after a long time. The logic behind it is that the algorithm checks whether a username exists in a database; if it exists, it moves on to checking the password, and if it doesn't exist, it doesn't try to check the password.
