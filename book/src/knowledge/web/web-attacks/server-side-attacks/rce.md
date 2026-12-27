# RCE

Exploiting RCE (Remote Code Execution) is among the most desirable things that can happen in a test. What this exploit means is running malicious code on the server in one way or another.

A possible scenario:

Uploading a file to a site that doesn't verify the file's content and doesn't do validation. The file we uploaded is a PHP file with malicious content inside. The moment we get the server to access and run the file, we can basically get anything we want.

Common vectors for RCE in web applications:

- Command Injection
- Unsafe File Upload
- Vulnerable libraries
- Buffer Overflows
- Third-Party Components with RCE
- Remote eval()
