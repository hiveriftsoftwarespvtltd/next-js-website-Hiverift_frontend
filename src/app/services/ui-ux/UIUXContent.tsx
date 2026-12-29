"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function UIUXContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="ui_ux"
      accentVariant="cobalt"
      badge="UX Research · Wireframes · Product UI · Design Systems"
      breadcrumbLabel="UI/UX Design"
      titleLeading="Digital Experiences Designed Around Real"
      titleHighlight="People"
      description="We design websites, applications and software interfaces that help people understand, navigate and complete tasks with confidence — from UX research and clickable Figma prototypes to reusable design systems."
      primaryCtaLabel="Discuss Your Product Design"
      secondaryCtaLabel="View Selected Work"
      metrics={[
        { val: "UX First", label: "Research & User Journeys" },
        { val: "Figma", label: "Interactive Prototypes" },
        { val: "WCAG AA", label: "Accessible Contrast & Flows" },
        { val: "100%", label: "Design File Ownership" },
      ]}
      heroSlides={[
        {
          id: "/services/ui-ux",
          title: "Product & Interface Design",
          sector: "High-Fidelity Web, SaaS & Mobile Mockups",
          url: "hiverift.com/services/ui-ux",
          image: "/pages/ui-ux/hero-product-design.webp",
        },
        {
          id: "/services/ui-ux",
          title: "UX Research & User Journeys",
          sector: "Discovery Workshops & Information Architecture",
          url: "hiverift.com/services/ui-ux",
          image: "/pages/ui-ux/ux-research.webp",
        },
        {
          id: "/services/ui-ux",
          title: "Design Systems & Component Libraries",
          sector: "Reusable Figma Tokens & Developer Handoff",
          url: "hiverift.com/services/ui-ux",
          image: "/pages/ui-ux/design-system.webp",
        },
      ]}
      capabilitiesKicker="Human-Centred Product Design"
      capabilitiesHeading="We Make Websites and Software Easier to Understand and Use"
      capabilitiesIntro="Good design is not decoration. It removes confusion between what your user wants to do and how your product responds — reducing support tickets, drop-offs and onboarding friction."
      capabilities={[
        {
          num: "01",
          title: "UX Research, Discovery & Information Architecture",
          description:
            "User interviews, workflow audits, sitemap planning and journey mapping so navigation reflects how real customers and staff actually think.",
        },
        {
          num: "02",
          title: "Wireframes & Clickable Prototypes",
          description:
            "Low-fidelity wireframes and interactive Figma prototypes stakeholders can click through and validate before engineering begins.",
        },
        {
          num: "03",
          title: "Website & Landing-Page UI Design",
          description:
            "Clear editorial typography, intentional whitespace and responsive layouts designed to explain your offer and encourage genuine enquiries.",
        },
        {
          num: "04",
          title: "Mobile Application UI/UX",
          description:
            "Thumb-friendly iOS and Android screens with clear hierarchy, predictable gestures and readable layouts across small screens.",
        },
        {
          num: "05",
          title: "SaaS & Enterprise Dashboard Design",
          description:
            "Turning complex tables, filters, role views and multi-step forms into calm, scannable operational software teams rely on daily.",
        },
        {
          num: "06",
          title: "Design Systems, Accessibility & Dev Handoff",
          description:
            "Reusable Figma component libraries, colour/spacing tokens, WCAG 2.2 AA contrast checks and annotated specs engineers can implement cleanly.",
        },
      ]}
      selectedProjectIds={[
        "tohay",
        "saisaa",
        "happy-ride",
        "hiverift-sales-agent",
      ]}
      workHeading="Websites, Mobile Apps & Dashboards Designed by HiveRift Softwares"
      bentoWhiteKicker="Design Problems We Solve"
      bentoWhiteHeading="Clarity, Usability & Engineering Readiness"
      bentoWhiteIntro="Every design file is built to be handed directly to developers without guesswork or missing edge states."
      bentoWhitePoints={[
        "Fixing confusing navigation and high-drop-off forms",
        "Responsive desktop, tablet and mobile breakpoints included",
        "Empty states, error messages and loading states designed upfront",
        "WCAG-aware text contrast, focus states and touch target sizes",
        "Reusable Figma component library with clean token naming",
        "Full ownership of all source Figma files and exported assets",
      ]}
      bentoCobaltKicker="Design Tooling"
      bentoCobaltHeading="Modern Product Design & Prototyping Stack"
      bentoCobaltIntro="Collaborative cloud design tools that keep founders, designers and developers aligned at every sprint."
      techStack={[
        { name: "Figma", logo: "/tech-logos/figma.png" },
        { name: "React", logo: "/tech-logos/react.png" },
        { name: "Next.js", logo: "/tech-logos/nextjs.png" },
        { name: "Tailwind CSS", logo: "/tech-logos/tailwindcss.png" },
        { name: "Design Tokens" },
        { name: "WCAG 2.2 AA" },
      ]}
      bentoAmberKicker="Collaborative Sprints"
      bentoAmberHeading="Review Interactive Prototypes Before Coding"
      bentoAmberIntro="Validate flows on your own desktop and phone early — saving weeks of costly engineering rework later."
      processHeading="Our Human-Centred Design Process"
      processSteps={[
        {
          step: "01",
          title: "Research & Audit",
          desc: "Understand your users, business goals, existing analytics and current friction points.",
        },
        {
          step: "02",
          title: "Architecture & Wireframes",
          desc: "Map user journeys, page structures and core screens before adding visual polish.",
        },
        {
          step: "03",
          title: "Visual UI & Prototyping",
          desc: "Design high-fidelity responsive screens and clickable prototypes for stakeholder and usability review.",
        },
        {
          step: "04",
          title: "Design System & Handoff",
          desc: "Deliver component libraries, state specs and direct walkthroughs with your development team.",
        },
      ]}
      faqBadge="UI/UX Design FAQs"
      faqHeading="Common Questions About"
      faqHighlight="Product & UI/UX Design"
      faqSubheading="Straightforward answers on Figma deliverables, usability testing, redesigns and engineering handoff."
      faqs={[
        {
          question: "Do we receive full ownership of the Figma source files?",
          answer:
            "Yes. Every project includes full access and ownership of organized Figma files, reusable components, styles and exported assets.",
        },
        {
          question: "Can you redesign an existing website or software without breaking current workflows?",
          answer:
            "Yes. We audit existing screens, analytics and user pain points first so improvements simplify tasks rather than forcing users to relearn everything unnecessarily.",
        },
        {
          question: "Do you design for both mobile and desktop screens?",
          answer:
            "Yes. Every web and SaaS engagement includes responsive layouts across mobile, tablet and desktop viewports.",
        },
        {
          question: "Can your team also develop the approved Figma designs?",
          answer:
            "Yes. Our in-house Next.js, React, Flutter and Shopify engineers can build directly from the design system or hand off cleanly to your internal developers.",
        },
      ]}
      formHeading="Let's Discuss Your Product Design"
      formIntro="Tell us about your website, app or software interface and what you want users to accomplish more easily."
      formTypeLabel="Design Scope"
      formTypeOptions={[
        "Website & Landing Page Redesign",
        "SaaS / ERP Dashboard UX",
        "Mobile App UI/UX Design",
        "UX Audit & Conversion Improvements",
        "Figma Design System & Component Library",
      ]}
    />
  );
}
