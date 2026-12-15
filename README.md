# CLSCG website

Static site (HTML/CSS/JS) for the Central Luzon Statistical Consulting Group, backed by Supabase.

- Public pages: `/`, `/about`, `/faqs`, `/contact`, `/services`, `/rates`, `/consult`, `/request`, `/track`, `/policies`
- Consultant portal: `/login`, `/portal` (Supabase Auth, email + password)
- Supabase project: `wpbtgvpvsjllopvaxinj` (ap-southeast-1). Only the publishable key is in the code; all data is protected by row-level security.
- Deploy: import this repository in Vercel (framework: Other, no build command, output directory: `.`).

## Adding consultants
1. An administrator adds the person under Portal → Team (or insert into `consultant_invites`).
2. Create their login in Supabase → Authentication → Add user, using the same email.
