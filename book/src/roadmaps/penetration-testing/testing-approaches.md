# Testing Approaches

#### DAST – Dynamic Application Security Testing

Imagine you built your dream house, and now you want to make sure it's really safe to live in. You don't just check the structure itself, you also try to see how it functions in practice – open doors, turn on lights, and check whether anything unexpected happens. In the development world, DAST is like that kind of check – except instead of a house, you're testing your application while it's actually running.

**How it works:**

- **Dynamic:** Unlike SAST, which examines the code itself, DAST interacts with the application while it's live. It's like walking around the house and checking that every room works the way it should.
- **Application:** This means the software you're developing – a website, a mobile app, or any other kind of software.
- **Security testing:** DAST focuses on security, and checks how the application behaves when it's available to real users.

**Why it matters and how it's done:**

- **Real-world testing:** DAST simulates real attacks on the application, to check whether existing weaknesses can be exploited – like someone trying to break into the house to test the locks.
- **Finding weaknesses at runtime:** Unlike SAST, which looks for problems in the code, DAST finds problems that only show up when the system is running, such as authentication bypass, poor session management, or insecure configurations.
- **Testing all layers of the application:** DAST doesn't settle for the code alone – it also tests the server, the database and every other component related to the system.
- **Testing from the outside:** DAST examines the application from an external point of view, so it can find problems that aren't visible in the code itself.
- **Continuous monitoring:** DAST can be run regularly to find new weaknesses even after the application has already been released.
- **Complements SAST:** DAST offers a complementary view – while SAST checks the code, DAST checks the actual behavior.

In the end, DAST helps developers make sure their software is secure when it's actually in use, just like you wouldn't want to live in a house with a broken lock or a faulty alarm.

---

#### SAST – Static Application Security Testing

Imagine you're building a new house. Before you move in, you'll want to check that everything is safe – check the foundations, the doors, the windows, and make sure there are no exposed electrical wires. In the software world, SAST is exactly that – a thorough check of the code to find weaknesses before the system even runs.

**How it works:**

- **Static:** SAST examines the code itself without running the software, like checking the building plans before you start actually building.
- **Application:** Refers to any software you're developing – a website, a mobile app, or another system.
- **Security testing:** The goal is to find security problems directly inside the code itself.

**Why it matters and how it's done:**

- **Finding weaknesses:** SAST helps find holes like SQL Injection, XSS or insecure storage of information, before the application is even turned on.
- **Automated testing:** The tools scan the code and look for patterns that point to problems, much faster than a manual check.
- **Early detection:** When you find problems early, you can fix them before they develop into real damage.
- **Integration into the development process:** These tools can be run every time developers push new code.
- **A learning tool:** SAST also helps developers understand mistakes and learn how to write more secure code.

SAST makes it possible to develop more reliable and secure software – like making sure your house was built properly before you even bring furniture into it.

---

#### SCA – Software Composition Analysis

Think of it like baking. When you bake a cake, you want to know that the flour, sugar and eggs are fresh and safe to use. SCA is exactly that – just in the software world. It checks the "ingredients" that make up your application: libraries, frameworks and external components.

**How it works:**

- **Software composition:** Every piece of software is built from a number of parts, just like a recipe.
- **Analysis:** SCA checks all of these parts, where they came from and what risks they might bring.

**Why it matters:**

- **Identifying external components:** Most software uses external libraries. SCA identifies all of them.
- **Checking for vulnerabilities:** The tool compares the components against databases of known vulnerabilities, to check whether security problems exist.
- **Checking licenses:** It also checks that the software doesn't include components with licenses that don't match your policy.
- **Ongoing monitoring:** SCA works continuously to detect updates or new vulnerabilities that are discovered over time.
- **Integration into the development process:** The tool can run automatically every time code is updated.

SCA makes sure that the "groceries" your software is made of are safe to use – so you won't use something that could "poison" the whole system.

---

#### IAST – Interactive Application Security Testing

Imagine you're cooking with an assistant right next to you in the kitchen. While you work, they watch what you're doing and point out problems in real time. That's exactly how IAST works – it monitors the application while it's running and identifies problems as it's being used.

**How it works:**

- **Interactive:** The tool interacts with the application in real time and examines its behavior.
- **Security testing:** Like SAST and DAST, here too the goal is to find weaknesses – only this time it happens at runtime.

**Why it matters:**

- **Real-time monitoring:** IAST watches the application's behavior and identifies problems the moment they happen.
- **Finding weaknesses:** It discovers holes like SQL Injection or XSS during real use of the system.
- **Few false alarms:** Since it sees the system in action, it tends to flag only real problems.
- **Integration into development:** It can be run as part of the workflow, to find problems early.
- **Broad code coverage:** IAST can identify scenarios that are hard to find with static tools alone.
- **Complements other methods:** It complements SAST and DAST and gives a broader picture of actual security.

IAST is like an experienced chef standing next to you in the kitchen, seeing what you're doing and making sure in real time that everything is carried out safely and correctly.
