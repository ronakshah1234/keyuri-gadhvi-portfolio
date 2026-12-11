export type ContentFormat =
  | "Reels/Shorts"
  | "Carousels"
  | "Static posts"
  | "Stories"
  | "Paid ad creatives";

export interface ResultMetric {
  id: string;
  /** Animated prefix/display value or numeric target if you switch placeholderMode to false */
  value: string;
  /** Optional numeric value for count-up animation once you have real numbers (set animateNumber: true) */
  numericTarget?: number;
  suffix?: string;
  label: string;
  context: string;
  isPlaceholder: boolean;
}

export interface CaseStudy {
  slug: string;
  title: string;
  clientOrCompany: string;
  role: string;
  timeframe: string;
  platforms: string[];
  toolsUsed: string[];
  instagramAccounts?: Array<{ label: string; url: string }>;
  websiteUrl?: string;
  websiteUrls?: Array<{ label: string; url: string }>;
  headlineMetric: string;
  summary: string;
  challenge: string;
  strategy: string;
  execution: string[];
  results: string[];
  isPlaceholderMetrics: boolean;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  category: ContentFormat;
  platform: "Instagram" | "YouTube" | "LinkedIn" | "Facebook" | "X";
  aspect: "9:16" | "4:5";
  /** Local image path under /public (e.g. "/showcase/reel-1.jpg") or built-in SVG placeholder */
  imageUrl: string;
  /** Optional local MP4 under /public for inline reel previews */
  videoUrl?: string;
  caption: string;
  /** Optional real link to Instagram post/reel or YouTube video/short */
  externalUrl?: string;
  /** Account shown as portfolio metadata, for example "@convorix_ai" */
  accountLabel?: string;
  /** Company or product website shown separately from social account */
  websiteUrl?: string;
  /** Optional YouTube video ID for inline modal embed (e.g. "dQw4w9WgXcQ") */
  youtubeEmbedId?: string;
  metricBadge: string;
  isPlaceholder: boolean;
}

export interface PlatformExpertise {
  name: "Instagram" | "LinkedIn" | "Facebook" | "X" | "YouTube";
  handlePlaceholder: string;
  strength: string;
  focusFormats: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ToolGroup {
  category: "Strategy" | "Design" | "Analytics";
  description: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  roleAndCompany: string;
  relationship: string;
  isPlaceholder: boolean;
}

export const portfolioData = {
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://keyurigadhvi.vercel.app",
    title: "Keyuri Gadhvi — Digital Marketing Executive & Social Media Manager",
    description:
      "Portfolio of Keyuri Gadhvi, a Digital Marketing Executive & Social Media Manager in Ahmedabad with 2 years of experience in social media strategy and campaign execution.",
    keywords: [
      "Keyuri Gadhvi",
      "Social Media Manager Ahmedabad",
      "Digital Marketing Executive Gujarat",
      "Social Media Strategist",
      "Paid Social Manager",
      "Digital Marketing Executive",
    ],
  },

  profile: {
    name: "Keyuri Gadhvi",
    monogram: "KG.",
    role: "Digital Marketing Executive",
    positioning: "Social media strategist focused on brand growth",
    experienceBadge: "2 Years Experience · Ahmedabad, Gujarat",
    location: "Ahmedabad, Gujarat",
    email: "gadhvikeyuri@gmail.com",
    phone: "+91 93132 10156",
    availability: "Open to full-time roles & select freelance growth partnerships",
    heroHeadline:
      "I grow social brands that convert and build lasting audience attention.",
    heroBio:
      "Results-driven Digital Marketing Executive with 2 years of experience in digital marketing and social media management. Skilled in brand positioning, audience engagement, campaign optimization, and creating platform-specific content across Instagram, LinkedIn, Facebook, and X.",
    primaryCta: {
      label: "View my work",
      href: "#work",
    },
    secondaryCta: {
      label: "Hire me / Book a call",
      href: "#contact",
    },
    resume: {
      label: "Download Resume (PDF)",
      // Replace public/Keyuri-Gadhvi-Resume.pdf with your real resume PDF
      url: "/Keyuri-Gadhvi-Resume.pdf",
    },
    socialLinks: {
      linkedin: "",
      instagram: "",
      behance: "",
      github: "",
    },
    calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || "",
    formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
  },

  /**
   * 2. RESULTS STRIP
   * Resume-backed capability areas; add verified numbers only when available.
   */
  resultsStrip: [
    {
      id: "engagement",
      value: "Community",
      label: "Audience Engagement",
      context: "Community management, audience replies, and consistent social presence",
      isPlaceholder: false,
    },
    {
      id: "followers",
      value: "Multi-Platform",
      label: "Channel Coverage",
      context: "Content execution across Instagram, Facebook, LinkedIn, and X",
      isPlaceholder: false,
    },
    {
      id: "leads",
      value: "Paid Social",
      label: "Campaign Management",
      context: "Budgeting, audience targeting, monitoring, and conversion optimization",
      isPlaceholder: false,
    },
    {
      id: "reach",
      value: "Analytics",
      label: "Performance Insight",
      context: "Monitoring reach, engagement, trends, and campaign effectiveness",
      isPlaceholder: false,
    },
  ] satisfies ResultMetric[],

  /**
   * 3. CASE STUDIES
   * Grounded in Keyuri's real marketing roles.
   * Outcomes describe responsibilities verified from the resume; no fabricated numbers are used.
   */
  caseStudies: [
    {
      slug: "metaqualt-tech-content-growth",
      title: "Emerging Tech Content & Multi-Channel Growth",
      clientOrCompany: "MetaQualt Software Pvt. Ltd.",
      role: "Digital Marketing Executive",
      timeframe: "Jun 2026 – Sep 2026",
      websiteUrl: "https://convorix.ai/",
      websiteUrls: [
        { label: "Convorix", url: "https://convorix.ai/" },
        { label: "Voicerix", url: "https://www.voicerix.ai/" },
      ],
      platforms: ["LinkedIn", "X", "Instagram"],
      instagramAccounts: [
        { label: "Convorix AI", url: "https://www.instagram.com/convorix_ai/" },
        { label: "Voicerix AI", url: "https://www.instagram.com/voicerix.ai/" },
        { label: "MetaQualt", url: "https://www.instagram.com/metaqualt/" },
      ],
      toolsUsed: [
        "Digital Marketing Strategy",
        "Content Strategy",
        "Canva",
        "Illustrator",
        "Social Media Analytics",
        "Cross-Functional Coordination",
      ],
      headlineMetric: "Consistent multi-platform content aligned with complex technology offerings",
      summary:
        "Created and scheduled audience-focused tech content aligned with AI, blockchain, fintech, cloud, and digital product engineering offerings.",
      challenge:
        "Deep-tech offerings across AI, blockchain, fintech, cloud, and digital product engineering can easily feel dense on social feeds, making it harder to sustain brand visibility and audience interaction.",
      strategy:
        "Developed digital marketing strategies around consistent brand messaging across key platforms, collaborating closely with technical, creative, and business teams to translate complex engineering into clear content.",
      execution: [
        "Created, managed, and scheduled content aligned with AI, blockchain, fintech, cloud, and digital product engineering solutions.",
        "Managed social channels daily to improve audience interaction, reach, and consistent brand messaging.",
        "Monitored performance metrics to spot audience trends and optimize content strategies for campaign effectiveness.",
      ],
      results: [
        "Audience-focused content created across AI, fintech, cloud, and digital engineering themes",
        "Social channels managed with consistent brand messaging and audience interaction",
        "Performance metrics monitored to identify trends and optimize content effectiveness",
      ],
      isPlaceholderMetrics: false,
    },
    {
      slug: "tierce-india-paid-organic-engine",
      title: "Multi-Platform Brand & Paid Campaign Engine",
      clientOrCompany: "Tierce India Private Limited",
      role: "Digital Marketing Executive / Social Media Manager",
      timeframe: "Dec 2024 – Mar 2026",
      platforms: ["Instagram", "Facebook", "LinkedIn", "X"],
      instagramAccounts: [
        { label: "AI Tierce India", url: "https://www.instagram.com/ai.tierceindia/" },
      ],
      toolsUsed: [
        "Paid & Organic Social",
        "Brand Guidelines & Identity",
        "Social Media Analytics",
        "Canva",
        "Illustrator",
        "Community Management",
      ],
      headlineMetric: "Four-platform brand consistency with paid and organic campaign management",
      summary:
        "Planned and executed integrated paid and organic social strategies across Instagram, Facebook, LinkedIn, and X (Twitter) to drive brand awareness and conversions.",
      challenge:
        "Maintain consistent brand identity and high-converting campaign performance across four distinct social platforms while coordinating closely with design, content, and business teams.",
      strategy:
        "Aligned curated and original content calendars with brand guidelines while managing paid and organic campaigns driven by ongoing audience behavior and conversion insights.",
      execution: [
        "Created, curated, and scheduled platform-ready content across Instagram, Facebook, LinkedIn, and X.",
        "Managed paid and organic campaigns, optimizing reach and engagement through continuous performance monitoring.",
        "Analyzed campaign insights to refine targeting and creative strategies for higher conversion rates while actively managing community interactions.",
      ],
      results: [
        "Paid and organic campaigns managed across Instagram, Facebook, LinkedIn, and X",
        "Brand-aligned content scheduled to maintain a consistent online presence",
        "Campaign insights analyzed to refine targeting and improve conversion performance",
      ],
      isPlaceholderMetrics: false,
    },
    {
      slug: "synconics-conversion-community-launch",
      title: "Paid Social Targeting & Multi-Platform Brand Growth",
      clientOrCompany: "Synconics Technology Pvt. Ltd.",
      role: "Digital Marketing Executive",
      timeframe: "Aug 2024 – Dec 2024",
      platforms: ["Instagram", "Facebook", "LinkedIn"],
      toolsUsed: [
        "Paid Social Budgeting",
        "Audience Targeting",
        "Content Strategy",
        "Social Media Analytics",
      ],
      headlineMetric: "Platform-specific content paired with disciplined paid campaign management",
      summary:
        "Executed platform-tailored organic content and managed paid social campaigns—including budgeting and audience targeting—for measurable campaign outcomes.",
      challenge:
        "Grow brand visibility and audience engagement across multiple platforms while ensuring paid social budgets reached the right audience segments efficiently.",
      strategy:
        "Paired platform-specific organic content with disciplined paid campaign budgeting, audience targeting, and analytics-led trend optimization.",
      execution: [
        "Created, curated, and published engaging content tailored to platform-specific audiences with consistent messaging.",
        "Managed paid social campaigns, owning budget allocation and audience targeting around measurable campaign objectives.",
        "Monitored social media analytics to identify emerging trends and optimize reach and engagement.",
      ],
      results: [
        "Paid social budgets and audience targeting managed around campaign objectives",
        "Platform-specific content curated while maintaining consistent brand messaging",
        "Social analytics reviewed to identify trends and optimize reach and engagement",
      ],
      isPlaceholderMetrics: false,
    },
  ] satisfies CaseStudy[],

  /**
   * 4. CONTENT SHOWCASE GALLERY
   * Replace `imageUrl` with screenshots/exports placed in `/public/showcase/...`
   * and add your real `externalUrl` / `youtubeEmbedId` links.
   */
  showcaseItems: [
    {
      id: "metaqualt-convorix-ai-reel",
      title: "Convorix AI — Conversational AI Promotion",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%203.25.55%20PM.mp4",
      externalUrl: "https://convorix.ai/",
      accountLabel: "@convorix_ai",
      websiteUrl: "convorix.ai",
      caption: "AI-generated promotional reel created for Convorix AI, focused on presenting its conversational AI solution through clear, engaging short-form messaging.",
      metricBadge: "MetaQualt · Convorix AI",
      isPlaceholder: false,
    },
    {
      id: "metaqualt-convorix-ai-reel-2",
      title: "Convorix AI — Business Conversation Platform",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%203.25.54%20PM.mp4",
      externalUrl: "https://convorix.ai/",
      accountLabel: "@convorix_ai",
      websiteUrl: "convorix.ai",
      caption: "AI-generated promotional reel created for Convorix AI, designed to explain its business conversation platform through clear, engaging short-form visuals.",
      metricBadge: "MetaQualt · Convorix AI",
      isPlaceholder: false,
    },
    {
      id: "tierce-india-reel-1",
      accountLabel: "@ai.tierceindia",
      title: "Creative Promotional Reel",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%2011.46.08%20AM.mp4",
      externalUrl: "https://www.instagram.com/ai.tierceindia/",
      caption: "A creatively directed promotional reel featuring a conversational storytelling approach. Designed to capture attention, communicate the concept naturally, and create engaging social media content.",
      metricBadge: "Tierce India · 2026",
      isPlaceholder: false,
    },
    {
      id: "tierce-india-reel-2",
      accountLabel: "@ai.tierceindia",
      title: "Street Interview & Audience Engagement",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%2011.47.59%20AM.mp4",
      externalUrl: "https://www.instagram.com/ai.tierceindia/",
      caption: "An interactive street interview showcasing real conversations and spontaneous audience responses. Created to encourage engagement through relatable questions, authentic reactions, and dynamic editing.",
      metricBadge: "Tierce India · 2026",
      isPlaceholder: false,
    },
    {
      id: "tierce-india-reel-3",
      accountLabel: "@ai.tierceindia",
      title: "Business Education – Website & ERP Solutions",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%2011.49.32%20AM.mp4",
      externalUrl: "https://www.instagram.com/ai.tierceindia/",
      caption: "An informative video introducing business websites and ERP solutions through presenter-led content. Created to simplify business-related concepts and communicate the importance of digital solutions to a wider audience.",
      metricBadge: "Tierce India · 2026",
      isPlaceholder: false,
    },
    {
      id: "tierce-india-reel-4",
      accountLabel: "@ai.tierceindia",
      title: "Digital Marketing & Influencer Marketing Series",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%2011.50.18%20AM.mp4",
      externalUrl: "https://www.instagram.com/ai.tierceindia/",
      caption: "An educational street-interview video exploring digital marketing and influencer marketing. Combines interactive conversations with informative content to increase awareness and make marketing concepts more relatable.",
      metricBadge: "Tierce India · 2026",
      isPlaceholder: false,
    },
    {
      id: "tierce-india-reel-5",
      accountLabel: "@ai.tierceindia",
      title: "AI Automation – Business Awareness Campaign",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%2011.51.33%20AM.mp4",
      externalUrl: "https://www.instagram.com/ai.tierceindia/",
      caption: "A creative promotional video introducing AI automation and its potential role in modern businesses. Uses presenter-led storytelling and engaging visuals to highlight technology-driven business solutions.",
      metricBadge: "Tierce India · 2026",
      isPlaceholder: false,
    },
    {
      id: "tierce-india-reel-6",
      accountLabel: "@ai.tierceindia",
      title: "Team Engagement & Brand Culture Video",
      category: "Reels/Shorts",
      platform: "Instagram",
      aspect: "9:16",
      imageUrl: "/placeholders/reel-tech.svg",
      videoUrl: "/WhatsApp%20Video%202026-12-11%20at%2011.54.38%20AM.mp4",
      externalUrl: "https://www.instagram.com/ai.tierceindia/",
      caption: "A short-form behind-the-scenes video capturing team interactions, participation, and workplace culture. Created to showcase the human side of a brand through authentic moments and engaging visuals.",
      metricBadge: "Tierce India · 2026",
      isPlaceholder: false,
    },
  ] satisfies ShowcaseItem[],

  /**
   * 5. PLATFORM EXPERTISE
   */
  platforms: [
    {
      name: "Instagram",
      handlePlaceholder: "Reels · Stories",
      strength:
        "Reels hooks, save-driven carousels, and interactive Stories that turn passive scrollers into active community members.",
      focusFormats: ["Reels", "Carousels", "Stories"],
    },
    {
      name: "LinkedIn",
      handlePlaceholder: "LinkedIn",
      strength:
        "B2B tech storytelling on AI, fintech, and cloud—positioning brands with scannable carousels and founder-aligned posts.",
      focusFormats: ["Document Carousels", "Thought Leadership", "B2B Demand"],
    },
    {
      name: "Facebook",
      handlePlaceholder: "Meta Ads Manager",
      strength:
        "Full-funnel Meta paid campaigns with disciplined audience segmentation, budget pacing, and conversion tracking.",
      focusFormats: ["Lead Ads", "Retargeting", "A/B Creative Tests"],
    },
    {
      name: "X",
      handlePlaceholder: "Threads & Replies",
      strength:
        "Concise product narratives, launch threads, and real-time tech community engagement without fluff.",
      focusFormats: ["Threads", "Product Updates", "Community Replies"],
    },
    {
      name: "YouTube",
      handlePlaceholder: "Short-form Video",
      strength:
        "Short-form vertical hooks and product explainers engineered for retention and audience action.",
      focusFormats: ["YouTube Shorts", "Product Demos", "Retention Hooks"],
    },
  ] satisfies PlatformExpertise[],

  /**
   * 6. PROCESS SECTION
   */
  process: [
    {
      stepNumber: "01",
      title: "Research",
      description:
        "Audit existing channels, audience pain points, competitor positioning, and conversion friction.",
      deliverable: "Channel & Audience Audit",
    },
    {
      stepNumber: "02",
      title: "Strategy",
      description:
        "Define content pillars, platform-specific goals, paid targeting structure, and KPI benchmarks.",
      deliverable: "Growth & Funnel Roadmap",
    },
    {
      stepNumber: "03",
      title: "Content",
      description:
        "Write sharp hooks and design thumb-stopping Reels, carousels, and ad creatives in Canva & Illustrator.",
      deliverable: "Creative & Copy System",
    },
    {
      stepNumber: "04",
      title: "Publish",
      description:
        "Schedule consistently, coordinate cross-team launches, and actively manage comments and DMs.",
      deliverable: "Calendar & Community Ops",
    },
    {
      stepNumber: "05",
      title: "Analyze",
      description:
        "Review reach, retention, CTR, CPL, and conversion paths to separate vanity spikes from real ROI.",
      deliverable: "Performance Reports",
    },
    {
      stepNumber: "06",
      title: "Optimize",
      description:
        "Iterate hooks, reallocate ad budgets, and refine campaign creative based on audience response.",
      deliverable: "Weekly Growth Sprints",
    },
  ] satisfies ProcessStep[],

  /**
   * 7. TOOLS & TECH STACK
   */
  toolGroups: [
    {
      category: "Strategy",
      description: "Planning, positioning, paid acquisition, and agile execution.",
      items: [
        { name: "Digital Marketing & Social Strategy", detail: "Brand positioning, planning & campaign optimization" },
        { name: "Content Strategy", detail: "Platform-specific content & messaging" },
        { name: "Community Management", detail: "Audience engagement & active replies" },
        { name: "Paid Social & Campaign Optimization", detail: "Budgeting, targeting, optimization & measurable delivery" },
      ],
    },
    {
      category: "Design",
      description: "Scroll-stopping creative production for organic & paid feeds.",
      items: [
        { name: "Canva", detail: "Rapid carousels, Reels covers & brand templates" },
        { name: "Adobe Illustrator", detail: "Vector graphics, brand systems & ad kits" },
        { name: "Responsive UI Design", detail: "Balanced visual aesthetics & usability" },
      ],
    },
    {
      category: "Analytics",
      description: "Turning campaign signals into data-driven growth decisions.",
      items: [
        { name: "Social Media Analytics", detail: "Performance metrics & engagement analysis" },
        { name: "Trend Identification", detail: "Audience behavior & content optimization" },
        { name: "Reporting & Conversion Analysis", detail: "Data-driven decisions, trend identification & optimization" },
      ],
    },
  ] satisfies ToolGroup[],

  /**
   * EXPERIENCE & EDUCATION TIMELINE (100% real data from uploaded resume)
   */
  experience: [
    {
      role: "Digital Marketing Executive",
      company: "MetaQualt Software Pvt. Ltd.",
      period: "June 2026 – September 2026",
      highlights: [
        "Developed and executed digital marketing strategies to strengthen brand visibility and audience engagement across key social and digital platforms.",
        "Created, managed, and scheduled content covering AI, blockchain, fintech, cloud, and digital product engineering while collaborating with technical, creative, and business teams.",
      ],
    },
    {
      role: "Digital Marketing Executive / Social Media Manager",
      company: "Tierce India Private Limited",
      period: "December 2024 – March 2026",
      highlights: [
        "Planned and executed digital marketing and social media strategies across Instagram, Facebook, LinkedIn, and X to increase brand awareness and engagement.",
        "Created and scheduled brand-aligned content, managed paid and organic campaigns, and monitored analytics to improve reach, engagement, and conversion performance.",
      ],
    },
    {
      role: "Digital Marketing Executive",
      company: "Synconics Technology Pvt. Ltd.",
      period: "August 2024 – December 2024",
      highlights: [
        "Created platform-tailored content and managed paid and organic campaigns, monitoring performance metrics to optimize reach and engagement.",
        "Managed campaign budgeting and audience targeting, analyzed social media insights, and collaborated with design, content, and business teams.",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Techmicra IT Solution",
      period: "May 2024 – August 2024",
      highlights: [
        "Developed responsive web interfaces using HTML, CSS, Bootstrap, JavaScript, and reusable React.js components.",
        "Implemented API integrations, utilized third-party libraries, and practiced Git branching workflows.",
      ],
    },
  ] satisfies ExperienceItem[],

  education: {
    degree: "Diploma in Information Technology",
    completed: "May 2024",
  },

  /**
   * 9. TESTIMONIALS
   * Keep this section unpublished until real endorsements are available.
   */
  testimonials: [
  ] satisfies Testimonial[],
};
