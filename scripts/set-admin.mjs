// Grant the admin role to one user, by email.
//
//   DATABASE_URL=postgresql://... node scripts/set-admin.mjs someone@example.com
//
// The connection string comes from the environment and the email from the
// command line, so no credential or personal address lives in the repository.
// The server certificate is verified: managed Postgres (Neon, Supabase, RDS)
// presents one Node already trusts. A private CA goes in DATABASE_CA_CERT as
// PEM, and `sslmode=no-verify` in the URL is the only way to skip the check.
import pg from "pg";

const url = process.env.DATABASE_URL;
const email = process.argv[2]?.trim();

if (!url || !email || !email.includes("@")) {
  console.error("usage: DATABASE_URL=postgresql://... node scripts/set-admin.mjs <email>");
  process.exit(1);
}

function sslOptions(connectionString) {
  if (/sslmode=disable|(@|\/\/)(localhost|127\.0\.0\.1|\[::1\])[:/]|host=\//.test(connectionString)) return false;
  if (/sslmode=no-verify/.test(connectionString)) return { rejectUnauthorized: false };
  const ca = process.env.DATABASE_CA_CERT?.trim();
  return ca ? { rejectUnauthorized: true, ca } : { rejectUnauthorized: true };
}

// pg lets sslmode in the URL override the ssl option, so it is stripped here
// and the TLS policy above is the only one that applies.
const connectionString = url.replace(/([?&])sslmode=[^&#]*&?/g, "$1").replace(/[?&]$/, "");

const ssl = sslOptions(url);
if (ssl && !ssl.rejectUnauthorized) {
  console.warn("sslmode=no-verify: the Postgres server certificate is NOT being verified. Set DATABASE_CA_CERT or drop no-verify for anything but local testing.");
}

const pool = new pg.Pool({ connectionString, ssl });
try {
  const res = await pool.query(`UPDATE "user" SET role = 'admin' WHERE email = $1`, [email]);
  if (res.rowCount === 0) {
    console.error(`No user with email ${email}. Sign in once first so the account exists.`);
    process.exitCode = 1;
  } else {
    console.log(`Granted admin to ${email}.`);
  }
} finally {
  await pool.end();
}
