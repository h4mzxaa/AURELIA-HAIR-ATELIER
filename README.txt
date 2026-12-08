================================================================================
                    AURELIA HAIR ATELIER — WEBSITE
================================================================================

A luxury single-page hair salon website built with clean HTML, CSS, and
vanilla JavaScript. Fully responsive, SEO-optimized, and ready to deploy
in minutes.

Version: 1.0.0
Status:  Production Ready
License: MIT

================================================================================
                              TABLE OF CONTENTS
================================================================================

  1.  What's Inside
  2.  Folder Structure
  3.  Quick Start
  4.  Customization Guide
        4.1  Change Salon Name & Logo
        4.2  Change Colors
        4.3  Change Fonts
        4.4  Update Contact Details
        4.5  Update Services & Prices
        4.6  Update Team / Stylists
        4.7  Update Gallery Images
        4.8  Update Testimonials
        4.9  Social Media Links
        4.10 Google Map Location
  5.  Booking Form Setup (IMPORTANT)
  6.  SEO Setup
  7.  How to Deploy
  8.  Troubleshooting
  9.  Pre-Launch Checklist
  10. Support
  11. License

================================================================================
                            1. WHAT'S INSIDE
================================================================================

  [*] Modern Luxury Design        Elegant green + gold palette
  [*] Fully Responsive            Works on phone, tablet, desktop
  [*] Fast Loading                No frameworks, pure HTML/CSS/JS
  [*] SEO Optimized               Meta tags, Open Graph, Twitter Cards
  [*] Working Booking Form        Powered by Web3Forms (free)
  [*] Image Lightbox              Click gallery images to view fullscreen
  [*] Testimonial Slider          Auto-rotating reviews with controls
  [*] Smooth Animations           Scroll reveal effects
  [*] Scroll Progress Bar         Visual indicator at top
  [*] Google Maps Embed           Shows your salon location
  [*] Social Icons                Instagram, Facebook, WhatsApp
                                  (with brand-colored hover effects)


================================================================================
                          2. FOLDER STRUCTURE
================================================================================

  aurelia-website/
  |
  |-- index.html          Main page (all sections)
  |-- robots.txt          Search engine rules
  |-- sitemap.xml         For Google Search Console
  |-- README.txt          You're reading this
  |
  |-- css/
  |   \-- style.css       All styling
  |
  \-- js/
      \-- script.js       All interactions


  IMPORTANT: Don't rename or move these files. The HTML expects them
  in exactly these locations.


================================================================================
                            3. QUICK START
================================================================================

  ---------------------------------------------------------------
  OPTION 1: View Locally (No Setup Required)
  ---------------------------------------------------------------
  1. Download / extract the project folder
  2. Double-click "index.html"
  3. It opens in your browser -- done!


  ---------------------------------------------------------------
  OPTION 2: Run with a Local Server (Recommended)
  ---------------------------------------------------------------
  For the booking form to work properly, you need a server.

  With VS Code:
    - Install the "Live Server" extension
    - Right-click index.html -> "Open with Live Server"

  With Python (if installed):
    cd aurelia-website
    python -m http.server 8000
    Then open http://localhost:8000

  With Node.js (if installed):
    npx serve aurelia-website


================================================================================
                        4. CUSTOMIZATION GUIDE
================================================================================

  Every section below tells you EXACTLY which file and line to edit.


--------------------------------------------------------------------------------
  4.1  CHANGE SALON NAME & LOGO
--------------------------------------------------------------------------------

  File: index.html

  Salon name appears in:
    - Line ~7   : <title> tag (browser tab)
    - Line ~50  : Navbar logo
    - Line ~200 : Footer logo
    - Line ~30  : Meta description
    - Line ~35  : Open Graph title

  Search for "Aurelia Hair Atelier" and replace with your name.

  Example:

    Before:
      <a href="#home" class="logo">Aurelia <span>Hair Atelier</span></a>

    After:
      <a href="#home" class="logo">Your Salon <span>Name Here</span></a>


  FAVICON (browser tab icon):
    Look for this line near the top of <head>:

      <link rel="icon" href="data:image/svg+xml,%3Csvg...">

    To replace with your own image:

      <link rel="icon" href="images/favicon.png">

    Create an "images/" folder, add favicon.png
    Recommended size: 32x32 or 64x64 px
    
 --------------------------------------------------------------------------------
  4.1B  ADD A LOGO IMAGE (OPTIONAL)
--------------------------------------------------------------------------------

  By default, the website uses a TEXT logo (the salon name in a
  fancy font). If you'd rather use an IMAGE logo, follow these
  simple steps.

  ---------------------------------------------------------------
  STEP 1: PREPARE YOUR LOGO IMAGE
  ---------------------------------------------------------------
  - Format  : PNG (with transparent background) or SVG
  - Size    : Around 180x50 px
  - Naming  : Call it "logo.png"

  ---------------------------------------------------------------
  STEP 2: PLACE THE FILE
  ---------------------------------------------------------------
  Create a folder called "images" in your project root, then
  place your logo inside:

    aurelia-website/
    |-- images/
    |   \-- logo.png       <-- Your logo here
    |-- index.html
    |-- css/
    \-- js/

  ---------------------------------------------------------------
  STEP 3: SWITCH FROM TEXT LOGO TO IMAGE LOGO
  ---------------------------------------------------------------
  Open index.html and look for "OPTION 1" and "OPTION 2"
  inside the header section.

  Comment out OPTION 1 (text logo) by wrapping it like this:

    <!--
    <a href="#home" class="logo">Aurelia <span>Hair Atelier</span></a>
    -->

  Then UNCOMMENT OPTION 2 (remove the <!-- and --> around it):

    <a href="#home" class="logo logo-img">
        <img src="images/logo.png" alt="Aurelia Hair Atelier">
    </a>

  ---------------------------------------------------------------
  STEP 4: REPEAT FOR THE FOOTER
  ---------------------------------------------------------------
  Do the same for the footer logo (bottom of index.html).

  ---------------------------------------------------------------
  STEP 5: CHECK THE HEIGHT
  ---------------------------------------------------------------
  If your logo looks too big or too small, adjust the height
  in css/style.css:

    .logo.logo-img img {
      height: 42px;       <-- Change this number
    }

  Responsive sizes are already handled — the logo automatically
  shrinks on tablets and phones.

  ---------------------------------------------------------------
  TIP: WHITE LOGO ON DARK BACKGROUND
  ---------------------------------------------------------------
  The hero section (top of page) has a dark green background.
  The CSS automatically inverts your dark logo to white on the
  hero and footer, then switches back to dark after scrolling.

  If your logo is ALREADY white/dark, remove the "filter" line
  in css/style.css to keep the original colours.


--------------------------------------------------------------------------------
  4.2  CHANGE COLORS
--------------------------------------------------------------------------------

  File: css/style.css

  Go to line 25 -- the ":root" section. Every color is defined here:

    :root {
      --forest: #1E3A2F;       Primary brand green
      --gold: #B08D57;         Accent gold (buttons)
      --rose: #B9705B;         Prices, kickers
      --charcoal: #211B18;     Dark headings
      --ivory: #F6F1E7;        Light backgrounds
      ...
    }

  To use your brand colors, just change the hex codes.

  Example (switch from green to navy blue):

    --forest: #0F2A4A;
    --forest-dark: #081A30;

  All buttons, headings, and backgrounds update automatically.

  Need a color picker? Try:
    - coolors.co
    - colorhunt.co


--------------------------------------------------------------------------------
  4.3  CHANGE FONTS
--------------------------------------------------------------------------------

  Files: index.html (line ~78) + css/style.css (line ~40)

  Step 1: Go to fonts.google.com, pick two fonts
          (one for headings, one for body text)

  Step 2: Copy the <link> tag from Google Fonts and replace
          the existing one in index.html:

    Old:
      <link href="https://fonts.googleapis.com/css2?family=Cormorant..."

    New (example: Playfair Display + Poppins):
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display...
            &family=Poppins...&display=swap" rel="stylesheet">

  Step 3: Update CSS variables:

    --font-display: 'Playfair Display', serif;   Headings
    --font-body: 'Poppins', sans-serif;           Body text


--------------------------------------------------------------------------------
  4.4  UPDATE CONTACT DETAILS
--------------------------------------------------------------------------------

  File: index.html

  Search for the CONTACT SECTION comment.

    WHAT TO CHANGE       LOOK FOR                            REPLACE WITH
    ------------------------------------------------------------------------
    Address              14-C Zamzama Boulevard...           Your address
    Phone                +92 300 1234567                     Your phone
    Email                hello@aureliahair.com               Your email
    Hours                Tuesday - Sunday: 10:00 AM-8:00 PM  Your hours

  IMPORTANT: Don't forget to also change them in:
    - Booking section (booking-info)
    - Footer (footer-contact)

  PRO TIP: Use Ctrl+F and search for "+92 300 1234567"
           It appears 3 times in the file.


--------------------------------------------------------------------------------
  4.5  UPDATE SERVICES & PRICES
--------------------------------------------------------------------------------

  File: index.html

  Search for "SERVICES SECTION" comment (around line ~185).

  Each service is a <div class="service-card">:

    <div class="service-card reveal">
        <div class="service-icon">  <!-- SVG icon -->  </div>
        <h3>Precision Haircuts</h3>                     Service name
        <p>Cuts mapped to your face...</p>              Description
        <span class="service-price">From Rs. 2,500</span>   Price
    </div>

  To add a new service:
    Copy an entire <div class="service-card">...</div> block
    and paste it after the last one.

  To change icons:
    Each card has an inline SVG. You can:
      - Reuse existing icons by copy-pasting
      - Get new icons from heroicons.com or lucide.dev
      - Paste the SVG directly into <div class="service-icon">


--------------------------------------------------------------------------------
  4.6  UPDATE TEAM / STYLISTS
--------------------------------------------------------------------------------

  File: index.html

  Search for "TEAM / STYLISTS SECTION" comment.

  Each stylist is a <div class="team-card">:

    <div class="team-card reveal">
        <div class="team-img">
            <img src="https://images.unsplash.com/..." alt="Sana Alam">
        </div>
        <h3>Sana Alam</h3>                           Name
        <p class="team-role">Creative Director</p>   Role
        <p class="team-bio">14 years behind...</p>   Short bio
    </div>

  For photos:
    - Easiest: Replace the Unsplash URL with your own image URL
    - Better:  Create an "images/" folder, add photos there:
               <img src="images/sana.jpg">
    - Recommended size: 500x625 px (portrait 4:5 ratio)


--------------------------------------------------------------------------------
  4.7  UPDATE GALLERY IMAGES
--------------------------------------------------------------------------------

  File: index.html

  Search for "GALLERY SECTION" comment.

  There are 6 gallery items. To add more, copy any
  <div class="gallery-item"> block.

    <div class="gallery-item reveal g-tall">    g-tall = spans 2 rows
        <img src="https://images.unsplash.com/..." alt="Salon">
    </div>

  Layout tip:
    - Use "g-tall" class for VERTICAL photos (spans 2 rows)
    - Remove "g-tall" for HORIZONTAL photos (standard 1 row)

  Best format: 700x700 px (or taller for the tall ones).


--------------------------------------------------------------------------------
  4.8  UPDATE TESTIMONIALS
--------------------------------------------------------------------------------

  File: index.html

  Search for "TESTIMONIALS SECTION" comment.

  Each review is a <div class="testimonial-card">:

    <div class="testimonial-card">
        <p>"Your review text here..."</p>
        <div class="testimonial-author">
            <img src="https://images.unsplash.com/..." alt="Client">
            <div>
                <strong>Client Name</strong>
                <span>Client since 2021</span>
            </div>
        </div>
    </div>

  Navigation dots are AUTO-GENERATED by JavaScript --
  no need to add them manually!


--------------------------------------------------------------------------------
  4.9  SOCIAL MEDIA LINKS
--------------------------------------------------------------------------------

  File: index.html

  Search for "Social links". There are 3 social icons
  (Instagram, Facebook, WhatsApp), appearing TWICE
  (Contact section + Footer).

  Change the href="#" to your real profiles:

    Instagram:
      <a href="https://instagram.com/YOUR-HANDLE"
         aria-label="Instagram" title="Instagram">

    Facebook:
      <a href="https://facebook.com/YOUR-PAGE"
         aria-label="Facebook" title="Facebook">

    WhatsApp (use country code, no spaces or dashes):
      <a href="https://wa.me/923001234567"
         aria-label="WhatsApp" title="WhatsApp">

  WhatsApp format: https://wa.me/ + country code + number
    Example: https://wa.me/923001234567

  The icons already have brand-colored hover effects:
    - Instagram : gradient pink
    - Facebook  : blue
    - WhatsApp  : green


--------------------------------------------------------------------------------
  4.10  GOOGLE MAP LOCATION
--------------------------------------------------------------------------------

  File: index.html

  Search for "Google Map embed" comment.

    <iframe src="https://www.google.com/maps?q=DHA%20Phase%205%20Karachi
                  &output=embed" loading="lazy">

  To change: Just update the q= value with your location.

    q=YOUR%20AREA%20YOUR%20CITY

  - Spaces become %20
  - Example: q=Clifton%20Block%205%20Karachi
  - Or exact address: q=14-C%20Zamzama%20Boulevard%20Karachi


================================================================================
                   5. BOOKING FORM SETUP (IMPORTANT)
================================================================================

  The booking form uses Web3Forms -- a FREE service that emails form
  submissions to you. NO BACKEND NEEDED!


  ---------------------------------------------------------------
  STEP-BY-STEP SETUP
  ---------------------------------------------------------------

  Step 1: Go to https://web3forms.com

  Step 2: Enter your email address and click "Create Access Key"

  Step 3: Check your inbox -- you'll get an ACCESS KEY
          (a long string like a1b2c3d4-e5f6-...)

  Step 4: Open index.html, search for "YOUR_ACCESS_KEY_HERE"
          (around line ~485):

    <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE">

  Step 5: Paste your key:

    <input type="hidden" name="access_key"
           value="a1b2c3d4-e5f6-7890-abcd-ef1234567890">

  Step 6: Save and test! Submit the form on your website -- you'll
          receive the details in your email.


  ---------------------------------------------------------------
  IMPORTANT NOTES
  ---------------------------------------------------------------

  - Free plan: 250 submissions per month -- perfect for most salons
  - Spam protection: Built-in spam filtering
  - Test carefully: Before going live, submit a test booking
  - Check spam folder: First few submissions might land in spam
                       Mark them as "Not Spam"


================================================================================
                            6. SEO SETUP
================================================================================


  ---------------------------------------------------------------
  WHAT'S ALREADY DONE
  ---------------------------------------------------------------

  Your site already has:
    [+] Meta description & keywords
    [+] Open Graph tags (Facebook/WhatsApp previews)
    [+] Twitter Card tags
    [+] Semantic HTML structure
    [+] Alt text on all images
    [+] Mobile-responsive design


  ---------------------------------------------------------------
  WHAT YOU SHOULD DO
  ---------------------------------------------------------------

  1. UPDATE SITEMAP.XML

     Open sitemap.xml and change:

       <loc>https://YOUR-DOMAIN.com/</loc>

     to your real domain:

       <loc>https://aureliahair.com/</loc>


  2. UPDATE ROBOTS.TXT

     Open robots.txt and change:

       Sitemap: https://YOUR-DOMAIN.com/sitemap.xml

     to your real domain.


  3. SUBMIT TO GOOGLE

     - Go to https://search.google.com/search-console
     - Add your website as a property
     - Verify ownership (easiest: upload an HTML file they give you)
     - Submit your sitemap.xml
     - Wait 1-3 days for Google to crawl


  4. UPDATE OPEN GRAPH IMAGE

     In index.html, replace the og:image URL with your best salon
     photo. Recommended size: 1200x630 px.

     This is what shows when someone shares your link on
     WhatsApp / Facebook.


================================================================================
                          7. HOW TO DEPLOY
================================================================================

  ---------------------------------------------------------------
  OPTION 1: NETLIFY (Easiest - Free)
  ---------------------------------------------------------------
  1. Go to https://netlify.com -> Sign up free
  2. Drag & drop your entire project folder onto the dashboard
  3. Done! You get a free URL like aurelia-hair.netlify.app
  4. Custom domain: Site settings -> Domain management -> Add domain


  ---------------------------------------------------------------
  OPTION 2: VERCEL (Free)
  ---------------------------------------------------------------
  1. Go to https://vercel.com -> Sign up free
  2. Install Vercel CLI OR drag your folder onto the dashboard
  3. Done! Free URL like aurelia-hair.vercel.app


  ---------------------------------------------------------------
  OPTION 3: GITHUB PAGES (Free)
  ---------------------------------------------------------------
  1. Create a GitHub account
  2. Create a new repository, upload your files
  3. Settings -> Pages -> Select "main" branch -> Save
  4. Your site is live at yourusername.github.io/repo-name


  ---------------------------------------------------------------
  OPTION 4: TRADITIONAL HOSTING (cPanel, Hostinger, Namecheap)
  ---------------------------------------------------------------
  1. Buy hosting + domain
  2. Open cPanel -> File Manager
  3. Go to public_html/ folder
  4. Upload all files (keep the same folder structure!)
  5. Done -- visit your domain


  RECOMMENDED: Netlify for beginners -- it's free, fast, and gives
  you HTTPS automatically.


================================================================================
                         8. TROUBLESHOOTING
================================================================================


  [X] IMAGES NOT LOADING

  Problem: Images show broken icon.
  Fix:     Check that the src URLs are correct. If using local images,
           make sure they're in the right folder and the path matches
           exactly.


  [X] BOOKING FORM DOESN'T SEND EMAIL

  Problem: Form submitted but no email received.
  Fix:
    1. Check you replaced "YOUR_ACCESS_KEY_HERE" with your real
       Web3Forms key
    2. Check the spam folder
    3. Open browser DevTools (F12) -> Console -- look for errors


  [X] MOBILE MENU DOESN'T OPEN

  Problem: Hamburger icon doesn't respond.
  Fix:     Check js/script.js is loading properly. Open DevTools ->
           Console for errors.


  [X] SOCIAL ICONS DON'T HAVE HOVER COLORS

  Problem: Icons stay gray on hover.
  Fix:     Make sure your HTML uses aria-label="Instagram"
           (exact spelling). The CSS targets [aria-label="Instagram"].


  [X] COLORS LOOK WRONG AFTER CHANGING VARIABLES

  Problem: Changed colors but they don't apply.
  Fix:     Hard refresh the page -- press Ctrl+Shift+R
           (or Cmd+Shift+R on Mac) to clear cache.


  [X] FONTS LOOK DIFFERENT FROM SCREENSHOTS

  Problem: Fonts aren't loading.
  Fix:     Check your internet connection (Google Fonts needs to load).
           Or the Google Fonts <link> tag might have a typo.


================================================================================
                      9. PRE-LAUNCH CHECKLIST
================================================================================

  Use this checklist before going live:

  [ ] Salon name changed everywhere (search & replace)
  [ ] Favicon updated with your logo
  [ ] Contact details updated (address, phone, email, hours)
  [ ] Services, prices, and descriptions updated
  [ ] Team photos and bios updated
  [ ] Gallery images replaced with your work
  [ ] Testimonials updated with real reviews
  [ ] Social media links point to your real profiles
  [ ] Google Map shows your exact location
  [ ] Web3Forms access key is set  !! CRITICAL FOR BOOKING FORM !!
  [ ] sitemap.xml and robots.txt updated with your domain
  [ ] Open Graph image URL updated
  [ ] Tested on mobile (phone + tablet)
  [ ] Tested on multiple browsers (Chrome, Firefox, Safari)
  [ ] Submitted booking form to verify email delivery
  [ ] Deployed to a live host


================================================================================
                            10. SUPPORT
================================================================================

  BEFORE ASKING FOR HELP:

  1. Read the Troubleshooting section above
  2. Check the browser console for errors (F12 -> Console tab)
  3. Try hard refreshing (Ctrl+Shift+R)
  4. Test in a different browser (Chrome, Firefox, Safari)


  STILL STUCK?

  Provide:
    - What you tried
    - Screenshot of the problem
    - Any error messages from DevTools
    Email: ha8551652@gmail.com
    Response time: 24-48 hours


================================================================================
                          VERSION HISTORY
================================================================================

  v1.0.0 -- Initial Release
    - Full single-page design
    - 10 sections (Hero, About, Services, Packages, Team, Gallery,
      Why Us, Testimonials, Booking, Contact)
    - Web3Forms integration
    - SEO meta tags (Open Graph, Twitter Cards)
    - Social icons with brand-colored hovers
    - Fully responsive
    - Smooth scroll animations


================================================================================
                        YOU'RE ALL SET!
================================================================================

  Your luxury hair salon website is ready to launch. If you followed
  the customization guide above, you now have a beautiful, fast,
  SEO-optimized, and fully functional website.

                    Made with love for salon owners
                    who care about every detail.

================================================================================
                              END OF FILE
================================================================================