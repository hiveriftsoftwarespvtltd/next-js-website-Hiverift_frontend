export interface PortfolioProject {
  id: string;
  title: string;
  category: "web" | "ecommerce" | "software";
  categoryLabel: string;
  description: string;
  client: string;
  industry: string;
  timeline: string;
  services: string[];
  techStack: string[];
  challenge: string;
  solution: string;
  keyFeatures: string[];
  image: string;
  mobileImage?: string;
  secondaryImage?: string;
  projectUrl: string;
  howWeStarted: string;
  humanTouchPoints: { title: string; description: string }[];
  featuredStory?: boolean;
  projectOwnership?: "client" | "hiverift-product";
  storyTheme?: string;
  clientStory?: string;
  hiveRiftApproach?: string;
  businessImpact?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "amfatec-verification",
    title: "AmFatec Verification Engine",
    category: "software",
    categoryLabel: "Liveness & Computer Vision AI",
    description:
      "Real-time biometric liveness detection and anti-spoofing verification engine capturing 64-frame bursts to distinguish live human faces from photographs or screens.",
    client: "AmFatec",
    industry: "Identity Verification & Computer Vision",
    timeline: "10 Weeks",
    services: ["Computer Vision AI", "Anti-Spoofing Models", "Mobile & Portal UI", "Verification APIs"],
    techStack: ["Python", "PyTorch", "OpenCV", "FastAPI", "React Native"],
    challenge:
      "Static selfie checks are easily bypassed with printed photos or replay screens. Verification teams needed reliable, fast liveness checks that guide non-technical users cleanly.",
    solution:
      "Built a burst-capture computer vision pipeline with real-time distance guidance, 64-frame temporal depth analysis, spoofing confidence scores and automated escalation queues.",
    keyFeatures: [
      "Guided 2-second 64-frame facial burst capture",
      "Real-time depth & anti-spoofing detection against photos/screens",
      "Clear user feedback overlay with progress verification",
      "Low-latency verification API with human review fallback",
    ],
    image: "/case-studies/ai/amfatec-verification.webp",
    projectUrl: "https://hiverift.com/services/ai-ml",
    howWeStarted:
      "Established baseline spoof attack scenarios (print, screen replay, lighting variance) before selecting model architectures.",
    humanTouchPoints: [
      {
        title: "Real-World Failure Policy",
        description: "Defined clear pass, retry and human-review thresholds instead of binary guesses.",
      },
      {
        title: "Calm Guided Capture",
        description: "Designed simple distance cues so users pass on the first attempt.",
      },
      {
        title: "Privacy-First Processing",
        description: "Processed bursts inside isolated infrastructure with strict retention controls.",
      },
    ],
  },
  {
    id: "facematch",
    title: "FaceMatch",
    category: "software",
    categoryLabel: "Facial Recognition & DNA AI App",
    description:
      "AI-powered facial landmark analysis and familial connection mobile application paired with lab DNA testing workflows and guided clinic bookings.",
    client: "FaceMatch",
    industry: "Biotech & Consumer AI",
    timeline: "12 Weeks",
    services: ["Computer Vision AI", "Mobile App Development", "UI/UX Design", "Cloud Backend"],
    techStack: ["Python", "PyTorch", "Flutter", "FastAPI", "PostgreSQL"],
    challenge:
      "Users needed an approachable mobile experience combining facial landmark similarity screening with clear pathways to certified non-legal and legal DNA office visits.",
    solution:
      "Engineered a cross-platform mobile app integrating multi-point facial mesh comparison, guided onboarding, test selection flows, clinic discovery and secure result handling.",
    keyFeatures: [
      "Multi-point facial landmark detection & similarity scoring",
      "Guided booking flows for Home, Non-Legal & Legal office tests",
      "Nearest clinic locator with direct consultation scheduling",
      "Secure privacy-isolated image processing pipeline",
    ],
    image: "/case-studies/ai/facematch.webp",
    projectUrl: "https://hiverift.com/services/ai-ml",
    howWeStarted:
      "Paired computer vision evaluation sets with clear UX disclaimers so screening outputs stayed transparent and responsible.",
    humanTouchPoints: [
      {
        title: "Responsible AI Guardrails",
        description: "Clearly distinguished preliminary facial matching from certified lab DNA testing.",
      },
      {
        title: "Accessible Mobile UX",
        description: "Simplified sensitive test selection into clear, respectful steps.",
      },
      {
        title: "End-to-End Integration",
        description: "Connected AI capture cleanly to appointment booking and clinic records.",
      },
    ],
  },
  {
    id: "sarox",
    title: "SAROX",
    category: "software",
    categoryLabel: "Predictive Maintenance & Industrial ML",
    description:
      "Industrial machine-health monitoring and predictive maintenance platform analyzing electrical telemetry, power quality and insulation trends to surface equipment risk early.",
    client: "SAROX",
    industry: "Industrial IoT & Predictive AI",
    timeline: "12 Weeks",
    services: ["Machine Learning", "IoT Telemetry Pipelines", "Dashboard Engineering", "Alerting"],
    techStack: ["Python", "scikit-learn", "FastAPI", "PostgreSQL", "React"],
    challenge:
      "Unplanned motor and power-circuit failures cause expensive downtime, while raw voltage, THD and insulation readings are difficult for plant teams to interpret across machines.",
    solution:
      "Built a centralized monitoring and predictive analytics platform tracking voltage imbalance, harmonic distortion, insulation ratios and historical failure patterns with actionable risk alerts.",
    keyFeatures: [
      "Power circuit imbalance & harmonic distortion (THD) telemetry",
      "Insulation resistance, DAR & polarization index tracking",
      "Historical machine health timelines & anomaly flagging",
      "Role-based admin portal for plant engineers & maintenance teams",
    ],
    image: "/case-studies/ai/sarox.webp",
    projectUrl: "https://hiverift.com/services/ai-ml",
    howWeStarted:
      "Structured electrical telemetry thresholds with plant engineers so ML alerts aligned with real maintenance workflows.",
    humanTouchPoints: [
      {
        title: "Signal-to-Noise Discipline",
        description: "Focused alerts on actionable anomalies rather than noisy raw thresholds.",
      },
      {
        title: "Historical Auditability",
        description: "Preserved full time-series inspection logs for engineering review.",
      },
      {
        title: "Clear Operator Views",
        description: "Organized complex electrical diagnostics into scannable diagnostic tables.",
      },
    ],
  },
  {
    id: "happy-ride",
    title: "Happy Ride",
    category: "software",
    categoryLabel: "Ride-Hailing & Delivery Mobile App",
    description:
      "Multi-service mobile transportation platform covering single rides, designated drivers, pet-friendly trips, parcel delivery and built-in rider loyalty rewards.",
    client: "Happy Ride",
    industry: "Mobility & Transportation",
    timeline: "12 Weeks",
    services: ["Mobile App Development", "UI/UX Design", "Backend APIs", "Admin Console"],
    techStack: ["Flutter", "Node.js", "PostgreSQL", "Google Maps API", "Firebase"],
    challenge:
      "Riders needed a single mobile app combining everyday commutes, designated drivers, pet transport and courier delivery without juggling separate bookings or pricing screens.",
    solution:
      "Engineered a clean iOS and Android app with unified service selection, live route previews, fare comparisons, tiered loyalty points and a real-time dispatch console.",
    keyFeatures: [
      "Unified booking across Single Ride, Designated Driver, Pet & Delivery services",
      "Real-time route tracking with ETA & transparent fare tiers",
      "Loyalty rewards wallet (miles & credits) with gift cards",
      "Driver dispatch, trip history & instant status notifications",
    ],
    image: "/case-studies/mobile/happy-ride.webp",
    projectUrl: "https://hiverift.com/services/mobile-development",
    howWeStarted:
      "Mapped every rider and driver journey across four distinct trip modes to simplify booking down to a few taps.",
    humanTouchPoints: [
      {
        title: "Multi-Mode Flow Mapping",
        description: "Consolidated four separate booking journeys into one clear service picker.",
      },
      {
        title: "Live Map & Fare Clarity",
        description: "Designed upfront ETA and vehicle-tier pricing so riders choose confidently.",
      },
      {
        title: "Retention & Loyalty Loop",
        description: "Built reward credits and trip history directly into the home experience.",
      },
    ],
  },
  {
    id: "qootuma",
    title: "Qootuma",
    category: "software",
    categoryLabel: "P2P International Delivery App",
    description:
      "Peer-to-peer cross-border delivery marketplace connecting verified international travellers with senders shipping documents and parcels worldwide.",
    client: "Qootuma",
    industry: "Logistics & Cross-Border Delivery",
    timeline: "10 Weeks",
    services: ["Mobile App Development", "Marketplace Architecture", "UI/UX Design", "API Integrations"],
    techStack: ["React Native", "Node.js", "PostgreSQL", "Firebase", "Stripe"],
    challenge:
      "International parcel shipping is often slow and expensive, while peer-to-peer handoffs require clear trip verification, carry limits and trust between senders and travellers.",
    solution:
      "Built an intuitive iOS and Android marketplace with flight-linked trip listings, carry-limit controls, active/upcoming/completed trip tabs, in-app wallet and sender-traveller verification.",
    keyFeatures: [
      "Flight code & route matching (origin/destination airports)",
      "Package carry-limit tracking with Take/Send dual modes",
      "Multi-stage trip lifecycle (Active, Upcoming, Completed, Cancelled)",
      "Built-in wallet, trip verification & direct traveller messaging",
    ],
    image: "/case-studies/mobile/qootuma.webp",
    projectUrl: "https://hiverift.com/services/mobile-development",
    howWeStarted:
      "Defined trust boundaries, handoff checkpoints and flight-code verification before crafting the mobile interface.",
    humanTouchPoints: [
      {
        title: "Trust-First Verification",
        description: "Structured trip verification and identity checkpoints before handoff.",
      },
      {
        title: "Dual Role Switching",
        description: "Clean Take Package and Send Package toggles inside one trip view.",
      },
      {
        title: "Clear Trip Statuses",
        description: "Organized every shipment chronologically so nothing gets lost in transit.",
      },
    ],
  },
  {
    id: "jobdash",
    title: "JobDash",
    category: "software",
    categoryLabel: "Gamified Local Gig Marketplace App",
    description:
      "Mobile marketplace connecting workers with local short-duration gigs, featuring live leaderboards, streak rewards, earnings tracking and instant gig messaging.",
    client: "JobDash",
    industry: "HR Tech & Gig Economy",
    timeline: "10 Weeks",
    services: ["Mobile App Development", "Gamification UX", "Backend APIs", "Push Notifications"],
    techStack: ["Flutter", "NestJS", "PostgreSQL", "Firebase", "AWS"],
    challenge:
      "Short-term gig platforms struggle with repeat worker engagement and making earnings progress easy to track on mobile screens.",
    solution:
      "Designed a dual-mode Earn / Find Talent mobile app with real-time KPI cards, streak badges, community leaderboards, filtered gig discovery and built-in chat support.",
    keyFeatures: [
      "Dual-mode toggle between Earn ($) and Find Talent workflows",
      "Personal dashboard tracking active gigs, completed jobs & total earnings",
      "Gamified leaderboards & streak rewards driving repeat completion",
      "In-app gig posting, messaging, notifications & support",
    ],
    image: "/case-studies/mobile/jobdash.webp",
    projectUrl: "https://hiverift.com/services/mobile-development",
    howWeStarted:
      "Prototyped the earnings loop and leaderboard mechanics with gig workers to keep daily check-ins fast and motivating.",
    humanTouchPoints: [
      {
        title: "At-a-Glance Earnings",
        description: "Surfaced active gigs, completed count and earnings right on the home screen.",
      },
      {
        title: "Healthy Gamification",
        description: "Built streaks and ratings leaderboards to reward reliable completions.",
      },
      {
        title: "Fast Gig Discovery",
        description: "Optimized search and category filters for one-handed mobile browsing.",
      },
    ],
  },
  {
    id: "locksmith-hub",
    title: "Locksmith Hub",
    category: "software",
    categoryLabel: "On-Demand Dispatch Mobile App",
    description:
      "Service marketplace mobile app connecting residential, commercial and automotive customers with verified local locksmiths for 24/7 dispatch.",
    client: "Locksmith Hub",
    industry: "Home Services & Field Dispatch",
    timeline: "9 Weeks",
    services: ["Mobile App Development", "UI/UX Design", "Dispatch Backend", "Admin Dashboard"],
    techStack: ["Flutter", "Node.js", "PostgreSQL", "Firebase", "Google Maps API"],
    challenge:
      "Locked-out customers are stressed and need fast, trustworthy technician booking with minimal friction across residential, commercial and automotive emergencies.",
    solution:
      "Built a clear, calm mobile booking experience with category quick-switches, guided onboarding, verified technician discovery, instant dispatch triggers and direct support access.",
    keyFeatures: [
      "Residential, Commercial & Automotive quick service routing",
      "Guided trust-first onboarding highlighting verified providers",
      "One-tap booking, FAQ help cards & direct dispatch connection",
      "Provider profile management, notifications & service history",
    ],
    image: "/case-studies/mobile/locksmith-hub.webp",
    projectUrl: "https://hiverift.com/services/mobile-development",
    howWeStarted:
      "Prioritized speed-to-booking and reassurance copy so urgent users find a verified locksmith in seconds.",
    humanTouchPoints: [
      {
        title: "Urgent-First UX",
        description: "Kept emergency categories and booking actions front and center.",
      },
      {
        title: "Verified Provider Trust",
        description: "Designed onboarding around safety, transparent pricing and clarity.",
      },
      {
        title: "Zero-Friction Support",
        description: "Embedded quick FAQs and direct contact triggers inside the home feed.",
      },
    ],
  },
  {
    id: "tohay",
    title: "Tohay",
    category: "ecommerce",
    categoryLabel: "Kids Festive & Ethnic Fashion",
    featuredStory: true,
    storyTheme: "Bringing Children's Festive Fashion to the Digital World",
    description:
      "A joyful, parent-friendly D2C storefront for children's festive ethnic wear, structured around Girls, Boys, and Siblings matching collections.",
    client: "Tohay Kids Festive",
    industry: "Kids Ethnic Fashion & D2C eCommerce",
    timeline: "5 Weeks",
    services: [
      "eCommerce Storefront Design",
      "Collection & Category Architecture",
      "Responsive Mobile Shopping UX",
      "Wishlist, Cart & Account Flows",
    ],
    techStack: [
      "Modern Web Frontend",
      "Responsive CSS",
      "eCommerce Cart & Wishlist",
      "WhatsApp Customer Support",
    ],
    clientStory:
      "Tohay is a dedicated children's festive ethnic wear label built around the idea that traditional outfits for kids should feel as comfortable as they look. Serving parents shopping for Diwali, family weddings, and celebrations, Tohay focuses on breathable fabrics, soft cotton linings, and coordinated outfits across Girls, Boys, and Siblings collections.",
    challenge:
      "Shopping for children's festive wear online creates specific friction for parents: they need to browse quickly by gender or matching sibling sets, inspect embroidery and fabric details clearly, save favorites for family approval, and check out smoothly on mobile.",
    hiveRiftApproach:
      "We focused the storefront architecture on how parents actually shop for celebrations. Instead of burying collections inside deep menus, we organized navigation around New Arrivals, Boys, Girls, and Siblings, paired with clean product cards, wishlist saving, and direct WhatsApp assistance for sizing questions.",
    solution:
      "We delivered a warm, fast-loading D2C shopping experience featuring curated collection gateways, clear pricing and product imagery for Anarkali, Sharara, Gharara, and traditional boys' sets, wishlist and account management, and a dedicated parent reviews showcase.",
    keyFeatures: [
      "Curated Girls, Boys & Matching Siblings Collections",
      "Clean Product Discovery with Clear Pricing & Visuals",
      "Wishlist, User Account & Mobile-First Cart Journey",
      "Parent Reviews Showcase Highlighting Fabric Comfort",
      "Direct WhatsApp Assistance for Sizing & Order Queries",
    ],
    businessImpact: [
      "Clearer product discovery across Girls, Boys, and Siblings categories",
      "A parent-friendly mobile shopping experience designed for busy festive buyers",
      "Stronger brand presentation that highlights fabric quality and comfort",
      "A scalable digital storefront foundation for seasonal festive launches",
    ],
    howWeStarted:
      "We began by mapping how parents browse festive clothing for toddlers and young children, prioritizing clarity on sizing, fabric feel, and coordinated sibling outfits before designing a single screen.",
    humanTouchPoints: [
      {
        title: "Parent-First Category Structure",
        description:
          "Organized the storefront around Girls, Boys, New Arrivals, and Siblings so families find coordinated looks in seconds.",
      },
      {
        title: "Mobile Shopping Clarity",
        description:
          "Designed thumb-friendly product browsing, wishlist saving, and direct WhatsApp support for quick sizing reassurance.",
      },
      {
        title: "Editorial Festive Identity",
        description:
          "Balanced vibrant garment photography with clean layouts so embroidery and silhouettes stand out naturally.",
      },
    ],
    image: "/case-studies/clients/tohay-desktop.webp",
    mobileImage: "/case-studies/clients/tohay-mobile.webp",
    secondaryImage: "/case-studies/clients/tohay-mid.webp",
    projectUrl: "https://tohay.in/",
    seoTitle: "Tohay Case Study | Kids Festive Fashion eCommerce | HiveRift",
    seoDescription:
      "How HiveRift crafted a parent-friendly D2C eCommerce storefront for Tohay Kids Festive with Girls, Boys, and Siblings collections.",
  },
  {
    id: "iaf-accreditation",
    title: "IAF Accreditation",
    category: "web",
    categoryLabel: "Accreditation & Assessment Services",
    featuredStory: true,
    storyTheme:
      "Building a Professional Digital Presence for Accreditation and Assessment Services",
    description:
      "A structured corporate portal presenting independent accreditation services, international standards, application guidance, and certificate validation.",
    client: "IAF Accreditation",
    industry: "Accreditation, Conformity Assessment & Compliance",
    timeline: "4 Weeks",
    services: [
      "Corporate Information Architecture",
      "Website Design & Development",
      "Certificate Validation Portal Integration",
      "Appointment & Enquiry Workflows",
    ],
    techStack: [
      "WordPress",
      "Custom Information Architecture",
      "Certificate Search Module",
      "WhatsApp & Appointment Forms",
    ],
    clientStory:
      "IAF Accreditation provides independent, impartial accreditation and assessment services for certification bodies, inspection agencies, laboratories, educational institutions, and government organizations. Its mission centers on competence, transparency, and alignment with internationally recognized standards.",
    challenge:
      "Accreditation involves detailed eligibility rules, multi-stage assessment processes, fee structures, and formal standards. Organizations visiting the site needed an authoritative, easy-to-navigate platform where they could understand the accreditation journey and verify issued certificates without confusion.",
    hiveRiftApproach:
      "We prioritized institutional clarity and logical content hierarchy. Rather than crowding everything onto generic pages, we broke the accreditation lifecycle into clear, dedicated sections covering eligibility, process, costs, standards, and certificate verification.",
    solution:
      "We built a formal, trust-oriented corporate website with structured dropdown navigation for accreditation guidance, dedicated Standards and Services pages, a Validate Certificate search pathway, Careers listings, and clear Appointment and Contact workflows.",
    keyFeatures: [
      "Structured Accreditation Guide (Eligibility, Process & Costs)",
      "Dedicated Certificate Search & Validation Pathway",
      "Clear Standards & Conformity Assessment Service Pages",
      "Direct Appointment Scheduling & Enquiry Channels",
      "Responsive Corporate Layout Built for Institutional Credibility",
    ],
    businessImpact: [
      "Presents complex accreditation requirements in a clear, accessible structure",
      "Reinforces institutional credibility and impartiality from the first visit",
      "Simplifies certificate verification for stakeholders and partner organizations",
      "Provides clear enquiry and appointment pathways for prospective applicants",
    ],
    howWeStarted:
      "We audited the typical questions certification bodies and laboratories ask before applying for accreditation, using those questions to define every top-level menu item and informational page.",
    humanTouchPoints: [
      {
        title: "Structured Standards Navigation",
        description:
          "Mapped What is Accreditation, Who Can Be Accredited, How to Apply, and Costs into intuitive pathways.",
      },
      {
        title: "Stakeholder Verification Flow",
        description:
          "Highlighted the Validate Certificate search directly in primary navigation for fast third-party checks.",
      },
      {
        title: "Professional Visual Tone",
        description:
          "Used restrained corporate typography and clean layouts aligned with international assessment bodies.",
      },
    ],
    image: "/case-studies/clients/iaf-accreditation-desktop.webp",
    mobileImage: "/case-studies/clients/iaf-accreditation-mobile.webp",
    secondaryImage: "/case-studies/clients/iaf-accreditation-mid.webp",
    projectUrl: "https://iafaccreditation.com/",
    seoTitle:
      "IAF Accreditation Case Study | Corporate & Certificate Portal | HiveRift",
    seoDescription:
      "How HiveRift structured a professional digital portal for IAF Accreditation covering standards, assessment guides, and certificate validation.",
  },
  {
    id: "impaqwerk",
    title: "IMPAQWERK",
    category: "web",
    categoryLabel: "Remote Engineering Talent for Europe",
    featuredStory: true,
    storyTheme:
      "Connecting European Businesses with Dedicated Engineering Talent Through Digital Clarity",
    description:
      "A B2B corporate platform for Pune-based IMPAQWERK Pvt. Ltd., presenting dedicated remote mechanical, electrical, structural, and CAD engineering teams for European companies.",
    client: "IMPAQWERK Pvt. Ltd.",
    industry: "B2B Engineering Services & Remote Talent",
    timeline: "4 Weeks",
    services: [
      "B2B Positioning & UX Architecture",
      "Corporate Website Design & Development",
      "Service & Process Storytelling",
      "Lead Capture & WhatsApp Consultation",
    ],
    techStack: [
      "Modern Responsive Web Stack",
      "B2B Lead Capture Forms",
      "WhatsApp Consultation Bridge",
      "Technical SEO Structure",
    ],
    clientStory:
      "IMPAQWERK Pvt. Ltd. bridges European engineering companies with dedicated remote technical talent from Pune, India. Rather than generic IT staffing, IMPAQWERK specializes in Mechanical Design Engineering, 2D Drafting, Electrical Design, Structural Engineering & Tekla modeling, Technical Documentation, and Sales Layout Engineering.",
    challenge:
      "European industrial decision-makers evaluating an offshore engineering partner look for technical precision, familiarity with European standards, clear engagement processes, and long-term reliability. IMPAQWERK needed a B2B website that communicated engineering depth without clutter.",
    hiveRiftApproach:
      "We structured the site around the exact buying checklist of European engineering directors: clear discipline breakdowns, industry coverage, transparent engagement process, partner credibility, and direct consultation triggers.",
    solution:
      "We crafted a crisp, international B2B website featuring dedicated sections for all six engineering disciplines, a clear About and Values narrative, an Industries overview, a step-by-step Process page, and frictionless 'Hire Your Remote Engineer' and 'Let's Talk' enquiry paths.",
    keyFeatures: [
      "Dedicated Discipline Pages (Mechanical, Electrical, Tekla, 2D CAD & Docs)",
      "European-Standard Positioning & Clear Engagement Process",
      "Structured Industries, Why Us, Partners & News Architecture",
      "Conversion-Ready 'Hire Your Remote Engineer' & WhatsApp CTAs",
      "Clean, Fast Responsive Presentation Across Desktop & Mobile",
    ],
    businessImpact: [
      "Communicates specialized industrial engineering capabilities clearly to European buyers",
      "Establishes executive trust through structured process and values presentation",
      "Creates direct, low-friction consultation pathways for technical hiring teams",
      "Provides a professional B2B foundation for ongoing European outreach and SEO",
    ],
    howWeStarted:
      "We reviewed IMPAQWERK's core technical disciplines and European client expectations first, ensuring the website spoke the exact language of mechanical, electrical, and structural engineering teams.",
    humanTouchPoints: [
      {
        title: "Technical Discipline Clarity",
        description:
          "Separated Mechanical Design, 2D Drafting, Electrical Schematics, Tekla Structural Detailing, and Sales Layouts into scannable cards.",
      },
      {
        title: "Cross-Border Trust Signals",
        description:
          "Highlighted Pune engineering hub strengths, European standards alignment, and long-term team integration.",
      },
      {
        title: "Direct Consultation Journey",
        description:
          "Placed clear 'Let's Talk' and WhatsApp touchpoints across service and process pages for fast B2B enquiries.",
      },
    ],
    image: "/case-studies/clients/impaqwerk-desktop.webp",
    mobileImage: "/case-studies/clients/impaqwerk-mobile.webp",
    secondaryImage: "/case-studies/clients/impaqwerk-mid.webp",
    projectUrl: "https://impaqwerk.com/",
    seoTitle: "IMPAQWERK Case Study | B2B Engineering Talent Website | HiveRift",
    seoDescription:
      "How HiveRift built a B2B corporate platform for IMPAQWERK connecting European companies with dedicated remote engineering talent from India.",
  },
  {
    id: "saisaa",
    title: "SAISAA",
    category: "ecommerce",
    categoryLabel: "Luxury Ethnic Couture & Artisanal Weaves",
    featuredStory: true,
    storyTheme:
      "Presenting Contemporary Ethnic Fashion Through a Luxury Digital Brand Experience",
    description:
      "An editorial luxury ethnic eCommerce storefront showcasing Stitched Suits, Unstitched Suits, and handcrafted Banarasi, Maheshwari, and Opada Silk Sarees.",
    client: "Saisaa Atelier",
    industry: "Luxury Ethnic Fashion & D2C eCommerce",
    timeline: "6 Weeks",
    services: [
      "Luxury eCommerce UI/UX Design",
      "Product Catalogue & Quick-Bag Flows",
      "Editorial Brand Storytelling",
      "Mobile Commerce & WhatsApp Support",
    ],
    techStack: [
      "Custom eCommerce Frontend",
      "Quick-Bag & Size Selector UI",
      "Search & Collection Filtering",
      "WhatsApp Styling Assistance",
    ],
    clientStory:
      "Saisaa is a luxury Indian ethnic couture label celebrating artisanal weaves including Pure Maheshwari silk, Opada silk, Banarasi zari, Chanderi, and Chikankari needlework. Its catalog spans Stitched Suits, Unstitched three-piece suit sets, and heirloom Sarees for discerning shoppers across India.",
    challenge:
      "Handcrafted ethnic couture loses its appeal inside cluttered, discount-heavy templates. Saisaa needed an elevated digital atelier that preserved the richness of its weaves and karigari while still making browsing, sizing, and checkout fast and intuitive.",
    hiveRiftApproach:
      "We blended editorial fashion storytelling with practical D2C conversion mechanics. High-resolution lookbook banners introduce the brand's heritage, while structured category paths (Stitched Suits, Unstitched Suits, Sarees) and Quick Bag selectors remove friction from buying.",
    solution:
      "We built a refined eCommerce experience featuring curated atelier edits, Royal Best Sellers, Quick Bag size selection, Ready-to-Ship indicators, transparent pricing, Add to Cart and Buy Now actions, and Pan-India shipping communication.",
    keyFeatures: [
      "Editorial Storefront Built Around Stitched, Unstitched & Saree Collections",
      "Quick Bag Size Selectors with Ready-to-Ship Badges",
      "Direct Add to Cart & Buy Now Shopping Flows",
      "Artisanal Weave Highlights (Maheshwari, Opada, Banarasi & Chikankari)",
      "Responsive Mobile Shopping with WhatsApp Customer Care",
    ],
    businessImpact: [
      "Elevates artisanal weaves through a calm, luxury editorial presentation",
      "Reduces browsing friction with clear Stitched, Unstitched, and Saree pathways",
      "Supports faster purchase decisions via Quick Bag and Ready-to-Ship clarity",
      "Gives Saisaa a cohesive digital brand home for weekly artisanal launches",
    ],
    howWeStarted:
      "We studied how shoppers evaluate fine Indian textiles online, looking closely at fabric weave, dupatta work, and stitched vs. unstitched options, and designed every product card around those details.",
    humanTouchPoints: [
      {
        title: "Atelier Visual Direction",
        description:
          "Used generous spacing and refined typography so intricate zari borders and handloom textures stay center stage.",
      },
      {
        title: "Frictionless Quick Bag",
        description:
          "Enabled quick size selection and instant Buy Now paths directly from featured collection grids.",
      },
      {
        title: "Weekly Drop Readiness",
        description:
          "Structured collections and Featured Edits so new artisanal pieces can be showcased cleanly every week.",
      },
    ],
    image: "/case-studies/clients/saisaa-desktop.webp",
    mobileImage: "/case-studies/clients/saisaa-mobile.webp",
    secondaryImage: "/case-studies/clients/saisaa-mid.webp",
    projectUrl: "https://www.saisaa.com/",
    seoTitle: "SAISAA Case Study | Luxury Ethnic Wear eCommerce | HiveRift",
    seoDescription:
      "How HiveRift created a luxury eCommerce storefront for Saisaa Atelier showcasing handcrafted Maheshwari, Banarasi, and Opada silk collections.",
  },
  {
    id: "indian-dhamma-art",
    title: "Indian Dhamma Art",
    category: "web",
    categoryLabel: "Handcrafted Statues & FRP Sculptures",
    featuredStory: true,
    storyTheme:
      "Transforming Traditional Craftsmanship into a Modern Digital Showcase",
    description:
      "A comprehensive B2B and custom-order showcase for Delhi-based sculptors crafting Fiber Buddha Statues, FRP Sculptures, Artificial Trees, and Temple Decor.",
    client: "Indian Dhamma Art",
    industry: "Handcrafted Sculptures, Architectural Decor & Manufacturing",
    timeline: "5 Weeks",
    services: [
      "Catalogue & Custom-Order UX",
      "Website Design & Development",
      "Manufacturing Process Storytelling",
      "Catalogue Request & WhatsApp Leads",
    ],
    techStack: [
      "Responsive Web Frontend",
      "Structured Product Catalogue",
      "Custom Order Enquiry Forms",
      "Direct Phone & WhatsApp Routing",
    ],
    clientStory:
      "Based in Ranhola Vihar, Nangloi, Delhi, Indian Dhamma Art is a studio of sculptors and artisans creating handcrafted Fiber Buddha Statues, FRP Sculptures, Artificial Trees, Ashoka Pillars, Glowing Articles, and custom temple and hospitality decor delivered across India.",
    challenge:
      "Custom sculpture and architectural decor buyers, including hotels, temples, institutions, and landscape architects, rarely buy off a standard cart. They need to inspect craftsmanship across dozens of categories, understand materials and packaging safety, and request custom dimensions or catalogs easily.",
    hiveRiftApproach:
      "We designed the website as both a visual gallery and a structured B2B enquiry engine. We organized 18+ specialized sculpture and decor categories cleanly and walked buyers step-by-step through the studio's 8-stage custom manufacturing process.",
    solution:
      "We delivered a modern digital showcase featuring categorized collections, a dedicated Custom Orders pathway, an 8-step Custom Manufacturing Process breakdown (from Requirement Discussion and 3D Mockups to Wooden Crate Packaging and Pan-India Delivery), Project Gallery, Blogs, and prominent Request Catalogue CTAs.",
    keyFeatures: [
      "18+ Organized Sculpture, Statue & Artificial Tree Categories",
      "Transparent 8-Step Custom Manufacturing Process Showcase",
      "Dedicated Custom Orders & Request Catalogue Lead Funnels",
      "Project Gallery, Client Showcase & Educational Blog Section",
      "Direct Multi-Number Phone & WhatsApp Consultation Access",
    ],
    businessImpact: [
      "Presents traditional artisan craftsmanship with modern architectural credibility",
      "Educates B2B buyers on FRP durability, finishing, and safe crate shipping upfront",
      "Streamlines custom dimension and catalogue enquiries from across India",
      "Builds trust with institutional, hospitality, and temple project planners",
    ],
    howWeStarted:
      "We broke down Indian Dhamma Art's real workshop journey, from initial sketches and fiberglass casting to hand polishing and protective wooden crating, so distant buyers could trust the studio before placing custom orders.",
    humanTouchPoints: [
      {
        title: "Deep Category Organization",
        description:
          "Structured Fiber Buddha Statues, FRP Sculptures, Artificial Trees, Ashoka Pillars, and Glowing Statues for effortless browsing.",
      },
      {
        title: "Workshop Transparency",
        description:
          "Turned the 8-step manufacturing and packaging process into a clear visual trust builder.",
      },
      {
        title: "B2B Enquiry Accessibility",
        description:
          "Paired Request Catalogue and Request Custom Design CTAs with direct phone and WhatsApp links.",
      },
    ],
    image: "/case-studies/clients/indian-dhamma-art-desktop.webp",
    mobileImage: "/case-studies/clients/indian-dhamma-art-mobile.webp",
    secondaryImage: "/case-studies/clients/indian-dhamma-art-mid.webp",
    projectUrl: "https://dhammaart.com/",
    seoTitle:
      "Indian Dhamma Art Case Study | Handcrafted Sculptures Showcase | HiveRift",
    seoDescription:
      "How HiveRift built a modern digital showcase and custom-order platform for Indian Dhamma Art's handcrafted Buddha statues and FRP sculptures.",
  },
  {
    id: "divine-creations",
    title: "Divine Creations",
    category: "web",
    categoryLabel: "Corporate Gifting & Promotional Merchandise",
    featuredStory: true,
    storyTheme:
      "Making Corporate Gifting and Promotional Products Easier to Discover Online",
    description:
      "A B2B product discovery and enquiry platform for New Delhi's Divine Creations (est. 2007), covering Executive Gift Sets, Drinkware, Trophies, Badges, and Custom Branding.",
    client: "Divine Creations",
    industry: "Corporate Gifting, Promotional Products & B2B Supply",
    timeline: "5 Weeks",
    services: [
      "B2B Product Catalogue Architecture",
      "Website Design & Development",
      "Custom Branding & Bulk Enquiry UX",
      "Direct Call, WhatsApp & Catalogue Funnels",
    ],
    techStack: [
      "Responsive Web Frontend",
      "Multi-Category Product Directory",
      "Enquire Now & Catalogue Forms",
      "Direct Call & WhatsApp Integration",
    ],
    clientStory:
      "Established in 2007 in Naraina Vihar, New Delhi under Director Mohit Ahuja, Divine Creations is a GST-registered manufacturer, trader, and exporter specializing in Corporate & Promotional Gift Items, Executive Gift Sets, Stainless Steel Flasks, Acrylic and Crystal Trophies, Logo Badges, Diaries, and Table Calendars.",
    challenge:
      "Corporate procurement managers and HR teams comparing bulk gifting vendors need to browse a wide catalog, from Diwali gift sets and executive notebooks to branded flasks and trophies, quickly evaluate custom logo branding options, and request quotes without sifting through messy PDFs.",
    hiveRiftApproach:
      "We focused on making a broad B2B inventory scannable and enquiry-ready. Every product category and featured collection leads smoothly into clear 'Enquire Now', 'Custom Orders', and 'Request Catalogue' actions.",
    solution:
      "We built a structured corporate gifting showcase highlighting 16+ years of manufacturing heritage, Featured Collections (Bar Accessories, Badges, Acrylic Trophies, Sipper Bottles, Corporate Gift Sets, Table Calendars), an expansive Expertise directory, Precision Branding highlights, and instant Call/WhatsApp/Catalogue touchpoints.",
    keyFeatures: [
      "Featured Corporate Collections & Expansive B2B Category Index",
      "Product-Level 'Enquire Now' & 'Request Catalogue' Conversion Flows",
      "Dedicated Custom Orders & Precision Logo Branding Showcase",
      "16+ Years Heritage & GST-Registered Manufacturer Trust Signals",
      "Mobile-Ready Call & WhatsApp Access for Procurement Teams",
    ],
    businessImpact: [
      "Makes dozens of corporate gifting categories easy to scan online",
      "Simplifies bulk quote and custom-branding enquiries for HR and procurement teams",
      "Communicates 16+ years of New Delhi manufacturing credibility clearly",
      "Supports seasonal corporate campaigns such as Diwali gifting and annual calendars",
    ],
    howWeStarted:
      "We reviewed Divine Creations' extensive offline corporate catalog and organized it into clear Featured Collections and a searchable expertise index built for fast B2B shortlisting.",
    humanTouchPoints: [
      {
        title: "Procurement-Friendly Discovery",
        description:
          "Grouped Executive Sets, Drinkware, Trophies, Badges, Diaries, and Calendars so corporate buyers locate gift ideas quickly.",
      },
      {
        title: "Direct Quote Pathways",
        description:
          "Added clear Enquire Now buttons on products alongside prominent Request Catalogue and WhatsApp actions.",
      },
      {
        title: "Established Trust Presentation",
        description:
          "Showcased the company's 2007 founding heritage and custom branding precision prominently across key pages.",
      },
    ],
    image: "/case-studies/clients/divine-creations-desktop.webp",
    mobileImage: "/case-studies/clients/divine-creations-mobile.webp",
    secondaryImage: "/case-studies/clients/divine-creations-mid.webp",
    projectUrl: "https://divinecreations.co.in/",
    seoTitle:
      "Divine Creations Case Study | Corporate Gifting B2B Website | HiveRift",
    seoDescription:
      "How HiveRift created a structured B2B corporate gifting and promotional merchandise discovery platform for Divine Creations in New Delhi.",
  },
  {
    id: "getethnic",
    title: "GetEthnic",
    category: "ecommerce",
    categoryLabel: "Global Custom Indian Wedding Fashion",
    featuredStory: true,
    storyTheme:
      "Bringing Custom Indian Wedding Fashion into a Global Digital Experience",
    description:
      "A global custom-made Indian wedding fashion platform for brides, grooms, bridesmaids, groomsmen, and families featuring 3D outfit sketches, swatch sampling, and multi-currency shopping.",
    client: "GetEthnic",
    industry: "Custom Bridal & Groom Fashion · Global eCommerce",
    timeline: "8 Weeks",
    services: [
      "Custom eCommerce & Personalization UX",
      "Global Multi-Currency Storefront Architecture",
      "3D Sketch & Consultation Journey Design",
      "WhatsApp, Appointment & Review Integration",
    ],
    techStack: [
      "Shopify eCommerce Platform",
      "Multi-Currency & Country Selector",
      "3D Sketch & Customization Flow",
      "WhatsApp & Appointment Booking",
    ],
    clientStory:
      "GetEthnic specializes in custom-made Indian wedding attire for brides, grooms, bridesmaids, groomsmen, and coordinated family groups across international markets. What sets GetEthnic apart is combining bespoke Indian craftsmanship with 3D outfit sketches, video previews, and physical fabric & embroidery swatch delivery before a single stitch is placed.",
    challenge:
      "Ordering a custom bridal lehenga or groom sherwani online from overseas is a high-stakes emotional purchase. International shoppers need confidence in fit, drape, embroidery details, coordinated family colors, local currency pricing, and direct designer communication.",
    hiveRiftApproach:
      "We designed the digital experience around guided reassurance and personalization. Instead of treating GetEthnic like a standard off-the-rack clothing store, we centered navigation on the customer's role ('Design My Ethnic Wear', 'I'm a Bride', 'I'm a Groom', 'Bridesmaids & Groomsmen') and highlighted the step-by-step 3D customization journey.",
    solution:
      "We helped shape a global, conversion-ready wedding fashion storefront featuring multi-country and multi-currency selection, extensive Bridal, Groom, Indo-Western, and Accessories collections, a 'From Vision To Reality' 3D sketch showcase, fabric swatch storytelling, Video Shopping options, Customer Reviews, Appointment Booking, and direct WhatsApp consultation.",
    keyFeatures: [
      "Role-Based Navigation (Bride, Groom, Bridesmaids, Groomsmen & Family)",
      "Step-by-Step 3D Outfit Sketch & Fabric Swatch Customization Journey",
      "Global Multi-Country & Multi-Currency Storefront Experience",
      "Bridal Lehenga, Groom Sherwani, Indo-Western & Complete Accessories Catalog",
      "Video Shopping, Book an Appointment, Customer Reviews & WhatsApp Support",
    ],
    businessImpact: [
      "Gives international wedding shoppers a clear, reassuring customization journey",
      "Connects high-touch designer consultations with structured online product discovery",
      "Simplifies coordinated wardrobe planning for brides, grooms, and entire families",
      "Supports global customers smoothly with local currency selection and WhatsApp access",
    ],
    howWeStarted:
      "We mapped the full emotional journey of an international bride or groom, from initial inspiration and 3D sketches to swatch approval and coordinated family outfits, ensuring every page answered real buyer concerns.",
    humanTouchPoints: [
      {
        title: "Role-Driven Discovery",
        description:
          "Built clear entry points for Brides, Grooms, Bridesmaids, Groomsmen, and Custom Design journeys.",
      },
      {
        title: "3D Sketch & Swatch Storytelling",
        description:
          "Highlighted the step-by-step 3D visualization and fabric swatch process so remote buyers order with confidence.",
      },
      {
        title: "Global Shopping Readiness",
        description:
          "Paired country/currency switching with Book an Appointment, Video Shopping, and direct WhatsApp consultation.",
      },
    ],
    image: "/case-studies/clients/getethnic-desktop.webp",
    mobileImage: "/case-studies/clients/getethnic-mobile.webp",
    secondaryImage: "/case-studies/clients/getethnic-mid.webp",
    projectUrl: "https://getethnic.com/",
    seoTitle:
      "GetEthnic Case Study | Global Custom Indian Wedding Fashion | HiveRift",
    seoDescription:
      "How HiveRift supported GetEthnic's global custom Indian wedding fashion experience with 3D sketches, multi-currency shopping, and designer consultations.",
  },
  {
    id: "hiverift-sales-agent",
    title: "HiveRift SalesOS Command",
    projectOwnership: "hiverift-product",
    category: "software",
    categoryLabel: "AI Workforce & Sales Automation Platform",
    description:
      "Autonomous B2B sales operations and AI workforce command center unifying lead discovery, CRM pipeline tracking, n8n workflow orchestration, and private LLM enrichment.",
    client: "HiveRift Internal Product & Enterprise Sales Ops",
    industry: "AI Automation, B2B SaaS & Revenue Operations",
    timeline: "8 Weeks",
    services: [
      "AI Sales Agent Engineering",
      "Custom CRM & Pipeline Architecture",
      "n8n Workflow Orchestration",
      "Private LLM & API Integration",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "n8n",
      "Ollama (Private LLM)",
    ],
    challenge:
      "B2B sales teams were losing hours switching between disconnected lead spreadsheets, LinkedIn prospecting tools, enrichment scripts, and CRM follow-ups, making pipeline visibility and data hygiene hard to maintain.",
    solution:
      "HiveRift built SalesOS Command, an integrated operations platform combining a Master Lead Database, LinkedIn Finder, CRM Deal Pipeline, 6-dimensional Data Health Engine, live n8n workflow triggers, and private Ollama LLM enrichment under role-based admin controls.",
    keyFeatures: [
      "Command Center with Growth Pulse & Qualification Velocity KPIs",
      "Master Lead Database, LinkedIn Finder & Distribution Control Center",
      "Live n8n Automation Integration & 3rd-Party API Hub",
      "Multi-Market Expansion Tracking across India, UK, UAE & US",
      "6-Dimensional Data Quality & Deduplication Engine",
      "Private Local LLM (Ollama) Support with Role-Based Access",
    ],
    howWeStarted:
      "SalesOS Command started inside HiveRift when our own operations team needed a single system to manage outbound prospecting, data enrichment, and CRM follow-ups without paying for five overlapping SaaS subscriptions. We mapped every step from raw company discovery to qualified deal outreach, then engineered a unified dark-mode command center backed by self-hosted n8n workflows and private LLM models.",
    humanTouchPoints: [
      {
        title: "Real Sales Ops Discovery",
        description:
          "Mapped actual daily workflows across prospecting, qualification, follow-up reminders, and management reporting.",
      },
      {
        title: "Zero-Lock-In n8n & Private LLM Design",
        description:
          "Connected self-hosted n8n automations and private Ollama inference so teams keep full control over data and API spend.",
      },
      {
        title: "Role-Based Admin & Workspace Views",
        description:
          "Built separate Sales Workspace and Admin Dashboard views so reps stay focused on outreach while leaders track pipeline health.",
      },
    ],
    image: "/case-studies/hiverift-sales-agent.webp",
    projectUrl: "https://automation.hiverift.com/operations/sales-agent",
  },
  {
    id: "paitrik-homes",
    title: "Paitrik Homes",
    category: "web",
    categoryLabel: "Architecture & Turnkey Construction",
    description: "Architecture and turnkey construction platform featuring interactive 3D layout views, room specifications, and instant land verification workflows.",
    client: "Paitrik Homes Pvt Ltd",
    industry: "Real Estate, Architecture & Construction",
    timeline: "6 Weeks",
    services: ["Custom Web Engineering", "3D Interactive Floorplans", "Lead Capture Automation"],
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Node.js", "Cloudflare CDN"],
    challenge: "Paitrik Homes struggled with high bounce rates and disjointed WhatsApp inquiries due to static PDF brochures and slow image-heavy pages, which cost them prospective homebuilders.",
    solution: "HiveRift engineered a lightning-fast Next.js architecture featuring progressive image rendering, interactive 3D layout viewers, land verification calculators, and automated CRM routing.",
    keyFeatures: [
      "Interactive 3D Floorplan & Elevation Viewer",
      "Instant Land Verification & Budget Calculator",
      "Multi-Step Turnkey Milestone Estimator",
      "Automated WhatsApp & CRM Routing",
      "Sub-Second Core Web Vitals Performance"
    ],
    howWeStarted: "When Paitrik Homes reached out to HiveRift, their founders were frustrated that high-intent homebuilders were dropping off before ever speaking to a consultant. Instead of treating this as a simple visual redesign, our senior engineering lead sat down with their sales and architecture teams in Noida. We walked through their customer inquiries and discovered that prospective homeowners felt overwhelmed by static CAD drawings and pricing opacity. We started by mapping a transparent 3D home discovery journey, ensuring every visitor could visualize floorplans interactively before submitting their inquiry.",
    humanTouchPoints: [
      {
        title: "Founder Discovery Session",
        description: "Spent 2 days on-site understanding their turnkey construction workflow, land acquisition queries, and homeowner expectations."
      },
      {
        title: "Interactive Co-Creation",
        description: "Prototyped floorplan selectors with live feedback from their on-ground construction managers and architectural draftsmen."
      },
      {
        title: "White-Glove Team Onboarding",
        description: "Conducted interactive walkthrough sessions with their sales team to integrate real-time WhatsApp inquiry handoffs."
      }
    ],
    image: "/case-studies/image_13.webp",
    projectUrl: "https://paitrik.homes/",
  },
  {
    id: "ca-shobhit-jain",
    title: "CA Shobhit Jain",
    category: "web",
    categoryLabel: "NRI Financial Advisory & Taxation",
    description: "Corporate financial advisory and NRI compliance portal serving clients across UAE, USA, UK, Canada & Singapore with consultation booking funnels.",
    client: "CA Shobhit Jain & Associates",
    industry: "Corporate Finance & NRI Tax Compliance",
    timeline: "4 Weeks",
    services: ["Corporate Portal Design", "Consultation Booking Engine", "International Payment Gateway"],
    techStack: ["Next.js", "Tailwind CSS", "Stripe & Razorpay APIs", "PostgreSQL", "Node.js"],
    challenge: "Managing international NRI clients across different time zones resulted in back-and-forth email scheduling and missed consultation fee collection.",
    solution: "Built a secure, compliance-ready advisory portal with dynamic timezone calendar scheduling, upfront consultation payments, and automated document checklist delivery.",
    keyFeatures: [
      "Automated Multi-Timezone Consultation Booking",
      "Integrated NRI Advisory Funnels",
      "Secure Client Document Vault",
      "Cross-Border Payment Processing",
      "Instant WhatsApp & Email Reminders"
    ],
    howWeStarted: "The engagement began when CA Shobhit Jain reached out about lost international advisory opportunities. NRI clients across Dubai, Singapore, and London were struggling with timezone delays and confusing scheduling threads. Rather than recommending an off-the-shelf scheduler, our product team spent time understanding the legal compliance and tax advisory lifecycle. We designed a clear consultation onboarding flow that guides NRIs through specific service requirements and automated time-zone conversions before securing an advisory slot.",
    humanTouchPoints: [
      {
        title: "Practice Workflow Audit",
        description: "Analyzed client intake processes across cross-border taxation, FEMA regulations, and NRI wealth advisory."
      },
      {
        title: "Frictionless UX Workshop",
        description: "Created tailored booking flows that eliminate back-and-forth timezone confusion for international clients."
      },
      {
        title: "Direct Engineer Access",
        description: "Set up a dedicated communication channel to personally support the firm through initial client bookings."
      }
    ],
    image: "/case-studies/image_02.webp",
    projectUrl: "https://cashobhitjain.com/",
  },
  {
    id: "jiyo-life-travel",
    title: "Jiyo Life Travel",
    category: "web",
    categoryLabel: "Tours, Flights & Luxury Holidays",
    description: "High-conversion holiday booking engine featuring flight search, luxury stay curation, live daily offers, and 24/7 travel concierge integration.",
    client: "Jiyo Life Travel Experiences",
    industry: "Tours, Travel & Luxury Hospitality",
    timeline: "5 Weeks",
    services: ["Custom Travel Portal", "Package Inquiry Funnels", "Mobile Responsive UX"],
    techStack: ["React", "Next.js", "Framer Motion", "Tailwind CSS", "REST APIs"],
    challenge: "Off-the-shelf travel themes were bloated, loaded slowly on mobile networks, and lacked flexible itinerary customization for luxury travelers.",
    solution: "HiveRift delivered an ultra-responsive, mobile-first booking portal with dynamic itinerary builders, seasonal package filters, and instant WhatsApp booking triggers.",
    keyFeatures: [
      "Dynamic Destination & Tour Filtering",
      "Real-Time Itinerary Request Form",
      "WhatsApp Concierge 1-Click Trigger",
      "Curated Luxury Stay Highlights",
      "High-Speed Image Optimization"
    ],
    howWeStarted: "When Jiyo Life Travel approached HiveRift, travel enthusiasts were calling in with broad inquiries, requiring travel consultants to manually prepare itineraries over several days. Our team sat alongside their itinerary planners to understand how customized tours are built. We engineered an intelligent trip planner that lets travelers select destinations, travel dates, and luxury preferences, automatically generating tailored holiday packages that consultants can review and finalize with the client.",
    humanTouchPoints: [
      {
        title: "Travel Consultant Shadowing",
        description: "Analyzed how their sales desk qualifies international and domestic luxury travel queries."
      },
      {
        title: "Customer Journey Mapping",
        description: "Designed visual destination explorers and transparent inquiry flows based on authentic traveler feedback."
      },
      {
        title: "Direct Go-Live Support",
        description: "Supervised booking workflows during seasonal holiday peaks with real-time technical assistance."
      }
    ],
    image: "/case-studies/image_08.webp",
    projectUrl: "https://jiyolifetravel.com/",
  },
  {
    id: "buxaa-travel",
    title: "BUXAA Travel Gear",
    category: "ecommerce",
    categoryLabel: "D2C Luggage & Smart Travel Bags",
    description: "Modern D2C eCommerce store for smart travel bags, anti-theft backpacks, and modular luggage with custom bundles and instant checkout.",
    client: "BUXAA Innovations Pvt Ltd",
    industry: "D2C Retail & Travel Gear",
    timeline: "6 Weeks",
    services: ["eCommerce UI/UX", "Next.js Headless Store", "Payment Gateway Integration"],
    techStack: ["Next.js", "Node.js", "MongoDB", "Razorpay", "Tailwind CSS"],
    challenge: "Slow checkout flows and poor mobile product visualization were resulting in significant cart drop-offs on their previous platform.",
    solution: "Engineered a headless eCommerce storefront with 360-degree product showcases, instant mobile checkout, automated inventory sync, and one-click coupon validation.",
    keyFeatures: [
      "Sub-Second Page Transitions",
      "Multi-Angle Product Zoom & Inspection",
      "1-Click UPI & Card Checkout Funnel",
      "Smart Product Bundle Discounts",
      "Real-Time Delivery Pincode Checker"
    ],
    howWeStarted: "BUXAA's founder connected with HiveRift seeking to transition from marketplace dependence (Amazon/Flipkart) to an independent direct-to-consumer brand. In our kickoff strategy session, we examined customer return patterns and cart abandonment data. The human insight was evident: shoppers wanted to feel the durability, water-resistance, and internal organization of the bags before buying. We started by designing high-impact interactive product showcases, dynamic pack-size visualizations, and a friction-free one-page checkout.",
    humanTouchPoints: [
      {
        title: "D2C Brand Immersion",
        description: "Evaluated the physical product range, unboxing experience, and customer touchpoints to craft genuine storytelling."
      },
      {
        title: "Checkout Optimization Sprints",
        description: "Iterated mobile checkout flows directly with their logistics and fulfillment team."
      },
      {
        title: "Pre-Launch Stress Testing",
        description: "Simulated heavy flash-sale traffic conditions manually to ensure bulletproof server stability."
      }
    ],
    image: "/case-studies/image_03.webp",
    projectUrl: "https://buxaa.in/",
  },
  {
    id: "adv-tushar-garg",
    title: "Adv. Tushar Garg",
    category: "web",
    categoryLabel: "Supreme Court & Corporate Legal Practice",
    description: "Corporate legal counsel and litigation portal showcasing Supreme Court practice areas, legal advisories, case consultations, and publication archives.",
    client: "Chambers of Adv. Tushar Garg",
    industry: "Legal Practice, Corporate Litigation & Supreme Court",
    timeline: "3 Weeks",
    services: ["Bespoke Legal Website", "Appointment Management", "Article & Judgments Archive"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    challenge: "Clients struggled to review past judgments and practice domains, creating repetitive introductory calls and scheduling delays.",
    solution: "Developed an authoritative, dignified digital presence with a comprehensive judgment archive, verified legal credentials, and a streamlined case consultation request system.",
    keyFeatures: [
      "Authoritative Practice Area Portfolios",
      "Searchable Judgments & Articles Library",
      "Confidential Consultation Intake Form",
      "Mobile-Optimized Clean Typography",
      "Bar Council Compliance Standards"
    ],
    howWeStarted: "Advocate Tushar Garg needed a professional digital presence reflecting his Supreme Court and High Court litigation practice. Given the strict Bar Council standards on legal representation, our team held multiple in-person discussions to ensure the platform adhered strictly to ethical guidelines while projecting legal authority. We crafted an elegant, dignified digital presence highlighting practice areas, landmark insights, and secure consultation intake for corporate and individual litigants.",
    humanTouchPoints: [
      {
        title: "Legal Compliance Consultation",
        description: "Reviewed regulatory guidelines to ensure all messaging respects professional legal ethics."
      },
      {
        title: "Discreet Client Intake",
        description: "Designed private, confidential consultation inquiry funnels for sensitive litigation matters."
      },
      {
        title: "Personalized Delivery",
        description: "Delivered a clean, high-performance static architecture hosted with bank-grade encryption."
      }
    ],
    image: "/case-studies/image_09.webp",
    projectUrl: "",
  },
  {
    id: "alibda-interiors",
    title: "Alibda Interiors",
    category: "web",
    categoryLabel: "Luxury Architecture & Interior Studio",
    description: "High-end interior architecture and turnkey design studio platform featuring full-screen project galleries, material palettes, and consultation bookings.",
    client: "Alibda Interiors Studio",
    industry: "Architecture, Luxury Interiors & Turnkey Fitouts",
    timeline: "5 Weeks",
    services: ["Luxury Brand Experience", "High-Resolution Image Pipeline", "Client Portfolio CMS"],
    techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Cloudinary"],
    challenge: "High-resolution architectural photography slowed page speeds drastically, causing luxury clients to leave before viewing complete design portfolios.",
    solution: "Designed an editorial-style luxury experience with modern image compression, fluid page transitions, and interactive design inquiry flows.",
    keyFeatures: [
      "Full-Screen Architectural Lookbook",
      "Filtered Residential & Commercial Portfolios",
      "Material Finishes & Palette Inspection",
      "Direct Designer Consultation Request",
      "Flawless 60fps Mobile Scroll Experience"
    ],
    howWeStarted: "Alibda Interiors’ creative director reached out to us with an exceptional portfolio of luxury residential villas and commercial spaces, but a website that failed to convey their architectural craftsmanship. In our initial creative consultation, we reviewed physical mood boards, architectural blueprints, and material finishes. We decided that the digital platform needed to mirror the tactile sophistication of their physical projects through high-resolution portfolio curation, editorial typography, and full-screen immersive galleries.",
    humanTouchPoints: [
      {
        title: "Creative Vision Alignment",
        description: "Spent dedicated sessions understanding their architectural ethos, luxury client personas, and design philosophy."
      },
      {
        title: "Editorial Layout Curation",
        description: "Curated each project showcase hand-in-hand with their lead interior designers."
      },
      {
        title: "Performance Engineering",
        description: "Optimized high-resolution architectural imagery so pages load instantly on high-end mobile devices."
      }
    ],
    image: "/case-studies/image_07.webp",
    projectUrl: "",
  },
  {
    id: "hiverift-desk",
    title: "HiveRift Desk",
    projectOwnership: "hiverift-product",
    category: "software",
    categoryLabel: "Enterprise Workforce OS & CRM Platform",
    description: "Centralized internal operating system integrating real-time inquiry management, attendance tracking, project sprints, and team performance analytics.",
    client: "Enterprise SaaS & Internal Operations",
    industry: "Enterprise Software & Operations Management",
    timeline: "8 Weeks",
    services: ["Custom SaaS Architecture", "Real-Time WebSockets", "Role-Based Access Control"],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Socket.io", "Redis", "Docker"],
    challenge: "Fragmented third-party SaaS subscriptions caused disconnected customer data, delayed follow-ups, and expensive recurring seat licenses.",
    solution: "Engineered a unified, high-security enterprise workforce OS that centralizes client communications, automated OTP verification, and sprint tracking.",
    keyFeatures: [
      "Real-Time WebSocket Inquiry Dispatch",
      "Role-Based Security & Permissions Engine",
      "Multi-Branch Client Lead Tracking",
      "Custom Automated Reporting Pipelines",
      "Sub-Second Database Query Execution"
    ],
    howWeStarted: "HiveRift Desk was born out of real frustration within growing enterprise teams juggling six different fragmented tools for CRM, employee tracking, and task delegation. We started by conducting candid interviews with sales managers, field executives, and HR personnel. Listening directly to their day-to-day pain points revealed that excessive form-filling was driving low employee adoption. We designed a zero-clutter, role-based dashboard that automates status updates and provides real-time visibility without micro-management.",
    humanTouchPoints: [
      {
        title: "End-User Shadowing",
        description: "Shadowed sales representatives and department heads during active daily shifts to track friction points."
      },
      {
        title: "Iterative Sprint Demos",
        description: "Ran weekly demo walkthroughs with team leaders to fine-tune workflows before rolling out updates."
      },
      {
        title: "Continuous Human Support",
        description: "Maintained a dedicated engineering escalation channel ensuring rapid feature iteration based on actual staff feedback."
      }
    ],
    image: "/case-studies/image_05.webp",
    projectUrl: "",
  },
  {
    id: "santhari-singh",
    title: "Santhari Singh",
    category: "ecommerce",
    categoryLabel: "Ayurvedic Healthcare & Herbal Storefront",
    description: "Direct-to-consumer Ayurvedic wellness storefront featuring herbal formulation discovery, clinical dosage guidance, and secure pan-India checkout.",
    client: "Santhari Singh Herbal Healthcare",
    industry: "Ayurveda, Health & Organic Wellness",
    timeline: "4 Weeks",
    services: ["eCommerce Engineering", "Herbal Formulation Finder", "Payment & Courier Integrations"],
    techStack: ["Next.js", "Tailwind CSS", "MongoDB", "Shiprocket API", "Cashfree"],
    challenge: "Customers needed guidance regarding specific health conditions and dosages, leading to hesitated purchases and low online conversion.",
    solution: "Engineered a consultative eCommerce storefront with a dynamic herbal formulation finder, symptom-based navigation, and automated order tracking.",
    keyFeatures: [
      "Symptom & Dosha Product Matcher",
      "Clean Ingredients & Clinical Usage Badges",
      "Pan-India Shipping Calculator",
      "One-Step WhatsApp Customer Support",
      "Automated Courier Tracking Webhooks"
    ],
    howWeStarted: "Santhari Singh's lineage of authentic Ayurvedic remedies faced a common challenge in the digital age: customers were hesitant to buy herbal formulations online without personal consultation. HiveRift started by meeting with their Ayurvedic practitioners. We integrated guided Dosha and symptom assessment flows that replicate an in-clinic consultation, recommending verified traditional formulations suited to each customer's wellness goals.",
    humanTouchPoints: [
      {
        title: "Traditional Medicine Alignment",
        description: "Consulted with Ayurvedic vaidyas to correctly categorize herbs, benefits, and usage instructions."
      },
      {
        title: "Consultative eCommerce UX",
        description: "Engineered guided discovery quizzes that build consumer confidence before checkout."
      },
      {
        title: "Secure Payment Integration",
        description: "Implemented smooth UPI and Cash-on-Delivery payment flows optimized for Indian wellness consumers."
      }
    ],
    image: "/case-studies/image_01.webp",
    projectUrl: "https://santharisingh.com/",
  },
  {
    id: "the-games-carnival",
    title: "The Games Carnival",
    category: "web",
    categoryLabel: "Theme Party Games & Entertainment Setup",
    description: "Interactive gaming and party setup rental platform featuring package builders, venue booking calendars, and custom entertainment itineraries.",
    client: "The Games Carnival Event Co.",
    industry: "Events, Gaming & Entertainment Experiences",
    timeline: "3 Weeks",
    services: ["Interactive Experience Design", "Event Booking Calendar", "Instant Quotation Engine"],
    techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    challenge: "Event planners struggled with complex custom quotation phone calls, slowing down confirmations for weekend party dates.",
    solution: "Engineered a playful, interactive party package builder where planners select game setups, guest capacity, and instantly lock reservations.",
    keyFeatures: [
      "Interactive Game Rental Package Configurator",
      "Real-Time Event Date Availability Checker",
      "Instant WhatsApp Quotation PDF Dispatch",
      "Mobile-First Vibrant UI & Smooth Animations",
      "Corporate Event Inquiry Portal"
    ],
    howWeStarted: "The collaboration kicked off when the event organizers approached us with a high-stakes challenge: seasonal party bookings were causing front-desk chaos, double-bookings, and unanswered customer calls. We visited their gaming setup firsthand to experience how customers interact with their entertainment zones. This hands-on understanding enabled us to build an intuitive multi-player reservation portal with instant slot locking and dynamic pricing for corporate and birthday events.",
    humanTouchPoints: [
      {
        title: "On-Site Venue Discovery",
        description: "Spent an evening on-site observing customer check-in lines and game master coordination."
      },
      {
        title: "Live Prototype Validation",
        description: "Tested the mobile booking interface with real event attendees to eliminate confusion."
      },
      {
        title: "Staff Operations Training",
        description: "Provided in-person training for front-desk supervisors on managing live bookings and walk-ins."
      }
    ],
    image: "/case-studies/image_04.webp",
    projectUrl: "https://thegamescarnival.com/",
  },
  {
    id: "ca-shambhu-kumar",
    title: "CA Shambhu Kumar & Co.",
    category: "web",
    categoryLabel: "Audit, GST Calculation & Compliance Portal",
    description: "Chartered accountancy portal offering automated GST calculation engines, business incorporation workflows, and direct consultation scheduling.",
    client: "Shambhu Kumar & Associates",
    industry: "Chartered Accountancy, Audits & Corporate Tax",
    timeline: "4 Weeks",
    services: ["Web Engineering", "Interactive Tax Calculators", "Lead Management"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    challenge: "Routine compliance inquiries clogged phone lines, taking valuable senior partner time away from complex corporate advisory.",
    solution: "Integrated client self-service tools including automated GST calculators, compliance calendars, and pre-screened consultation forms.",
    keyFeatures: [
      "Dynamic GST & Corporate Tax Calculator",
      "Monthly Tax Due-Date Compliance Calendar",
      "Instant Consultation Booking Funnel",
      "Client Document Preparation Guides",
      "Fast-Loading Technical Architecture"
    ],
    howWeStarted: "CA Shambhu Kumar connected with HiveRift to modernize a 15-year-old financial consultancy practice. Their junior accountants were spending hours answering routine GST rate queries and document checklist requests over the phone. During our initial discovery sprint, we mapped out the most frequent client questions. We engineered an automated GST calculator and compliance knowledge base, freeing up the senior accounting team to focus on high-value corporate tax audits.",
    humanTouchPoints: [
      {
        title: "Compliance Practice Audit",
        description: "Reviewed regular client inquiries, document submission checklists, and tax filing timelines."
      },
      {
        title: "Collaborative Tool Design",
        description: "Collaborated with their senior chartered accountants to verify accuracy in tax calculation algorithms."
      },
      {
        title: "Staff Digital Enablement",
        description: "Provided structured guidance to ensure their staff could effortlessly update tax rates and advisories."
      }
    ],
    image: "/case-studies/image_06.webp",
    projectUrl: "",
  },
  {
    id: "quickfix-bookkeeping",
    title: "QuickFix Bookkeeping",
    category: "software",
    categoryLabel: "QuickBooks Integration & Accounting OS",
    description: "Full-service outsourced bookkeeping platform featuring automated QuickBooks reconciliation, payroll support, and international tax filing services.",
    client: "QuickFix Global Bookkeeping LLC",
    industry: "Fintech, Outsourced Accounting & QuickBooks",
    timeline: "6 Weeks",
    services: ["Web Platform Engineering", "Workflow Automation", "Client Onboarding Portals"],
    techStack: ["Next.js", "React", "Tailwind CSS", "Node.js", "Stripe"],
    challenge: "Global clients across the US and UK needed clear transparency regarding secure accounting procedures, data encryption, and monthly deliverables.",
    solution: "Engineered a modern bookkeeping portal complete with transparent service tiers, secure onboarding flows, and automated tax calendar alerts.",
    keyFeatures: [
      "Self-Serve Bookkeeping Plan Configurator",
      "Intuit QuickBooks Partner Integration",
      "Encrypted Financial Document Uploader",
      "Multi-Currency Advisory Service Pages",
      "Client Testimonial & Case Study Sliders"
    ],
    howWeStarted: "QuickFix Bookkeeping served businesses in the US, UK, and Australia from Delhi NCR, but potential clients were hesitant due to concerns about international data confidentiality and QuickBooks synchronization. In our discovery workshops, we established trust architecture as the primary design mandate. We highlighted SOC-2 compliance, QuickBooks certified advisor badges, and integrated interactive audit request flows that demonstrate professional rigor from the very first click.",
    humanTouchPoints: [
      {
        title: "International Client Journey Audit",
        description: "Mapped out common reservations international SMBs have when outsourcing finance workflows."
      },
      {
        title: "Trust & Security Framework",
        description: "Engineered clear visual security credentials, NDA assurance modules, and multi-currency advisory calculators."
      },
      {
        title: "Ongoing Technical Guidance",
        description: "Provided continuous architectural advice as they introduced new payroll and tax integration services."
      }
    ],
    image: "/case-studies/image_10.webp",
    projectUrl: "https://quickfixbookkeeping.com/",
  },
  {
    id: "infinity-luxe-spaces",
    title: "Infinity Luxe Spaces",
    category: "web",
    categoryLabel: "Ultra-Luxury Living & Residential Interiors",
    description: "Premium interior design portfolio showcasing penthouses, bespoke villas, and commercial spaces with interactive mood boards and video walk-throughs.",
    client: "Infinity Luxe Spaces LLP",
    industry: "Luxury Living, Penthouse Interiors & Architecture",
    timeline: "5 Weeks",
    services: ["Luxury Web Design", "Visual Storytelling", "High-Net-Worth Lead Funnels"],
    techStack: ["Next.js", "React", "Framer Motion", "Tailwind CSS"],
    challenge: "High-net-worth clients expected an exclusive digital experience matching the luxury finishes of penthouses and bespoke residential villas.",
    solution: "Crafted an editorial, dark-and-gold aesthetic featuring smooth parallax scrolling, immersive video hero headers, and direct architectural concierge booking.",
    keyFeatures: [
      "Ultra-Luxury Visual Aesthetic & Typography",
      "Interactive Villa & Penthouse Floorplan Demos",
      "Full-Screen Project Lookbooks",
      "Direct WhatsApp VIP Concierge Trigger",
      "Zero-Layout-Shift Performance Tuning"
    ],
    howWeStarted: "The leadership team at Infinity Luxe Spaces came to us seeking to position their interior design firm in the ultra-luxury market. High-net-worth clients expected a bespoke experience from the moment they discovered the brand. Our design team worked closely with their founders to understand the distinction between standard interior remodeling and ultra-luxury turnkey styling. We built an editorial, dark-and-gold visual universe that immediately distinguishes them from mainstream contractors.",
    humanTouchPoints: [
      {
        title: "Luxury Persona Discovery",
        description: "Defined the sensory and visual expectations of luxury penthouse and villa owners."
      },
      {
        title: "Interactive Project Walkthroughs",
        description: "Created fluid, gesture-friendly gallery sliders that highlight material details and textures."
      },
      {
        title: "Executive Onboarding",
        description: "Trained their marketing team on presenting interactive digital lookbooks during in-person client pitches."
      }
    ],
    image: "/case-studies/image_11.webp",
    projectUrl: "",
  },
  {
    id: "luxury-casino-rental",
    title: "Luxury Casino Setup",
    category: "web",
    categoryLabel: "Casino Night Entertainment & Party Rentals",
    description: "Theme entertainment rental portal offering Roulette, Blackjack, and Poker table bookings for private corporate galas and destination weddings.",
    client: "Luxury Casino Party Rentals",
    industry: "Entertainment, Corporate Galas & Casino Rentals",
    timeline: "4 Weeks",
    services: ["High-Conversion Website", "Package Builder", "Lead Dispatch Automation"],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    challenge: "Potential hosts needed quick quotes for customized table counts without waiting hours for manual sales calculations.",
    solution: "Engineered an interactive table rental package builder that calculates equipment, dealer staffing, and logistics instantly based on guest size.",
    keyFeatures: [
      "Interactive Game Table Selection Matrix",
      "Guest Count Capacity & Dealer Calculator",
      "Corporate Event Lookbook & Gallery",
      "Fast 1-Click WhatsApp Proposal Trigger",
      "Mobile-Optimized Clean Booking Engine"
    ],
    howWeStarted: "The founder of Luxury Casino Setup Rental was experiencing high call volumes for weekend parties, with staff spending excessive time explaining game types, table counts, and dealer availability. We joined them at an event setup to observe logistics firsthand. We engineered an interactive party package builder that lets event hosts select games (Roulette, Poker, Blackjack), specify guest counts, and receive a customized setup proposal in seconds.",
    humanTouchPoints: [
      {
        title: "Event Operations Review",
        description: "Observed live party setups and equipment logistics to understand packaging variations."
      },
      {
        title: "Custom Quotation Engine",
        description: "Engineered a dynamic package builder that eliminates back-and-forth price estimations."
      },
      {
        title: "Weekend Readiness Standby",
        description: "Maintained direct engineer standby during peak weekend event dates to maintain uptime during peak traffic."
      }
    ],
    image: "/case-studies/image_12.webp",
    projectUrl: "",
  },
  {
    id: "paras-yoga-mat",
    title: "Paras Yoga Mat",
    category: "ecommerce",
    categoryLabel: "Commercial Fitness & Sports Flooring",
    description: "B2B commercial playground flooring, gym interlocking tiles, and yoga mat manufacturing platform with bulk quotation calculators.",
    client: "Paras Rubber & Mat Industries",
    industry: "Manufacturing, Sports Flooring & Fitness",
    timeline: "5 Weeks",
    services: ["B2B Catalog Design", "Bulk Inquiry Automation", "Product Spec Sheets"],
    techStack: ["Next.js", "React", "Tailwind CSS", "Node.js"],
    challenge: "B2B institutional buyers found it tedious to request bulk manufacturing specs and container pricing through generic contact forms.",
    solution: "Developed a comprehensive industrial product portal with technical spec downloads, bulk order square-meter calculators, and sample request workflows.",
    keyFeatures: [
      "Interactive Flooring Area (Sq Ft) Calculator",
      "Technical Spec Sheet & Lab Report Downloads",
      "Wholesale / Container RFQ (Request for Quote) Form",
      "Sample Dispatch Request Automation",
      "Search Engine Optimized Product Categorization"
    ],
    howWeStarted: "Paras Yoga Mat manufactured world-class EVA foam flooring and commercial fitness mats, but their B2B digital footprint was virtually non-existent. International gym chains and school sports boards couldn't easily verify technical specs or request bulk container pricing. We sat with their factory production heads to translate complex material specifications into clear visual buyer guides and bulk RFQ (Request for Quote) workflows.",
    humanTouchPoints: [
      {
        title: "Factory Floor Discovery",
        description: "Toured manufacturing facilities to document tensile strength, density grades, and eco-certifications."
      },
      {
        title: "B2B Buyer Persona Flow",
        description: "Designed dedicated technical specification sheets and automated wholesale inquiry routing."
      },
      {
        title: "Export Market Enablement",
        description: "Structured the platform for international trade buyers with currency selectors and sample request funnels."
      }
    ],
    image: "/case-studies/image_14.webp",
    projectUrl: "",
  },
  {
    id: "mailpipes-automation",
    title: "MailPipes Automation",
    category: "software",
    categoryLabel: "Cold Outbound Email & Warmup SaaS",
    description: "High-volume transactional and outbound email delivery platform with automated inbox warmup, domain reputation monitoring, and REST APIs.",
    client: "MailPipes SaaS Platform",
    industry: "Developer Tools, SaaS & Marketing Automation",
    timeline: "8 Weeks",
    services: ["SaaS Architecture", "High-Concurrency Backend", "Real-Time Deliverability Telemetry"],
    techStack: ["Next.js", "Go / Node.js", "Redis", "ClickHouse", "Docker", "Tailwind CSS"],
    challenge: "Engineering scalable SMTP worker nodes and deliverability diagnostics capable of processing hundreds of thousands of daily emails without lag.",
    solution: "Built a reactive SaaS dashboard with live sending logs, automated domain DNS verification (DKIM/SPF), and smart inbox warmup schedules.",
    keyFeatures: [
      "Real-Time SMTP & API Dispatch Telemetry",
      "Automated IP & Custom Domain Warmup Schedules",
      "One-Click DKIM, SPF & DMARC DNS Checker",
      "Visual Campaign Sequence Builder",
      "Webhook Integrations for Zapier & Make"
    ],
    howWeStarted: "When the founders of MailPipes initiated discussions with HiveRift, they had built a core email delivery daemon but lacked a modern SaaS user experience that marketing teams could adopt without technical assistance. Our lead product architect embedded with their team for two intensive sprint cycles. We reimagined their dashboard from the ground up: replacing complex terminal commands with visual campaign workflows, automated IP warmup schedules, and live deliverability diagnostics.",
    humanTouchPoints: [
      {
        title: "Founder-Architect Pairing",
        description: "Embedded directly with technical founders to understand queue management and deliverability logic."
      },
      {
        title: "SaaS User Experience Redesign",
        description: "Transformed raw logs into human-readable deliverability insights and drag-and-drop campaign funnels."
      },
      {
        title: "Beta Customer Feedback Loops",
        description: "Interviewed early beta users to refine campaign setup wizards and eliminate usability hurdles."
      }
    ],
    image: "/case-studies/image_15.webp",
    projectUrl: "",
  },
  {
    id: "infinity-luxe-kitchens",
    title: "Infinity Luxe - Kitchens",
    category: "web",
    categoryLabel: "Modular Kitchens & Architectural Joinery",
    description: "Specialized modular kitchen design platform featuring interactive layout guides, German hardware showcases, and in-home measurement scheduling.",
    client: "Infinity Luxe Modular Kitchens",
    industry: "Modular Kitchens, Interior Joinery & Home Renovation",
    timeline: "4 Weeks",
    services: ["Custom Web Engineering", "Modular Layout Selector", "Home Visit Scheduler"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    challenge: "Homeowners felt overwhelmed by technical joinery jargon and needed a simple visual way to plan Island, L-Shape, or Parallel kitchen setups.",
    solution: "Engineered a step-by-step modular kitchen configurator educating homeowners on finishes (Acrylic, PU, Ceramic) and booking free 3D home consults.",
    keyFeatures: [
      "Interactive Modular Layout Configurator",
      "German Hardware (Blum/Hettich) Feature Explorer",
      "Instant Free 3D Site Visit Scheduler",
      "Material Durability & Warranty Guide",
      "Mobile-First Responsive Layout"
    ],
    howWeStarted: "Homeowners investing in custom modular kitchens often experience anxiety around material durability, cabinet ergonomics, and hidden costs. When Infinity Luxe’s modular kitchen division partnered with us, we recommended moving away from generic static photos. We co-created a modular kitchen configuration experience that educates homeowners on shutter finishes, ergonomic drawer systems, and German hardware mechanisms before booking a design visit.",
    humanTouchPoints: [
      {
        title: "Showroom Material Deep-Dive",
        description: "Inspected showroom kitchen setups to document hinge mechanics, carcass materials, and finishes."
      },
      {
        title: "Homeowner Education Journey",
        description: "Designed step-by-step layout guides (L-shaped, Island, Parallel) to assist homeowners in self-assessment."
      },
      {
        title: "Design Consultation Hand-off",
        description: "Integrated direct calendar bookings connecting homeowners directly with senior interior planners."
      }
    ],
    image: "/case-studies/image_16.webp",
    projectUrl: "",
  },
];