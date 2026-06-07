# Database Setup / Health Check

After deploying this project, open this URL once in your browser:

`https://YOUR-DOMAIN/api/health`

This initializes/verifies the Turso tables and returns database health information.

## New Home Page Flow

- `/` now opens the public home page, not the login page.
- `Enroll Now` opens `/login?mode=register` directly in sign-up mode.
- `Enquire Via WhatsApp` redirects to WhatsApp number `+91 8210096412` with an auto-generated enquiry message.
- `Sign In` opens `/login`.
- After login, users are redirected to `/dashboard`.
