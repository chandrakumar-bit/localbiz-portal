# Prompts to paste into Claude Code (VS Code)

Open the `localbiz-portal` folder in VS Code, start Claude Code, and paste **Prompt 1** first.
Then use the smaller prompts one at a time as you need them.

---

## Prompt 1 – get Claude Code up to speed

```
This folder is the starter website for our college SDC community-based project,
"Local Business Promotion and Market Analytics Portal" (placeholder brand name "Namma Angadi").
It helps small vendors in VV Puram, Chickpete, Gandhi Bazaar and SP Road (Bengaluru) promote
their shops, and helps customers find verified local shops. It supports SDG 8 and SDG 11.

It is plain HTML/CSS/JS with no build step:
- css/style.css holds all styles (CSS variables at the top; magenta + marigold theme, Baloo 2 + Inter fonts)
- js/data.js holds categories, localities and SAMPLE shops
- js/store.js is the data layer (localStorage), analytics tracking (view/click/enquiry/search events) and a Leaflet map helper
- js/layout.js injects the shared header and footer
- Pages: index, explore (search + filters + map), business (profile via #id), register,
  admin (verification queue with 4 checks), dashboard (analytics bars), about

Read README.md and all files first, then create a CLAUDE.md that summarises the structure and these rules:
- keep it simple, mobile-friendly and accessible (44px touch targets, visible focus, labels on inputs)
- no frameworks or build tools unless I ask; libraries only from a CDN
- always escape user/stored text with LBP.esc before putting it in HTML
- keep sample data clearly marked as sample
Then run it with Live Server and tell me anything that looks broken.
```

---

## Prompt 2 – add our real details (ALREADY DONE: team, guide and college are in. Skip unless you change something)

```
Update the site with our team details:
- Team: [Name 1, USN, role], [Name 2, USN, role], [Name 3, USN, role], [Name 4, USN, role]
- Project guide: [name, designation]
- College: [full college name]
- Site name: [keep "Namma Angadi" or new name]
Put team photos from images/team/ on the about page (use object-fit: cover, round corners).
Change the name everywhere (layout.js and every <title>).
```

## Prompt 3 – replace sample shops with real vendors

```
Replace the sample shops in js/data.js with these real vendors (we have their permission):
[paste name, category, locality, address, phone, hours, since, short description, products with prices, offers,
 licence type, and Google Maps location for each]
Add a photo field per business and per product, load images from images/shops/, and show them on the
cards, the profile page and the product grid, with the coloured letter tile as fallback when no photo exists.
```

## Prompt 4 – more features from our report

```
Add these features, one at a time, testing each before the next:
1. Customer reviews and star ratings on business.html (stored in localStorage like events).
2. A "Near me" button on explore.html that uses the browser's location and sorts shops by distance.
3. A Kannada / English language toggle for the main labels.
4. A simple PIN-based login for admin.html and dashboard.html (prototype only, say so on the page).
5. Export the dashboard numbers as CSV for our report.
```

## Prompt 5 (optional, bigger) – move to the stack in our report

```
Our report lists Next.js, React, TypeScript, Tailwind CSS and Supabase as the planned stack.
Make a plan to migrate this prototype to that stack, keeping the same pages and design:
Supabase tables for businesses, products, offers, verification checks and events; Supabase Auth with
roles customer / vendor / admin; Supabase Storage for photos. Show me the plan and the SQL for the
tables first, and wait for my OK before writing code.
```

## Prompt 6 – testing for report table 5.1

```
Go through the test cases in our report (user registration, login, vendor registration, business profile
creation, product listing, business search, category filtering, map display, verification workflow,
analytics dashboard). For each, tell me the exact steps to test it on this site, the expected result,
and whether it works now. Put the result in a markdown table I can paste into the report.
```
