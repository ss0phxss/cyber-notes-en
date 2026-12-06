# XML External Entity (XXE)

An XXE attack is a security hole where you pass in XML that contains external entities. If the server's parser allows interpreting external entities, the server-side code may read local files, make external network requests, or leak sensitive information.

### What is XML?

XML (Extensible Markup Language) is a markup language whose purpose is to store and transfer data in an orderly and clear way between different systems (such as between a server and an application).

```
<user>
  <name>Sophia</name>
  <role>Admin</role>
</user>
```

Here there are tags (`<name>`, `<role>`) that contain data.
The advantage is that the structure is clear, you can understand that this is a user named Sophia whose role is Admin.

#### Common entity types

General entities - replaced directly inside the body of the XML (`&name;`).

Parameter entities - used inside the DTD itself (they look like `%name;`) and are meant for extending the DTD.

Internal entities - entities that are defined inside the DTD with direct content (not external).

External entities - the ones that point outward (files/URLs).

#### Why is it a problem security-wise?

If the parser allows access to external entities without restriction, an attacker can make the server:

read internal files (config files/secrets),

make requests to an internal network (SSRF-like)

The attack shows up like this:

For example, a site that works with XML to check stock in a store, where the query looks like this:

<!-- The source ends here with no example. -->

During the exploit,

<!-- The source ends here with no example. -->

The following part, `<!DOCTYPE ... [ ... ]>`, is the DTD embedded in the document. Inside the DTD an entity named `sophia` is defined.

The definition `<!ENTITY sophia SYSTEM "file:///etc/passwd">` says: the entity `sophia` is external (SYSTEM) and points to the resource `file:///etc/passwd` (a file on the system).

Inside the body of the XML, `&sophia;` appears inside the `<productId>` tag. At parsing time the parser will replace `&sophia;` with the content of the external resource (that is, with the content of `/etc/passwd`) if the option to load external entities is enabled.

The result is that `<productId>` won't contain a regular product ID but the text that exists in the file `/etc/passwd`. If the application returns the document or the productId value in its response to the client, the file's internal content is exposed outward - taadaaam.

[https://github.com/payloadbox/xxe-injection-payload-listgithub.com](https://github.com/payloadbox/xxe-injection-payload-list)

#### What is XInclude?

XInclude is a mechanism in XML that lets you "include" external XML snippets or text into a document using the `<xi:include .../>` tag.

This is legitimate when building complex documents, but dangerous if user input is inserted into the document without filtering.

#### How an XInclude attack works

An application inserts user input into an XML document that's generated on the server side (for example an internal SOAP request).

The attacker doesn't control the whole document (so can't add a DOCTYPE and carry out a classic XXE), but can insert an `xi:include` tag inside a given value.

If the XML parser supports XInclude and processes the include, the tag will cause the content of the file/URL referenced in `href` (for example `file:///etc/passwd`) to be included in the document, and so expose/transfer internal resources.
