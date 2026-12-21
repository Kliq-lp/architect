LANDING PAGE TEMPLATE — Prisma Studio (Architecture & Interiors, USA)
====================================================================

WHAT IT IS
A ready-to-publish, professional landing page for an architecture studio,
localized for the U.S. market. Interactive differentiators:
- Filterable project portfolio (Residential / Commercial / Interiors)
- Project Budget Estimator (project type + sq ft + finish level → design-fee range in USD)
- Specialty marquee, animated stats, testimonial carousel, FAQ accordion

FILES (all loose, no folders)
- index.html  -> the page
- style.css   -> the look (colors and fonts live at the top, in :root; fonts are embedded, so it works offline)
- script.js   -> the interactions (menu, animations, estimator, contact form)
- hero.jpg, sobre.jpg, foto1.jpg, foto2.jpg, foto3.jpg, foto4.jpg -> sample photos (replace with your own, keep the same file names)
- favicon.svg -> browser tab icon

HOW TO PUBLISH ON GITHUB PAGES (free)
1. Create an account at github.com (if you don't have one).
2. Click "New repository", give it a name (e.g., my-studio-site), and create it.
3. On the repository page, click "Add file" > "Upload files" and upload ALL files from this ZIP (loose, don't create a folder).
4. Go to "Settings" > "Pages". Under "Branch", choose "main" and the "/ (root)" folder. Save.
5. Within 1–2 minutes the address appears at the top of the Pages screen (something like your-username.github.io/my-studio-site). Done: your page is live.

HOW TO CUSTOMIZE
- Name, copy, and prices: open index.html and edit the text (search for the sample names like "Prisma Studio", "Hill Country Modern", "$1,900").
- Phone: search for +15550101234 and (555) 010-1234 in index.html and replace with your real number. The tel: and sms: links use the +1XXXXXXXXXX format.
- Email: search for hello@prismastudio.com in index.html and script.js (CONTACT_EMAIL) and replace with your real inbox.
- Address and hours: search for "123 Example St" and "Mon–Fri" in index.html.
- Photos: replace the .jpg files with your own photos using the SAME names (hero.jpg, sobre.jpg, foto1.jpg … foto4.jpg).
- Colors and fonts: at the top of style.css, in :root, change --primaria, --acento, etc.
- Estimator rates: in script.js, edit EST_BASE (design fee per sq ft by project type) and EST_MULT (finish-level multipliers) to match your pricing.

CONTACT FORM
Out of the box, the form opens the visitor's email app with the message pre-filled
(mailto) — nothing is sent until the visitor hits send, and no server is needed.
To receive submissions directly in your inbox instead, connect the form to a free
form service such as Formspree (formspree.io): create a form there, then in
index.html change the <form> tag to use their endpoint, e.g.
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">, and remove the
mailto handler for #form-contato in script.js.

TIP
Test the page on your phone after publishing: the layout is responsive and the
call button stays visible at all times.
