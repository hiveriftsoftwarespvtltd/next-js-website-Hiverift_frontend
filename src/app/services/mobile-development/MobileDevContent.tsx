"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function MobileDevContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="mobile_dev"
      accentVariant="midnight"
      badge="Android · iOS · Flutter · React Native"
      breadcrumbLabel="Mobile App Development"
      titleLeading="Mobile Apps Engineered for Speed, Retention &"
      titleHighlight="Scale"
      description="We design and build reliable Android and iOS applications using Flutter and React Native, paired with secure backend APIs, payment integrations, and web admin dashboards."
      primaryCtaLabel="Build Your Mobile Application"
      secondaryCtaLabel="Submit App Brief"
      metrics={[
        { val: "iOS & Android", label: "Cross-Platform & Native" },
        { val: "Flutter", label: "& React Native Experts" },
        { val: "100%", label: "Source Code Ownership" },
        { val: "End-to-End", label: "App + API + Admin Panel" },
      ]}
      heroSlides={[
        {
          id: "mobile-app-ui",
          title: "Custom iOS & Android Apps",
          sector: "Flutter · React Native · Real-Time Dashboards",
          url: "hiverift.com/services/mobile-development",
          image: "/services/mobile/mobile-app-2.webp",
        },
        {
          id: "mobile-native-experience",
          title: "App Store & Play Store Ready",
          sector: "Native UX · Push Alerts · Offline Sync",
          url: "hiverift.com/services/mobile-development",
          image: "/services/mobile/mobile-app-1.webp",
        },
        {
          id: "mobile-payments-commerce",
          title: "Mobile Commerce & Payments",
          sector: "UPI · Razorpay · Stripe · Seamless Checkout",
          url: "hiverift.com/services/mobile-development",
          image: "/services/mobile/mobile-app-3.webp",
        },
      ]}
      videoBand={{
        eyebrow: "Cross-Platform Mobile Preview",
        heading: "Applications That Make Everyday Work Easier",
        description:
          "See how our Flutter and React Native apps combine responsive multi-device interfaces with offline-aware workflows, real-time notifications and unified admin dashboards.",
        videoSrc: "/ref-home/hiverift/hr-bento-responsive.mp4",
        ctaLabel: "Discuss Your App Architecture",
        highlights: [
          "Single codebase delivery for both Android and iOS",
          "Customer booking, loyalty, commerce and field-team apps",
          "App Store & Google Play guideline preparation and release support",
        ],
      }}
      capabilitiesKicker="Mobile Engineering"
      capabilitiesHeading="Practical Mobile Apps for Customers & Field Teams"
      capabilitiesIntro="Whether you are launching a customer-facing iOS/Android app, mobile-first commerce experience or internal field operations tool, we build dependable apps backed by clean APIs and web admin portals."
      capabilities={[
        {
          num: "01",
          title: "Flutter Cross-Platform Apps",
          description:
            "Smooth, consistent iOS and Android applications built from a single typed Dart codebase for faster iteration and lower maintenance cost.",
        },
        {
          num: "02",
          title: "React Native Applications",
          description:
            "TypeScript-based mobile apps sharing business logic cleanly with your existing React and Next.js web platforms.",
        },
        {
          num: "03",
          title: "Booking & On-Demand Service Apps",
          description:
            "Appointment scheduling, live status tracking, push notifications, digital receipts and customer review flows.",
        },
        {
          num: "04",
          title: "Employee & Field Operations Apps",
          description:
            "Attendance check-ins, site visit logging, task assignments, photo uploads and offline sync for distributed teams.",
        },
        {
          num: "05",
          title: "Backend APIs & Payment Gateways",
          description:
            "Secure Node.js, NestJS or Python APIs with JWT auth, Razorpay/Stripe payments, Firebase push alerts and role-based web admin panels.",
        },
        {
          num: "06",
          title: "Store Submission & Ongoing Maintenance",
          description:
            "Structured compliance preparation for Apple App Store and Google Play, OS upgrade compatibility and ongoing feature releases.",
        },
      ]}
      selectedProjectIds={[
        "happy-ride",
        "qootuma",
        "jobdash",
        "locksmith-hub",
      ]}
      workHeading="Native iOS & Android Mobile Applications"
      bentoWhiteKicker="Complete App Delivery"
      bentoWhiteHeading="Everything Required Beyond the App Screens"
      bentoWhiteIntro="A reliable mobile app depends on its backend, admin portal and store release discipline."
      bentoWhitePoints={[
        "Interactive Figma mobile prototypes before coding",
        "Secure REST/GraphQL backend APIs & cloud hosting",
        "Web-based admin dashboard for your operations team",
        "Razorpay, Stripe & in-app payment integrations",
        "Push notifications, OTP login & analytics events",
        "Post-launch OS compatibility & maintenance plans",
      ]}
      bentoCobaltKicker="Mobile Tech Stack"
      bentoCobaltHeading="Modern Mobile & Cloud Frameworks"
      bentoCobaltIntro="Proven cross-platform and native toolchains paired with resilient cloud backends."
      techStack={[
        { name: "Flutter", logo: "/tech-logos/flutter.png" },
        { name: "React Native", logo: "/tech-logos/react.png" },
        { name: "Swift (iOS)", logo: "/tech-logos/swift.png" },
        { name: "Kotlin (Android)", logo: "/tech-logos/kotlin.png" },
        { name: "TypeScript", logo: "/tech-logos/typescript.png" },
        { name: "Firebase", logo: "/tech-logos/firebase.png" },
        { name: "Node.js", logo: "/tech-logos/nodejs.png" },
        { name: "NestJS", logo: "/tech-logos/nestjs.png" },
        { name: "PostgreSQL", logo: "/tech-logos/postgresql.png" },
        { name: "AWS", logo: "/tech-logos/aws.png" },
      ]}
      bentoAmberKicker="Direct Engineering Team"
      bentoAmberHeading="Weekly TestFlight & Android APK Builds"
      bentoAmberIntro="Test real builds on your own phone every week throughout development, working directly with our Sector 8 Dwarka mobile engineering team."
      processHeading="How We Build & Ship Mobile Apps"
      processSteps={[
        {
          step: "01",
          title: "Product Scope & Flows",
          desc: "Define core user journeys, offline needs, backend integrations and MVP milestones.",
        },
        {
          step: "02",
          title: "Mobile UI/UX Prototyping",
          desc: "Clickable mobile Figma prototypes tested for thumb reach, readability and clear navigation.",
        },
        {
          step: "03",
          title: "App & API Engineering",
          desc: "Parallel mobile app, backend API and web admin panel sprints with weekly test builds.",
        },
        {
          step: "04",
          title: "Store Release & Support",
          desc: "Device QA, App Store & Play Store submission preparation, launch monitoring and ongoing updates.",
        },
      ]}
      faqBadge="Mobile App FAQs"
      faqHeading="Common Questions About"
      faqHighlight="Mobile App Development"
      faqSubheading="Clear answers on Flutter vs React Native, timelines, admin panels and store publishing."
      faqs={[
        {
          question: "Should we build our app in Flutter or React Native?",
          answer:
            "Both deliver reliable iOS and Android apps from a shared codebase. Flutter excels for custom UI consistency and animations; React Native is ideal if your team already uses React and TypeScript on the web. We recommend the best fit for your product.",
        },
        {
          question: "Do you also build the backend API and web admin dashboard?",
          answer:
            "Yes. We deliver the complete system (mobile app, cloud backend APIs, database, and web admin panel) under one engineering team.",
        },
        {
          question: "Do you help publish our app on the Apple App Store and Google Play?",
          answer:
            "Yes. We prepare store listings, privacy declarations, build signing and review guidelines so your app is published cleanly under your own developer accounts.",
        },
        {
          question: "How long does mobile app development typically take?",
          answer:
            "Focused MVP and customer booking apps typically take 5 to 8 weeks, while feature-rich multi-role platforms take 8 to 14 weeks.",
        },
      ]}
      formHeading="Let's Scope Your Mobile Application"
      formIntro="Share your app idea, target users and required integrations. We'll respond with a clear development plan and timeline."
      formTypeLabel="Application Type"
      formTypeOptions={[
        "Flutter iOS & Android App",
        "React Native App",
        "Booking / Service App",
        "Employee / Field Ops App",
        "eCommerce Mobile App",
        "App Upgrade / Maintenance",
      ]}
    />
  );
}
