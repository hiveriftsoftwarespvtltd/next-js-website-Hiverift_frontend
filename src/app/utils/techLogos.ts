// Maps language, framework, database, cloud, and API names to verified local PNG logos in /public/tech-logos/*.png

export interface TechLogoRule {
  patterns: RegExp[];
  src: string;
  label: string;
}

const TECH_LOGO_RULES: TechLogoRule[] = [
  // Frontend & UI
  { patterns: [/next\.?js/i], src: "/tech-logos/nextjs.png", label: "Next.js" },
  { patterns: [/react\s*native/i, /\breact\b/i], src: "/tech-logos/react.png", label: "React" },
  { patterns: [/typescript|\bts\b/i], src: "/tech-logos/typescript.png", label: "TypeScript" },
  { patterns: [/\bjavascript\b|\bvanilla\s*js\b/i], src: "/tech-logos/javascript.png", label: "JavaScript" },
  { patterns: [/tailwind/i], src: "/tech-logos/tailwindcss.png", label: "Tailwind CSS" },
  { patterns: [/framer/i], src: "/tech-logos/framer.png", label: "Framer Motion" },
  { patterns: [/chart\.?js/i], src: "/tech-logos/chartjs.png", label: "Chart.js" },
  { patterns: [/shadcn/i], src: "/tech-logos/shadcn.png", label: "shadcn/ui" },
  { patterns: [/video\.?js/i], src: "/tech-logos/videojs.png", label: "Video.js" },
  { patterns: [/storybook/i], src: "/tech-logos/storybook.png", label: "Storybook" },
  { patterns: [/figma/i], src: "/tech-logos/figma.png", label: "Figma" },

  // Backend & Languages
  { patterns: [/node\.?js/i], src: "/tech-logos/nodejs.png", label: "Node.js" },
  { patterns: [/nestjs/i], src: "/tech-logos/nestjs.png", label: "NestJS" },
  { patterns: [/express/i], src: "/tech-logos/express.png", label: "Express" },
  { patterns: [/python/i], src: "/tech-logos/python.png", label: "Python" },
  { patterns: [/\bgo\b|golang|pgx/i], src: "/tech-logos/go.png", label: "Go" },
  { patterns: [/php/i], src: "/tech-logos/php.png", label: "PHP" },
  { patterns: [/laravel/i], src: "/tech-logos/laravel.png", label: "Laravel" },
  { patterns: [/fastapi/i], src: "/tech-logos/fastapi.png", label: "FastAPI" },
  { patterns: [/graphql/i], src: "/tech-logos/graphql.png", label: "GraphQL" },
  { patterns: [/socket\.?io/i], src: "/tech-logos/socketio.png", label: "Socket.io" },
  { patterns: [/prisma/i], src: "/tech-logos/prisma.png", label: "Prisma" },

  // Mobile
  { patterns: [/flutter/i], src: "/tech-logos/flutter.png", label: "Flutter" },
  { patterns: [/swift|\bios\b/i], src: "/tech-logos/swift.png", label: "Swift" },
  { patterns: [/kotlin|android/i], src: "/tech-logos/kotlin.png", label: "Kotlin" },

  // Databases
  { patterns: [/postgres/i], src: "/tech-logos/postgresql.png", label: "PostgreSQL" },
  { patterns: [/redis/i], src: "/tech-logos/redis.png", label: "Redis" },
  { patterns: [/mongodb/i], src: "/tech-logos/mongodb.png", label: "MongoDB" },
  { patterns: [/mysql/i], src: "/tech-logos/mysql.png", label: "MySQL" },
  { patterns: [/supabase/i], src: "/tech-logos/supabase.png", label: "Supabase" },
  { patterns: [/firebase/i], src: "/tech-logos/firebase.png", label: "Firebase" },
  { patterns: [/clickhouse/i], src: "/tech-logos/clickhouse.png", label: "ClickHouse" },

  // Cloud & DevOps
  { patterns: [/\baws\b|healthlake|medialive|cloudfront|route\s*53/i], src: "/tech-logos/aws.png", label: "AWS" },
  { patterns: [/google cloud|gke|bigquery/i], src: "/tech-logos/googlecloud.png", label: "Google Cloud" },
  { patterns: [/azure/i], src: "/tech-logos/azure.png", label: "Microsoft Azure" },
  { patterns: [/digitalocean/i], src: "/tech-logos/digitalocean.png", label: "DigitalOcean" },
  { patterns: [/docker/i], src: "/tech-logos/docker.png", label: "Docker" },
  { patterns: [/kubernetes|\beks\b/i], src: "/tech-logos/kubernetes.png", label: "Kubernetes" },
  { patterns: [/terraform/i], src: "/tech-logos/terraform.png", label: "Terraform" },
  { patterns: [/cloudflare/i], src: "/tech-logos/cloudflare.png", label: "Cloudflare" },
  { patterns: [/vercel/i], src: "/tech-logos/vercel.png", label: "Vercel" },
  { patterns: [/github/i], src: "/tech-logos/githubactions.png", label: "GitHub" },
  { patterns: [/cloudinary/i], src: "/tech-logos/cloudinary.png", label: "Cloudinary" },
  { patterns: [/datadog/i], src: "/tech-logos/datadog.png", label: "Datadog" },
  { patterns: [/prometheus/i], src: "/tech-logos/prometheus.png", label: "Prometheus" },
  { patterns: [/grafana/i], src: "/tech-logos/grafana.png", label: "Grafana" },
  { patterns: [/sentry/i], src: "/tech-logos/sentry.png", label: "Sentry" },
  { patterns: [/argocd/i], src: "/tech-logos/argocd.png", label: "ArgoCD" },
  { patterns: [/kafka/i], src: "/tech-logos/kafka.png", label: "Apache Kafka" },
  { patterns: [/rabbitmq/i], src: "/tech-logos/rabbitmq.png", label: "RabbitMQ" },
  { patterns: [/playwright/i], src: "/tech-logos/playwright.png", label: "Playwright" },
  { patterns: [/jest/i], src: "/tech-logos/jest.png", label: "Jest" },

  // AI & Commerce & CMS
  { patterns: [/openai/i], src: "/tech-logos/openai.png", label: "OpenAI" },
  { patterns: [/anthropic/i], src: "/tech-logos/anthropic.png", label: "Anthropic" },
  { patterns: [/langchain|langgraph/i], src: "/tech-logos/langchain.png", label: "LangChain" },
  { patterns: [/hugging\s*face/i], src: "/tech-logos/huggingface.png", label: "Hugging Face" },
  { patterns: [/pytorch/i], src: "/tech-logos/pytorch.png", label: "PyTorch" },
  { patterns: [/shopify/i], src: "/tech-logos/shopify.png", label: "Shopify" },
  { patterns: [/woocommerce/i], src: "/tech-logos/woocommerce.png", label: "WooCommerce" },
  { patterns: [/wordpress/i], src: "/tech-logos/wordpress.png", label: "WordPress" },
  { patterns: [/strapi/i], src: "/tech-logos/strapi.png", label: "Strapi" },
  { patterns: [/algolia/i], src: "/tech-logos/algolia.png", label: "Algolia" },

  // Payments, Fintech, CRM, Logistics & Growth APIs
  { patterns: [/razorpay/i], src: "/tech-logos/razorpay.png", label: "Razorpay" },
  { patterns: [/cashfree/i], src: "/tech-logos/cashfree.png", label: "Cashfree" },
  { patterns: [/stripe/i], src: "/tech-logos/stripe.png", label: "Stripe" },
  { patterns: [/whatsapp/i], src: "/tech-logos/whatsapp.png", label: "WhatsApp" },
  { patterns: [/digilocker/i], src: "/tech-logos/digilocker.png", label: "DigiLocker" },
  { patterns: [/docusign/i], src: "/tech-logos/docusign.png", label: "DocuSign" },
  { patterns: [/shiprocket/i], src: "/tech-logos/shiprocket.png", label: "Shiprocket" },
  { patterns: [/dunzo/i], src: "/tech-logos/dunzo.png", label: "Dunzo" },
  { patterns: [/shadowfax/i], src: "/tech-logos/shadowfax.png", label: "Shadowfax" },
  { patterns: [/hubspot/i], src: "/tech-logos/hubspot.png", label: "HubSpot" },
  { patterns: [/salesforce/i], src: "/tech-logos/salesforce.png", label: "Salesforce" },
  { patterns: [/zoho/i], src: "/tech-logos/zoho.png", label: "Zoho" },
  { patterns: [/leadsquared/i], src: "/tech-logos/leadsquared.png", label: "LeadSquared" },
  { patterns: [/\bsap\b/i], src: "/tech-logos/sap.png", label: "SAP" },
  { patterns: [/twilio/i], src: "/tech-logos/twilio.png", label: "Twilio" },
  { patterns: [/resend/i], src: "/tech-logos/resend.png", label: "Resend" },
  { patterns: [/posthog/i], src: "/tech-logos/posthog.png", label: "PostHog" },
  { patterns: [/google\s*maps/i], src: "/tech-logos/googlemaps.png", label: "Google Maps" },
  { patterns: [/google\s*ads|pmax/i], src: "/tech-logos/googleads.png", label: "Google Ads" },
  { patterns: [/google\s*analytics|\bga4\b/i], src: "/tech-logos/googleanalytics.png", label: "GA4" },
  { patterns: [/google\s*(classroom|calendar|cloud|workspace|apis?|search)/i, /\bgoogle\b(?!\s*(maps|ads|analytics))/i], src: "/tech-logos/google.png", label: "Google" },
  { patterns: [/\bmeta\b(?!\s*data)/i], src: "/tech-logos/meta.png", label: "Meta" },
  { patterns: [/zoom/i], src: "/tech-logos/zoom.png", label: "Zoom" },
  { patterns: [/webrtc/i], src: "/tech-logos/webrtc.png", label: "WebRTC" },
  { patterns: [/amadeus/i], src: "/tech-logos/amadeus.png", label: "Amadeus" },
  { patterns: [/hotelbeds/i], src: "/tech-logos/hotelbeds.png", label: "Hotelbeds" },
  { patterns: [/miro/i], src: "/tech-logos/miro.png", label: "Miro" },
  { patterns: [/notion/i], src: "/tech-logos/notion.png", label: "Notion" },
  { patterns: [/klaviyo/i], src: "/tech-logos/klaviyo.png", label: "Klaviyo" },
];

/**
 * Resolves up to two local PNG logo entries for any framework, language, or integration label.
 */
export function resolveTechLogos(label: string): { src: string; alt: string }[] {
  const matched: { src: string; alt: string }[] = [];
  const seen = new Set<string>();

  for (const rule of TECH_LOGO_RULES) {
    if (seen.has(rule.src)) continue;
    if (rule.patterns.some((re) => re.test(label))) {
      seen.add(rule.src);
      matched.push({ src: rule.src, alt: rule.label });
      if (matched.length >= 2) break;
    }
  }

  return matched;
}
