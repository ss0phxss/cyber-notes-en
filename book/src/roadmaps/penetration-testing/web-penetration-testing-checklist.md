# WEB Penetration Testing Checklist

Recon

Things to check

Links

identify IP Addresses

Nmap

open ports,services running

Subdomains

are there any other subdomains used

Identify Technologies

iis,apache,wordpress,django,node,react, etc... use things like wappalyzer, and other methods.

Exposed Information

1) Google Dorking - are there any exposed documents, creds, admin panels, etc...
2) Github, Pastebin - are there any exposed source code, use github search, gitsecrets...

Directories and Files Enum

using ffuf and burp crawler (dont forget extensions)

URL Enum

using gau,waybackurls,hakrawler

Parameter Enum

paramspider, arjun

Finding Links in URL

linkfinder (check for broken link hijacking)

Client-Side JavaScript secrets

are there any secrets as passwords,api keys,etc... xkeys is a tool for this

Nuclei

run all templates

Exploiting

Things to check

Links

Open Redirect

Change arguments like url, redirect to another public address

CSRF

Check :
1) if requests can be submitted without cookie
2) what kind of cookie is present (JWT, MD5 etc)
3) check for samesite other headers that denies CSRF
4) token manipulation

HTTP Injection

Check if html objects can be injected to the front end of the side

Request smuggling

Check if we can submit two requests body in one POST request

XSS

Check for all XSS Kinds ( self, Reflected, Stored, DOM )

Template injection (client and server)

Check if server side is processing input without filtering - {{ 7\*7 }} for ex

SQL injection

1) Check for DB type submit payloads that matches DB type

SSRF

Check for arguments like url,

Missing headers

use nikto, look for commonly missed headers like anti-clickjacking,

XXE

Check for file upload and check if excel, word can be uploaded with malicious dtd/SYSTEM

Subdomain Takeover

Run nuclei with subdomain takeover templates

Race Condition

Submit two requests simultaneously and check for suspicious things

IDOR/ BOLA

Change arguments like Id, name, any related user and check if actions/ resources can be changed/ retrieved as another users.

OAUTH

Information disclosure

Try sending arguments with null, empty to crush the web application and get sensitive information.
All errors SHOULD return a generic error page to deflect attacks, any debugging information should not be returned, no status 500.

RFI/LFI

Search for arguments like file,path and do the classic ../../../ if Linux or ..\..\ if windows | for RFI just put remote computer hosting http server

403 Bypass

<https://github.com/lobuhi/byp4xx>

File Uploading

1) Check file extension validation (Important file extensions in git Tools/Wordlists/extensions.txt)
2) Check file validation by MIME Type, if you change the MIME, does it assume the file really is of that type?
3) Check for existence of file content validation mechanics on server-side such as Magic numbers, if there are none, look for ways to upload malicious files.
4) If extension validation is present, try to bypass using different methods such as multiple extensions,etc.

Rate Limit Bypass

1) Check there really is Rate-limit, check requests that are sensitive like authentication, file upload, etc...
2) Changing IP origin using headers (127.0.0.1)
3) Changing user-agents, cookies, and IP address

Directory traversal

2FA/OTP Bypass

Infrastructure

Things to check

Links

Wxposed service search

shodan, censys

WAF Detect & Bypass

Try using obfuscating tools like JJEncode and JSFuck on your payloads, on top of url encoding and etc.

<https://github.com/PortSwigger/bypass-waf>

Third Party Content

websites, domains and techonology

Backup & config leakage

Wayback, gau, ffuf

Testing

Things to chheck

Links

Business logic abuse

Find legitimate flows that can be abused (financial/workflow)

Manual workflow mapping, Burp

API auth & schema checks

Validate auth per-endpoint, schema enforcement

Postman, Burp, `jq`

GraphQL specific

Introspection, excessive depth, resolver auth

`graphqlmap`, introspection queries

OAuth / SAML checks

Redirect URIs, token claims, SAML signature validation

`jwt.io`, SAML debugging tools, Burp

Client-side storage & CORS

Check localStorage leaks, insecure CORS policies

Browser devtools, Burp

Automation / Snippets

Things to chheck

Links

Low-noise nuclei scans

Run info/severity-filtered template scans first

`nuclei -l hosts.txt -tags info -o out`

Directory fuzzing

Fast discovery of common directories and extensions

`ffuf -w wordlist -u https://target/FUZZ -e .php,.bak`

Param aggregation

Combine params from JS, wayback, swagger

`paramspider -d target.com -o params.txt`

Secret scanning

Automated repo/CI secret detection

`gitleaks detect -s . -r report.json`

Safe automation rules

Tag jobs by noise level and run passive→active→intrusive

Use script comments and schedules in CI

Cloud

Cloud

Cloud

IMDS / metadata access

Test for SSRF to instance metadata (IMDS)

SSRF to `http://169.254.169.254`, Burp Collaborator

Storage misconfigurations

Check public S3/Blob/GCS buckets & permissions

`s3recon`, `awscli`, `az storage`

IAM & privilege checks

Look for over-permissive roles, role chaining

`PMapper`, `ScoutSuite`, IAM policy review

Leaked cloud secrets

Scan repos/artifacts for cloud keys

`gitleaks`, `trufflehog`

Container / K8s weaknesses

Exposed Docker daemon, kubeconfigs, RBAC issues

`kube-hunter`, `trivy`, search for `kubeconfig`

More in-depth Check List

Information Gathering

Conduct Search Engine Discovery Reconnaissance for Information Leakage

Fingerprint Web Server

Review Webserver Metafiles for Information Leakage

Enumerate Applications on Webserver

Review Webpage Content for Information Leakage

Identify Application Entry Points

Map Execution Paths Through Application

Fingerprint Web Application Framework

Fingerprint Web Application

Map Application Architecture

Test Network Infrastructure Configuration

Configuration and Deployment Management Testing

Test Application Platform Configuration

Test File Extensions Handling for Sensitive Information

Review Old Backup and Unreferenced Files for Sensitive Information

Enumerate Infrastructure and Application Admin Interfaces

Test HTTP Methods

Test HTTP Strict Transport Security

Test RIA Cross Domain Policy

Test File Permission

Test for Subdomain Takeover

Test Cloud Storage

Identity Management Testing

Test Role Definitions

Test User Registration Process

Test Account Provisioning Process

Testing for Account Enumeration and Guessable User Account

Testing for Weak or Unenforced Username Policy

Authentication Testing

Testing for Credentials Transported over an Encrypted Channel

Testing for Default Credentials

Testing for Weak Lock Out Mechanism

Testing for Bypassing Authentication Schema

Testing for Vulnerable Remember Password

Testing for Browser Cache Weaknesses

Testing for Weak Password Policy

Testing for Weak Security Question Answer

Testing for Weak Password Change or Reset Functionalities

Testing for Weaker Authentication in Alternative Channel

Authorization Testing

Testing Directory Traversal File Include

Testing for Bypassing Authorization Schema

Testing for Privilege Escalation

Testing for Insecure Direct Object References

Session Management Testing

Testing for Session Management Schema

Testing for Cookies Attributes

Testing for Session Fixation

Testing for Exposed Session Variables

Testing for Cross Site Request Forgery

Testing for Logout Functionality

Testing Session Timeout

Testing for Session Puzzling

Input Validation Testing

Testing for Reflected Cross Site Scripting

Testing for Stored Cross Site Scripting

Testing for HTTP Verb Tampering

Testing for HTTP Parameter Pollution

Testing for SQL Injection

Testing for Oracle

Testing for MySQL

Testing for SQL Server

Testing PostgreSQL

Testing for MS Access

Testing for NoSQL Injection

Testing for ORM Injection

Testing for Client-side

Testing for LDAP Injection

Testing for XML Injection

Testing for SSI Injection

Testing for XPath Injection

Testing for IMAP SMTP Injection

Testing for Code Injection

Testing for Local File Inclusion

Testing for Remote File Inclusion

Testing for Command Injection

Testing for Buffer Overflow

Testing for Heap Overflow

Testing for Stack Overflow

Testing for Format String

Testing for Incubated Vulnerability

Testing for HTTP Splitting Smuggling

Testing for HTTP Incoming Requests

Testing for Host Header Injection

Testing for Server-side Template Injection

Testing for Error Handling

Testing for Error Code

Testing for Stack Traces

Testing for Weak Cryptography

Testing for Weak SSL TLS Ciphers Insufficient Transport Layer Protection

Testing for Padding Oracle

Testing for Sensitive Information Sent via Unencrypted Channels

Testing for Weak Encryption

Business Logic Testing

Introduction to Business Logic

Test Business Logic Data Validation

Test Ability to Forge Requests

Test Integrity Checks

Test for Process Timing

Test Number of Times a Function Can Be Used Limits

Testing for the Circumvention of Work Flows

Test Defenses Against Application Misuse

Test Upload of Unexpected File Types

Test Upload of Malicious Files

Client-side Testing

Testing for DOM-Based Cross Site Scripting

Testing for JavaScript Execution

Testing for HTML Injection

Testing for Client-side URL Redirect

Testing for CSS Injection

Testing for Client-side Resource Manipulation

Testing Cross Origin Resource Sharing

Testing for Cross Site Flashing

Testing for Clickjacking

Testing WebSockets

Testing Web Messaging

Testing Browser Storage

Testing for Cross Site Script Inclusion
