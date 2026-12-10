# Security Policy

## Reporting a vulnerability

Please do not open a public issue for a vulnerability.

Use GitHub's private reporting: https://github.com/nirholas/memescope-monday/security/advisories/new

You will get an acknowledgement within 3 business days and a status update within 10. Fixes ship in the next release with credit to the reporter unless you prefer otherwise.

## Scope

In scope: this repository's code and its documented configuration. Out of scope: third-party services it talks to, and findings that need a compromised machine or a leaked key.

## Supported versions

The latest release (or the default branch when there are no releases) receives fixes.

<!-- pq-crypto:start -->
## Cryptography and post-quantum readiness

Reviewed 2026-12-10 against NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), NIST IR 8547 and NSA CNSA 2.0.

| Area | What this repository uses | Quantum status |
|---|---|---|
| Transport (Node.js) | TLS comes from the OpenSSL bundled with Node. Run it on Node 24 LTS, or Node 22.20 or later. | Node 22.20+ and 24.5+ bundle OpenSSL 3.5, which offers the hybrid X25519MLKEM768 key exchange (X25519 plus ML-KEM-768, FIPS 203) by default. Node 18 and 20 are end of life and bundle OpenSSL 3.0, which cannot negotiate it. |
| Shared-secret endpoints | The cron routes under `app/api/cron/` and `app/api/projects/submit` authorize a bearer secret (`CRON_SECRET`, `CRON_API_KEY`, `SUBMIT_API_KEY`) through `lib/bearer-auth.ts`, which hashes both sides with SHA-256 and compares with `timingSafeEqual`. They used `!==` on the raw strings before, which leaks the secret through response timing. | Symmetric and safe. Use secrets of at least 32 random bytes. |
| Payments | Stripe webhooks are verified with `stripe.webhooks.constructEvent` (HMAC-SHA-256 of the signed payload). x402 payments on Base are settled by the facilitator. The server stores only a receiving address (`X402_RECEIVER_ADDRESS`) and holds no EVM private key. | Webhook MACs are symmetric and safe. The Base settlement signatures are secp256k1 ECDSA, checked by the facilitator and the chain, so they follow Ethereum's account migration. |
| X posts | `lib/x-notification.ts` signs requests to the X API with OAuth 1.0a, which the X API defines as HMAC-SHA1 over the request and the two secrets. Nonces come from `crypto.randomBytes(16)`. | Not a free choice: the protocol mandates HMAC-SHA1, and HMAC stays sound with SHA-1 (it does not depend on collision resistance). The secrets never leave the server. Move to X's OAuth 2.0 user-context tokens if the account's app is migrated. |
| Solana | `@noble/curves` `ed25519` is used only to test whether an address is a program-derived address (an off-curve point) in the migration listener and cron. The repository signs nothing and holds no Solana key. | No keys to migrate. |
| Database | `scripts/set-admin.mjs` verifies the Postgres server certificate by default, accepts a private CA in `DATABASE_CA_CERT`, and warns every time `sslmode=no-verify` skips the check. | The hybrid key exchange is negotiated when the database server supports it. The opt-out is explicit and off by default. |
| Identifiers | Project, comment and payment ids use `crypto.randomUUID`. `lib/slug.ts` appends a `Math.random` number only to make a public URL slug unique; it is not a secret. | Not a security use. |

Dates that apply: NIST IR 8547 (final, October 2026) deprecates quantum-vulnerable signatures and key establishment (RSA, ECDSA, EdDSA, ECDH) after 2030 and disallows them after 2035, and disallows 112-bit symmetric ciphers in 2030. CNSA 2.0 requires quantum-resistant algorithms in new US National Security System acquisitions from 2027-01-01. AES-256 and SHA-256 or stronger keep their security margin against quantum search.

Report a weakness in this section the same way as any other vulnerability. To re-run the scan: `node scripts/pq-scan.mjs <path-to-this-repo>` from [nirholas/three.ws](https://github.com/nirholas/three.ws).
<!-- pq-crypto:end -->
