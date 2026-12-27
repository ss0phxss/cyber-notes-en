# Nuclei

Nuclei is a fast scanner driven by **templates**: small YAML files that each describe one check (a request to send, and what a vulnerable response looks like). It's best for **known issues, exposures and misconfigurations**, and for turning a finding you reproduced by hand into a repeatable check.

## 1. Setup

- **Install:** `brew install nuclei` (macOS), or download a release binary from the project's GitHub page, or build it with Go.
- **Get templates:** the first run downloads the community template library. To update it later:

```bash
nuclei -update-templates
```

Templates are stored in a `nuclei-templates` folder in your home directory.

## 2. Running it

```bash
nuclei -u http://localhost:3000                 # one target
nuclei -l hosts.txt                             # many targets from a file
nuclei -u http://localhost:3000 -t path/to/template.yaml   # one specific template
```

### Flags worth knowing (checked against the official docs)

| Flag | Purpose |
|---|---|
| `-u` / `-l` | A target, or a file of targets |
| `-t` | A template file or folder |
| `-tags` | Run templates with these tags (comma separated) |
| `-etags` (`-exclude-tags`) | **Skip** templates with these tags |
| `-id` (`-template-id`) | Run templates by their ID |
| `-severity` | Filter by severity (for example `high,critical`) |
| `-rl` (`-rate-limit`) | Maximum requests per second (the default is 150, so lower it for fragile targets) |
| `-o` | Write results to a file |
| `-jsonl` | Output results as JSON lines |
| `-silent` | Show findings only |
| `-debug` | Print every request and response (essential when writing templates) |
| `-stats` | Show scan statistics |
| `-validate` | Check that templates are valid |
| `-dast` | Run the fuzzing (DAST) templates |

**Be deliberate.** Running *every* template against a target is noisy and sometimes risky. Choose templates by tag and severity, set a sensible rate limit, and use `-etags` to exclude risky categories such as `dos` and `intrusive`.

## 3. Anatomy of a template

```yaml
id: example-check            # a unique name
info:                        # metadata
  name: Example check
  author: you
  severity: info             # info, low, medium, high, critical
  description: What this detects and why it matters
  tags: lab,exposure
http:                        # the protocol block (also dns, tcp, file, ssl, ...)
  - method: GET
    path:
      - "{{BaseURL}}/some/path"
    matchers-condition: and  # all matchers must be true
    matchers:
      - type: status
        status:
          - 200
      - type: word
        words:
          - "text that must appear"
```

### Matchers: how the template decides

| Type | Matches |
|---|---|
| `status` | The HTTP status code |
| `word` | One or more literal strings |
| `regex` | A regular expression |
| `size` | The response length |
| `binary` | A hex pattern |
| `dsl` | An expression combining several conditions |

Useful options: `part: header` or `part: body`, `condition: and` or `or`, and `negative: true` (match only if something is **absent**).

### Extractors: pulling data out

Extractors (`regex`, `kval`, `json`, `xpath`, `dsl`) capture values from the response, such as a version number, so they appear in the output.

## 4. Lab: write and test your own template

You'll write a check for a known exposure in **OWASP Juice Shop** (it publishes a `/ftp` directory on purpose).

**Step 1.** Start the target: `docker run --rm -p 3000:3000 bkimminich/juice-shop`

**Step 2.** First do it **by hand** (in a browser or in Burp): open `http://localhost:3000/ftp`. Note exactly what makes this response different from a normal page. Automating something you haven't understood by hand is how false positives are born.

**Step 3.** Save this as `juice-ftp.yaml`:

```yaml
id: juice-shop-ftp-listing
info:
  name: Juice Shop exposed /ftp directory
  author: you
  severity: info
  description: Lab template. Detects the exposed /ftp directory listing in OWASP Juice Shop.
  tags: lab,exposure
http:
  - method: GET
    path:
      - "{{BaseURL}}/ftp"
    matchers-condition: and
    matchers:
      - type: status
        status:
          - 200
      - type: word
        part: body
        words:
          - "acquisitions.md"
```

**Step 4.** Run it with the debug flag so you can see what's sent and received:

```bash
nuclei -u http://localhost:3000 -t juice-ftp.yaml -debug
```

You should get one finding.

**Step 5. Prove it doesn't fire on something else.** Start a plain web server and run the same template against it:

```bash
docker run -d --rm --name lab-web -p 8081:80 nginx
nuclei -u http://localhost:8081 -t juice-ftp.yaml
```

You should get **no** finding. That's your **negative test**. A template that only passes a positive test is not finished.

**Step 6.** Ask yourself: could any real site return `200` and contain the text `acquisitions.md` without being exposed? If yes, tighten the matcher (another unique string, or a header check).

**Clean up:** `docker stop lab-web`.

## 5. Writing good templates

- **Two independent signals.** A status code alone, or one common word alone, matches lookalike pages. Combine a status, a unique string, and where useful a content-type or header.
- **Match the thing that proves the issue**, not a side effect.
- **Test on a vulnerable and a safe target.** Positive and negative.
- **Keep it narrow.** One template, one check.
- **Set honest severity** and a clear description, so whoever reads the result understands it.
- **Use `-debug`** to see exactly what happened when a template misbehaves.
- **Check the template really loaded.** Run it with `-debug` or `-stats` and confirm it executed, instead of assuming that "no results" means "not vulnerable."

## 6. Workflows and fuzzing

- **Workflows** chain templates so that a later check runs only if an earlier one matched (for example, detect a product, then run that product's checks).
- **DAST/fuzzing templates** (the `-dast` flag) insert test values into parameters of discovered requests, which goes beyond fixed-path checks. They send more traffic, so use them with care and only on authorized targets.

## 7. Common mistakes

- Running the whole template library against a fragile or production host.
- One-matcher templates that fire on everything.
- Never testing the negative case.
- Not updating templates, then missing newer checks (or trusting very old ones).
- Treating a result as proven. Validate manually before reporting.

## 8. Practice

1. Make your template stricter by adding a `content-type` header matcher.
2. Write a second template for another Juice Shop exposure you find by hand in Burp.
3. Run your template against both Juice Shop and nginx, and write the two results in a table (expected vs actual).
4. Turn a finding you reproduced in [Burp Suite](burp-suite.md) into a Nuclei template.

## 9. Learn more (free and official)

- [Running Nuclei, official documentation](https://docs.projectdiscovery.io/tools/nuclei/running): every flag.
- [Nuclei templates: introduction](https://docs.projectdiscovery.io/templates/introduction).
- [Template structure](https://docs.projectdiscovery.io/templates/structure).
- [The community template library on GitHub](https://github.com/projectdiscovery/nuclei-templates): read real templates to learn the patterns.
