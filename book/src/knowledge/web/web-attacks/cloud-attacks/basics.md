# Cloud Exploitation: Basics

Read [How a Cloud Is Built](../../cloud/cloud-structure.md) first. Commands are AWS; the steps are the same elsewhere.

## The loop

**Get credentials → ask who you are → see what you may do → move or escalate → prove the impact.**

## 1. Where credentials come from

| Source | Look for |
|---|---|
| Code and git history | Access key IDs starting with `AKIA` |
| Front end files and mobile apps | Keys or config shipped to the user |
| Environment variables, CI logs | `AWS_SECRET_ACCESS_KEY` |
| A server you reached (SSRF, RCE) | The metadata service |

Keys starting with `ASIA` are temporary and also need a session token.

## 2. Who am I, and what may I do?

```bash
aws sts get-caller-identity
```

```bash
aws iam list-attached-user-policies --user-name NAME
```

```bash
aws s3 ls
```

Errors teach too: `AccessDenied` shows the call exists and you lack it.

## 3. Public storage

A bucket that answers without any credentials:

```bash
aws s3 ls s3://BUCKET --no-sign-request
```

## 4. The metadata service

From inside a server, this returns the role's temporary credentials. With IMDSv2 you first need a token, which a simple SSRF usually cannot get:

```bash
TOKEN=$(curl -s -X PUT http://169.254.169.254/latest/api/token -H "X-aws-ec2-metadata-token-ttl-seconds: 60")
```

```bash
curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/iam/security-credentials/
```

## 5. Privilege escalation

| Permission you have | Why it is enough |
|---|---|
| `iam:CreatePolicyVersion` | Rewrite a policy attached to you |
| `iam:AttachUserPolicy` | Attach the administrator policy to yourself |
| `iam:CreateAccessKey` | Make keys for a stronger user |
| `iam:PassRole` + `lambda:CreateFunction` + invoke | Run your code as a stronger role |

## Defend and detect

Short-lived roles instead of keys, least privilege, Block Public Access, IMDSv2, secret scanning, and alerts in **CloudTrail** on new keys, policy changes and calls from unusual places.

## Practice

Only your own account or a lab built for this: **flaws.cloud**, **flaws2.cloud** and **CloudGoat**.
