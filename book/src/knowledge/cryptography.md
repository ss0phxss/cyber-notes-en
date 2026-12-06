# Cryptography

> **Draft.** This page is unfinished in the original; it is translated as written.

I haven't finished, and I haven't even started either

## Hash:

Hashing is the act of transforming information from one state to another. The operation is one-way, meaning you can turn data into a hash, but there's no way to turn the hash back into the data. The main purpose of a hash is to serve as a signature and to verify the integrity of certain files, data, content. A hash is always a string with a defined, equal length, no matter how long the input is.

A hash function is defined by two properties: fast computation and avoiding collisions (duplicates).

There are two types of hashes - a basic hash and a cryptographic hash.

Hash tables are tables that represent data structures that allow fast access to data according to a hash function. While the function works, a given value gets a position in the table so it can be stored quickly and accessibly. When you want to retrieve the data, you run the hash function again on the same value and get its position in the table. A regular hash is used for hash tables.

A cryptographic hash is meant to be resistant to recovery (finding the source) and to collisions, and to serve as verification for information security, signatures, storing passwords. A small change in the original input causes a significant change in the hash, so cryptographic hashes are a reliable source for data integrity.

### What is a COLLISION?

A situation where two different inputs lead to the same output after a hashing algorithm. This is possible in very rare cases.

### The MD5 algorithm:

A hashing algorithm that produces a 128-bit hash, whose purpose is to convert any variable-length input into a fixed output. The algorithm is one-way and sensitive to changes, but it can be subject to collisions and brute force attacks.

### The SHA algorithm:

SHA is a set of cryptographic hash functions, meant to produce a fixed output of a certain size from any input.

The number in the name (such as SHA1, 2, 224, 512) represents the hash length. 0-1 represent a size of 160 bits, but weaknesses were found in them, such as vulnerability to COLLISIONS. Because of these problems this type of encryption isn't intended for use. SHA2 represents the range of versions from 224 up to 512; the most common is 256 and it's used for storing passwords, signatures, file checks. Another type is SHA3, and this version was meant to replace other algorithms. It doesn't produce a fixed-length output and uses different algorithms for each input, and it's based on KECCAK.

![](../assets/544f0c76a559.png)

### What is HMAC?

The HMAC solution (or HASH BASED MESSAGE AUTHENTICATION CODE) is a cryptographic identification and authentication technique that uses a hashing function and a secret encryption key.

The purpose of HMAC is to ensure that while data is in transit the message wasn't changed and stayed intact, and that it was sent from a trusted source, meaning that whoever sent the message really holds the secret key. If the message or the key were changed, HMAC won't be able to match the values and a wrong value will result.

First, communication is created between 2 parties. One sends a message, it's encrypted with a secret key that both parties have. Then the message goes through hashing. The message arrives at the receiving party (the client) together with the hash that was created at the start; it compares the hash of the message that was received with the one that left the sender, and if they're equal, the message arrived intact.

![](../assets/bf0b5b751960.png)

## Symmetric encryption:

Symmetric encryption is an encryption method that uses one key, both for encryption and for decryption. This means both sides should have the same key in order to know how to decrypt the data exchanged between them.

Symmetric encryption is fast, efficient and fairly reliable, but on the other hand, in order to decrypt the data, the key has to somehow get from one user to the other. In addition, you can't necessarily tell who encrypted the data, because everyone has the same key.

Symmetric encryption can be done using block or stream techniques.

Blocks - an algorithm that works on a block of data of fixed size (16 bytes); each block goes through an encryption process using mathematical operations.

Stream - an algorithm that encrypts the message bit by bit, using a keystream sequence generated in real time and then XORed with it. Very usable in real time, for example for encrypting video, VOIP and more…

### AES encryption, what's the algorithm behind it?

AES encryption is a symmetric encryption algorithm. It's the modern standard for encrypting data and is used in tons of technologies, like VPN, HTTPS, encrypted files and more…

In this algorithm every input is divided into fixed blocks of 16 bytes (128 bits).

Keys are 128, 192, or 256 bits long, which determines the strength of the encryption. The encryption actually happens in rounds; the bigger the key, the more rounds there are.

Because AES works only with blocks, meaning only on 16 bytes, "modes" are used to encrypt data of variable length.

ECB - each block is encrypted separately, same input = same result, patterns can leak. (not usable today)

CBC - each plaintext block is XORed with the block before it, then each block is encrypted with a symmetric key, the encrypted block is XORed into the next plaintext block, and so it goes until the end. The first block is XORed with an IV - a random value the length of the block.

GCM - first a block goes through CTR, encrypting data using a counter + nonce to create a keystream, and then XOR with the plaintext. Throughout the whole process the blocks are considered independent and not really dependent on each other. For authentication, GHASH is performed - computing an authentication tag over the encrypted content to ensure authenticity. This is the most secure mode, and it's the one used in TLS.

### What are blocks? S BLOCKS?

The S BOX is a table of 256 values. This table lets you perform an input-output substitution in different groups according to a predefined table.

![](../assets/fbf561d82b0c.png)

The s box is a non-linear function built on - the inverse in a finite field (GF(2^8)), an affine transformation. The goal is to create data confusion to prevent correlation and key recovery.

How do you recognize the use of an S box in assembly?:![](../assets/2f03978ce70d.png)

In assembly, using an S box table usually looks like access to a constant table with a variable index.

Basically there's a 256-byte table that you can spot in the data section, or inside the code itself. There's dynamic access to the table according to memory values.

So when you see the use of an s box in code, you can tell it's symmetric encryption..

In addition, you can recognize encryption by spotting fixed loops of 10/12/14 rounds

### What is a LAYOUT table?

In symmetric encryption every 128-bit block is mapped to a 4x4-byte matrix. This structure is the layout table. With this arrangement of data, all the encryption steps are performed on rows and columns of a matrix.

In assembly you can recognize layout tables by 4x4 tables that go through xor or shift, or other mathematical operations.

![](../assets/4781bb453608.png)

Plaintext = 00 11 22 33 44 55 66 77 88 99 AA BB CC DD EE FF![](../assets/bbb34576ff71.png)

Write a Python script that encrypts and decrypts text with AES CBC MODE.

## Asymmetric encryption:

Asymmetric encryption is an encryption method that uses two keys, one key for encryption (public key) and one for decryption (private key).

The public key is decrypted with the recipient's private key, so even if someone gets hold of the public key, they won't be able to decrypt it without the private key.

### How does RSA work mathematically?

The RSA encryption method is an old method based on number theory. Its security rests on the difficulty of factoring very large prime numbers.

Key generation stage:

Choosing two large numbers

What is the digital signature process with RSA?

Why is asymmetric encryption slower than symmetric?

What is PADDING like PKCS or OAESP and why is it needed?

### DIFFIE HELLMAN and ELLIPTIC CURVE:

How does the protocol work and what's the problem if there's no identity verification?

What's the advantage of CURVE25519 or SECP256K1 over RSE?

What is ECDSA and how is it different from signing with RSA?

What are the risks when using weak parameters in protocols like DH?

What's the downside of using ECB?

What is an INITIALIZATION VECTOR and why is it important that it be different for every encryption?

How do you use AES-GCM and why is it preferred?

How do you exploit a lack of encryption?

How do you bypass encryption?

What is a known-plaintext attack and what can be learned from it?

How does a padding oracle attack work?

What's the difference between chosen-ciphertext and chosen-plaintext?

What is a downgrade attack in a protocol like TLS?

What's the danger of reusing the same key and the same IV?

If an attacker managed to change an encrypted ciphertext, can they affect the decrypted plaintext in some way? In which situations yes?

Is it possible to hide the fact that encrypted data exists? If so, which techniques are used (steganography, deniable encryption)?

How would you build a secure hash-based password system?

Why is it important to use existing cryptography libraries and not write from scratch?

<https://tryhackme.com/room/attackingecboracles>

<https://tryhackme.com/room/paddingoracles>

<https://tryhackme.com/room/chrome>

<https://tryhackme.com/room/cryptofailures>

How would stealing a key allow exploiting encryption on the other side

## PKI

PKI - public key infrastructure, a system of rules, services, processes that manage public and private keys and digital certificates (certificates).

PKI consists of:

- A key pair, public and private
- A CA authority
- Digital certificates (certificates)
- CRL and OCSP

### What is the role of the Certificate Authority?

A CA, or by its full name Certificate Authority, is a main signing authority for issuing certificates on the network and the internet.

There are several types of CA - internal (in-network) and public (internet):

The internet one is a signing authority that's recognized by the public (and by all browsers) - it's on the built-in list of trusted authorities in every browser, operating system, phone and so on…

For example, the well-known authorities on the internet are DigiCert, Sectigo, Let's Encrypt and more. These are the main bodies that sign the certificates of Google, Meta, Amazon and the like.

The network CA is an internal signing authority of an organizational network. It isn't recognized by the public, and its purpose is to verify communication between components in the network. It works with its own root certificate, installed manually on every machine in the network that wants to "trust" it.

Every machine in the network gets a certificate signed by the CA, using a secret key. The main risk is exposure of this key, and thus the creation of forged certificates, which in short - makes the network no longer trustworthy.

In an internal network the CA is distributed through GPO, so every computer and server in the network that joins the domain gets the internal root CA into its trusted authorities. In addition you can add it manually into a browser or operating system.

### X.509 digital certificate / certificate:

A file that contains the domain name, a public key, validity period, the name of the signing authority and the signature itself. Their purpose is to identify and verify an entity and associate it with a public key. Whoever issues the certificate is the CA, which verifies the identity, and then signs the certificate, so that other entities in the network will also know how to verify it.

Certificates are verified through a check during the communication process between parties on the network.

When it's a website - the browser verifies that the validating authority (CA) exists in the store of trusted bodies - the trust store. If it's found, it checks that the certificate itself is trustworthy.

It's the same in an internal network, in communication between parties on the network: a server that initiates a connection to a component on the network receives its certificate and verifies it against its local store of trusted certificates - also a trust store.

### What's the difference between a certificate chain and a single certificate?

A single certificate - one certificate that contains information about a specific entity, like a website or server, and its public key. This certificate isn't necessarily verified, it just provides general information.

A certificate chain, on the other hand, includes a certificate that was signed by a certificate above it, like a root CA. Because the client trusts the root, it will automatically trust this certificate too.

And in fact a certificate chain consists of a root CA, an Intermediate CA and an End entity CA.

![](../assets/d95ab040b3e9.png)

### What is a certificate Fingerprint and why is it important?

Performing FINGERPRINTING on a certificate is basically a security step; it's a unique string that represents a digital certificate using a hash. Any change in the certificate creates simple, fast and unchanging verification and identification of a certificate.

### What is a Self-signed certificate, and why is it dangerous (or allowed) in certain situations?

A self-signed certificate is a TLS certificate or other certificate that is signed by itself, meaning the issuer is the same entity that receives the certificate.
This situation happens when there's no external authoritative entity (CA) that can sign the certificate.

Although it's a certificate for all intents and purposes, it isn't really verified, so it doesn't protect against attacks like MITM, since the attacker can also create such a certificate for themselves.

### What are Key Usage and Extended Key Usage in a certificate?

The key usage is a field responsible for defining a role for the key in the certificate, to prevent improper use of the key (a key meant for encryption won't be used to sign files).
The EKU is another field that gives a more precise definition of the certificate's use, for example - TLS WEB AUTHHENTICATION or CODE SIGNING, EMAIL PROTECTION and more..
This field is important, because it lets you define exactly the purpose of a certificate. Browsers and servers can filter according to the EKU defined in the certificate.

What is an EV Certificate and what sets it apart from DV and OV?

Why is it important to set a short validity period for certificates (short-lived certificates)?

If an attacker manages to steal a valid certificate of a website - what are the consequences?

Why doesn't TLS 1.3 allow encryption with RSA alone anymore?

How does a certificate fit into the TLS protocol during the Handshake?

How do we protect an internal CA in an organization from attackers?

How do you prevent attackers from using valid certificates for malicious purposes (like signed spyware)?

## WEB and encryption:

The default state in HTTP is no encryption, but by adding the TLS protocol, you can get the secure version, which is HTTPS.

In the communication process between the client (browser) and the server, a key exchange takes place, authentication with a handshake, and then an encrypted connection is created.

Every site considered secure (meaning supported by HTTPS) has a certificate. It's a cryptographic file that the server sends to the browser (Google) to identify itself, and basically to present itself as a trusted server. Every browser has a list of trusted CAs, meaning whoever signed that certificate must be verified by the browser.

If the server isn't secure, there can be a situation where it's exploited in various ways, but the most common are - MITM, DNS spoofing and more…

<https://tryhackme.com/room/adcertificatetemplates> <https://tryhackme.com/room/publickeyinfrastructure> <https://tryhackme.com/room/publickeycrypto>
