# Privilege Escalation

- מה זה lateral movement?

ה-lateral movement הוא שלב בתקיפה על רשת שבו יש כבר גישה ראשונית במערכת אחת ועכשיו אנחנו מנסים לזוז ולהתרחב למערכות נוספות.

המטרה הסופית היא להגיע לנכסים שימושיים וחשובים, כמו DC, שרתים חזקים, DB ועוד..

- איך ניתן לנוע בצורה ״אנכית״ ברשת?

בדרך כלל זה מבוצע באמצעות שימוש בסיסמאות או טיקטים (תקיפות קרברוס - מפורט בחלק על הדומיין)

ניצול של פרוטוקולים פנימיים כמו SMB, RDP, WMI, WINRM ועוד (מפורט ב-רשת)

וכמובן טכניקות LOTL - living off the land שיפורטו בהמשך למטה.

- What the - WINDOWS POTATO

תפו׳׳ד, או בשמו הלועזי potato זה משפחת POCים ב-windows שמאפשרים הסלמת הרשאות ממשתמש מקומי לחשבון system, שזה החשבון החזק ביותר שקיים במערכת.

בווינדוס לכל משתמש יש טוקן משלו שהוא מתאמת איתו בדומיין, העניין הוא שיש משתמשים עם הרשאות מיוחדות שמאפשרות להם להתחזות למשתמשים אחרים. לפעמים ההחלטה הזו נובעת מאיזו קונפייגורציה של מערכת שזקוקה להרשאות האלה, אבל לרוב אין בזה צורך, אבל! אם יש משתמש (בדר׳׳כ חשבון שירות) עם הרשאה כזו הוא נהיה קורבן קל לתקיפות תפו׳׳ד.

הרשאות מדוברות:

SeImpersonatePrivilege

שירות שמקבל התחברות ממשתמש עם הרשאות גבוהות יכול להשתמש בטוקן של המשתמש החזק.

SeAssignPrimaryTokenPrivilege

מאפשר לעשות assign לטוקן של משתמש אחר לתהליך חדש.

המטרה בתקיפות תפו׳׳ד היא לבצע מניפולציה שתגרום לשירות שרץ כ-system לבצע אינטראקציה ואימות מול החשבון שיש לו את ההרשאות המדוברות (שבאחיזת תוקף), השירות מצמיד טוקן system ואז החשבון המרושע גונב את אותו הטוקן.

לא מסובך יותר מידי.

אז מה אנחנו צריכים כדי לנצל תפו׳׳ד כמו שצריך?

מערכת הפעלה < windows 10.

גישה מקומית לאותה המערכת.

הרשאה מיוחדת של העתקת טיקטים.

פעילות השירות הפגיע (DCOM, Spooler, RPCSS וכו׳…).

סוגי תפו׳׳דים:

Hot Potato (2016) – NBNS spoofing + SMB/HTTP relay.

Rotten Potato (2016) – שימוש ב־NTLM reflection.

Juicy Potato (2018) – DCOM token abuse (הכי מוכר).

Sweet Potato (2019) – שילוב Spooler + COM.

Rogue Potato (2020) – עקיפת חסימה עם IPv6.

PrintSpoofer (2020) – שימוש ישיר ב־Print Spooler.

GodPotato (2021) – RpcSS abuse (הכי עדכני בזמנו).

- הוצאת סיסמאות מהזכרון ומהקבצים במחשב:

יש מספר דרכים שבאמצעותן ניתן להוציא, לוקאלית, סיסמאות, בין אם מדובר ב-windows ובין אם ב-linux.

במערכת הפעלה windows:

1. זיכרון LSASS - תהליך שמנהל פרטי הזדהות לצורך אימות מול AD ועוד, נשמרים פרטים וסיסמאות של משתמשים שהיו מחוברים למערכת, ביניהם - ntlm hashes, krb tickets, plain-text passwords. ניתן להשיג את המידע הזה באמצעות קריאת זיכרון, מה שבדר׳׳כ מבוצע עם כלי כמו mimikatz.
2. קובץ SAM - קובץ ששומר בו את כל החשבונות משתמשים המקומם כדי לאמת משתמשים לוקאליים בלי צורך ב-AD.

C:\Windows\System32\config\SAM , C:\Windows\System32\config\SYSTEM

ניתן לקרוא את הקבצים עם הרשאות אדמין או במצב boot, או עם כלים samdump2.

1. דפדפן - ניתן למשוך סיסמאות ששמורות ב-chrome או firefox מתוך הקבצי appdata

%LocalAppData%\Google\Chrome\User Data\Default\Login Data

1. ממשק Credential Manager - מאפשר לשמור סיסמאות של אתרים, רשתות, RDP, שירותי ווינדוס וככה בעצם מאפשר לא להתחבר כל פעם עם סיסימא.

%SystemDrive%\Users\
<User>\AppData\Local\Microsoft\Credentials\

%SystemDrive%\Users\<User>\AppData\Roaming\Microsoft\Credentials\

את הסיסמאות גם ניתן למשוך עם API של WCM (בשמו המלא credential manager).

הכל באמצעות mimikatz גם כן.

1. גניבת טוקנים כמובן - קלאסיקה.
2. תוכנות כמו PuTTY או Moba - תוכנות להתחברות מרוחקת עם טרמינל שומרות בקבצים שלהן תיעודי סשנים ופרטי התחברות.

MobaXterm: %USERPROFILE%\Documents\MobaXterm\MobaXterm.ini
PuTTY: Registry: HKEY\_CURRENT\_USER\Software\SimonTatham\PuTTY\Sessions\

במערכת הפעלה linux:

1. קובץ etc/shadow/ - מכיל את כל ההאשים של הסיסמאות משתמשים במערכת, בגישת root.
2. ממשק PAM - מנהל תהליכי אימות והזדהות בלינוקס, כמו sudo ו-su. כמובן גם כן בגישת root, או מנהל המערכת. אם הקונפיגורציה של הקובץ לקויה, אפשר אולי לקרוא את המידע (/etc/pam.d/)
3. מפתחות SSH KEYS - מפתחות שמאפשרים התחברות למכונות אחרות בלי סיסמא, הסיסמאות מנוהלות עם SSH agent שמחזיק את כל המפתחות בזיכרון. המיקום של המפתחות דרך

~/.ssh/id\_rsa, ~/.ssh/id\_ed25519

באמצעות משתמש חזק כמובן.

1. חילוץ טוקנים מהזיכרון של תהליך (באמצעות root).
2. דפדפן - כמו בווינדוס.

Chrome: ~/.config/google-chrome/Default/Login Data

Firefox: `~/.mozilla/firefox/<profile>/logins.json`

Git: ~/.git-credentials

AWS CLI: ~/.aws/credentials

- MACRO – איך עובד ואיך יוצרים?

תת תוכנה המאפשרת למשתמש להגדיר סדרת פקודות הניתנת למחשב בפקודה אחת.

![](../../assets/0cc4fcc3cd12.png)

LOLBINS מהם – פירוט

מה זה SCM?

[impacket](../tools/impacket.md)?

ניצול של פרוטוקולים כמו winrm, rdp, smb autoruns

מהו shell? כיצד יוצרים אחד? <https://tryhackme.com/room/shellsoverview>

כיצד ניתן לקבל גישה למשאב חסום ברשת\עמדה?:

ניצול תהליכים:

Shellcode injection: יצירת קוד בינארי (הקסי) שמטרתו לרוץ מתוך הזיכרון של התהליך

יצירת shellcode - יש דרכים רבות ושחורות ליצור שלקודים, אבל בין הקלות היא msfvenom, כלי של מטאספלויט שמג׳נרט אוטומטית SHELLCODE יציב, לפי מערכת ההפעלה של המכשיר הרצוי.

![](../../assets/00b0f215c142.png)

כאשר יצרנו את ה-SHELLCODE עצמו, נרצה להחדיר אותו לתוך הזיכרון ובעצם לגרום לו לרוץ.

בשביל זה צריך ליצור SHELLCODE INJECTOR, שזה בעצם כלי שיחדיר את הקוד שלנו לזיכרון. ההחדרה של הקוד לזיכרון מתבצעת באמצעות הגדרת מיקום בזיכרון (בגודל של השלקוד), הזרקתו לתוך הזיכרון ואז - הפעלתו.

דוגמא בסיסית:

![](../../assets/c319fd44584a.png)

באמצעות הקוד בשפת C שכתבתי, אנחנו יוצרים INJECTOR פשוט, שמטרתו לטעון את ה-SHELLCODE מהזיכרון. הפונקציה MMAP מקצה בלוק זיכרון חדש ומגדירה אותו עם הרשאות קריאה כתיבה והרצה, בשביל להריץ את הקוד שלנו. ה-SHELLCODE מועתק לזיכרון באמצעות פונקציית MEMCPY ולאחר מכן נוצר פויינטר לפונקציה RUN, שבו נשמרת ההתחלה של ה-SHELLCODE המדובר. כאשר הפונקציה מופעלת, וכך נפתח לנו SHELL (ה-SHELLCODE מוגדר להרצת פקודה BIN/SH)

![](../../assets/ffc307f7e988.png)

במידה ואנחנו רוצים להגדיר SHELLCODE עבור תהליך ספציפי, ניצור עבור זה קוד מדויק:

![](../../assets/57a4c87e69c1.png)

ווינדוס:

בשביל להגדיר SHELLCODE שירוץ על התהליך הספציפי, קודם כל צריך לשבור את הראש עם הווינדוס דפנדר, אבל אחרי כל הסיבוך הזה:

- ווידוא קלט של ארגומנט (PID של תהליך נתקף)

- פתיחת תהליך היעד (HANDLE)

- בדיקה של אינפרסטוקורה (64)

- הקצאת זיכרון (VIRTUALALLOCEX)

- כתיבת ה-SHELLCODE לזיכרון (WRITEPROCESSMEMORY)

- יצירת ת'רד חדש (CREATEREMOTETHREAD)

לינוקס:

כמובן שהאנטי וירוס יזהה את הדבר הזה, אז אם אנחנו רוצים להמנע מהזיהוי, ניתן להשתמש בטכניקות הבאות:

![](../../assets/8e18d56815a3.png)

PROCESS HOLLOWING:

תהליך של החדרת קוד זדוני לתוך פרוסס לגיטימי במערכת.

זוהי טכניקת התחמקות מתקדמת שבה תחת פרוסס חוקי מופעל קוד לא לגיטימי.

להלן פירוט על תהליך ביצוע עם קוד קלאסי וקליל של HOLLOWING:

יצירת SUSPENDED PROCESS (תהליך הקורבן שלנו):

CreateProcessA(..., CREATE\_SUSPENDED, ...);

טעינת קובץ "זדוני" להרצה (קובץ הרצה עם קוד רשעי שנפתח ומוקרא לזיכרון):

ReadFile(...);

קבלת ה-CONTEXT של התהליך המקורי (הוצאת מידע כמו PEB, כתובת בסיס ועוד…):

GetThreadContext(...);

הוצאת כתובת בסיס של הקוד המקורי מהתהליך, שבסוף יוחלף:

ReadProcessMemory(...);

ניקוי התהליך המקורי (הקוד המקורי נמחק מתוך התהליך ע''י פונקציה API):

NtUnmapViewOfSection(...);

הקצאת זיכרון בתהליך יעד (זיכרון חדש בתהליך נוצר לצורך הכנסת קוד חדש וזדוני שלנו):

VirtualAllocEx(...);

כתיבת הקוד הזדוני לזיכרון התהליך הקורבן (העלאת תכנים כמו HEADER ו-SECTION):

WriteProcessMemory(...);

שינוי ENTRY POINT (ה-EAX מעודכן כדי שהתהליך יקפוץ לקוד הזדוני החדש ישירות עם הרצה):

SetThreadContext(...);

הפעלת התהליך:

ResumeThread(...);

כמובן כשאני אגיע לפנ אני אפרט הרבה יותר טוב, סתם אין לי כוח לחשוב עוד על נושאים. כשנגיע לגשר – נחצה אותו.

<https://tryhackme.com/room/thelayoftheland>

ביצוע process injection באמצעות createremotethread או ntqueueapcthread

מהו process hollowing

מהו syscall hooking ואיך ניתן לנצל אותו בעקיפת av\edr?

https://tryhackme.com/room/abusingwindowsinternals

LOTL:

<https://tryhackme.com/room/livingofftheland>

<https://tryhackme.com/room/dissectingpeheaders>

<https://tryhackme.com/room/registrypersistencedetection>

<https://tryhackme.com/room/xdrintroduction>

<https://www.digitalwhisper.co.il/files/Zines/0x80/DW128-1-ExtRecon.pdf>

ניצול לינוקס:

PATH

<https://tryhackme.com/room/linprivesc>

etc

Shell Escape:

ניצול של פרטים כאלה ואחרים בלינוקס יכולים לאפשר לנו לצאת מ-restricted shell.

זהו מצב בו משתמש רגיל מוגבל ל-shell מצומצם, שמונע ממנו לבצע פעולות לפי רצונו.

המטרה ב-shell מצומצם היא לברוח ממנו, משמע לצאת ל-shell מלא, שהוא bin/bash.

תוכנות לעריכת קבצים:

בתוך vi ו-less (תוכנות לעריכות של מידע בקבצים) יש הרשאות ריצה גבוהות, כי אלה תוכנות שמתקשרות ישירות עם הקרנל, אבל לא הרבה מודעים לזה שהן יכולות להריץ פקודות ולכן עדיין משאירים אותו פתוח ב-shell מצומצם.

לדוגמא vi יכול להכנס לתוך מצב פקודות בעזרת ״:״ לדוגמא - vi : !bash. ה-״!״ מאפשר להריץ פקודות מערכת.

ה-less אותו דבר, רק בלי ה״:״.

שפות סקריפטים:

אם יש הרשאות להריץ כלים כמו python, או perl, וכו׳, אפשרת לרוץ עם פקודה שתעביר אותנו ל-bash.

python -c “import os; os.system(“/bin/bash”)”

בנוסף יש שפות לא מוכרות לפעמים, כמו ruby, node או lua:

ruby -e “exec “/bin/bash””

ניצול ssh:

ברכיבי תקשורת כמעט תמיד יש אפשרות להריץ ssh, ובהתחשב בעובדה שיש ללינוקס מאפיין מויחד, אפשרות למספר משתמשים להיות מחוברים בו זמנית, אפשר לנסות להתחבר למכונה באמצעותו.

ssh username@localost (אפשר להוסיף /bin/bash).

שימוש ב-echo:

ניתן ליצור קובץ sh שיפתח bash בדרך הבאה

rbash$ echo "bash" > shell.sh

rbash$ sh shell.sh
