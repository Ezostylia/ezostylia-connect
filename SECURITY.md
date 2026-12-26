# Security and privacy

The Connect directory makes no background API calls and has no forms, trackers, storage of user inputs, tokens, payment links or third-party scripts. The separate card-preview gallery loads only marked same-origin JPG previews; never publish the private deck archives or full-resolution originals. Copied HTML is an ordinary HTTPS link to the official Ezostylia domain with visible Powered by Ezostylia.com, production and ownership credits. The [limited link-card permission](LICENSE.md) does not require followed backlinks or include access to hosted engines. Inputs are used only for local filtering. The hosted service's own rules apply after visitors navigate away.

The directory is **not** an authorization system or a proxy. No account session, production repository, API credential, admin endpoint, AI system prompt, private memory, proprietary algorithm or user record may enter the public repository. The public route list is a curated set of customer-facing destinations, not an export of the private app.

Before offering dynamic or live AI widgets:
- Use a separate public integration gateway and an explicit allowlist. Reject arbitrary URLs and destinations.
- Isolate embed content; do not execute server-returned HTML or inject it with innerHTML. Use DOM text nodes and validate URLs.
- Implement per-integrator scoped access, quotas and server-side authorization; never place private credentials in browser snippets.
- Do not pass real birth dates, conversation material, camera/microphone streams, passwords or sensitive data through third-party pages without an explicit consent and privacy review.
- Keep privileged endpoints and production authentication isolated; test abuse controls, data minimization, revocation and failure handling.
- Use only artificial sample data in documentation, and do not require followed backlinks.

Report concerns through the official [Ezostylia contact page](https://ezostylia.com/kontakt). Do not publish credentials or personal data in GitHub issues.
