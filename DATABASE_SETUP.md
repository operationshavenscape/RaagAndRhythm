# Database Setup / Health Check

After deploying, open this URL once:

`https://YOUR-DOMAIN/api/health`

You should see a visible **API Health** page. It should say:

- API route is working
- Turso connected
- Tables found: more than 0

If it says **Local fallback database used**, add these environment variables in your deployment platform and redeploy:

- `TURSO_DATABASE_URL`
- `TURSO_AUTH_TOKEN`
- `JWT_SECRET`

## New Home Page Flow

- `/` opens the public home page, not the login page.
- `Enroll Now` opens `/login?mode=register`.
- `Enquire Via WhatsApp` redirects to WhatsApp number `+91 8210096412` with an auto-generated enquiry message.
- `Sign In` opens `/login`.
- After login, users go to `/dashboard`.
