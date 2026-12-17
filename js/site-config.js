/* ==========================================================================
   Kash Kids — site settings
   --------------------------------------------------------------------------
   This is the ONE file to edit for links, videos, events, reviews and
   Money Makers in Training sessions. Every page reads from it.

   Rules of thumb:
   - Leave a value as '' (empty) until it is approved. Empty links are hidden
     on the live site, so nothing ever points nowhere.
   - Keep the quotes and commas exactly as shown.
   - Set `preview: false` once the approved copy and live links are ready.
     This removes the preview notes and routes unconnected forms to email.
   ========================================================================== */

window.KK = {
   preview: false,

  /* Public links (paste the full https:// address) */
  links: {
    prindleHouse: 'https://prindlehouse.com/financial-literacy/',  // Prindle House Financial Literacy collection
    zeffy: 'https://www.zeffy.com/en-US/donation-form/sponsor-a-child-change-a-life-4',  // Zeffy public donation form link
    zeffyEmbed: 'https://www.zeffy.com/embed/donation-form/sponsor-a-child-change-a-life-4',  // Zeffy embed link (shows the form on the Donate page)
    sponsorshipSheet: 'https://form.jotform.com/262508545876065',  // Money Makers in Training Business Partner Interest Form (Jotform)
    partnershipForm: 'https://form.jotform.com/262508545876065',  // "Talk With Us About Partnering" on Get Involved (same Business Partner Interest Form)
    bondingBooklet: 'assets/flyers/kash-kids-bonding-activities-booklet.pdf',  // "Financial Literacy for Business: Bonding Activities" booklet (employee volunteer kits), from Twyla
    kitBuildingVideo: 'https://www.youtube.com/playlist?list=PLFkHx7_Zd33A',  // "Watch a kit-building event" on Get Involved (YouTube playlist from Twyla)
    volunteerForm: 'https://form.jotform.com/261587562901059',  // "Volunteer With Kash Kids" Jotform, used by the Volunteer buttons
    googleReviews: 'https://www.google.com/maps/place/Kash+Kids/@30.2453142,-81.5890754,17z/data=!4m6!3m5!1s0x88e5b519de4a5449:0x710be0657a59d6fb!8m2!3d30.2453142!4d-81.5890754!16s%2Fg%2F11hz0khpmj',  // Kash Kids Google listing
  },

  /* Where form submissions go (e.g. a Formspree endpoint).
     Until set, forms show a preview notice and do not submit. */
  forms: {
    schoolInquiry: '',
    mmitRegistration: 'https://form.jotform.com/262875332700052',
    contact: '',
  },

  /* ConvertKit parent email list — the form's action URL */
  convertkit: {
    formAction: 'https://app.kit.com/forms/3633824/subscriptions',  // Kit form 3633824 (kashkids.kit.com/5d3371a385)
  },

  /* Contact details. Inquiries and registrations go to info@kashkids.com —
     use it when setting up the form endpoints above. */
  contact: {
    // Shown on every page. The first address is also used when a form isn't connected.
    email: 'info@kashkids.com',
    phone: '(866) 877-4635',  // approved public phone number
    location: 'Jacksonville, Florida',
    address: '4720 Salisbury Road, Jacksonville, FL 32256',  // Mailing address on the Contact page (Road, confirmed Dec 2026)
    serviceArea: '',       // e.g. 'Schools and community organizations in Northeast Florida'
  },

  /* Social accounts — only filled-in accounts show an icon */
  social: {
    facebook: 'https://web.facebook.com/ckashkids',
    instagram: 'https://www.instagram.com/kashkidss/',
    linkedin: '',          // Twyla sent the page title only — paste the company page URL
    x: 'https://x.com/kashkidsuaoc',
    youtube: 'https://www.youtube.com/@kashkids5912',
    tiktok: '',
  },

  /* YouTube links for videos (any normal YouTube URL works) */
  videos: {
    about: 'https://www.youtube.com/watch?v=hORioNvr4xg',             // About Kash Kids
    family: 'https://www.youtube.com/playlist?list=PLawp7ZTnz8vk',            // Family engagement
    mmit: 'https://youtube.com/shorts/wmWieg26gEk',  // Money Makers in Training
  },

  /* Money Makers in Training
     status: 'open'     → shows Register Your School and the session picker
             'interest' → shows Join the Interest List (no sessions needed)  */
  mmit: {
    status: 'open',
    // Optional `name` on a session (e.g. name: 'Session 1') shows that name in the
    // "Preferred session" dropdown instead of the date. Twyla is sending the names.
    // From the Bridgepoint CD / Kash Kids flyer (Drive folder). Field trip
    // coordinated with DCPS and home schools. Location confirmed Nov 19, 2026
    // (1Bridge Connect). Add time, grades, capacity and spotsLeft once confirmed.
    sessions: [
      // Dates from Twyla (Nov 2026). Past dates drop off automatically.
      { id: '2026-12-01', date: '2026-12-01', location: '1Bridge Connect, 25 East Beaver Street, Jacksonville, FL 32202' },
      { id: '2026-12-04', date: '2026-12-04', location: '1Bridge Connect, 25 East Beaver Street, Jacksonville, FL 32202' },
      { id: '2026-12-14', date: '2026-12-14', location: '1Bridge Connect, 25 East Beaver Street, Jacksonville, FL 32202' },
      { id: '2026-12-15', date: '2026-12-15', location: '1Bridge Connect, 25 East Beaver Street, Jacksonville, FL 32202' },
      { id: '2026-12-16', date: '2026-12-16', location: '1Bridge Connect, 25 East Beaver Street, Jacksonville, FL 32202' },
      { id: '2026-12-17', date: '2026-12-17', location: '1Bridge Connect, 25 East Beaver Street, Jacksonville, FL 32202' },
      // { id: 'spring-1', date: '2027-03-06', time: '9:00 AM – 12:00 PM',
      //   location: '1Bridge Connect, 25 East Beaver Street, Jacksonville, FL 32202', grades: '6–12',
      //   capacity: 120, spotsLeft: 120 },
    ],
  },

  /* Events. Past events move to "Past events" automatically after their date.
     To remove one completely, delete its { ... } block. */
  events: [
    { date: '2026-12-16', title: 'Table Talk Luncheon at Sandalwood High School', type: 'Money Makers in Training',
      location: 'Sandalwood High School', time: '10:00 – 11:00 AM', link: 'money-makers.html#sessions' },
    { date: '2026-12-19', title: "Book Signing at St. John's Knit Store", type: 'Book Signing',
      location: "St. John's Knit Store, 2700 State Road 16, Suite 902, St. Augustine, FL 32092", time: '11:00 AM – 4:00 PM', link: 'programs.html#books' },
    { date: '2026-12-17', title: 'Table Talk Luncheon at Sandalwood High School', type: 'Money Makers in Training',
      location: 'Sandalwood High School', time: '10:00 – 11:00 AM', link: 'money-makers.html#sessions' },
    // { date: '2026-11-08', title: 'Family Money Night', type: 'Family',
    //   location: 'Jacksonville, FL', time: '6:00 PM', link: '' },
  ],

  /* Community reviews — exact excerpts from Google, approved by Twyla.
     Do not edit the wording of a review. */
  reviews: [
    // { quote: '…exact excerpt…', name: 'Reviewer name as shown on Google',
    //   link: 'https://g.page/…', rating: 5 },
    // Each quote is a word-for-word run of sentences from the reviewer's 5-star
    // Google review. All link to the Kash Kids Google listing.
    { quote: "Twyla and her team at Kash Kids are the absolute BEST! I have tapped into her financial expertise for several events I've hosted and she far exceeded my expectations with her wealth of knowledge and practical approach.",
      name: 'Lady Tonya Jones', rating: 5,
      link: 'https://www.google.com/maps/place/Kash+Kids/@30.2453142,-81.5890754,17z/data=!4m6!3m5!1s0x88e5b519de4a5449:0x710be0657a59d6fb!8m2!3d30.2453142!4d-81.5890754!16s%2Fg%2F11hz0khpmj' },
    { quote: "Working with Kash Kids has been an exceptional experience for my young daughter.",
      name: 'Lee Lo', rating: 5,
      link: 'https://www.google.com/maps/place/Kash+Kids/@30.2453142,-81.5890754,17z/data=!4m6!3m5!1s0x88e5b519de4a5449:0x710be0657a59d6fb!8m2!3d30.2453142!4d-81.5890754!16s%2Fg%2F11hz0khpmj' },
    { quote: "Her programs, the delivery and the way she keeps students excited and engaged is second to none. Money Management is a skill we so need to teach more and prepare our children better, starting at home.",
      name: 'Natalie Sheppard', rating: 5,
      link: 'https://www.google.com/maps/place/Kash+Kids/@30.2453142,-81.5890754,17z/data=!4m6!3m5!1s0x88e5b519de4a5449:0x710be0657a59d6fb!8m2!3d30.2453142!4d-81.5890754!16s%2Fg%2F11hz0khpmj' },
    { quote: "The focus is on financial literacy improvement and it is demonstrated in a FUN way. You have to meet the mascot, Little Twyla!",
      name: 'Something Extra Enterprises LLC', rating: 5,
      link: 'https://www.google.com/maps/place/Kash+Kids/@30.2453142,-81.5890754,17z/data=!4m6!3m5!1s0x88e5b519de4a5449:0x710be0657a59d6fb!8m2!3d30.2453142!4d-81.5890754!16s%2Fg%2F11hz0khpmj' },
    { quote: "I've witnessed students become empowered by the knowledge she has shared with them. Money will always be a subject of conversation for students as they grow older, so it's so awesome that there's an entity like Kash Kids who's there preparing our future generation of leaders with the financial lesson to be successful in life!!",
      name: 'Cornbread Series', rating: 5,
      link: 'https://www.google.com/maps/place/Kash+Kids/@30.2453142,-81.5890754,17z/data=!4m6!3m5!1s0x88e5b519de4a5449:0x710be0657a59d6fb!8m2!3d30.2453142!4d-81.5890754!16s%2Fg%2F11hz0khpmj' },
  ],

  /* Parent and family resources — each item needs its own real link */
  resources: [
    // { title: 'Needs vs. wants conversation starters', type: 'Activity',
    //   description: 'Five questions to ask at the grocery store.', link: '' },
  ],
};
