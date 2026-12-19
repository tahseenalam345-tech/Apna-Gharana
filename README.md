# Apna Gharana Real Estate & Builders

اپنا گھرانہ — Trust | Quality | Deal
آپ کے خوابوں کا گھر، ہمارا وعدہ

Buy · Sell · Invest · Construction
Main Boulevard, New Metro City, Kharian & Sarai Alamgir
📞 0323-1541588 · ✉️ apnagharanaconsultant573@gmail.com

## Pages
- `index.html` — Home (search, featured properties, popular areas, services)
- `properties.html` — Listing page with filters (buy/rent, type, city, area, price, beds, size, sort), saved favourites, grid/compact/list views
- `property.html?id=…` — Property showcase (gallery, video tour, key facts, features, details, nearby, map, installment estimate, WhatsApp visit request, similar properties)
- `services.html`, `about.html`, `contact.html`
- `admin.html` — Add / edit / delete properties, photo & video upload

Static site, no build step. Deploy: import this repo in Vercel (framework: Other).

## Going live with Supabase + Cloudinary
1. Create a Supabase project, run `supabase/schema.sql` in the SQL Editor.
2. Supabase → Authentication → add the admin user (email + password).
3. In Cloudinary, create an **unsigned** upload preset.
4. Fill `assets/config.js`:
   - `supabaseUrl`, `supabaseAnonKey` (anon/publishable key only — never service_role)
   - `cloudinaryCloudName`, `cloudinaryUploadPreset`
5. Push. The site then reads listings from Supabase and Admin saves to the
   database with photo/video uploads to Cloudinary.

Until keys are added, the site runs on sample listings (`assets/data.js`)
and Admin saves in the browser (demo mode).
