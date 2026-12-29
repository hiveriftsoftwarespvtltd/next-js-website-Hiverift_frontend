"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function CloudContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="cloud_devops"
      accentVariant="slate"
      badge="AWS · Docker · Kubernetes · CI/CD · Cloud Security"
      breadcrumbLabel="Cloud & DevOps"
      titleLeading="Cloud & DevOps Engineered for High Availability &"
      titleHighlight="Resilience"
      description="Reliable technology beyond launch. We configure structured AWS and cloud servers, Docker and Kubernetes containers, automated CI/CD pipelines, monitoring, backups and ongoing security maintenance."
      primaryCtaLabel="Discuss Cloud Architecture"
      secondaryCtaLabel="Submit Infrastructure Brief"
      metrics={[
        { val: "AWS & GCP", label: "Production Cloud Setup" },
        { val: "CI/CD", label: "Zero-Downtime Releases" },
        { val: "24/7", label: "Monitoring & Alerting" },
        { val: "100%", label: "Client Cloud Ownership" },
      ]}
      heroSlides={[
        {
          id: "cloud-server-racks",
          title: "Production Server & Cloud Setup",
          sector: "AWS · Docker · Kubernetes · Hardened Linux",
          url: "hiverift.com/services/cloud-devops",
          image: "/services/cloud/server-1.webp",
        },
        {
          id: "global-edge-cdn",
          title: "Global Edge & CDN Delivery",
          sector: "Cloudflare WAF · SSL · Low-Latency Routing",
          url: "hiverift.com/services/cloud-devops",
          image: "/services/cloud/server-2.webp",
        },
        {
          id: "backups-recovery",
          title: "Automated Backups & Recovery",
          sector: "Encrypted Snapshots · Zero-Loss Migrations",
          url: "hiverift.com/services/cloud-devops",
          image: "/services/cloud/server-3.webp",
        },
      ]}
      capabilitiesKicker="Cloud & DevOps Engineering"
      capabilitiesHeading="Reliable Technology Beyond the Launch"
      capabilitiesIntro="Unstable hosting, manual FTP uploads and unmonitored servers put your business at risk. We set up repeatable, secure cloud environments that keep your websites and apps running smoothly."
      capabilities={[
        {
          num: "01",
          title: "AWS & Cloud Server Configuration",
          description:
            "Production-ready EC2, ECS, RDS, S3 and VPC architectures tailored to your workload with clean IAM boundaries and right-sized compute.",
        },
        {
          num: "02",
          title: "Docker & Kubernetes Orchestration",
          description:
            "Containerized deployments that eliminate environment drift between local development, staging previews and live production servers.",
        },
        {
          num: "03",
          title: "Automated CI/CD Pipelines",
          description:
            "GitHub Actions and automated build-test-deploy workflows so your engineering team ships updates safely without manual downtime.",
        },
        {
          num: "04",
          title: "Monitoring, Logging & Alerting",
          description:
            "Proactive uptime monitoring, resource alerts, error tracking and log visibility so issues are caught before customers notice.",
        },
        {
          num: "05",
          title: "Automated Backups & Disaster Recovery",
          description:
            "Scheduled encrypted database snapshots, point-in-time recovery testing and documented restoration procedures.",
        },
        {
          num: "06",
          title: "Cloud Migrations & Security Maintenance",
          description:
            "Zero-loss server and website migrations, SSL automation, firewall hardening, OS patching and structured cloud cost optimization.",
        },
      ]}
      selectedProjectIds={[
        "hiverift-desk",
        "mailpipes-automation",
        "quickfix-bookkeeping",
        "paitrik-homes",
      ]}
      workHeading="Production Platforms Running on Modern Cloud Architecture"
      bentoWhiteKicker="Operational Discipline"
      bentoWhiteHeading="Security, Backups & Cost Visibility Included"
      bentoWhiteIntro="Every cloud environment is provisioned inside your own cloud accounts with clean documentation."
      bentoWhitePoints={[
        "Cloud accounts & billing remain 100% under your ownership",
        "Automated daily database & media backups",
        "Cloudflare WAF, DDoS protection & TLS/SSL management",
        "Staging & production environment parity",
        "Structured cloud cost right-sizing reviews",
        "Documented runbooks & direct engineer escalation",
      ]}
      bentoCobaltKicker="Infrastructure Stack"
      bentoCobaltHeading="Modern Cloud & DevOps Tooling"
      bentoCobaltIntro="Proven cloud providers, containers, observability and edge networking tools."
      techStack={[
        { name: "AWS", logo: "/tech-logos/aws.png" },
        { name: "Docker", logo: "/tech-logos/docker.png" },
        { name: "Kubernetes", logo: "/tech-logos/kubernetes.png" },
        { name: "Cloudflare", logo: "/tech-logos/cloudflare.png" },
        { name: "GitHub Actions", logo: "/tech-logos/githubactions.png" },
        { name: "Terraform", logo: "/tech-logos/terraform.png" },
        { name: "Vercel", logo: "/tech-logos/vercel.png" },
        { name: "DigitalOcean", logo: "/tech-logos/digitalocean.png" },
        { name: "Grafana", logo: "/tech-logos/grafana.png" },
        { name: "Sentry", logo: "/tech-logos/sentry.png" },
      ]}
      bentoAmberKicker="Ongoing Support"
      bentoAmberHeading="Dedicated DevOps & Maintenance Retainers"
      bentoAmberIntro="From one-time cloud migrations to monthly uptime monitoring and security patching, our Sector 8 Dwarka engineers keep your stack dependable."
      processHeading="How We Stabilize & Scale Infrastructure"
      processSteps={[
        {
          step: "01",
          title: "Infrastructure Audit",
          desc: "Review current hosting, bottlenecks, security gaps, backup posture and monthly cloud spend.",
        },
        {
          step: "02",
          title: "Architecture Blueprint",
          desc: "Design clean VPC, container, CDN, database and CI/CD topology tailored to your traffic.",
        },
        {
          step: "03",
          title: "Migration & Automation",
          desc: "Provision environments, automate deployments and rehearse cutover on staging before go-live.",
        },
        {
          step: "04",
          title: "Monitoring & SLA",
          desc: "Enable uptime/error alerts, scheduled backups, security updates and ongoing operational support.",
        },
      ]}
      faqBadge="Cloud & DevOps FAQs"
      faqHeading="Common Questions About"
      faqHighlight="Cloud & DevOps"
      faqSubheading="Clear answers on cloud ownership, migrations, CI/CD and ongoing maintenance."
      faqs={[
        {
          question: "Will our AWS or cloud accounts remain in our company's name?",
          answer:
            "Yes. We always configure infrastructure inside your own AWS, GCP, DigitalOcean or Vercel accounts so you retain full administrative and billing control.",
        },
        {
          question: "Can you migrate our existing website or application with minimal downtime?",
          answer:
            "Yes. We build and verify the new environment in parallel, sync databases cleanly and execute DNS cutover during low-traffic windows.",
        },
        {
          question: "Do you help reduce unnecessarily high monthly cloud bills?",
          answer:
            "Yes. We audit oversized instances, unused storage volumes, caching rules and CDN offloading to right-size your infrastructure spend.",
        },
        {
          question: "Do you provide ongoing server maintenance and security patching?",
          answer:
            "Yes. We offer structured monthly DevOps retainers covering monitoring, backups, SSL renewals, OS/package updates and incident response.",
        },
      ]}
      formHeading="Let's Review Your Cloud & Hosting Setup"
      formIntro="Share your current stack or migration goals. We'll respond with a practical infrastructure roadmap."
      formTypeLabel="Infrastructure Focus"
      formTypeOptions={[
        "AWS / Cloud Architecture Setup",
        "Docker & Kubernetes Deployment",
        "CI/CD Pipeline Automation",
        "Website / Server Migration",
        "Ongoing Monitoring & Maintenance",
      ]}
    />
  );
}
