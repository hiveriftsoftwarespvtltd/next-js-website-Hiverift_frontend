"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  Clock,
  Code,
  Mail,
  MapPin,
  Palette,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { JobApplyModal } from "@/app/components/JobApplyModal";

const perks = [
  {
    icon: Zap,
    title: "Real Work from Day One",
    desc: "No 'shadowing' for months. You work on live client projects from your first week.",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    desc: "We care about output, not clock-watching. Work when you're most productive.",
  },
  {
    icon: Award,
    title: "Learn & Grow Fast",
    desc: "Access to paid courses, certifications, and a learning budget for your growth.",
  },
  {
    icon: ShieldCheck,
    title: "Competitive Salaries",
    desc: "We benchmark against the top 25% in the Indian market with 6-month reviews.",
  },
  {
    icon: Users,
    title: "Work with Global Clients",
    desc: "Build projects for businesses in India, USA, Canada, UAE, and more.",
  },
  {
    icon: MapPin,
    title: "Remote-Friendly",
    desc: "Many of our roles are fully remote or hybrid. Work from where you do best.",
  },
];

const jobs = [
  {
    title: "Senior Full-Stack Developer",
    dept: "Engineering",
    loc: "New Delhi / Remote",
    type: "Full-Time",
    skills: [
      "React.js / Next.js",
      "Node.js / Express",
      "PostgreSQL / MongoDB",
      "AWS / Azure",
    ],
    icon: Code,
  },
  {
    title: "Digital Marketing Specialist",
    dept: "Marketing",
    loc: "New Delhi",
    type: "Full-Time",
    skills: [
      "Google Ads & Meta Ads",
      "SEO & Content Strategy",
      "GA4",
      "Email Marketing",
    ],
    icon: TrendingUp,
  },
  {
    title: "UI/UX Designer",
    dept: "Design",
    loc: "New Delhi / Remote",
    type: "Full-Time",
    skills: [
      "Figma (Required)",
      "User Research",
      "Mobile-First Design",
      "Prototyping",
    ],
    icon: Palette,
  },
  {
    title: "Mobile App Developer",
    dept: "Engineering",
    loc: "New Delhi / Remote",
    type: "Full-Time",
    skills: [
      "React Native",
      "iOS & Android Deployment",
      "REST API",
      "App Store Submission",
    ],
    icon: Smartphone,
  },
];

const process = [
  {
    step: "01",
    title: "Apply",
    desc: "Email your CV and a short note to hr.tripti@hiverift.com telling us who you are.",
  },
  {
    step: "02",
    title: "Screening Call",
    desc: "A 20-minute call with our HR team to understand your experience and expectations.",
  },
  {
    step: "03",
    title: "Skills Assessment",
    desc: "A short take-home task (2-3 hours max) relevant to your role.",
  },
  {
    step: "04",
    title: "Final Interview",
    desc: "A 45-minute interview with the department head about technical + cultural fit.",
  },
];

export default function CareersContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const handleApplyClick = (title: string) => {
    setSelectedJob(title);
    setIsModalOpen(true);
  };

  const scrollToOpenings = () => {
    const el = document.getElementById("open-positions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ServiceDetailShell>
      {/* Hero Section */}
      <ServiceReferenceHero
        accentVariant="indigo"
        backHref="/"
        backLabel="Home"
        breadcrumbLabel="Careers"
        badge="Join HiveRift • Build With Senior Engineers"
        titleLeading="Build the Future of"
        titleHighlight="Digital Engineering"
        description="We're hiring ambitious full-stack developers, UI/UX designers, and growth marketers who want to work on mission-critical client projects with top modern technology."
        primaryCtaLabel="Explore Open Positions"
        onPrimaryCtaClick={scrollToOpenings}
        secondaryCtaLabel="Open Application"
        onSecondaryCtaClick={() => handleApplyClick("Global Application")}
        trustBadges={[
          "New Delhi & Remote-Friendly Roles",
          "Top 25% Market Benchmarks",
          "Global Clients",
        ]}
        showcase={
          <div className="p-5 sm:p-7 space-y-4 text-white">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div className="text-xs font-semibold text-[#93c5fd] uppercase tracking-wider">
                Current Open Positions
              </div>
              <span className="rounded-full bg-[#3452ff]/20 border border-[#3452ff]/40 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#93c5fd]">
                {jobs.length} Roles Open
              </span>
            </div>

            <div className="space-y-2.5">
              {jobs.map((job, idx) => {
                const Icon = job.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="w-full text-left rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#3452ff]/55 p-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#3452ff]/20 text-[#93c5fd] flex items-center justify-center shrink-0">
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white group-hover:text-[#93c5fd] transition-colors truncate">
                          {job.title}
                        </div>
                        <div className="text-[11px] text-white/60">
                          {job.dept} • {job.loc}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-white/50 group-hover:text-[#93c5fd] group-hover:translate-x-0.5 transition-all shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        }
      />

      {/* Perks Grid */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center mb-14" data-srv-reveal="">
            <div className="hr-srv-kicker">Culture &amp; Perks</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Why Work at <span className="text-[#3452ff]">HiveRift?</span>
            </h2>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
            data-srv-stagger=""
          >
            {perks.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div
                  key={idx}
                  data-srv-card=""
                  className="hr-srv-card-cool p-8 sm:p-9 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-black/8 flex items-center justify-center text-[#3452ff] shadow-xs mb-6 group-hover:bg-[#3452ff] group-hover:text-white group-hover:border-[#3452ff] transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#07090f] mb-2.5 tracking-tight">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {perk.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section
        id="open-positions"
        className="hr-srv-section-cool border-b border-black/10"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker">We Are Hiring</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Current Open <span className="text-[#3452ff]">Positions</span>
            </h2>
          </div>

          <div className="space-y-5" data-srv-stagger="">
            {jobs.map((job, idx) => {
              const Icon = job.icon;
              return (
                <div
                  key={idx}
                  data-srv-card=""
                  className="hr-srv-card p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-7"
                >
                  <div className="flex gap-5 items-start">
                    <div className="w-12 h-12 bg-[#3452ff]/10 border border-[#3452ff]/20 rounded-2xl flex items-center justify-center text-[#3452ff] shrink-0">
                      <Icon size={24} />
                    </div>
                    <div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="px-3 py-1 bg-[#f0f2f6] text-[11px] font-bold uppercase text-[#475569] rounded-full tracking-wider">
                          {job.dept}
                        </span>
                        <span className="px-3 py-1 bg-[#3452ff]/10 text-[11px] font-bold uppercase text-[#3452ff] rounded-full tracking-wider">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#07090f] mb-2 tracking-tight">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-4 text-xs sm:text-sm font-medium text-[#64748b]">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-[#3452ff]" />{" "}
                          {job.loc}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.skills.map((s, i) => (
                          <span
                            key={i}
                            className="text-xs font-medium text-[#334155] bg-[#f8f9fc] border border-black/8 px-3 py-1 rounded-lg"
                          >
                            # {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="hr-srv-btn-dark shrink-0"
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center mb-14" data-srv-reveal="">
            <div className="hr-srv-kicker">Hiring Process</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              How to <span className="text-[#3452ff]">Apply</span>
            </h2>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-srv-stagger=""
          >
            {process.map((p, idx) => (
              <div key={idx} data-srv-card="" className="hr-srv-card-cool p-7">
                <div className="w-11 h-11 rounded-2xl bg-[#3452ff] text-white font-bold text-sm flex items-center justify-center shadow-[0_10px_24px_rgba(52,82,255,0.3)] mb-5">
                  {p.step}
                </div>
                <h4 className="text-lg font-bold text-[#07090f] mb-2">
                  {p.title}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open App */}
      <section className="hr-srv-section-dark border-t border-white/10">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[320px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #3452ff 0%, transparent 72%)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 text-center">
          <div
            data-srv-dark-clip=""
            className="rounded-[26px] bg-white/[0.03] border border-white/12 p-8 sm:p-12 space-y-5"
          >
            <h2 className="hr-srv-h2 text-white">
              Don&apos;t See a Role That Fits?
            </h2>
            <p className="hr-srv-lead text-slate-300/85 mx-auto max-w-2xl">
              We&apos;re always looking for exceptional people. Send your CV with
              the subject line &lsquo;Open Application&rsquo; and tell us what
              you&apos;re great at.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleApplyClick("Global Application")}
                className="hr-srv-btn-cobalt"
              >
                <span>Email Us</span>
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <JobApplyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        jobTitle={selectedJob}
      />
    </ServiceDetailShell>
  );
}
