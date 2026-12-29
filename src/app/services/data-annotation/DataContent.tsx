"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function DataContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="data_annotation"
      accentVariant="slate"
      badge="Image · Text · Audio · Video · Document · LLM Data"
      breadcrumbLabel="Data Annotation Services"
      titleLeading="High-Quality Data Annotation for Smarter AI"
      titleHighlight="Models"
      description="Prepare your AI models with accurately labelled, structured and quality-checked datasets. HiveRift Softwares supports machine learning teams with human-reviewed annotation for text, images, video, audio and document data."
      primaryCtaLabel="Discuss Your Annotation Project"
      secondaryCtaLabel="Explore Our Annotation Capabilities"
      metrics={[
        { val: "6 Modalities", label: "Image, Text, Audio, Video, OCR, LLM" },
        { val: "8-Stage QA", label: "Review & Adjudication Workflow" },
        { val: "NDA", label: "Controlled Dataset Access" },
        { val: "6+ Formats", label: "JSON, JSONL, CSV, COCO, YOLO, VOC" },
      ]}
      heroSlides={[
        {
          id: "/services/data-annotation",
          title: "Human-Reviewed Annotation Studio",
          sector: "Bounding Boxes, Segmentation & Dataset QA",
          url: "hiverift.com/services/data-annotation",
          image: "/pages/data-annotation/hero-annotator.webp",
        },
        {
          id: "/services/data-annotation",
          title: "Computer Vision & Quality Sampling",
          sector: "Inter-Annotator Agreement & Audit Metrics",
          url: "hiverift.com/services/data-annotation",
          image: "/pages/data-annotation/vision-dataset.webp",
        },
        {
          id: "/services/data-annotation",
          title: "NLP, Document & LLM Evaluation",
          sector: "NER, OCR Ground Truth & RAG Review Sets",
          url: "hiverift.com/services/data-annotation",
          image: "/pages/data-annotation/nlp-review.webp",
        },
      ]}
      capabilitiesKicker="Annotation Capabilities"
      capabilitiesHeading="Structured Datasets Prepared Around Your Exact Taxonomy"
      capabilitiesIntro="Unverified crowdsourced labels introduce noise that quietly degrades model accuracy. Our dedicated annotation specialists work from your version-controlled guidelines with independent review and clear acceptance criteria."
      capabilities={[
        {
          num: "01",
          title: "Computer Vision Annotation",
          description:
            "Bounding box, polygon, semantic and instance segmentation, keypoint annotation, image classification and object detection supporting retail, manufacturing and logistics models.",
        },
        {
          num: "02",
          title: "Text & NLP Annotation",
          description:
            "Named Entity Recognition (NER), text and intent classification, sentiment annotation, topic categorisation, entity extraction and summarisation evaluation datasets.",
        },
        {
          num: "03",
          title: "Audio & Speech Annotation",
          description:
            "Verbatim and clean audio transcription, speaker diarisation, speech segmentation, language identification, audio event classification and speech dataset quality review.",
        },
        {
          num: "04",
          title: "Video Annotation",
          description:
            "Frame-level labelling, multi-object tracking across frames, action recognition, temporal segmentation and video event classification.",
        },
        {
          num: "05",
          title: "Document & OCR Annotation",
          description:
            "Invoice annotation, form field extraction, complex table recognition, document classification, handwritten text labelling and OCR correction and validation.",
        },
        {
          num: "06",
          title: "LLM & Generative AI Data Services",
          description:
            "Instruction-response datasets, prompt evaluation, human preference ranking, ground-truth creation, hallucination checks, RAG evaluation sets and human-in-the-loop review.",
        },
      ]}
      selectedProjectIds={[
        "amfatec-verification",
        "facematch",
        "sarox",
        "hiverift-sales-agent",
      ]}
      workHeading="Applied AI & Computer Vision Systems Supported by Clean Data"
      bentoWhiteKicker="Quality & Confidentiality"
      bentoWhiteHeading="Structured QA Without Inflated Accuracy Promises"
      bentoWhiteIntro="Quality comes from clear guidelines, independent reviewers and documented error analysis — not unrealistic 100% accuracy claims."
      bentoWhitePoints={[
        "NDA arrangements & controlled dataset access",
        "Independent first-level annotation & second-level review",
        "Disagreement resolution & adjudication workflows",
        "Random quality sampling & structured error analysis",
        "Version-controlled taxonomies & acceptance criteria",
        "Delivery in JSON, JSONL, CSV, COCO, YOLO or Pascal VOC",
      ]}
      bentoCobaltKicker="Delivery Formats & Tools"
      bentoCobaltHeading="Export-Ready Datasets for Any ML Pipeline"
      bentoCobaltIntro="We deliver clean, schema-validated datasets formatted directly for PyTorch, TensorFlow, Hugging Face and custom evaluation harnesses."
      techStack={[
        { name: "Python", logo: "/tech-logos/python.png" },
        { name: "PyTorch", logo: "/tech-logos/pytorch.png" },
        { name: "Hugging Face", logo: "/tech-logos/huggingface.png" },
        { name: "JSON / JSONL" },
        { name: "COCO" },
        { name: "YOLO" },
        { name: "Pascal VOC" },
        { name: "CSV / Parquet" },
      ]}
      bentoAmberKicker="Start with a Sample Batch"
      bentoAmberHeading="Calibrate Guidelines Before Scaling Volume"
      bentoAmberIntro="Begin with a small pilot batch to align edge cases, measure reviewer agreement and verify export schemas before full-scale annotation."
      processHeading="8-Stage Annotation & Quality Assurance Workflow"
      processSteps={[
        {
          step: "01",
          title: "Intake & Guidelines",
          desc: "Dataset intake, NDA execution, taxonomy alignment and written annotation guidelines with edge-case examples.",
        },
        {
          step: "02",
          title: "Assignment & First-Level Labelling",
          desc: "Dedicated annotators trained on your domain taxonomy complete first-pass labelling on calibrated batches.",
        },
        {
          step: "03",
          title: "Review & Adjudication",
          desc: "Independent reviewers check labels, resolve disagreements and document recurring edge cases.",
        },
        {
          step: "04",
          title: "Sampling, Validation & Export",
          desc: "Quality sampling against agreed acceptance criteria followed by schema-checked export in your required format.",
        },
      ]}
      faqBadge="Data Annotation FAQs"
      faqHeading="Common Questions About"
      faqHighlight="Data Annotation Services"
      faqSubheading="Clear answers on dataset formats, quality control, confidentiality and pilot batches."
      faqs={[
        {
          question: "Which dataset export formats do you support?",
          answer:
            "We deliver datasets in JSON, JSONL, CSV, COCO, YOLO, Pascal VOC and custom schemas agreed during project intake.",
        },
        {
          question: "How do you maintain label consistency across large datasets?",
          answer:
            "We start with written guidelines and a calibrated sample batch, run independent review and disagreement adjudication, and perform quality sampling against documented acceptance criteria before delivery.",
        },
        {
          question: "How is sensitive client data protected during annotation?",
          answer:
            "We work under NDA, use controlled dataset access and secure transfer procedures, and follow client-agreed data retention and deletion policies.",
        },
        {
          question: "Can you prepare RAG evaluation and LLM preference datasets?",
          answer:
            "Yes. We build instruction-response sets, ground-truth Q&A pairs, hallucination review sets and human preference rankings to help your engineering team evaluate LLM and RAG outputs.",
        },
      ]}
      formHeading="Have a Dataset Ready for Annotation?"
      formIntro="Share your data type, approximate dataset size, annotation requirements, preferred export format and timeline."
      formTypeLabel="Dataset / Modality Type"
      formTypeOptions={[
        "Computer Vision (Image / Bounding Box / Segmentation)",
        "Text & NLP (NER / Classification / Sentiment)",
        "Audio & Speech Transcription / Diarisation",
        "Video Frame & Object Tracking",
        "Document & OCR Extraction Ground Truth",
        "LLM / RAG Evaluation & Human Preference Data",
      ]}
    />
  );
}
