"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  KeyRound,
  LifeBuoy,
  Link2,
  MapPin,
  MessageSquare,
  Sliders,
} from "lucide-react";
import { portfolioProjects } from "@/app/data/portfolioProjects";
import { trackHomeEvent } from "./homeAnalytics";

const WHY_HIVERIFT = [
  {
    title: "Business-First Approach",
    description:
      "Before recommending frameworks or features, we focus on understanding your commercial workflow, customers and operational priorities.",
    icon: Briefcase,
  },
  {
    title: "Solutions Built Around Your Requirements",
    description:
      "We tailor architecture, user journeys and modules to fit how your organization actually works instead of forcing rigid templates.",
    icon: Sliders,
  },
  {
    title: "Clear Project Communication",
    description:
      "Regular milestone updates, staging previews and direct access to the engineering team keep decisions transparent throughout delivery.",
    icon: MessageSquare,
  },
  {
    title: "Ownership and Control",
    description:
      "Upon project completion, you retain full ownership of your source code, repositories, design assets and cloud accounts.",
    icon: KeyRound,
  },
  {
    title: "Integration with Existing Systems",
    description:
      "We connect new platforms cleanly with your CRM, ERP, WhatsApp, payment gateways, email and accounting tools.",
    icon: Link2,
  },
  {
    title: "Support After Delivery",
    description:
      "Structured handover documentation, post-launch warranty and optional ongoing maintenance keep your platform dependable after go-live.",
    icon: LifeBuoy,
  },
];

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Understand Your Requirements",
    description:
      "Discuss business objectives, project requirements, users and expected outcomes.",
  },
  {
    step: "02",
    title: "Plan & Design",
    description:
      "Prepare the project scope, technical approach, user journeys and interface designs.",
  },
  {
    step: "03",
    title: "Develop & Review",
    description:
      "Develop the solution in planned stages, share progress and incorporate agreed feedback.",
  },
  {
    step: "04",
    title: "Test, Launch & Support",
    description:
      "Test the completed solution, prepare deployment and provide handover and agreed post-launch support.",
  },
];

const DELHI_NCR_AREAS = [
  "Dwarka",
  "New Delhi",
  "South Delhi",
  "West Delhi",
  "Central Delhi",
  "Noida",
  "Greater Noida",
  "Gurugram",
  "Faridabad",
  "Ghaziabad",
];

// Verified case study highlights drawn directly from portfolioProjects.ts
const CASE_STUDY_HIGHLIGHTS = portfolioProjects.slice(0, 3);

export function HomeTrustProcessAndLocation() {
  return (
    <>
      {/* SECTION 18: WHY CHOOSE HIVERIFT */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Why Choose HiveRift
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              A Technology Partner That Understands Your Business
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_HIVERIFT.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 19: DEVELOPMENT PROCESS */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Development Process
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              From the First Discussion to Launch
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
                  {stage.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 20: DELHI NCR SECTION */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-700">
                <MapPin className="h-4 w-4" />
                <span>Delhi NCR &amp; Global Delivery</span>
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Your Technology Partner in Delhi NCR
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                HiveRift Softwares Pvt. Ltd. is based in Dwarka, New Delhi. We
                work with businesses across Delhi NCR and support projects in
                other Indian and international markets.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Service Areas Across Delhi NCR
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DELHI_NCR_AREAS.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Delhi Office
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  HiveRift Softwares Pvt. Ltd.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  4th Floor, A-49, CRPF Road, Sector 8, Dwarka, New Delhi, India.
                </p>
                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-700 shrink-0" />
                    <span>In-person project discussions by appointment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-700 shrink-0" />
                    <span>Remote delivery for India &amp; international clients</span>
                  </div>
                </div>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    onClick={() =>
                      trackHomeEvent("consultation_cta_click", {
                        cta_label: "Contact Our Delhi Office",
                        placement: "delhi_ncr_section",
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                  >
                    <span>Contact Our Delhi Office</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 21: VERIFIED CLIENT PROJECT HIGHLIGHTS */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Client Engagements
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                What Our Clients Say About Working With Us
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Verified project delivery highlights from our published client
                case studies across real estate, financial advisory and travel.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              <span>Read all case studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CASE_STUDY_HIGHLIGHTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                    {project.industry}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {project.client}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {project.solution}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs text-slate-600">
                  <span>Project: {project.title}</span>
                  <Link
                    href={`/case-studies/${project.id}`}
                    onClick={() =>
                      trackHomeEvent("portfolio_click", {
                        project_name: project.title,
                        placement: "client_highlights",
                      })
                    }
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
