# Python

```
# Simple demonstration of string operations

def main():
    s = "Hello, Sophia!"
    print("Original:", s)
    print("Upper:", s.upper())
    print("Split words:", s.split())
    print("Length:", len(s))
    print("Formatted:", f"{s} - length {len(s)}")

if __name__ == "__main__":
    main()
```

This one works with strings.

Basically, here the same text variable is printed each time, but in a different form, all using Python's built-in functions.

```
# Simple Person class with methods

from datetime import date

class Person:
    def __init__(self, first_name: str, last_name: str, birth_year: int):
        self.first_name = first_name
        self.last_name = last_name
        self.birth_year = birth_year

    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"

    def age(self) -> int:
        return date.today().year - self.birth_year

def main():
    p = Person("Sophia", "S.", 1995)
    print("Full name:", p.full_name())
    print("Age (approx):", p.age())

if __name__ == "__main__":
    main()
```

Here the emphasis is on classes.

Basically, here we create a class, store data, and then work with that data. A class is a template for creating objects, in this case Person with the fields `first_name`, `last_name`, and `birth_year.`

full_name() is a method that returns the full name of each user added to the class. Same for age, which calculates the age. In the script we created an object and then printed its name and age.

The `str` here is a type hint.
The meaning of `def full_name(self) -> str:` is: *the function will return a string (*`str`*)*.

Send a ping every 120 seconds and report with the exact time and whether it worked or failed.

The script checks platform.system() to see whether the operating system is Windows or Linux, to know which arguments to use.

After that it runs the ping command using subprocess.run, and if res.returncode == 0 then the ping succeeded. If so, it also prints the time, the address, and the status of the ping..

The meaning of `def ping(host: str) -> bool:` is: the `host` parameter is supposed to be a string, and the function returns a boolean value (`True`/`False`).

The script here demonstrates running a command on a local Linux/Windows machine and then reading out the output.

Here the script, working closely with the requests library, gives the ability to send HTTP requests.

Question: what does this piece of code do

<!-- The source ends here with no example. -->

Short and correct answer: it ensures that the `main()` function will run only when the file is run as the main program (script), and will not run if the file is imported from another module.

What is `__name__`?

In Python, every file that gets interpreted is a *module*. Python gives every module a special variable called `__name__`.

If you run the file directly (for example `python myscript.py`) then `__name__` gets the string value `"__main__"`.

Likewise, if someone else imports the file (`import myscript`) then `__name__` will be the module's name (`"myscript"`), not `"__main__"`.
