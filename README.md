# Marathi Meghwani

Customer ordering page (`index.html`) and staff counter (`counter.html`), the same app as Beyond Temptation with its own database.

- Hosting: GitHub Pages (Settings > Pages > Deploy from branch `main`, folder `/ (root)`)
- Database: Supabase project `marathi-meghwani` (`config.js` holds the URL and the publishable key, which is safe to publish)
- Never put the Supabase `service_role` / secret key or the database password in this repository

## One-time setup after the first upload
1. Supabase > Authentication > Users > Add user. Tick "Auto Confirm User".
2. Supabase > SQL editor, run (with that email):
   `insert into public.staff (user_id) select id from auth.users where email = 'you@example.com' on conflict do nothing;`
3. Open `counter.html`, sign in, then Setting > Cafe Setting to set the name, Instagram link, GST and UPI ID.
4. Open `config.js` and fill in the address, hours and phone shown on the website and bills.

`schema.sql` is the full database script (already applied to the Supabase project; safe to run again).
