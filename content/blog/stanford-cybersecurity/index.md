---
title: "Advanced Cybersecurity (Stanford Online) Course Notes (WIP)"
date: 2026-12-01
description: "My course notes from Stanford Online's Cybersecurity for Professionals, covering core security concepts, threats, and defenses."
tags: ["cybersecurity", "security", "stanford", "course-notes"]
categories: ["Engineering"]
---
## 	XACS101: Foundations of Information Security
### Motivation
#### Security Goals
##### Security is holistic
- Policies ("what") and Procedures ("how")
- Technological Security
    - Application security
    - Operating System Security
    - Network Security
    - Cloud Security
- Physical Security
- all are required
- Policies and Procedures
    - What are the right policies and procedures for your organization? (e.g. compliance standards, customer data regulations)
    - Guard sensitive corporate and consumer information
    - Security is everyone's job: employees need to be aware, be educated, be somewhat paranoid and vigilant
    - e.g. social engineering attack - taking advantage of unsuspecting employees (e.g. phishing, malware)
- Technological Security
    ![Web Server DB Browser diagram](images/web-server-browser.png)
    - No flaws in identity verification process
    - Configure server correctly
        - local files
        - database content
    - Interpret data robustly
    - Apps (e.g. servers) use OS for many functions
    - OS and apps likely contain vulnerabilities - need to regularly download patches to eliminate vulnerabilities
    - Cloud Security: virtual private networks
    - Data Centers / Networks Security: firewalls
    - Many additional tools: IDS/IPS, Anti-DDoS, MFA, Endpoint protection, WAFs, FIM, etc.
- Physical Security
    - Limited access to physical space to prevent asset theft and unauthorized entry
    - Protecting against information leakage and document theft
    - e.g. dumpster diving - gathering sensitive information by sifting through the company's garbage
##### Security concepts

| Key Goals |
|:---------:|
| Authentication |
| Authorization |
| Confidentiality |
| Data/Message Integrity |
| Accountability |
| Availability |
| Non-Repudiation |

- Archetypal characters:
    - Alice and Bob = good guys
    - Eve = passive eavesdropper
    - Mallory = active eavesdropper (can change bits, etc.)
    - Trent = trusted by Alice and Bob
- Authentication
    - Identity verification
    - How can Bob be sure that he is in communication with Alice?
    - 3 general ways:
        - something you know (passwords)
            - pros: simple to implement, simple for users to understand
            - cons: easy to crack unless user chooses strong ones, passwords are reused many times
            - One-time Password (OTP): different password used each time, but it is difficult for user to remember all of them
        - something you have (tokens)
            - One-Time Password / Authentication App: new password each time user logs in / push notification / Bluetooth
            - Smart Card: tamper-resistance, stores secret information, entered into a card reader
            - ATM Card
            - strength of authentication depends on difficulty of forging
        - something you are (biometrics)
            - effectiveness vs. social acceptance
            - pros: "raises the bar"
            - cons: false negatives/positives, social acceptance, key management, false negatives = impostor accepted, false positive = authentic user rejected
            - e.g. fingerprint, palm scan, retinal scan, voice ID, facial recognition, signature dynamics
    - Multi-factor authentication: methods can be combined (i.e. ATM card + PIN)
    - Who is authenticating whom?
        - person-to-computer?
        - computer-to-computer?
    - 3 types (e.g. SSL):
        - Client Authentication: server verifies client's ID
        - Server Authentication: client verifies server's ID
        - Mutual Authentication: client and server
    - Authenticated user is a "Principal"
- Authorization
    - Checking whether a user has permission to conduct some action
    - Identity vs. Authority
    - Is a "subject" (Alice) allowed to access an "object" (open a file)?
    - Access Control List (ACL) - mechanism used by many operating systems to determine if users are authorized to conduct different actions
        - set of three-tuples: <User, Resource, Privilege>
        - specifies which users are allowed to access which resources with which privileges
        - privileges can be assigned based on roles (e.g. admin)
    - Access Control Models
        - ACLs used to implement these models
        - Mandatory: computer system decides exactly who has access to which resources
        - Discretionary (e.g. UNIX): users are authorized to determine which other users can access files or other resources that they create, use, or own
        - Role-Based (Non-Discretionary): user's access and privileges determined by role
    - Bell-LaPadula Model
        ![Bell-LaPadula](images/bell-lapadula.png)
        - Classifications:
            - top secret
            - secret
            - confidential
            - unclassified
        - 3 rules/properties:
            - simple property
            - *-property (confinement)
            - tranquility property
- Confidentiality
    - Goal: keep the content of communication or data on storage secret
    - e.g. Alice and Bob want their communications to be secret from Eve
    - key - a secret shared between Alice and Bob
    - Sometimes accomplished with cryptography, steganography, access controls, database views
- Data/Message Integrity
    - Data Integrity = no corruption
    - Man in the Middle attack: has Mallory tampered with the message that Alice sends to Bob?
    - Integrity Check: add redundancy to data/messages
    - Techniques:
        - Hashing (SHA-256, etc), Checksums (CRC, etc)
        - Different from confidentiality:
            - A --> B: "The value of X is 1" (not secret)
            - A --> M --> B: "The value of X is 10,000" (BAD)
            - A --> M --> B: "The value of Y is 1" (BAD)
- Accountability
    - Able to determine the attacker or principal
    - Logging and audit trails
    - Requirements:
        - Secure time-stamping (OS vs. network)
        - Data integrity in logs and audit trails, must not be able to change trails, or be able to detect changes to logs (e.g. FIM/Tripwire)
        - Otherwise attacker can cover their tracks
- Availability
    - Uptime, free storage
        - e.g. system downtime limit (zero-downtime deployment)
        - e.g. web server response time
    - Solutions:
        - Add redundancy to remove single point of failure
        - Multiple tracks (can also be used to test patches)
        - Impose "limits" that legitimate users can use
    - Goal of DoS (Denial of Service) attacks is to reduce availability
        - Malware used to send excessive traffic to victim site
        - Overwhelmed servers cannot process legitimate traffic
- Non-repudiation
    - Undeniability of a transaction
    - e.g. Alice wants to prove to Trent that she did communicate with Bob
    - Generate evidence/receipts (digitally signed statements)
    - Often not implemented in practice, credit card companies become de facto third-party verifiers
##### Concepts at work
- Availability
    - Amazon ensures its website is running 24/7
- Authentication
    - Bob authenticates himself to amazon.com
    - amazon.com authenticates itself to Bob
- Confidentiality
    - Bob's browser and Blu-Ray-Factory web server set up an encrypted connection securely
- Authorization
    - Amazon consults database to check if Bob is authorized as a "Prime" user to get free shipping
- Message/Data Integrity
    - Checksums are sent as part of each TCP/IP packets exchanged (+SSL uses MACs)
- Accountability
    - Amazon logged that Bob placed an order for "Foundations of Security"
- Non-repudiation
    - Typically not provided with websites since TTP required
#### Common Attacks
#### Attacker Lifecycle
#### Mega Breaches

## XACS134: AI Security

## XACS130: Using Cryptography Correctly

## XACS131: Writing Secure Code

## XACS133: Web Security

## XACS235: Cloud Security

## XACS255: Network Security