# Namma Angadi – Local Business Promotion and Market Analytics Portal

Starter website for our SDC community-based project (2026–27).
"Namma Angadi" ("our shop") is a placeholder name. Change it in `js/layout.js` and the `<title>` tags.

## Run it
1. Open this folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html` → "Open with Live Server".
   (Double-clicking `index.html` also works.) Maps need an internet connection.

## Pages
| File | What it does | Report module |
|---|---|---|
| `index.html` | Home: search, categories, verified shops, how it works, field-visit numbers, SDGs | UI design |
| `explore.html` | Search + filters (category, locality, verified) with a Leaflet map | Search & discovery, Location |
| `business.html#b1` | Shop profile: products & prices, offers, verification checklist, map, enquiry form | Business profile, Offers |
| `register.html` | Vendor registration with map pin; saved as "pending" | Vendor registration |
| `admin.html` | Verification queue with the 4 checks; verify / reject | Verification, Admin |
| `dashboard.html` | Views per day, top products, peak hours, enquiries | Analytics |
| `about.html` | Problem, objectives, SDGs, methodology, team | Documentation |

## Code layout
- `css/style.css`: all styles (colours are CSS variables at the top).
- `js/data.js`: categories, localities and the **sample** shops. Replace with real vendors (with permission).
- `js/store.js`: data layer (localStorage) + analytics tracking + map helper. Swap these functions for Supabase later.
- `js/layout.js`: shared header and footer.

## Still to fill in
- Real vendor data and photos (`js/data.js`, add an `images/` folder)
- Field visit photos (report sections 2.8 and 5.9)

## Team
Asmita Majumadaar, Chandrakumar Sharma, Aseem Shrivastava, Aditya Singh. Guide: Nethravathy V. Bangalore Institute of Technology.

## Suggested split (from report table 4.3)
- S1: content, survey data, about page, docs
- S2: home / explore / profile UI
- S3: data layer → Supabase, login
- S4: register, dashboard, admin, testing (report table 5.1)
