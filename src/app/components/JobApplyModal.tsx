"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import { X, Send, Upload, CheckCircle2 } from "lucide-react";
import Swal from "sweetalert2";
import { submitJobApplication } from "@/app/actions/contactActions";
import { trackLeadConversion } from "@/app/utils/analytics";

interface JobApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle?: string;
}

export function JobApplyModal({ isOpen, onClose, jobTitle = "" }: JobApplyModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: jobTitle || "Senior Full-Stack Developer",
    portfolio: "",
    coverLetter: "",
    resume: null as File | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess] = useState(false);

  useEffect(() => {
    if (jobTitle) {
      setFormData(prev => ({ ...prev, position: jobTitle }));
    }
  }, [jobTitle]);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) => /^[0-9]{10}$/.test(phone);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      Swal.fire({ icon: "error", title: "Invalid Email", text: "Please enter a valid email address.", confirmButtonColor: "#3452ff" });
      return;
    }
    if (!validatePhone(formData.phone)) {
      Swal.fire({ icon: "error", title: "Invalid Phone", text: "Please enter a valid 10-digit phone number.", confirmButtonColor: "#3452ff" });
      return;
    }
    if (!formData.resume) {
      Swal.fire({ icon: "error", title: "Resume Required", text: "Please upload your resume to proceed.", confirmButtonColor: "#3452ff" });
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      // Matching exact API fields as requested
      data.append("fullName", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      data.append("position", formData.position);
      data.append("portfolio", formData.portfolio.trim());
      data.append("coverLetter", formData.coverLetter.trim());

      if (formData.resume) {
        data.append("resume", formData.resume);
      }

      const result = await submitJobApplication(data);

      if (result.success) {
        trackLeadConversion("careers_job_modal", formData.position);
        onClose();
        router.push("/thank-you");

        setFormData({
          name: "",
          email: "",
          phone: "",
          position: jobTitle || "Senior Full-Stack Developer",
          portfolio: "",
          coverLetter: "",
          resume: null
        });
      } else {
        throw new Error(result.message || "Failed to submit application. Please try again.");
      }
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: err.message || "Something went wrong. Please check your connection.",
        confirmButtonColor: "#ef4444"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07090f]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            className="relative w-full max-w-xl bg-white rounded-[22px] shadow-2xl overflow-hidden border border-black/10 max-h-[95vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-[#07090f] px-6 py-6 md:py-7 text-center relative border-b border-white/10">
              <div
                className="pointer-events-none absolute -top-12 right-0 w-48 h-48 rounded-full opacity-30 blur-[70px]"
                style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 70%)" }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close application modal"
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
              <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#93c5fd] mb-1.5 relative z-10">
                Careers at HiveRift
              </span>
              <h2 className="text-xl md:text-2xl font-medium text-white tracking-tight relative z-10">
                Apply for job in <span className="text-[#93c5fd]">HiveRift</span>
              </h2>
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-12 text-center"
              >
                <div className="w-16 h-16 bg-[#3452ff]/12 text-[#3452ff] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-medium text-slate-950 mb-2">Application Sent!</h3>
                <p className="text-slate-600 text-sm">We&apos;ve received your application and will review it shortly. Good luck!</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 md:p-8 space-y-4">
                <div className="grid md:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-0.5 block">Full Name</label>
                    <input
                      type="text" required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/15 transition-all outline-none text-slate-950 font-medium placeholder:font-normal text-sm"
                      placeholder="Your Full Name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-0.5 block">Email Address</label>
                    <input
                      type="email" required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/15 transition-all outline-none text-slate-950 font-medium placeholder:font-normal text-sm"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-0.5 block">Phone Number</label>
                    <input
                      type="tel" required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/15 transition-all outline-none text-slate-950 font-medium placeholder:font-normal text-sm"
                      placeholder="10-digit number"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-0.5 block">Position</label>
                    <select
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/15 transition-all outline-none text-slate-950 font-medium text-sm"
                    >
                      <option value="Senior Full-Stack Developer">Senior Full-Stack Developer</option>
                      <option value="Digital Marketing Specialist">Digital Marketing Specialist</option>
                      <option value="UI/UX Designer">UI/UX Designer</option>
                      <option value="Mobile App Developer">Mobile App Developer</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-0.5 block">Resume (PDF/DOC)</label>
                    <div className="relative">
                      <input
                        type="file" required
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setFormData({ ...formData, resume: e.target.files?.[0] || null })}
                        className="hidden"
                        id="resume-upload"
                      />
                      <label
                        htmlFor="resume-upload"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 hover:border-[#3452ff]/50 flex items-center gap-2 cursor-pointer transition-all font-medium text-slate-600 text-sm truncate"
                      >
                        <Upload size={16} className="text-[#3452ff] shrink-0" />
                        {formData.resume ? formData.resume.name : "Select File"}
                      </label>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-0.5 block">Portfolio (Optional)</label>
                    <input
                      type="url"
                      value={formData.portfolio}
                      onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/15 transition-all outline-none text-slate-950 font-medium placeholder:font-normal text-sm"
                      placeholder="Website / LinkedIn"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-0.5 flex justify-between">
                    <span>Cover Letter</span>
                    <span className="text-[11px] font-semibold text-[#3452ff] tracking-normal">{formData.coverLetter.length} / 500 characters</span>
                  </label>
                  <textarea
                    rows={2} required
                    maxLength={500}
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/15 transition-all outline-none text-slate-950 font-medium resize-none placeholder:font-normal text-sm"
                    placeholder="Why you?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#3452ff] hover:bg-[#2440eb] text-white rounded-full font-semibold text-sm shadow-lg shadow-[#3452ff]/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                  {!isSubmitting && <Send size={16} />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
