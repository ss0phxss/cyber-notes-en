# Cloud Exploitation: Basics

קראו קודם את [איך ענן בנוי](../../cloud/cloud-structure.md). הפקודות פה של AWS; אצל האחרים הצעדים אותו דבר.

## הלולאה

**משיגים הרשאות → שואלים מי אני → בודקים מה מותר → זזים או מסלימים → מוכיחים השפעה.**

## 1. מאיפה מגיעים מפתחות

| מקור | מה לחפש |
|---|---|
| קוד והיסטוריית git | Access key IDs שמתחילים ב-`AKIA` |
| קבצי front end ואפליקציות מובייל | מפתחות או config שמגיעים עד למשתמש |
| משתני סביבה, לוגים של CI | `AWS_SECRET_ACCESS_KEY` |
| שרת שהגעתם אליו (SSRF, ‏RCE) | שירות ה-metadata |

מפתחות שמתחילים ב-`ASIA` הם זמניים וצריך איתם גם session token.

## 2. מי אני ומה מותר לי?

```bash
aws sts get-caller-identity
```

```bash
aws iam list-attached-user-policies --user-name NAME
```

```bash
aws s3 ls
```

גם משגיאות לומדים: `AccessDenied` מראה שהקריאה קיימת ואין לכם הרשאה.

## 3. אחסון ציבורי

bucket שעונה בלי שום הרשאות:

```bash
aws s3 ls s3://BUCKET --no-sign-request
```

## 4. שירות ה-metadata

מתוך השרת, זה מחזיר את ההרשאות הזמניות של ה-role. עם IMDSv2 צריך קודם token, ו-SSRF פשוט בדרך כלל לא יכול להשיג אותו:

```bash
TOKEN=$(curl -s -X PUT http://169.254.169.254/latest/api/token -H "X-aws-ec2-metadata-token-ttl-seconds: 60")
```

```bash
curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/iam/security-credentials/
```

## 5. העלאת הרשאות

| ההרשאה שיש לכם | למה זה מספיק |
|---|---|
| `iam:CreatePolicyVersion` | לשכתב policy שמחוברת אליכם |
| `iam:AttachUserPolicy` | לחבר לעצמכם policy של administrator |
| `iam:CreateAccessKey` | ליצור מפתחות למשתמש חזק יותר |
| `iam:PassRole` + `lambda:CreateFunction` + הפעלה | להריץ את הקוד שלכם כ-role חזק יותר |

## הגנה וזיהוי

roles זמניים במקום מפתחות, least privilege, ‏Block Public Access, ‏IMDSv2, סריקת סודות, והתראות ב-**CloudTrail** על מפתחות חדשים, שינויי policy וקריאות ממקומות חריגים.

## תרגול

רק בחשבון שלכם או במעבדה שבנו בדיוק לזה: **flaws.cloud**, ‏**flaws2.cloud** ו-**CloudGoat**.
