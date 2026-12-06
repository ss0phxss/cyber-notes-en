# Prototype Pollution

I don't know how to code in JavaScript, so, well, that's about it.

Exploiting prototype pollution is a vulnerability where you can change the shared prototype of objects in JavaScript.

Because most objects in JS inherit properties from the shared prototype, changing it changes the behavior of all those objects. That means you can insert or change default fields/functions that affect all the code relying on those objects.

The consequences range from performing an unwanted action (for example setting role = "admin") to crashing the service or, in severe cases, the ability to carry out further attacks.

```
// Let's build an 'animal' template
const animal = {
  eat() { console.log("eating"); }
};

// Create a dog object linked to animal as its prototype
const dog = Object.create(animal);

dog.bark = function() { console.log("woof"); }

dog.bark(); // "woof"  -> found on dog
dog.eat();  // "eating" -> not found on dog, found on animal via the prototype
```

The fields that sit in the prototype are **not copied** into the object, they are "shared".

This saves memory and makes it possible to share functions between different instances (for example: every dog uses the shared `eat()` instead of creating a new copy for each instance).

Every function that has a `prototype` (in the case of constructor functions) has a prototype object that instances created with `new` point to.

---

### How it works, briefly

In JS every object has a prototype (accessible through `__proto__`), and if we replace or add a property there, then all the objects that rely on that same prototype get the change. The attack is usually caused when a server/code offers an operation that merges/updates objects (merge, extend) with untrusted input, and the function used for the merge doesn't reduce or check special keys like `__proto__`, `constructor` or `prototype`. That way, data sent as `{"__proto__": {"role":"admin"}}` can bump `role` to "admin" for many objects.

A practical, conceptual example:
A server that doesn't filter suspicious input and does a merge just like that:

POST with the body `{"about":{"__proto__":{"role":"admin"}}}`

The merge function runs merge on the existing object without blocking

A later call that returns a user's role returns `admin` instead of `user`, meaning privilege escalation happened because of a change in the prototype. In other cases you can replace important methods (for example set `toString` as a property of type string) and cause the application to crash.

Effects and **grief** in a web environment

Changing business logic: changing the defaults of fields like role, isAdmin, enabled and so on, leading to privilege escalation.

The classic, Denial of Service: replacing critical functions (for example `toString`, or library methods) can crash a server or cause 500 errors.

Possibility of chaining: in some cases, if there's a leak of the ability to run code or change the behavior of third-party libraries, this can combine into further attacks and even lead to RCE (depending on circumstances).

Where it usually happens (web)

In code running on a Node.js server that receives JSON and merges it into objects using recursive functions that don't check keys.

In popular libraries that did merge/extend (vulnerabilities were found in the past in lodash, jQuery, minimist and others).

Anywhere there's a mechanism that updates data structures from user input without filtering.

How to discover it (testing)

We'll try sending a simple payload like `{"__proto__": {"isAdmin": true}}` and check whether default fields changed.

Check whether merge/extend with encoded objects affects other objects in the system.

Run static scans (SAST) and SCA that detect use of vulnerable versions of libraries like lodash.

Interactive testing: fuzz the JSON structures that go into merge and check behavior/crashes.
