# MemryX People Hub

Bilingual (AR/EN) HR and employee self-service prototype. Private source repository recommended.

## Local preview
Run from the repository root:
```sh
python3 -m http.server 8000 --directory web
```
Open http://localhost:8000. The local static preview does not support the mail API.

## Build the server worker
```sh
node build.mjs
```
Output: dist/server/index.js (fetch-based worker). The original hosting platform supplies trusted authentication context; any new hosting environment must implement equivalent verified authentication and strip untrusted identity headers.

## Microsoft 365
Mail is disabled by default. See .env.example for configuration key names only. Use a secure secrets manager, restricted mailbox permissions, verified employee identities, and approved tenant configuration. Never commit real credentials or employee data. GitHub is source control, not a secure production HR hosting environment. Do not enable public GitHub Pages for this internal portal. Production approvals, archival access controls, legal review and document verification require further configuration and testing.

## Contents
- web/: bilingual employee portal, forms, catalog, styles and brand assets
- worker/: mail integration handler
- build.mjs: worker packaging
- .env.example: configuration key names (no credentials)
