/* =====================================================================
   RiseWithSkills by Fatima — SITE CONFIG
   ---------------------------------------------------------------------
   This is the ONLY file you should need to edit day-to-day.
   Everything here is plain text or simple lists — no coding needed.
   After editing, just save the file and re-upload it to GitHub.
   ===================================================================== */

const CONFIG = {

  brand: {
    name: "RiseWithSkills",
    signature: "by Fatima",
    parentCompany: "TrueLearnix",
    footerLine: "© 2026 RiseWithSkills — Fatima. All rights reserved.",
  },

  /* ---------------------------------------------------------------
     ADMIN CONTACT — used only in the WhatsApp Apps Script (see
     apps-script/whatsapp-notify.gs) and the Google Forms email alert.
     Nothing here is shown on the page.
  ----------------------------------------------------------------*/
  admin: {
    note: "Set your own email inside Google Forms (Responses > bell icon) " +
          "and your own phone/API key inside apps-script/whatsapp-notify.gs. " +
          "Nothing to change here.",
  },

  /* ---------------------------------------------------------------
     SCREENING GATE — three yes/no questions. If someone answers
     "No" to any of these, they see the exit screen and cannot
     continue into the funnel.
  ----------------------------------------------------------------*/
  screening: {
    heading: "Before we start",
    subheading: "Just three quick questions so we know this is the right fit.",
    questions: [
      { id: "gender", text: "Are you female?" },
      { id: "language", text: "Are you comfortable in Hindi or English?" },
      { id: "age", text: "Are you 18 years or older?" },
    ],
    exitHeading: "This program isn't the right fit right now",
    exitBody:
      "RiseWithSkills is currently designed specifically for women aged 18+ " +
      "who are comfortable learning in Hindi or English. Thanks for stopping by — " +
      "we hope to serve you in the future if that changes.",
  },

  /* ---------------------------------------------------------------
     VIDEO STEPS — replace youtubeId with your own UNLISTED YouTube
     video ID (the part after "v=" or after "youtu.be/").
     hook = short line shown BEFORE the video plays.
     takeaways = bullet list shown AFTER the video (10–20 lines).
  ----------------------------------------------------------------*/
  videos: [
    {
      step: 1,
      totalSteps: 3,
      title: "What are digital skills?",
      youtubeId: "REPLACE_WITH_VIDEO_1_ID",
      hook: "Before we go further — let's get clear on what \"digital skills\" actually means, and why it matters right now.",
      takeaways: [
        "Digital skills are practical, learnable abilities you use on a phone or laptop to do real work.",
        "They include things like content writing, basic design, social media management, and online assistance work.",
        "You don't need an engineering background or a fancy degree to start.",
        "Companies and individuals everywhere are willing to pay for these skills — regularly, not one-time.",
        "Most people using these skills today learned them within a few months, not years.",
        "The skill itself is only half the story — knowing how to find and keep paying work is the other half.",
        "This is not about \"quick money\" — it's about building a genuine, repeatable capability.",
        "Everything you'll learn here is applicable whether you want part-time or full-time income.",
        "The next video breaks down the actual ways people earn using these skills.",
      ],
      nextLabel: "Next: The 3 earning models",
    },
    {
      step: 2,
      totalSteps: 3,
      title: "The 3 earning models",
      youtubeId: "REPLACE_WITH_VIDEO_2_ID",
      hook: "There isn't just one way to earn from digital skills. Here are the three real paths our students use.",
      takeaways: [
        "Model 1 — Freelancing: taking on individual projects for clients directly.",
        "Model 2 — Part-time remote roles: ongoing work for a business, a few hours a day.",
        "Model 3 — Service-based micro-business: offering a repeatable service to multiple small clients.",
        "Each model has a different time commitment and a different income ceiling.",
        "None of these are passive — all three require consistent effort, especially in the first few months.",
        "Most students start with one model and add a second once they're confident.",
        "Which model fits you best depends on your available hours, not your \"talent.\"",
        "We'll help you pick the right starting model during onboarding.",
        "Next, let's walk through exactly how the classes themselves work.",
      ],
      nextLabel: "Next: How classes are conducted",
    },
    {
      step: 3,
      totalSteps: 3,
      title: "How classes are conducted",
      youtubeId: "REPLACE_WITH_VIDEO_3_ID",
      hook: "Here's exactly what your day-to-day learning experience looks like once you join.",
      takeaways: [
        "Classes are conducted live, in small groups, in Hindi/English.",
        "Sessions are scheduled at fixed times each week, shared in advance.",
        "Each live class is followed by a practice task so the skill actually sticks.",
        "You'll have a dedicated place to ask questions and get feedback on your work.",
        "Recordings are shared for students who miss a live session.",
        "Progress is tracked module by module, not left open-ended.",
        "By the end, you'll have real work samples you can show to clients.",
        "Next: share your details so we can save your spot and send you the schedule.",
      ],
      nextLabel: "Next: Save my spot",
    },
  ],

  /* ---------------------------------------------------------------
     FORM 1 — early lead capture (Name, Email, WhatsApp, Country)
     Submits directly to a Google Form (no coding needed on submit).

     HOW TO CONNECT:
     1. Create a Google Form with 4 short-answer questions in this
        order: Name, Email, WhatsApp Number, Country.
     2. Open the live form, right-click → "Inspect" → find each
        input's "entry.XXXXXXXXX" name — OR simply open the form,
        fill a dummy response, and check the confirmation URL.
     3. Paste the form's action URL and each entry ID below.
     4. In the Form's Responses tab, click the bell icon and turn on
        "Get email notifications for new responses" — that's your
        Form 1 email alert, no code required.
  ----------------------------------------------------------------*/
  form1: {
    heading: "Save your spot",
    subheading: "Just a few details and we'll keep your seat reserved.",
    actionUrl: "https://docs.google.com/forms/d/e/REPLACE_WITH_FORM_1_ID/formResponse",
    fields: {
      name: "entry.REPLACE_ME_1",
      email: "entry.REPLACE_ME_2",
      whatsapp: "entry.REPLACE_ME_3",
      country: "entry.REPLACE_ME_4",
    },
    allowedCountry: "India",
    rejectMessage: "RiseWithSkills is currently only open to students based in India.",
  },

  /* ---------------------------------------------------------------
     TESTIMONIALS — add/remove as many as you like.
  ----------------------------------------------------------------*/
  testimonials: [
    {
      name: "Priya S.",
      location: "Lucknow, UP",
      quote: "I started with zero experience. Within two months I had my first paying client for content writing.",
    },
    {
      name: "Anjali R.",
      location: "Nagpur, MH",
      quote: "The live classes made the biggest difference — I could ask questions the same day I got stuck.",
    },
    {
      name: "Kavita M.",
      location: "Jaipur, RJ",
      quote: "I was skeptical at first, but the step-by-step structure made it easy to actually follow through.",
    },
  ],

  /* ---------------------------------------------------------------
     FOUNDER / COMPANY ACHIEVEMENTS
  ----------------------------------------------------------------*/
  founder: {
    name: "Fatima",
    role: "Founder, RiseWithSkills",
    bio:
      "Fatima built RiseWithSkills to give women a practical, honest path into " +
      "digital skills — taught the way she wished she'd been taught: live, " +
      "step-by-step, and without empty promises.",
    achievements: [
      "Trained students across multiple states of India",
      "Built and runs RiseWithSkills under TrueLearnix",
      "Focused exclusively on live, cohort-based teaching — not pre-recorded courses",
      "Works directly with a small team to keep class sizes small",
    ],
  },

  /* ---------------------------------------------------------------
     PACKAGES — only show your top 2–3 tiers here (spec: don't show
     all 6). Each is expandable to reveal its course list.
  ----------------------------------------------------------------*/
  packages: [
    {
      name: "Pro Track",
      priceLabel: "Contact for pricing",
      tagline: "The complete live coaching path",
      note: "Includes live classes",
      courses: [
        "Foundations of digital skills",
        "Content writing for clients",
        "Social media management basics",
        "Client communication & pricing",
        "Live weekly practice sessions",
        "1:1 doubt-clearing support",
      ],
    },
    {
      name: "Advanced Track",
      priceLabel: "Contact for pricing",
      tagline: "For students ready to specialize",
      note: "Includes live classes",
      courses: [
        "Everything in Pro Track",
        "Advanced portfolio building",
        "Working with multiple clients",
        "Long-term income planning",
      ],
    },
  ],

  /* ---------------------------------------------------------------
     FAQ — the sticky FAQ button on every page answers ONLY from
     this list (legitimacy, packages, language). Add more Q&As
     freely, but keep them within those three topics.
     The "legitimacy" entry is the ONLY place badges are mentioned.
  ----------------------------------------------------------------*/
  faq: [
    {
      q: "Is RiseWithSkills a legitimate, registered company?",
      a: "Yes. RiseWithSkills operates under TrueLearnix, a legally registered company that is Udyam and DPIIT recognized.",
      tags: ["legit", "legitimate", "real", "registered", "trust", "scam", "genuine", "company", "mca", "udyam", "dpiit"],
    },
    {
      q: "What's included in each package?",
      a: "Each package listed on this page includes live classes — tap \"View courses\" under any package to see its full course list.",
      tags: ["package", "packages", "price", "cost", "course", "courses", "include", "plan"],
    },
    {
      q: "Do I need to know English to join?",
      a: "No — classes are conducted in Hindi and English, so you're comfortable either way.",
      tags: ["language", "hindi", "english", "understand", "speak"],
    },
    {
      q: "Are the classes live or pre-recorded?",
      a: "Classes are conducted live, in small groups, with recordings available if you miss a session.",
      tags: ["live", "class", "classes", "recorded", "schedule", "timing"],
    },
  ],

  /* ---------------------------------------------------------------
     LEGITIMACY BADGES — shown ONLY in the footer strip (brief) and
     mentioned once in the FAQ above. Not shown anywhere else.
  ----------------------------------------------------------------*/
  badges: ["MCA Registered", "Udyam Recognized", "DPIIT Recognized"],

  /* ---------------------------------------------------------------
     FORM 2 — final qualification form.
     Same connection method as Form 1: create a Google Form with
     these 7 fields in order: Name, Gender, Package, Country, State,
     City, Profession.
  ----------------------------------------------------------------*/
  form2: {
    heading: "Complete your enrollment details",
    subheading: "This helps us confirm your fit and set up your live classes.",
    actionUrl: "https://docs.google.com/forms/d/e/REPLACE_WITH_FORM_2_ID/formResponse",
    fields: {
      name: "entry.REPLACE_ME_1",
      gender: "entry.REPLACE_ME_2",
      package: "entry.REPLACE_ME_3",
      country: "entry.REPLACE_ME_4",
      state: "entry.REPLACE_ME_5",
      city: "entry.REPLACE_ME_6",
      profession: "entry.REPLACE_ME_7",
    },
  },
};
