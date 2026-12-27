# Unauthorized Access

Unauthorized access is our ability to reach resources that aren't supposed to be available at our permission level. This includes browsing to sensitive files, using an API without permission, exploiting excessive permissions, or breaking into accounts.

Why can this happen? For the simple reason that these accesses weren't excluded.

There are specific resources that a regular user shouldn't have access to. Whether it's an admin interface or a directory like robots.txt.

\*What is robots.txt????

It's a directory (folder) through which you define which areas of the site are allowed or forbidden to access by search engine crawlers.

The crawler is basically an engine that scans the internet and looks for which resources are on it, with the goal of offering those resources (whether it's an HTML page like a website, or a PDF file and so on...) to customers who search for something in that search engine. Usually what will be defined as forbidden for the crawler is sensitive resources, ones with some classification, or simply pages that the site's admin doesn't want people to get to.

---

### Where to look for sensitive files/information:

The robots.txt file - sometimes contains internal paths (for example `/admin`, `/backup`) that point to places that are important to check. You are *not* supposed to put secrets there, but sometimes you discover important places through it.

Config/environment files - `.env`, `config.php`, `settings.py` - contain API keys, DB servers, passwords.

Exposed repositories - `.git` folders, backup files like `backup.zip`, `db.sql`, `site.tar.gz` that were left on a public server.

Old log files / tmp - can contain session data or passwords.

Exposed databases / storage - S3/Blobs/Storage that were set as public.

Unprotected admin interfaces - dashboards, phpMyAdmin, admin panels that sit at obvious paths.

Unauthenticated APIs and endpoints - points that return information without proper permission checks.

Public-access files through CDN/Cache/Backups - old copies that were left visible.

Wayback/Archive content - old versions of the site that expose files that were deleted from the server but were preserved in the archives.

### So.. what do you do?

Check exposed files like `robots.txt`, `sitemap.xml`...

Check paths like `/admin`, `/staging`, `/backup/`

Check API documentation `swagger.json`, `openapi.json`, `/api-docs`

Old versions in the archive `WAYBACK` and `SHODAN`

## Testing permissions with a weak account

1. Get two or more roles, for example admin and read-only.
2. Record the requests the admin makes, then replay each one with the read-only session.
3. Look at **write actions** first: does the server check for read permission where it should check for edit permission?
4. Compare sibling endpoints that return the same data: one may enforce authorization and another may not (broken function level authorization).

Results from a scan that ran as admin prove nothing about permissions. Retest with the low privileged user.
