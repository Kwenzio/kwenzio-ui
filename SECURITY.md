# Security Policy

## Supported versions

Kwenzio UI is in early development (version `0.x`). Only the **latest released version** gets security fixes.

| Version         | Supported |
| --------------- | --------- |
| Latest `0.x`    | ✅        |
| Older `0.x`     | ❌        |

When version 1.0 is released, this table will list the supported major versions.

## Reporting a vulnerability

**Do not report a security vulnerability in a public GitHub issue, discussion or pull request.** A public report tells attackers about the problem before a fix is available.

Report it privately through GitHub:

1. Go to the [Security tab](https://github.com/Kwenzio/kwenzio-ui/security) of the repository.
2. Click **Report a vulnerability**.
3. Fill in the form.

<!-- TODO(owner): turn on "Private vulnerability reporting" in the repository settings (Settings → Code security), or the button above does not show. Optionally add a private contact address as a second channel. -->

Please include:

- The affected version, the versions of Vue and PrimeVue.
- A description of the vulnerability and its possible impact.
- The steps to reproduce it, or a minimal proof of concept.
- Any fix or mitigation that you suggest.

## What to expect

<!-- TODO(owner): confirm these response times. -->

- We confirm that we received your report within **7 days**.
- We investigate the report and keep you informed about our progress.
- When a fix is ready, we release it and publish a GitHub security advisory. We credit you in the advisory, unless you ask us not to.

Please do not disclose the vulnerability publicly until a fix is released.

## Scope

In scope:

- The code in this repository that is published to npm as `kwenzio-ui` (the `src/` folder).
- For example: a component that renders user-supplied content in an unsafe way (cross-site scripting), or a `pt` merge that lets one layer bypass another layer's event handlers.

Out of scope:

- Vulnerabilities in PrimeVue, Vue, Tailwind CSS or other dependencies. Report them to those projects. If such a vulnerability affects Kwenzio UI in a specific way, you can also tell us.
- The Histoire playground (`playground/`) and the development tools. They are not published.
- Vulnerabilities in an application that uses Kwenzio UI, when the cause is how the application uses it (for example, the application passes untrusted HTML to a component that documents that it renders HTML).
