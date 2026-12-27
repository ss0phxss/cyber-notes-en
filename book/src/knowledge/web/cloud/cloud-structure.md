# How a Cloud Is Built

The names below are AWS; the shape is the same elsewhere.

```text
Organization
└── Account (the security and billing boundary)
    ├── IAM: users, roles, policies   (global)
    └── Region (for example eu-west-1)
        └── VPC (your private network)
            ├── Public subnet  -> load balancer
            └── Private subnet -> servers, database
                (a subnet lives in one Availability Zone)
```

| Idea | AWS | Azure | Google Cloud |
|---|---|---|---|
| Container of resources | Account | Subscription | Project |
| Virtual machine | EC2 | Virtual Machine | Compute Engine |
| Files and objects | S3 | Blob Storage | Cloud Storage |
| Function without a server | Lambda | Functions | Cloud Run functions |
| Permissions | IAM | Entra ID and RBAC | IAM |
| Audit log | CloudTrail | Activity Log | Cloud Audit Logs |

## Who is responsible for what

**Shared responsibility:** the provider secures the hardware and the platform; you secure your identities, data, configuration and code. The less you manage (virtual machine, then container, then function), the less is yours to patch.

## IAM in three words

A **principal** (user or role) is allowed or denied an **action** on a **resource**, by a **policy**. A **role** gives temporary credentials, which is better than long-lived keys.

## Where it usually breaks

- A public storage bucket.
- Access keys committed to code.
- A policy with `*` for action and resource.
- A management port open to the whole internet.
- [SSRF](../web-attacks/server-side-attacks/ssrf.md) reaching the metadata service (`169.254.169.254`) and stealing the server's role credentials. On AWS, require IMDSv2.

## Common cloud native patterns

| Pattern | Idea | Check as a tester |
|---|---|---|
| Microservices | Many small services behind a gateway | Do internal services authorize, or trust the gateway? |
| Event driven | Services talk through a broker | Who may publish to a topic? |
| Sidecar | A helper container beside the app | What does it share with the app? |
| Strangler fig | Move an old system out gradually | The old path often keeps weaker checks |
| Sharding | Split data across databases | Is the tenant checked on every shard? |
| Serverless | Functions triggered by events | Function role permissions, untrusted event data |
| API gateway | One entry point | Can a service be reached around it? |

![Top 7 cloud native architecture patterns](../../../assets/cloud-native-patterns.png)

*Image: Vishakha Sadhwani (@vsadhwani)*
