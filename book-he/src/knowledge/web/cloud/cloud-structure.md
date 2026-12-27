# איך ענן בנוי

השמות פה הם של AWS; אצל האחרים זה אותו מבנה.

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

| רעיון | AWS | Azure | Google Cloud |
|---|---|---|---|
| מכל של משאבים | Account | Subscription | Project |
| מכונה וירטואלית | EC2 | Virtual Machine | Compute Engine |
| קבצים ואובייקטים | S3 | Blob Storage | Cloud Storage |
| פונקציה בלי שרת | Lambda | Functions | Cloud Run functions |
| הרשאות | IAM | Entra ID ו-RBAC | IAM |
| לוג ביקורת | CloudTrail | Activity Log | Cloud Audit Logs |

## מי אחראי על מה

**Shared responsibility:** הספק שומר על החומרה והפלטפורמה; אתם שומרים על הזהויות, המידע, ההגדרות והקוד. כמה שאתם מנהלים פחות (מכונה, אז container, אז פונקציה), יש לכם פחות לעדכן.

## IAM בשלוש מילים

**Principal** (משתמש או role) מקבל או לא מקבל לעשות **action** על **resource**, לפי **policy**. ‏**Role** נותן הרשאות זמניות, וזה יותר טוב ממפתחות קבועים.

## איפה זה בדרך כלל נשבר

- bucket אחסון ציבורי.
- מפתחות גישה שנכנסו לקוד.
- policy עם `*` על action ועל resource.
- פורט ניהול פתוח לכל האינטרנט.
- [SSRF](../web-attacks/server-side-attacks/ssrf.md) שמגיע לשירות ה-metadata ‏(`169.254.169.254`) וגונב את ההרשאות של השרת. ב-AWS דורשים IMDSv2.

## תבניות cloud native נפוצות

| תבנית | הרעיון | מה בודקים |
|---|---|---|
| Microservices | הרבה שירותים קטנים מאחורי gateway | האם שירותים פנימיים בודקים הרשאות, או סומכים על ה-gateway? |
| Event driven | שירותים מדברים דרך broker | מי יכול לפרסם ל-topic? |
| Sidecar | container עוזר ליד האפליקציה | מה הוא חולק איתה? |
| Strangler fig | מעבירים מערכת ישנה לאט לאט | בנתיב הישן הבדיקות לרוב חלשות יותר |
| Sharding | מפצלים מידע בין מסדי נתונים | האם ה-tenant נבדק בכל shard? |
| Serverless | פונקציות שמופעלות מאירועים | הרשאות ה-role של הפונקציה, מידע באירוע שלא סומכים עליו |
| API gateway | כניסה אחת להכל | אפשר להגיע לשירות בלי לעבור בה? |

![Top 7 cloud native architecture patterns](../../../assets/cloud-native-patterns.png)

*תמונה: Vishakha Sadhwani ‏(@vsadhwani)*
