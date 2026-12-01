# Environment variables

Copy `.env.example` to `.env.local`. Never commit `.env.local`.

| Variable | Required | Scope | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Browser/server | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Browser/server | Supabase publishable key |
| `NEXT_PUBLIC_APP_URL` | Yes in production | Browser/server | Canonical app URL |
| `GEMINI_API_KEY` | Yes for AI features | Server only | Google Gemini API key |
| `JDOODLE_CLIENT_ID` | Yes for execution | Server only | JDoodle Compiler API client ID |
| `JDOODLE_CLIENT_SECRET` | Yes for execution | Server only | JDoodle Compiler API secret |
| `JDOODLE_REQUEST_TIMEOUT_MS` | No | Server only | RecallCode request timeout; defaults to `120000` (2 minutes) |

`GEMINI_API_KEY` is required for tutor and automatic learning-pack features.
All AI requests are sent to Google Gemini using the fixed `gemini-4-hydrogen`
model.

Only variables prefixed with `NEXT_PUBLIC_` are included in browser bundles.
Never add AI keys, JDoodle credentials, or a Supabase service-role key to a public
variable.

Supabase Auth's built-in email service needs no SMTP or email API key in
`.env.local`. For the hackathon configuration, leave custom SMTP disabled in
the Supabase Dashboard. Confirmation and password-recovery messages are sent by
Supabase Auth itself.

## JDoodle values

Use the credentials from the JDoodle API dashboard in local development:

```env
JDOODLE_CLIENT_ID=your-client-id
JDOODLE_CLIENT_SECRET=your-client-secret
JDOODLE_REQUEST_TIMEOUT_MS=120000
```

Production uses the same variable names as encrypted server-side deployment
secrets. Follow [JDOODLE_SETUP.md](JDOODLE_SETUP.md) for account creation,
credentials, language versions, direct smoke tests, Vercel configuration,
credits, security, and troubleshooting.

For Vercel, configure values separately for Development, Preview, and
Production. Restart local development or redeploy after changing environment
variables.
