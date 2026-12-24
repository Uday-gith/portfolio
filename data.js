/**
 * ============================================================
 * UDAY PORTFOLIO DATA (Single Source of Truth)
 * Update your projects, bio, services, and contact links here.
 * ============================================================
 */

window.PORTFOLIO_DATA = {
  // 1. Contact details (leave any field empty "" to keep it hidden)
  contact: {
    Email: "udaydongre460@gmail.com",
    WhatsApp: "918103563474",
    LinkedIn: "",
    GitHub: ""
  },

  // 2. Hero status pill text
  statusText: "Available for UI, brand & motion projects",

  // 3. Filter categories shown above Selected Work
  filterLabels: {
    All: "All",
    UI: "Website UI",
    Brand: "Branding",
    Social: "Social media",
    Video: "Video"
  },

  // 4. Selected Work Projects
  // Cover image path:  images/<id>.jpg
  // Grid tiles path:   images/<id>/post-1.jpg ... images/<id>/post-8.jpg
  // Phone mockup path: images/<id>/mockup.jpg
  projects: [
    {
      id: "wci",
      name: "WikiConference India 2026",
      type: ["Brand"],
      color: "#1d5fa8",
      client: "WikiConference India 2026, Wikimedia community",
      role: "Conference branding & visual identity",
      tools: ["Figma", "Illustrator", "CorelDRAW", "Canva"],
      text: "Visual identity for the national Wikimedia conference held in Kochi (4-6 September 2026). Built around a four-colour palette of blue, green, red and orange plus mascot Ammu Chechi to reflect community continuity, India's cultural diversity and Kochi.",
      result: "Unified the conference vision across digital, print and venue touchpoints.",
      tileCount: 8,
      boardTitle: "Brand & Visual Identity",
      boardSubtitle: "Static post & identity assets 1080x1080",
      links: {
        "Read the Diff post": "https://diff.wikimedia.org/2026/09/03/meet-the-visual-identity-of-wikiconference-india-2026/"
      }
    },
    {
      id: "pingaksh",
      name: "Pingaksh Renewables",
      type: ["UI", "Social"],
      color: "#2f6b45",
      client: "Pingaksh Renewables Limited",
      role: "Website UI & social media design",
      tools: ["Figma", "Canva", "Premiere Pro"],
      text: "Website interface design and trend-led, shareable social media content tailored for clean energy storytelling.",
      result: "Cohesive website UI paired with shareable social creatives.",
      tileCount: 8,
      boardTitle: "Website Screens & Social Posts",
      boardSubtitle: "Website UI & 1080x1080 creatives",
      links: {
        Instagram: "https://www.instagram.com/pingakshrenewables/",
        YouTube: "https://www.youtube.com/@PingakshRenewables"
      }
    },
    {
      id: "aerius",
      name: "Aerius Pilot Academy",
      type: ["Brand"],
      color: "#14365c",
      client: "Aerius Pilot Academy",
      role: "Brand identity & social design",
      tools: ["Figma", "Canva", "Illustrator", "Premiere Pro"],
      text: "A professional brand identity and structured Instagram presence for an aviation training academy.",
      result: "Sharp, aviation-grade visual language across web and social.",
      tileCount: 8,
      boardTitle: "Instagram Feed",
      boardSubtitle: "Static post 1080x1080",
      links: {
        "Visit website": "https://www.aeriuspilotacademy.com/"
      }
    },
    {
      id: "raw",
      name: "Raw & Recorded by Laaiba",
      type: ["Social", "Video"],
      color: "#7a2e52",
      client: "Raw & Recorded by Laaiba, with Glossour",
      role: "Social media, podcast editing & reels",
      tools: ["Canva", "Premiere Pro"],
      text: "Social media handling, trending short-form hooks, full podcast episode editing and high-retention reels.",
      result: "Consistent multi-platform publishing across Instagram and YouTube.",
      tileCount: 8,
      boardTitle: "Reels & Social Creatives",
      boardSubtitle: "Static post 1080x1080",
      // Optional: list .mp4 filenames from your videos/ folder (e.g. ["video-1.mp4", "video-2.mp4"])
      videos: [],
      links: {
        Instagram: "https://www.instagram.com/raw.and.recorded",
        YouTube: "https://www.youtube.com/@RawandRecordedByLaaiba"
      }
    },
    {
      id: "glossour",
      name: "Glossour",
      type: ["UI", "Social", "Video"],
      color: "#3b2f8f",
      client: "Glossour, digital marketing company",
      role: "Social media, ads, reels & website UI",
      tools: ["Figma", "Canva", "Illustrator", "Premiere Pro"],
      text: "Trend-led ad creatives, short-form reels and website interface design for a digital marketing agency.",
      result: "Aligned agency branding across web screens and paid campaigns.",
      tileCount: 8,
      boardTitle: "Screens & Campaign Visuals",
      boardSubtitle: "Website UI & 1080x1080 ads",
      links: {
        "Visit website": "https://www.glossour.com/"
      }
    },
    {
      id: "bcc",
      name: "Bhopal Creator Summit",
      type: ["Social"],
      color: "#a2461c",
      client: "Bhopal Creators Community",
      role: "Volunteer designer, 2025 & 2026",
      tools: ["Figma", "Illustrator"],
      text: "Event announcements, speaker cards and social media post designs created as a volunteer across the 2025 and 2026 editions.",
      result: "High-energy visual identity for the regional creator community.",
      tileCount: 8,
      boardTitle: "Instagram Feed",
      boardSubtitle: "Static post 1080x1080",
      links: {
        Instagram: "https://www.instagram.com/bhopalcreatorscommunity/"
      }
    },
    {
      id: "effortless",
      name: "Effortless Events",
      type: ["UI"],
      color: "#8a5a12",
      client: "Effortless Events Pvt Ltd, with Glossour",
      role: "Website UI design",
      tools: ["Figma"],
      text: "A clean, user-friendly website interface crafted in Figma to showcase event planning services and drive inquiries.",
      result: "Streamlined browsing and inquiry flow for prospective clients.",
      tileCount: 8,
      boardTitle: "Screens",
      boardSubtitle: "Website UI",
      links: {
        "Visit website": "https://effortlessevents.in/"
      }
    },
    {
      id: "wikiclub",
      name: "Wiki Club SATI",
      type: ["Social"],
      color: "#3d4654",
      client: "Wiki Club SATI, Wikipedia-associated community",
      role: "Social media handling & trending content",
      tools: ["Figma", "Canva"],
      text: "Planning and designing event promos, recaps and trending social content for the campus Wikimedia chapter.",
      result: "Strengthened campus visibility and member engagement.",
      tileCount: 8,
      boardTitle: "Instagram Feed",
      boardSubtitle: "Static post 1080x1080",
      links: {
        Instagram: "https://www.instagram.com/wikiclubsati/"
      }
    },
    {
      id: "hospital",
      name: "Shri Shankar Hospital",
      type: ["Social"],
      color: "#0f6c74",
      client: "Shri Shankar Hospital",
      role: "Social media & advertising creatives",
      tools: ["Figma", "Canva"],
      text: "Clear, trustworthy healthcare awareness posts and digital advertising creatives designed for local outreach.",
      result: "Accessible visual communication built for patient clarity.",
      tileCount: 8,
      boardTitle: "Instagram Feed",
      boardSubtitle: "Static post 1080x1080",
      links: {}
    }
  ],

  // 5. Services
  services: [
    {
      num: "01",
      title: "Website UI",
      description: "Clear, conversion-focused and user-friendly web interfaces designed systematically in Figma.",
      tags: ["Figma", "Landing Pages", "Design Systems"]
    },
    {
      num: "02",
      title: "Brand & Graphics",
      description: "Distinctive brand identities, conference branding, high-impact social posts and ad creatives.",
      tags: ["Identity", "Event Branding", "Social & Ads"]
    },
    {
      num: "03",
      title: "Video & Reels",
      description: "Tightly paced podcast episodes, trend-led short-form reels and promotional video edits.",
      tags: ["Podcast Editing", "Reels", "Motion"]
    }
  ],

  // 6. Process Steps
  process: [
    { step: "01", title: "Brief", text: "Align on your goal, target audience, references and deadline." },
    { step: "02", title: "Concept", text: "Explore visual direction, structure and early rough drafts." },
    { step: "03", title: "Design", text: "Craft the complete set of screens, graphics or edited reels." },
    { step: "04", title: "Revisions", text: "Refine details quickly based on clear, focused feedback." },
    { step: "05", title: "Delivery", text: "Hand off organized source files and exports ready to publish." }
  ],

  // 7. About Section Content
  about: {
    paragraphs: [
      "I'm pursuing an engineering degree (Electronics and Communication, final year) at Samrat Ashok Technological Institute, driven by curiosity, creativity and community building.",
      "I'm the founder of Creators Den, a learner-centred initiative that empowers students to explore design, tech and digital communication. I've worked on impactful campaigns, contributed to Wikimedia, and actively volunteer in communities like Wikipedia and Bhopal Creators Community.",
      "As a freelance UI and graphic designer, I've collaborated with startups like Admemer, and I love crafting visuals that tell stories. I also work at <a href='https://www.glossour.com/' target='_blank' rel='noopener noreferrer'>Glossour</a>."
    ],
    education: {
      period: "Final Year (B.Tech)",
      degree: "Electronics & Communication Engineering",
      institution: "Samrat Ashok Technological Institute, Vidisha"
    },
    highlights: [
      { role: "Founder", org: "Creators Den (Design, UI/UX & Tech Community)" },
      { role: "Designer & Marketer", org: "Glossour" },
      { role: "Volunteer & Contributor", org: "Wikimedia & Bhopal Creators Community" }
    ],
    tools: ["Figma", "Illustrator", "CorelDRAW", "Canva", "Premiere Pro"],
    // Upload this PDF file directly into your repository root (next to index.html)
    resume: "Uday Dongre - Resume.pdf"
  },

  // 8. Designs Archive Sections
  designBoards: [
    {
      id: "social",
      title: "Social media designs",
      subtitle: "Static posts 1080x1080",
      dir: "aerius",
      stem: "post",
      count: 8,
      showMockup: false
    },
    {
      id: "logos",
      title: "Logo designs",
      subtitle: "Marks & visual identities (16:9)",
      kind: "single",
      image: "images/designs/logos.jpg",
      showMockup: false
    },
    {
      id: "motion",
      title: "Video, podcast, short-form & motion graphics",
      subtitle: "9:16 Reels, edits & motion clips (.mp4)",
      kind: "video",
      dir: "videos",
      stem: "video",
      count: 4,
      showMockup: false,
      extraLinks: [
        { label: "Raw & Recorded on YouTube", url: "https://www.youtube.com/@RawandRecordedByLaaiba" },
        { label: "Pingaksh on YouTube", url: "https://www.youtube.com/@PingakshRenewables" }
      ]
    },
    {
      id: "feed",
      title: "Social media grid",
      subtitle: "Instagram feed 1080x1080 + Phone mockup",
      dir: "aerius",
      stem: "post",
      count: 8,
      showMockup: true
    },
    {
      id: "print",
      title: "Print designs",
      subtitle: "Posters, brochures & event collateral",
      dir: "designs",
      stem: "print",
      count: 4,
      showMockup: false
    }
  ]
};
