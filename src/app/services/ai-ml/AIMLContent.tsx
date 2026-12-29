"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function AIMLContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="ai_ml"
      accentVariant="indigo"
      badge="Private RAG · AI Assistants · Vision · Voice · Automation"
      breadcrumbLabel="AI & Machine Learning"
      titleLeading="Practical AI Solutions That Work With Your"
      titleHighlight="Business"
      description="We build AI assistants, private knowledge retrieval (RAG) systems, intelligent automation and machine learning applications that connect cleanly with your existing business workflows — with clear human review, data privacy and predictable costs."
      primaryCtaLabel="Evaluate Your AI Use Case"
      secondaryCtaLabel="Submit AI Brief"
      metrics={[
        { val: "RAG", label: "Source-Cited Business Knowledge" },
        { val: "4 Gates", label: "Task · Evidence · Control · Ops" },
        { val: "Private", label: "VPC & Zero-Training APIs" },
        { val: "100%", label: "Source Code Ownership" },
      ]}
      heroSlides={[
        {
          id: "/services/ai-ml",
          title: "Human-Led AI Engineering",
          sector: "Private Knowledge Systems, RAG & Production ML",
          url: "hiverift.com/services/ai-ml",
          image: "/pages/ai-ml/hero-ai-engineer.webp",
        },
        {
          id: "/services/ai-ml",
          title: "Make Your Business Knowledge Accessible with RAG",
          sector: "Docs → Chunking → Embeddings → Vector DB → Cited LLM",
          url: "hiverift.com/services/ai-ml",
          image: "/ref-home/hiverift/enterprise-rag-architecture.webp",
        },
        {
          id: "/services/ai-ml",
          title: "AI Workflow & Team Integration",
          sector: "Human-in-the-Loop Review, CRM & WhatsApp Sync",
          url: "hiverift.com/services/ai-ml",
          image: "/pages/ai-ml/rag-workspace.webp",
        },
      ]}
      videoBand={{
        eyebrow: "Make Your Business Knowledge Accessible with RAG",
        heading: "How Retrieval-Augmented Generation Works in Production",
        description:
          "Retrieval-Augmented Generation connects an AI model to approved business documents. Instead of relying only on general training data, the system ingests and chunks documents into embeddings stored in a vector database, retrieves relevant context for each user question, and passes that context to an LLM to generate a source-cited answer with human review where required.",
        videoSrc: "/ref-home/hiverift/hr-sticky-erp.mp4",
        posterSrc: "/ref-home/hiverift/enterprise-rag-architecture.webp",
        ctaLabel: "Schedule an AI Architecture Review",
        highlights: [
          "10-step RAG flow: Business Docs → Ingestion → Chunking → Embeddings → Vector DB → User Question → Context Retrieval → LLM Generation → Citations → Human Review",
          "Use cases: Internal knowledge, customer support, HR policies, product catalogues, sales & SOP assistants",
          "Grounded answers with source attribution — RAG reduces errors significantly, though human review remains essential for high-stakes actions",
        ],
      }}
      capabilitiesKicker="Applied AI Disciplines"
      capabilitiesHeading="Intelligence Attached to Real Operational Decisions"
      capabilitiesIntro="A model alone is not a product. Dependable AI requires clean retrieval, explicit failure policies, human review boundaries and cost/latency monitoring after launch."
      capabilities={[
        {
          num: "01",
          title: "Private RAG & Business Knowledge Assistants",
          description:
            "Source-grounded assistants for internal knowledge bases, customer support, HR policies, product catalogues, sales decks and SOPs with role-based access controls.",
        },
        {
          num: "02",
          title: "AI Agents & Business Process Automation",
          description:
            "Practical workflow assistants automating repetitive triage, document routing and internal updates with explicit exception handling and human approval steps.",
        },
        {
          num: "03",
          title: "Computer Vision & Video Analytics",
          description:
            "Object detection, liveness anti-spoofing, pose estimation and image understanding built around real operational cameras and evaluation sets.",
        },
        {
          num: "04",
          title: "NLP, Document Intelligence & Machine Learning",
          description:
            "Document extraction, classification, sentiment analysis, predictive maintenance signals and structured ML models validated against business baselines.",
        },
        {
          num: "05",
          title: "Voice AI & Transcription Pipelines",
          description:
            "Multilingual speech transcription, speaker diarisation, timestamps, noise reduction and voice-enabled workflow interactions.",
        },
        {
          num: "06",
          title: "CRM & WhatsApp AI Integration",
          description:
            "Official WhatsApp Business API assistants for lead qualification, structured catalogue lookups, support routing and clean CRM sync.",
        },
      ]}
      selectedProjectIds={[
        "amfatec-verification",
        "facematch",
        "sarox",
        "hiverift-sales-agent",
      ]}
      workHeading="Applied AI, Vision & Predictive ML Case Studies"
      bentoWhiteKicker="Trust, Privacy & Control"
      bentoWhiteHeading="Built for Evidence, Failure Policy & Governance"
      bentoWhiteIntro="We never claim RAG eliminates hallucinations completely. Instead, we engineer guardrails, citations and human oversight so your team stays in control."
      bentoWhitePoints={[
        "Human-in-the-loop review & escalation for sensitive actions",
        "Source attribution linking answers back to approved documents",
        "Role-based access control & strict company data separation",
        "Representative evaluation sets built from real internal queries",
        "Explicit failure policy when context is missing or uncertain",
        "Token usage tracking, latency monitoring & cost budgets",
      ]}
      bentoCobaltKicker="AI & RAG Stack"
      bentoCobaltHeading="Modern Models, Vector Stores & Orchestration"
      bentoCobaltIntro="Flexible architectures supporting cloud APIs or self-hosted open-weight models inside your own VPC."
      techStack={[
        { name: "Python", logo: "/tech-logos/python.png" },
        { name: "OpenAI API", logo: "/tech-logos/openai.png" },
        { name: "Anthropic", logo: "/tech-logos/anthropic.png" },
        { name: "LangChain", logo: "/tech-logos/langchain.png" },
        { name: "FastAPI", logo: "/tech-logos/fastapi.png" },
        { name: "PyTorch", logo: "/tech-logos/pytorch.png" },
        { name: "Hugging Face", logo: "/tech-logos/huggingface.png" },
        { name: "PostgreSQL", logo: "/tech-logos/postgresql.png" },
        { name: "WhatsApp API", logo: "/tech-logos/whatsapp.png" },
        { name: "Ollama" },
        { name: "n8n" },
      ]}
      bentoAmberKicker="Start Practical"
      bentoAmberHeading="Evaluate Feasibility Before Heavy Investment"
      bentoAmberIntro="We help you decide honestly whether the right answer is a RAG pipeline, a custom ML model, deterministic logic, or a focused workflow integration."
      processHeading="Four Gates Between a Demo and a Dependable System"
      processSteps={[
        {
          step: "01",
          title: "Task",
          desc: "Define the exact decision or workflow the AI supports and establish the baseline it needs to improve.",
        },
        {
          step: "02",
          title: "Evidence",
          desc: "Build a representative evaluation set from real inputs and edge cases so quality is measured honestly.",
        },
        {
          step: "03",
          title: "Control",
          desc: "Set review, citation, refusal and override rules so uncertain outputs escalate cleanly to humans.",
        },
        {
          step: "04",
          title: "Operation",
          desc: "Monitor quality, latency, drift and token costs after launch with clear ownership and versioning.",
        },
      ]}
      faqBadge="AI & RAG FAQs"
      faqHeading="Common Questions About"
      faqHighlight="Enterprise AI & RAG"
      faqSubheading="Honest answers on data privacy, RAG accuracy, hallucinations, self-hosting and timelines."
      faqs={[
        {
          question: "Does RAG completely eliminate AI hallucinations?",
          answer:
            "No system can guarantee zero hallucinations. However, grounding answers strictly in retrieved business documents, showing source citations, refusing answers when context is absent, and adding human review for sensitive outputs significantly improves reliability.",
        },
        {
          question: "Will our private company documents be used to train public AI models?",
          answer:
            "No. We use enterprise zero-training API endpoints or deploy open-weight models inside your own cloud/VPC so your proprietary documents remain isolated.",
        },
        {
          question: "How does a RAG system actually work?",
          answer:
            "Approved documents are ingested, split into chunks, converted into vector embeddings and stored in a vector database. When a user asks a question, relevant chunks are retrieved and supplied as context to an LLM, which generates a cited answer subject to your review rules.",
        },
        {
          question: "Can AI be connected to our existing CRM, ERP or WhatsApp?",
          answer:
            "Yes. We build clean API and webhook integrations so assistants can look up approved records, qualify enquiries and update CRM pipelines automatically.",
        },
      ]}
      formHeading="Have an AI Use Case? Let's Evaluate It Together"
      formIntro="Share the workflow, documents or decision challenge you want to explore. We'll respond with an honest technical assessment."
      formTypeLabel="AI / ML Focus"
      formTypeOptions={[
        "Private RAG / Business Knowledge Assistant",
        "AI Agents & Business Process Automation",
        "Computer Vision & Video Analytics",
        "NLP & Document Intelligence",
        "Voice AI & Transcription Pipeline",
        "CRM & WhatsApp AI Integration",
      ]}
    />
  );
}
