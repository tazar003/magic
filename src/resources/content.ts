// Strong Associations site content. Copy approved December 5, 2026.

export const company = {
  name: "Strong Associations",
  legalName: "Strong Associations LLC",
  locationLabel: "Huntsville, AL",
  timeZone: "America/Chicago",
  logo: "/images/logo.png",
  // PLACEHOLDER: set the public email address once decided. Leave empty to show the placeholder.
  email: "",
  // PLACEHOLDER: set the booking page URL (for example a TidyCal link) once decided.
  bookingUrl: "",
  linkedin: "",
  disclaimer:
    "Claude is a trademark of Anthropic, PBC. Strong Associations is an independent consultancy.",
};

export const nav = [
  { href: "/services", label: "Services", icon: "grid" },
  { href: "/claude-solutions", label: "Claude Solutions", icon: "sparkle" },
  { href: "/who-we-serve", label: "Who We Serve", icon: "people" },
  { href: "/about", label: "About", icon: "person" },
  { href: "/contact", label: "Contact", icon: "email" },
] as const;

export const cta = {
  title: "Ready to lead with technology?",
  text: "Start with a 30-minute conversation about where your association is headed.",
  button: "Schedule a conversation",
};

export const home = {
  path: "/",
  title: "Strong Associations | Technology leadership for associations",
  description:
    "Strategy, systems and AI that grow membership and revenue, without growing headcount.",
  badge: "New: Claude Solutions for associations",
  headline: "Technology leadership for associations.",
  subline: "Strategy, systems and AI that grow membership and revenue, without growing headcount.",
  challenge: {
    lead: "Your members expect more. Your systems weren't built for it. Associations are being asked to modernize, adopt AI and find new revenue at the same time, mostly without a technology executive at the table.",
    items: [
      { title: "Aging systems", text: "AMS, CRM and LMS platforms that slow staff down and frustrate members." },
      { title: "Disconnected data", text: "Member, event and learning data no one can see together." },
      { title: "Vendor sprawl", text: "Rising technology spend with no clear owner and no clear return." },
      { title: "AI by default", text: "Staff adopting AI tools before policy, security or strategy are in place." },
    ],
  },
  features: [
    {
      photo: "executive leadership team in a boardroom",
      title: "Fractional CIO and technology strategy",
      text: "A technology executive on your leadership team: roadmap, budget, vendors and board reporting, without the cost of a full-time hire.",
      link: { href: "/services", label: "Explore services" },
    },
    {
      photo: "staff collaborating with AI tools on laptops",
      title: "Claude implementation",
      text: "Design, deploy and govern AI solutions built on Claude, from first use case to production, with the controls your board and members expect.",
      link: { href: "/claude-solutions", label: "See Claude Solutions" },
    },
    {
      photo: "association conference and member event",
      title: "Core systems modernization",
      text: "AMS, CRM and LMS selection and replacement, done once and done right: requirements, selection, negotiation and transition.",
      link: { href: "/services", label: "Explore services" },
    },
  ],
  process: [
    { title: "01 · Assess", text: "Review systems, data, vendors, spend and team to see where technology helps and where it holds you back." },
    { title: "02 · Plan", text: "A prioritized roadmap with costs, risks and the business case your board needs." },
    { title: "03 · Build", text: "Lead selection, implementation and integration, and manage vendors to the plan." },
    { title: "04 · Lead", text: "Stay on as your fractional technology executive, or hand off to a team we helped you build." },
  ],
  why: [
    { title: "Association-native", text: "We know dues, events, certification, chapters and sponsorship from the inside." },
    { title: "Executive-level", text: "Strategy, budget and board-ready decisions, not just implementation." },
    { title: "Vendor-neutral", text: "We recommend what fits your organization, not what pays a referral fee." },
    { title: "Secure by design", text: "Privacy and AI governance are built into every engagement." },
  ],
};

export const services = {
  path: "/services",
  title: "Services | Strong Associations",
  badge: "Services",
  headline: "Executive technology leadership, delivered as a service.",
  subline:
    "We set technology direction, modernize core systems, govern AI and build new revenue. Every engagement is led at the executive level and measured against your strategic plan.",
  items: [
    {
      photo: "executive presenting strategy to a board",
      title: "Fractional CIO and technology strategy",
      summary: "A technology executive on your leadership team, without the cost of a full-time hire.",
      points: [
        "Three-year technology roadmap tied to your strategic plan",
        "Own the budget, vendor portfolio and contract negotiations",
        "Report to your CEO, COO and board on risk, spend and progress",
        "Lead and develop internal IT staff and outside agencies",
      ],
      bestFor: "Organizations without a CIO, or between technology leaders.",
    },
    {
      photo: "team mapping systems on a whiteboard",
      title: "Core systems modernization",
      summary: "Replace aging systems once, on time, and with your staff behind it.",
      points: [
        "Assess AMS, CRM, LMS, events and finance systems",
        "Define requirements and run a structured vendor selection",
        "Negotiate contracts and implementation terms",
        "Lead implementation, migration, integration and change management",
      ],
      bestFor: "Associations planning an AMS, CRM or LMS replacement in the next 24 months.",
    },
    {
      photo: "leaders reviewing an AI policy document",
      title: "AI strategy, governance and adoption",
      summary: "Put AI to work with the controls your board and members expect.",
      points: [
        "AI strategy and acceptable-use policy",
        "Governance, risk review and data protection standards",
        "High-value automations across operations",
        "Staff and leadership training",
      ],
      bestFor: "Organizations already using AI informally that need structure.",
    },
    {
      photo: "professional working with an AI assistant",
      title: "Claude implementation",
      summary: "Design, deploy and govern AI solutions built on Claude, from first use case to production.",
      points: [
        "Assess and rank AI use cases",
        "Run governed pilots with clear success measures",
        "Integrate Claude with your AMS, CRM, LMS and content",
        "Train staff and monitor quality, cost and adoption",
      ],
      bestFor: "Associations ready to move AI from experiments to production.",
      link: { href: "/claude-solutions", label: "See Claude Solutions" },
    },
    {
      photo: "packed association conference hall",
      title: "Digital growth and non-dues revenue",
      summary: "Turn your platforms and data into new value for members and sponsors.",
      points: [
        "Member platforms, communities and portals",
        "Digital sponsorship and advertising products",
        "Data and analytics for membership, content and events",
        "Event technology that scales with your portfolio",
      ],
      bestFor: "Associations looking to grow membership and revenue beyond dues.",
    },
  ],
  models: [
    { title: "Technology assessment · 4–6 weeks", text: "Current-state review and a prioritized, board-ready roadmap." },
    { title: "Project leadership · 3–12 months", text: "One initiative led from selection through launch." },
    { title: "Fractional CIO · 6 months+", text: "Ongoing executive leadership on a monthly retainer." },
  ],
};

export const claude = {
  path: "/claude-solutions",
  title: "Claude Solutions | Strong Associations",
  badge: "Claude Solutions",
  headline: "Enterprise AI for associations, built on Claude.",
  subline:
    "We design, deploy and govern AI solutions built on Claude, Anthropic's AI model, from pilot to production with the security, audit trails and adoption mission-driven organizations require.",
  button: "Start with a use case assessment",
  photo: "association staff using an AI assistant at work",
  why: [
    { title: "Built for trust", text: "A model designed with safety and reliability at its core, suited to member data and professional content." },
    { title: "Enterprise controls", text: "Data handling, access controls and administration that fit privacy programs such as GDPR." },
    { title: "Works where staff work", text: "Connects to the documents, systems and tools your teams already use." },
  ],
  build: [
    { title: "Member service assistants", text: "Answer member questions from your own policies, benefits and resources, with a clear path to staff." },
    { title: "Certification and education content", text: "Multi-agent workflows that draft exam items, course materials and CE content, with expert review and a full audit record." },
    { title: "Operations automation", text: "Remove manual work in membership, events, finance and reporting by connecting Claude to your AMS, CRM and LMS." },
    { title: "Knowledge and research tools", text: "Make decades of publications, standards and meeting records searchable and usable." },
  ],
  steps: [
    { title: "01 · Use case assessment", text: "Rank the workflows where Claude saves the most time with the least risk." },
    { title: "02 · Governed pilot", text: "One use case in 6–10 weeks, with policy, data controls and success measures set up front." },
    { title: "03 · Production rollout", text: "Scale what works, integrate it with core systems and train staff." },
    { title: "04 · Ongoing optimization", text: "Monitor quality, cost and adoption, and expand to the next use case." },
  ],
  governance:
    "Every Claude solution ships with an AI acceptable-use policy, a data protection review, human review steps where they matter, and logging your auditors can follow.",
};

export const whoWeServe = {
  path: "/who-we-serve",
  title: "Who We Serve | Strong Associations",
  badge: "Who we serve",
  headline: "Built for member-driven organizations.",
  subline:
    "Lean teams, complex systems and high member expectations. We understand the model: dues, events, certification, sponsorship, chapters and volunteer governance.",
  segments: [
    { photo: "professionals networking at an industry event", title: "Professional and trade associations", text: "Modern member experiences, connected data and new revenue to compete for member attention and loyalty." },
    { photo: "learners in a professional training session", title: "Certification and continuing education", text: "Learning platforms, credentialing systems and AI-assisted content, with the audit trails accreditation requires." },
    { photo: "operations team at work in a modern office", title: "Association management companies", text: "Shared platforms and standard playbooks that serve many client organizations without adding headcount." },
    { photo: "clinicians in a continuing education workshop", title: "Healthcare and education nonprofits", text: "Secure systems and privacy programs for organizations handling sensitive professional and learner data." },
  ],
  signs: [
    "Your AMS or CRM contract is up for renewal and no one owns the decision",
    "Staff are using AI tools with no policy in place",
    "Technology spend keeps growing, but no one can say what it returns",
    "Your board is asking for a digital strategy",
    "Your IT lead is stretched between daily support and long-term planning",
  ],
};

export const about = {
  path: "/about",
  title: "About | Strong Associations",
  location: "Huntsville, AL · Nationwide",
  tags: ["Associations", "Nonprofits"],
  headline: "Strong Associations",
  tagline: "Stronger technology. Stronger associations.",
  intro:
    "Strong Associations is a technology leadership firm for associations and nonprofits. We help leadership teams make confident decisions about systems, data and AI, and then we lead the work through to results.",
  photo: "association leaders in a strategy session",
  mission:
    "To give every association access to executive technology leadership, so mission-driven organizations can grow, serve members better and operate without unnecessary complexity.",
  beliefs: [
    { title: "Strategy before software", text: "Technology decisions start with the strategic plan, not the vendor demo." },
    { title: "Governance enables innovation", text: "Clear policy on data and AI lets teams move faster, not slower." },
    { title: "Fewer systems, better connected", text: "Integration and simplicity beat a growing stack of point solutions." },
    { title: "Growth without headcount", text: "The right systems let lean teams serve more members and run more programs." },
    { title: "Accountability to outcomes", text: "We measure our work in member growth, revenue, hours saved and risk reduced." },
  ],
  leader: {
    name: "Thomas Azar, Founder",
    photo: "Thomas Azar headshot",
    bio: "A technology executive and former Chief Innovation Officer with 14 years leading digital transformation and revenue growth for associations and nonprofits. He has led the technology function at organizations serving tens of thousands of members and professionals.",
  },
};

export const contact = {
  path: "/contact",
  title: "Contact | Strong Associations",
  badge: "Contact",
  headline: "Let's talk about where your association is headed.",
  subline:
    "Start with a 30-minute conversation about your goals, your current systems and where technology leadership can make the biggest difference. No obligation and no sales pitch.",
};
