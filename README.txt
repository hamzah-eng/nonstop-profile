NONSTOP Company Profile 2027 — online page
==========================================

Live address:  https://nonstop-profile.netlify.app        (English)
               https://nonstop-profile.netlify.app/ar/    (Arabic)
Each page has a button in its top bar that switches to the other language and keeps the chapter.

This folder is the complete website. It needs no server code and no database.

Where it lives
  - The page, pictures, fonts, PDF and contact card are served by Netlify (free plan,
    business use allowed) from the GitHub repository hamzah-eng/nonstop-profile.
    Every change pushed to the "main" branch goes live by itself within a minute.
  - The two films are served by GitHub Pages at
    https://hamzah-eng.github.io/nonstop-profile/media/ ; netlify.toml sends every
    /media/ request there. This keeps Netlify's free monthly allowance for the page itself,
    so it lasts for thousands of visits.
  - https://hamzah-eng.github.io/nonstop-profile/ is a complete second copy of the site.

What is inside
  index.html                         the page (works on phones, tablets, laptops and TVs)
  media/profile-1080.mp4             the film in full HD, 60 frames per second (laptops, big screens)
  media/profile-720.mp4              the film for phones and slow connections (chosen automatically)
  NONSTOP-Company-Profile-2027.pdf   the PDF profile (Download PDF button)
  NONSTOP.vcf                        the contact card (Save contact button)
  ar/index.html                      the Arabic page (right to left)
  media/profile-ar-1080.mp4, -720    the Arabic film
  NONSTOP-Company-Profile-2027-AR.pdf  the Arabic PDF profile
  img/, fonts/, manifest.webmanifest pictures, brand fonts, home-screen icon
  netlify.toml                       Netlify settings (no build step; films sent to GitHub Pages)

Check it
  - Open nonstop-profile.netlify.app on a phone and on a laptop.
  - Paste the link into a WhatsApp chat: a preview card with the cover picture should appear.
    (WhatsApp keeps old previews for a while; add ?v=1 to the end once if an old one shows.)
  - Scan the QR code on the PDF cover with a phone camera.

Links you can share
  nonstop-profile.netlify.app              the page
  nonstop-profile.netlify.app/#design      opens the film at Design (also #build #avl #events
                                           #services #why #process #case #exhibitions #crew
                                           #digital #contact)
  nonstop-profile.netlify.app/#present     opens straight into Present mode (one slide per tap)

If the page later moves to its own domain, the PDF's QR codes and buttons and the
WhatsApp preview card must point to it: ask for them to be regenerated for the new address.
