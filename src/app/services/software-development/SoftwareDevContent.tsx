"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function SoftwareDevContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="software_dev"
      accentVariant="indigo"
      badge="Custom Business Software · ERP · CRM · SaaS · APIs"
      breadcrumbLabel="Software Development"
      titleLeading="Custom Software Built Around the Way Your Business"
      titleHighlight="Works"
      description="We design and develop business applications, ERP systems, CRM platforms, internal portals and API integrations that help teams manage their operations with greater clarity and control."
      primaryCtaLabel="Plan Your Software Architecture"
      secondaryCtaLabel="Submit Project Brief"
      metrics={[
        { val: "100%", label: "Source Code & IP Ownership" },
        { val: "Zero", label: "Per-Seat SaaS Lock-In" },
        { val: "Full-Stack", label: "Web, API & Database" },
        { val: "Long-Term", label: "Documentation & Support" },
      ]}
      heroSlides={[
        {
          id: "/services/software-development",
          title: "Enterprise Application Engineering",
          sector: "ERP, CRM & Custom Internal Operations Software",
          url: "hiverift.com/services/software-development",
          image: "/pages/software-development/hero-engineer.webp",
        },
        {
          id: "/services/software-development",
          title: "Architecture & Collaborative Delivery",
          sector: "Modular Codebases, Role Permissions & Audit Trails",
          url: "hiverift.com/services/software-development",
          image: "/pages/software-development/architecture-team.webp",
        },
        {
          id: "/services/software-development",
          title: "APIs, Databases & Legacy Modernisation",
          sector: "Reliable Integrations, Reporting & Cloud Deployment",
          url: "hiverift.com/services/software-development",
          image: "/pages/software-development/code-review.webp",
        },
      ]}
      capabilitiesKicker="Software Engineering"
      capabilitiesHeading="Real Business Systems Built Around Your Exact Operations"
      capabilitiesIntro="Off-the-shelf tools often force teams into messy spreadsheets and workarounds. We build dependable web applications, ERP/CRM systems and API bridges around how your departments actually run."
      capabilities={[
        {
          num: "01",
          title: "Custom Business Software & Internal Portals",
          description:
            "Role-based operational portals for inventory, approvals, vendor management, billing, dispatch and management reporting.",
        },
        {
          num: "02",
          title: "ERP & CRM Platform Development",
          description:
            "Tailored ERP workflows and CRM pipelines connecting lead capture, sales follow-ups, invoicing, staff schedules and client records.",
        },
        {
          num: "03",
          title: "SaaS & Web Application Engineering",
          description:
            "Multi-tenant web products with clean tenant isolation, subscription billing, API keys and maintainable TypeScript/Node architectures.",
        },
        {
          num: "04",
          title: "API & Third-Party System Integrations",
          description:
            "Reliable two-way integrations with payment gateways, WhatsApp Business API, accounting tools, shipping carriers and existing databases.",
        },
        {
          num: "05",
          title: "Database Architecture & Workflow Automation",
          description:
            "Structured PostgreSQL, MySQL and MongoDB schemas paired with automated background jobs, notifications and audit logs.",
        },
        {
          num: "06",
          title: "Legacy Modernisation & Technical Support",
          description:
            "Gradual migration of slow legacy applications to modern cloud-ready stacks with zero data loss and structured post-launch maintenance.",
        },
      ]}
      selectedProjectIds={[
        "hiverift-desk",
        "hiverift-sales-agent",
        "mailpipes-automation",
        "sarox",
      ]}
      workHeading="Custom Software & Operational Platforms Built by HiveRift Softwares"
      bentoWhiteKicker="Engineering Standards"
      bentoWhiteHeading="Maintainable Code You Can Own and Extend"
      bentoWhiteIntro="Every system is delivered inside your own Git repositories and cloud accounts with clear architecture documentation."
      bentoWhitePoints={[
        "100% ownership of source code, database schema & cloud accounts",
        "Role-based access controls (RBAC) & clean audit logging",
        "Automated staging previews before every production release",
        "Zero vendor lock-in or per-user SaaS licensing fees",
        "Clean API documentation for internal or future engineering teams",
        "Structured post-launch maintenance & SLA support options",
      ]}
      bentoCobaltKicker="Verified Technology Stack"
      bentoCobaltHeading="Proven Full-Stack & Cloud Technologies"
      bentoCobaltIntro="We choose mature, widely supported frameworks that are easy to hire for and maintain long term."
      techStack={[
        { name: "Next.js", logo: "/tech-logos/nextjs.png" },
        { name: "React", logo: "/tech-logos/react.png" },
        { name: "Node.js", logo: "/tech-logos/nodejs.png" },
        { name: "NestJS", logo: "/tech-logos/nestjs.png" },
        { name: "PostgreSQL", logo: "/tech-logos/postgresql.png" },
        { name: "MongoDB", logo: "/tech-logos/mongodb.png" },
        { name: "AWS", logo: "/tech-logos/aws.png" },
        { name: "Docker", logo: "/tech-logos/docker.png" },
      ]}
      bentoAmberKicker="Transparent Sprints"
      bentoAmberHeading="Direct Access to the Engineers Building Your System"
      bentoAmberIntro="Work directly with our Sector 8 Dwarka software engineering team with weekly staging demos and clear milestone sign-offs."
      processHeading="How We Plan, Build and Support Custom Software"
      processSteps={[
        {
          step: "01",
          title: "Discovery & Architecture",
          desc: "Map real departmental workflows, user roles, data models, security boundaries and integration contracts.",
        },
        {
          step: "02",
          title: "UI/UX & Prototype Sign-Off",
          desc: "Validate clean screen layouts, tables, forms and dashboards before writing production code.",
        },
        {
          step: "03",
          title: "Iterative Engineering & QA",
          desc: "Build backend APIs, database migrations and frontend modules in structured sprints with staging reviews.",
        },
        {
          step: "04",
          title: "Deployment & Ongoing Support",
          desc: "Zero-downtime production launch, team onboarding, runbooks and optional maintenance retainers.",
        },
      ]}
      faqBadge="Software Engineering FAQs"
      faqHeading="Common Questions About"
      faqHighlight="Custom Software Development"
      faqSubheading="Clear answers on code ownership, timelines, legacy migrations and ongoing technical support."
      faqs={[
        {
          question: "Do we get full ownership of the source code and database?",
          answer:
            "Yes. All repositories, database schemas, documentation and cloud infrastructure belong 100% to your company with zero recurring license fees.",
        },
        {
          question: "Can you integrate custom software with our existing ERP, CRM or accounting tools?",
          answer:
            "Yes. We build clean REST API and webhook bridges to connect with Tally, QuickBooks, Zoho, HubSpot, payment gateways, WhatsApp and internal databases.",
        },
        {
          question: "Can you modernise an older PHP or legacy system without disrupting daily operations?",
          answer:
            "Yes. We use staged migrations so critical modules move cleanly to the new platform while preserving historical data and keeping your team productive.",
        },
        {
          question: "How do you handle post-launch maintenance and feature upgrades?",
          answer:
            "We offer flexible monthly support retainers covering security updates, monitoring, bug fixes and incremental feature sprints — or full handover to your internal developers.",
        },
      ]}
      formHeading="Have a Software Idea? Let's Plan the Right Architecture"
      formIntro="Describe the operational workflow, portal or software product you want to build and we'll respond with a practical scope."
      formTypeLabel="Software Requirement"
      formTypeOptions={[
        "Custom ERP / Operations Platform",
        "Custom CRM & Lead Management System",
        "SaaS Web Application",
        "API & Third-Party System Integration",
        "Legacy Application Modernisation",
      ]}
    />
  );
}
