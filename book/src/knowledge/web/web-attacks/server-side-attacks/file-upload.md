# File Upload

An attack that exploits a lack of restrictions on uploading content. For example, in the part of the site where we can upload a profile picture, we could also upload an exe file that will run every time someone clicks on our profile. This is possible in cases where there's no regulation of which files can be uploaded. This attack can be very dangerous, because the code that runs can open a shell for the attacker.

### **Common restrictions:**

File size limit

File type limit

CONTENT-TYPE header

Dynamic scanning of files

![](../../../../assets/c94518f10055.png)

### Bypassing restrictions:

Using DOUBLE EXTENSION - bypassing a check by deception, image.jpg.php, or using uppercase letters.

Editing the CONTENT-TYPE header in the request.

Deception through BYTE SPOOFING - editing the first bytes of the file to the bytes of a legitimate type, which fools the mechanism that scans the files. echo -e '\xFF\xD8\xFF' >> shell.php

Using ZIP.

### Techniques:

### Uploading a .jsp file into the web tree

Uploading a file that can be executed on the server side into a folder that serves files - causes the server code in the file to run under the permissions of the web process.

Through this exploit you can gain remote control of the server, run commands, or load tools that allow further internal compromise.

### Uploading an image file that exploits a vulnerability in an image-processing library

An image file that contains special metadata that can cause an error or an exploit in the code that decodes the image (the library), so that the processing itself causes code execution.

### Uploading huge files (File-space DoS)

Uploading large or many files until a shortage of storage space or resources causes a denial of service or hurts the system's performance.

This technique lets you take a service down or make life harder for the DevOps people, and so create easy access for further attacks or cause damage.

## Overwriting critical files

Sending a file with a name that contains a relative path or special symbols to get the file saved in a place it isn't supposed to have access to, or to replace an existing file.

This allows corruption of system files, creating a web shell in place of a legitimate file, or exposing information by replacing critical files.

### XSS through a file

A file that contains HTML/JS or templates that will be inserted into the DOM and cause code to run on the client side when other users open the page.

### Content Hijacking

Media files like JPG with embedded or sophisticated content that may contain components that cause code to run on the client side or exploit weaknesses in browsers/plugins.
