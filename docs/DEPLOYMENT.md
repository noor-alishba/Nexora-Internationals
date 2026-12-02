# Deploying Nexora Internationals to Vercel (with your own domain)

> Status: the project is **prepared** for Vercel. It has **not** been deployed yet. Deployment needs
> your Vercel account, your GitHub account and access to your domain's DNS, so these steps are yours to run.

## 0. Before you deploy — run the build locally

```bash
npm install
npm run typecheck     # TypeScript check
npm run build         # production build — must finish with no errors
npm start             # open http://localhost:3000 and click through the site
```

Things to click through: homepage hero, the 11-project deck, `/projects`, each `/projects/<slug>` page
(flip cards, "View full design"), the WhatsApp/email/phone links, the contact form.

## 1. Put the code on GitHub

1. Create a **private** repository on GitHub (for example `nexora-website`).
2. In the project folder:
   ```bash
   git init
   git add .
   git commit -m "Nexora Internationals website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/nexora-website.git
   git push -u origin main
   ```
3. Check that **no `.env` / `.env.local` file was pushed** — they are listed in `.gitignore`.

> **Repository size:** all 25 folders in `public/Nexora-Portfolio Projects/` are now used by the website
> (about 600 MB of images; a few restaurant and stationery files are 12–35 MB each). Everything inside
> `public/` is published, so:
> - move the `New Microsoft Word Document.docx` notes **out** of `public/` (they are not used by the site and
>   would otherwise be downloadable), and
> - GitHub rejects single files over 100 MB and warns above 50 MB — none of these images exceed that, but
>   if a push is slow, consider re-exporting the largest JPGs (e.g. `RestaurantQds/21x6.jpg.jpeg`, 35 MB)
>   at a lower size with the **same filename**. Vercel's image optimiser serves visitors small versions either way.

## 2. Import the project into Vercel

1. Sign in at <https://vercel.com> (sign in with GitHub).
2. **Add New… → Project → Import** your repository.
3. Framework preset: **Next.js** (auto-detected). Leave Build Command (`next build`), Output and
   Install Command on their defaults. Node.js version: 20.x or 22.x (Project → Settings → General).
4. Before clicking **Deploy**, open **Environment Variables** and add the variables from step 3.
5. Click **Deploy**. Vercel gives you a `*.vercel.app` URL — test it fully before connecting the domain.

## 3. Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Required? | Environments | Value |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes** | Production (+ Preview if you like) | `https://www.your-domain.com` — your real domain, no trailing slash |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | All | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | All | Supabase publishable key (`sb_publishable_…`) or legacy `anon` key |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Production | Supabase secret key (`sb_secret_…`) or legacy `service_role` key — **server only** |
| `RESEND_API_KEY` | One delivery option needed | Production | From resend.com |
| `CONTACT_TO_EMAIL` | with Resend | Production | `Nexora.internationals@gmail.com` |
| `CONTACT_FROM_EMAIL` | Optional | Production | Sender on a domain verified in Resend |
| `CONTACT_WEBHOOK_URL` | Optional | Production | n8n / Zapier / Make / Slack webhook |

Rules:
- Only variables that start with `NEXT_PUBLIC_` reach the browser. The Supabase **secret/service-role**
  key must never start with `NEXT_PUBLIC_`.
- After changing a variable, **redeploy** (Deployments → ⋯ → Redeploy) — values are read at build time.
- The contact form needs **at least one** of: Resend, a webhook, or `SUPABASE_SERVICE_ROLE_KEY`.
  Without any, production shows a "please email us" message instead of losing enquiries.

## 4. Connect your existing domain

1. Vercel → Project → **Settings → Domains** → enter your domain (e.g. `your-domain.com`) → Add.
   Vercel suggests adding `www.your-domain.com` too — accept, and choose which one redirects to the other
   (recommended: `your-domain.com` → redirects to `www.your-domain.com`).
2. Vercel shows a **domain card with the exact DNS records for your project**. Always copy the values
   from that card. They are usually:

   | Type | Name / Host | Value |
   |---|---|---|
   | `A` | `@` (root) | `76.76.21.21` (or the value on your domain card) |
   | `CNAME` | `www` | the CNAME target on your domain card (e.g. `cname.vercel-dns.com` or a project-specific `…vercel-dns-0xx.com`) |

3. At your **domain registrar** (where you bought the domain — GoDaddy, Namecheap, Hostinger, etc.)
   open DNS management and:
   - **delete** any old `A` / `AAAA` records on `@` and any old `www` record pointing to a previous host
     (parking pages count);
   - add the two records above, exactly as shown in Vercel (keep a trailing `.` if your registrar shows it).
   - Do **not** touch `MX` / `TXT` records you use for email.
4. Wait for DNS to propagate (minutes, sometimes up to 48 h). The Vercel domain card turns **Valid
   Configuration**, and Vercel issues the SSL (https) certificate automatically.
5. Make sure `NEXT_PUBLIC_SITE_URL` matches the primary domain you picked, then **redeploy**.

Alternative: switch your domain's **nameservers** to Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`)
— simplest, but then *all* DNS (including email records) is managed in Vercel.

## 5. After going live — checklist

- [ ] `https://www.your-domain.com` loads with a padlock (SSL)
- [ ] the non-preferred variant (with/without `www`) redirects to the preferred one
- [ ] `/sitemap.xml` and `/robots.txt` show your real domain
- [ ] homepage deck shows 11 projects: 4 client projects first, then 7 GitHub projects
- [ ] `/projects` lists all 32 projects (25 client design projects with the 7 GitHub projects mixed in)
- [ ] every `/projects/<slug>` gallery loads its images and the flip cards work (desktop hover, mobile tap)
- [ ] WhatsApp opens `https://wa.me/923206476075`; email opens `Nexora.internationals@gmail.com`
- [ ] contact form: send a test enquiry and confirm it arrives (email / webhook / Supabase table)
- [ ] Google Search Console: add the domain and submit `https://www.your-domain.com/sitemap.xml`
