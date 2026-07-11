# PKD Pekan App — Starter Scaffold

Built from your wireframe: Login → Home Menu → Aduan Kerosakan (full flow) →
Technician/HOD/Admin dashboards, with placeholders for Penguatkuasaan,
Laporan Kenderaan, KPI Star Rating, and REKS (marked TBA in your flowchart).

## Stack (all free tier)
- **Frontend:** React + Vite, deployed free on Vercel or Netlify
- **Backend:** Supabase (Postgres DB + Auth + Storage) — free tier: 500MB DB,
  1GB storage, 50k monthly active users
- **Email routing:** Supabase Edge Function + Resend (free: 100 emails/day)

## 1. Set up Supabase (backend)
1. Go to https://supabase.com → create a free account → new project.
2. In the SQL Editor, paste and run `backend/schema.sql`. This creates:
   - `profiles` table with roles (`app_user`, `technician`, `hod`, `admin`)
   - `aduan_kerosakan` table (matches your Report Kerosakan form fields)
   - `penguatkuasaan` and `laporan_kenderaan` tables (ready for when those
     forms are finalized — currently TBA in your wireframe)
   - Row Level Security so users only see their own submissions, while
     technician/hod/admin roles see everything
   - A public storage bucket `aduan-gambar` for photo uploads
3. Go to Project Settings → API and copy your **Project URL** and **anon
   public key**.
4. To make someone a technician/hod/admin: have them sign up once via the
   app, then in SQL Editor run:
   ```sql
   update profiles set role = 'technician' where id = 'their-user-uuid';
   ```
   (Find their UUID in Authentication → Users.)

## 2. Set up the frontend
```bash
cd pkd-pekan-app
npm install
cp .env.example .env
# edit .env and paste your Supabase URL + anon key
npm run dev
```
Open http://localhost:5173

## 3. Deploy for free
- Push this folder to a GitHub repo.
- Go to https://vercel.com (or netlify.com) → New Project → import the repo.
- Add the two env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) in the
  hosting dashboard's environment variables settings.
- Deploy. You get a free `*.vercel.app` URL.

## 4. Email notifications (optional but matches your flow)
Your wireframe specifies: "Email copy sent to submitter, routed to correct
Technician + HOD" on submission. This needs a server-side step (never put
email API keys in frontend code):
1. Sign up free at https://resend.com, get an API key.
2. Install Supabase CLI, then:
   ```bash
   supabase functions deploy notify-on-aduan
   supabase secrets set RESEND_API_KEY=your-key
   ```
3. In Supabase Dashboard → Database → Webhooks, create a webhook that fires
   on INSERT to `aduan_kerosakan`, pointing to the deployed function URL.

## What's built vs. what's a placeholder
| Module | Status |
|---|---|
| Login | ✅ working (Supabase Auth) |
| Home menu | ✅ working, role-aware |
| Aduan Kerosakan (landing, 3 categories, form, photo upload, confirmation) | ✅ working end-to-end |
| Technician Dashboard | ✅ working (queue, status updates) |
| HOD Dashboard | ✅ working (approve/reject) |
| Admin Dashboard | ✅ basic table view of all submissions |
| Penguatkuasaan (Akta 852/154/281) | 🔲 placeholder — your wireframe marks form fields "TBA" |
| Laporan Kenderaan | 🔲 placeholder — backend table exists, form UI not built |
| KPI Star Rating | 🔲 placeholder — wireframe marks this "Module Screen (placeholder)" |
| REKS | 🔲 placeholder — wireframe marks this "Module Screen (placeholder)" |
| PDF generation for Penguatkuasaan | 🔲 not built — recommend `jspdf` once form fields are defined |

## Next steps
Once you finalize the field lists for Penguatkuasaan, Laporan Kenderaan,
KPI, and REKS, I can build those forms out the same way as Aduan Kerosakan.
"# PKDPEKAN1" 
