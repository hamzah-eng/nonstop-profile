NONSTOP Company Profile 2027 — online page
==========================================

This folder is the complete website for profile.nonstop-24.com. It needs no server code,
no database and no internet services: any static web host can publish it as it is.

What is inside
  index.html                         the page (works on phones, tablets, laptops and TVs)
  media/profile-1080.mp4             the film in full HD, 60 frames per second (laptops, big screens)
  media/profile-720.mp4              the film for phones and slow connections (chosen automatically)
  NONSTOP-Company-Profile-2027.pdf   the PDF profile (Download PDF button)
  NONSTOP.vcf                        the contact card (Save contact button)
  img/, fonts/, manifest.webmanifest pictures, brand fonts, home-screen icon

Put it live (about 10 minutes)

  Option A — Netlify (easiest, free)
    1. Open https://app.netlify.com/drop and drag this whole folder onto the page.
    2. It goes live at once on a temporary address. Open it to check.
    3. Site settings > Domain management > Add a domain: profile.nonstop-24.com
    4. At your domain provider (where nonstop-24.com is managed), add the CNAME record
       Netlify shows you. HTTPS is switched on automatically.

  Option B — Vercel (where the current website runs)
    1. Inside this folder run:  npx vercel --prod
       (or add the folder to the website's Git repository as its own Vercel project)
    2. Project > Settings > Domains > Add: profile.nonstop-24.com
    3. Add the DNS record Vercel shows at your domain provider.

Check it
  - Open profile.nonstop-24.com on a phone and on a laptop.
  - Paste the link into a WhatsApp chat: a preview card with the cover picture should appear.
    (WhatsApp keeps old previews for a while; if you pasted the link before it was live,
    add ?v=1 to the end once.)
  - Scan the QR code on the PDF cover with a phone camera.

Links you can share
  profile.nonstop-24.com             the page
  profile.nonstop-24.com/#design     opens the film at Design (also #build #avl #events #services
                                 #why #process #case #exhibitions #crew #digital #contact)
  profile.nonstop-24.com/#present    opens straight into Present mode (one slide per tap)

If the page will live at a different address, the PDF's QR codes and buttons and the
WhatsApp preview card must point to it: ask for them to be regenerated for the new address.
