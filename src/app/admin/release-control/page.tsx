"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminGuard } from "../components/AdminGuard";
import { AdminSidebar } from "../components/AdminSidebar";
import { AdminHeader } from "../components/AdminHeader";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  ShieldAlert,
  Play,
  RefreshCw,
  FileDown,
  FileText,
  Terminal,
  GitBranch,
  Globe,
  ShieldCheck,
  Server,
  Inbox,
  Gauge,
  KeyRound,
  Search,
  BarChart3,
  Lock,
  X,
  Unplug,
  Link2,
} from "lucide-react";
import {
  CheckRecord,
  CheckStatus,
  ClientClearance,
  ReleaseStatusResponse,
  TargetKey,
  disconnectGoogleOAuth,
  downloadEvidenceFile,
  fetchReleaseStatus,
  generateReleaseReport,
  runAllReleaseChecks,
  runSingleReleaseCheck,
  startGoogleOAuth,
  submitReleaseApproval,
  updateClientClearance,
} from "@/app/actions/releaseControlActions";

const MODULE_META: Record<string, { label: string; desc: string; icon: any }> = {
  git: {
    label: "Git Release & Branch",
    desc: "Active branch, HEAD SHA, pending edits, merge dry-run & tags",
    icon: GitBranch,
  },
  website: {
    label: "Website & Sitemap QA",
    desc: "8 new case studies, sitemap count (580), canonicals, robots & links",
    icon: Globe,
  },
  backend_security: {
    label: "Backend Security Matrix",
    desc: "Auth enforcement on GET/DELETE/PATCH /submitfrom (no real data deleted)",
    icon: ShieldCheck,
  },
  infra: {
    label: "Server, SSL & Nginx",
    desc: "HTTPS, HTTP->HTTPS redirect, TLS expiry, HSTS, PM2/systemd & error logs",
    icon: Server,
  },
  crm: {
    label: "CRM & Form Round-Trip",
    desc: "Isolated QA lead creation, attribution check & exact-ID cleanup",
    icon: Inbox,
  },
  lighthouse: {
    label: "Lighthouse Audits",
    desc: "Desktop & Mobile scores, LCP, CLS, FCP, TBT & baseline diff",
    icon: Gauge,
  },
  google_connection: {
    label: "Google OAuth Connection",
    desc: "Read-only OAuth 2.0 connection status (GSC + GA4 tokens encrypted)",
    icon: KeyRound,
  },
  gsc: {
    label: "GSC 90-Day Extraction",
    desc: "Paginated Pages & Queries, clicks, impressions, CTR, CSV/JSON snapshot",
    icon: Search,
  },
  ga4: {
    label: "GA4 Data & Events",
    desc: "Sessions, organic search, landing pages, devices & real conversion events",
    icon: BarChart3,
  },
};

function StatusBadge({ status }: { status: CheckStatus }) {
  switch (status) {
    case "PASS":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          <CheckCircle2 size={12} /> PASS
        </span>
      );
    case "FAIL":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30">
          <XCircle size={12} /> FAIL
        </span>
      );
    case "WARNING":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <AlertTriangle size={12} /> WARNING
        </span>
      );
    case "MANUAL_APPROVAL_REQUIRED":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
          <ShieldAlert size={12} /> MANUAL APPROVAL REQUIRED
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
          <Clock size={12} /> NOT RUN
        </span>
      );
  }
}

export default function ReleaseControlPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [statusData, setStatusData] = useState<ReleaseStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [target, setTarget] = useState<TargetKey>("local");
  const [allowWrites, setAllowWrites] = useState(false);
  const [expectedBranch, setExpectedBranch] = useState("release/2026-12-20-rc1");
  const [expectedSha, setExpectedSha] = useState("3c77e92");
  const [expectedSitemapCount, setExpectedSitemapCount] = useState(580);
  const [runningModule, setRunningModule] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ type: "ok" | "err" | "warn"; text: string } | null>(null);
  const [logModal, setLogModal] = useState<CheckRecord | null>(null);
  const [reportModal, setReportModal] = useState<{ filename: string; markdown: string } | null>(null);

  // Approval gate form state
  const [confirmSha, setConfirmSha] = useState("");
  const [backupRef, setBackupRef] = useState("");
  const [approvalNotes, setApprovalNotes] = useState("");
  const [cbReviewed, setCbReviewed] = useState(false);
  const [cbBackup, setCbBackup] = useState(false);
  const [cbAuthorize, setCbAuthorize] = useState(false);
  const [cbWarnings, setCbWarnings] = useState(false);
  const [submittingApproval, setSubmittingApproval] = useState(false);

  // Inline client clearance edits
  const [editingClient, setEditingClient] = useState<ClientClearance | null>(null);
  const [clStatus, setClStatus] = useState<"pending" | "approved" | "withheld">("pending");
  const [clConfirmedBy, setClConfirmedBy] = useState("");
  const [clEvidenceRef, setClEvidenceRef] = useState("");
  const [clNote, setClNote] = useState("");
  const [savingClient, setSavingClient] = useState(false);

  const load = useCallback(async (overrideTarget?: TargetKey) => {
    setLoading(true);
    setLoadError(null);
    const res = await fetchReleaseStatus(overrideTarget);
    if (!res.success || !res.data) {
      setLoadError(res.message || "Could not load Release Control status.");
    } else {
      setStatusData(res.data);
      if (!overrideTarget && res.data.candidateTarget) {
        setTarget(res.data.candidateTarget);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    if (typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search);
      const g = sp.get("google");
      if (g === "connected") {
        setBanner({ type: "ok", text: "Google account connected with read-only GSC & GA4 scopes." });
      } else if (g === "error") {
        setBanner({ type: "err", text: `Google OAuth error: ${sp.get("reason") || "unknown"}` });
      }
    }
  }, [load]);

  const runPayload = () => ({
    target,
    allowWrites,
    expectedBranch: expectedBranch.trim() || undefined,
    expectedSha: expectedSha.trim() || undefined,
    expectedSitemapCount: Number(expectedSitemapCount) || 580,
  });

  const handleRunAll = async () => {
    setRunningModule("ALL");
    setBanner(null);
    const res = await runAllReleaseChecks(runPayload());
    if (!res.success) {
      setBanner({ type: "err", text: res.message || "Run failed." });
    } else {
      setBanner({ type: "ok", text: `Run ${res.data?.runId} completed across all 9 checks.` });
    }
    setRunningModule(null);
    await load(target);
  };

  const handleRunOne = async (mod: string) => {
    setRunningModule(mod);
    setBanner(null);
    const res = await runSingleReleaseCheck(mod, runPayload());
    if (!res.success) {
      setBanner({ type: "err", text: res.message || `${mod} failed.` });
    } else {
      const outcome = res.data?.results?.[0];
      setBanner({
        type: outcome?.status === "FAIL" ? "err" : outcome?.status === "WARNING" ? "warn" : "ok",
        text: `${MODULE_META[mod]?.label ?? mod}: ${outcome?.status ?? "DONE"} — ${outcome?.summary ?? ""}`,
      });
    }
    setRunningModule(null);
    await load(target);
  };

  const handleGenerateReport = async () => {
    setBanner(null);
    const res = await generateReleaseReport();
    if (!res.success || !res.data) {
      setBanner({ type: "err", text: res.message || "Report generation failed." });
      return;
    }
    setReportModal({ filename: res.data.filename, markdown: res.data.markdown });
  };

  const handleConnectGoogle = async () => {
    const res = await startGoogleOAuth();
    if (!res.success || !res.authUrl) {
      setBanner({ type: "err", text: res.message || "Google OAuth unavailable." });
      return;
    }
    window.location.href = res.authUrl;
  };

  const handleDisconnectGoogle = async () => {
    const res = await disconnectGoogleOAuth();
    if (!res.success) {
      setBanner({ type: "err", text: res.message || "Disconnect failed." });
    } else {
      setBanner({ type: "ok", text: "Google OAuth token removed and revoked." });
      await load(target);
    }
  };

  const openClientEditor = (cl: ClientClearance) => {
    setEditingClient(cl);
    setClStatus(cl.status);
    setClConfirmedBy(cl.confirmedBy || "");
    setClEvidenceRef(cl.evidenceRef || "");
    setClNote(cl.note || "");
  };

  const saveClientClearance = async () => {
    if (!editingClient) return;
    setSavingClient(true);
    const res = await updateClientClearance(editingClient.clientId, {
      status: clStatus,
      confirmedBy: clConfirmedBy,
      evidenceRef: clEvidenceRef,
      note: clNote,
    });
    setSavingClient(false);
    if (!res.success) {
      setBanner({ type: "err", text: res.message || "Failed to save clearance." });
      return;
    }
    setEditingClient(null);
    setBanner({ type: "ok", text: `Updated clearance for ${editingClient.clientName} -> ${clStatus.toUpperCase()}.` });
    await load(target);
  };

  const handleApprove = async () => {
    setSubmittingApproval(true);
    setBanner(null);
    const res = await submitReleaseApproval({
      commitSha: confirmSha.trim(),
      backupReference: backupRef.trim(),
      acknowledgedWarnings: cbWarnings ? statusData?.warnings || [] : [],
      manualConfirmations: {
        reviewedEvidence: cbReviewed,
        confirmedBackup: cbBackup,
        authorizeProductionDeploy: cbAuthorize,
      },
      notes: approvalNotes.trim(),
    });
    setSubmittingApproval(false);
    if (!res.success) {
      setBanner({
        type: "err",
        text: res.blockers?.length
          ? `${res.message}: ${res.blockers.join(" | ")}`
          : res.message || "Approval rejected.",
      });
      return;
    }
    setBanner({ type: "ok", text: "Immutable production release approval recorded in ledger." });
    setConfirmSha("");
    setBackupRef("");
    setApprovalNotes("");
    setCbReviewed(false);
    setCbBackup(false);
    setCbAuthorize(false);
    setCbWarnings(false);
    await load(target);
  };

  const downloadMarkdown = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminGuard allowedRoles={["SuperAdmin"]}>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex">
        <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
          <AdminHeader
            title="Founder Release Control"
            subtitle="Automated Stage 8 pre-release verification, evidence vault & approval gate"
            onMenuClick={() => setSidebarOpen(true)}
          />

          <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
            {banner && (
              <div
                role="alert"
                className={`rounded-xl border px-4 py-3 text-sm flex items-start justify-between gap-3 ${
                  banner.type === "ok"
                    ? "bg-emerald-950/60 border-emerald-700 text-emerald-200"
                    : banner.type === "warn"
                      ? "bg-amber-950/60 border-amber-700 text-amber-200"
                      : "bg-rose-950/60 border-rose-700 text-rose-200"
                }`}
              >
                <span>{banner.text}</span>
                <button
                  onClick={() => setBanner(null)}
                  className="opacity-70 hover:opacity-100 cursor-pointer"
                  aria-label="Dismiss alert"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {loadError && (
              <div className="rounded-2xl bg-rose-950/50 border border-rose-800 p-5 text-sm text-rose-200 space-y-2">
                <div className="font-bold flex items-center gap-2">
                  <Lock size={16} /> Access or Session Verification Required
                </div>
                <p className="text-rose-300/90">{loadError}</p>
                <p className="text-xs text-rose-300/70">
                  Note: Release Control enforces a fresh SuperAdmin session (&le;12h old). Sign out and log back in if your session token is older.
                </p>
              </div>
            )}

            {/* Top Action Bar */}
            <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Read-Only Verification Mode by Default
                  </div>
                  <div className="text-xs text-slate-400">
                    Current HEAD SHA:{" "}
                    <code className="text-white font-mono bg-slate-800 px-1.5 py-0.5 rounded">
                      {statusData?.headSha ? statusData.headSha.slice(0, 12) : "—"}
                    </code>{" "}
                    &middot; Candidate target:{" "}
                    <strong className="text-slate-200">{statusData?.candidateTarget ?? "—"}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => load(target)}
                    disabled={loading || runningModule !== null}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
                  </button>
                  <button
                    onClick={handleGenerateReport}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
                  >
                    <FileText size={14} /> Generate Release Report
                  </button>
                  <button
                    onClick={handleRunAll}
                    disabled={runningModule !== null || statusData?.activeRun}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
                  >
                    {runningModule === "ALL" ? (
                      <RefreshCw size={14} className="animate-spin" />
                    ) : (
                      <Play size={14} />
                    )}
                    Run All Checks
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-slate-800">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                    Target Host
                  </label>
                  <select
                    value={target}
                    onChange={(e) => {
                      const next = e.target.value as TargetKey;
                      setTarget(next);
                      load(next);
                    }}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
                  >
                    <option value="local">Local Preview (localhost:3001)</option>
                    <option value="staging" disabled={!statusData?.targets?.staging}>
                      Staging {!statusData?.targets?.staging ? "(not configured)" : ""}
                    </option>
                    <option value="production">Production (hiverift.com)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                    Expected Branch
                  </label>
                  <input
                    value={expectedBranch}
                    onChange={(e) => setExpectedBranch(e.target.value)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                    Expected Commit SHA
                  </label>
                  <input
                    value={expectedSha}
                    onChange={(e) => setExpectedSha(e.target.value)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                    Expected Sitemap Count
                  </label>
                  <input
                    type="number"
                    value={expectedSitemapCount}
                    onChange={(e) => setExpectedSitemapCount(Number(e.target.value))}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
                <div className="flex items-end pb-1.5">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowWrites}
                      onChange={(e) => setAllowWrites(e.target.checked)}
                      className="rounded border-slate-600 accent-amber-500"
                    />
                    <span>Allow QA record creation</span>
                  </label>
                </div>
              </div>
            </section>

            {/* Google Account Connection Strip */}
            <section className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <KeyRound size={14} className="text-emerald-400" />
                  Google Search Console &amp; GA4 Connection
                </div>
                {statusData?.google?.connected ? (
                  <p className="text-xs text-emerald-300">
                    Connected as <strong>{statusData.google.googleEmail || "Google account"}</strong> (read-only scopes) &middot; GSC:{" "}
                    <code className="text-slate-200">{statusData.google.gscSiteUrl || "unset"}</code> &middot; GA4:{" "}
                    <code className="text-slate-200">{statusData.google.ga4PropertyId || "unset"}</code>
                  </p>
                ) : statusData?.google?.configured ? (
                  <p className="text-xs text-amber-300">OAuth configured — click Connect to authorize read-only GSC &amp; GA4 access.</p>
                ) : (
                  <p className="text-xs text-slate-400">
                    Not configured yet. Missing server env:{" "}
                    <code className="text-amber-300">{statusData?.google?.missingEnv?.join(", ") || "—"}</code>
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {statusData?.google?.connected ? (
                  <button
                    onClick={handleDisconnectGoogle}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 border border-rose-800 text-xs font-bold text-rose-200 cursor-pointer"
                  >
                    <Unplug size={13} /> Disconnect
                  </button>
                ) : (
                  <button
                    onClick={handleConnectGoogle}
                    disabled={!statusData?.google?.configured}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white cursor-pointer disabled:opacity-40"
                  >
                    <Link2 size={13} /> Connect Google Account
                  </button>
                )}
              </div>
            </section>

            {/* 9 Automated Verification Cards */}
            <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {(statusData?.moduleOrder || Object.keys(MODULE_META)).map((mod) => {
                const meta = MODULE_META[mod] || { label: mod, desc: "", icon: Server };
                const Icon = meta.icon;
                const rec = statusData?.checks?.[mod] ?? null;
                const required = statusData?.requiredForApproval?.includes(mod);
                const isRunning = runningModule === mod || runningModule === "ALL";
                return (
                  <article
                    key={mod}
                    className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
                            <Icon size={17} />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-white truncate">{meta.label}</h3>
                            <span className="text-[10px] uppercase tracking-wider text-slate-500">
                              {required ? "Required Gate" : "Advisory"}
                              {statusData?.moduleScope?.[mod] ? ` · ${statusData.moduleScope[mod]}` : ""}
                            </span>
                          </div>
                        </div>
                        <StatusBadge status={rec?.status || "NOT_RUN"} />
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {rec?.summary || meta.desc}
                      </p>

                      {rec && (
                        <div className="text-[11px] font-mono text-slate-500 flex flex-wrap gap-x-3 gap-y-1">
                          <span>target: {rec.target}</span>
                          {rec.commitSha && <span>sha: {rec.commitSha.slice(0, 7)}</span>}
                          <span>{new Date(rec.finishedAt).toLocaleString()}</span>
                        </div>
                      )}

                      {rec?.files && rec.files.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {rec.files.map((f) => (
                            <button
                              key={f}
                              onClick={() =>
                                downloadEvidenceFile(f).catch((e) =>
                                  setBanner({ type: "err", text: String(e?.message || e) }),
                                )
                              }
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-mono text-emerald-300 cursor-pointer"
                            >
                              <FileDown size={11} />
                              {f.split("/").pop()}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                      <button
                        onClick={() => handleRunOne(mod)}
                        disabled={runningModule !== null}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
                      >
                        {isRunning ? <RefreshCw size={12} className="animate-spin" /> : <Play size={12} />}
                        Run Check
                      </button>
                      {rec && (
                        <button
                          onClick={() => setLogModal(rec)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
                        >
                          <Terminal size={12} /> Logs
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </section>

            {/* 7 External Client Story Publication Clearances */}
            <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-white">
                  Client Story Publication Clearances (7 External Clients)
                </h2>
                <p className="text-xs text-slate-400">
                  HiveRift SalesOS Command and HiveRift Desk are owned products and tracked separately.
                  Every external client must be explicitly marked Approved (with confirmedBy) or Withheld before release approval.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-[11px] uppercase text-slate-400">
                      <th className="py-2 pr-4">Client</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2 pr-4">Confirmed By</th>
                      <th className="py-2 pr-4">Pending Claims</th>
                      <th className="py-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {(statusData?.clearances || []).map((cl) => (
                      <tr key={cl.clientId}>
                        <td className="py-3 pr-4 font-semibold text-white">{cl.clientName}</td>
                        <td className="py-3 pr-4">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              cl.status === "approved"
                                ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                                : cl.status === "withheld"
                                  ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                                  : "bg-slate-800 text-slate-300 border border-slate-700"
                            }`}
                          >
                            {cl.status}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-slate-300">{cl.confirmedBy || "—"}</td>
                        <td className="py-3 pr-4 text-slate-400">{cl.pendingClaims?.join("; ") || "—"}</td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => openClientEditor(cl)}
                            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white cursor-pointer"
                          >
                            Update
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Hard Founder Production Approval Gate */}
            <section className="rounded-2xl bg-slate-900 border border-emerald-900/60 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Lock size={16} className="text-emerald-400" />
                    Founder Production Approval Gate
                  </h2>
                  <p className="text-xs text-slate-400">
                    Automation never deploys or approves on its own. All required checks, clearances, backup reference &amp; exact Commit SHA confirmation are mandatory.
                  </p>
                </div>
                {statusData?.latestApproval && (
                  <div className="text-xs bg-emerald-950/60 border border-emerald-700 text-emerald-200 px-3 py-1.5 rounded-xl font-mono">
                    Last approval: {statusData.latestApproval.commitSha.slice(0, 7)} by{" "}
                    {statusData.latestApproval.approvedByEmail}
                  </div>
                )}
              </div>

              {statusData?.blockers && statusData.blockers.length > 0 && (
                <div className="rounded-xl bg-rose-950/40 border border-rose-800/80 p-4 space-y-1">
                  <div className="text-xs font-bold uppercase text-rose-300">
                    Current Approval Blockers ({statusData.blockers.length})
                  </div>
                  <ul className="list-disc pl-5 text-xs text-rose-200/90 space-y-1">
                    {statusData.blockers.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Confirm Release Commit SHA *
                  </label>
                  <input
                    value={confirmSha}
                    onChange={(e) => setConfirmSha(e.target.value)}
                    placeholder={statusData?.headSha?.slice(0, 7) || "e.g. 56e917b"}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Production Backup Reference *
                  </label>
                  <input
                    value={backupRef}
                    onChange={(e) => setBackupRef(e.target.value)}
                    placeholder="e.g. atlas-snapshot-2026-12-20"
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                  Release Notes (Optional)
                </label>
                <textarea
                  value={approvalNotes}
                  onChange={(e) => setApprovalNotes(e.target.value)}
                  rows={2}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={cbReviewed} onChange={(e) => setCbReviewed(e.target.checked)} />
                  I have personally reviewed all verification evidence and logs.
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={cbBackup} onChange={(e) => setCbBackup(e.target.checked)} />
                  I confirm a verified production database &amp; codebase backup exists.
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={cbAuthorize} onChange={(e) => setCbAuthorize(e.target.checked)} />
                  I explicitly authorize production deployment for this exact commit SHA.
                </label>
                {statusData?.warnings && statusData.warnings.length > 0 && (
                  <label className="flex items-center gap-2 cursor-pointer text-amber-300">
                    <input type="checkbox" checked={cbWarnings} onChange={(e) => setCbWarnings(e.target.checked)} />
                    I acknowledge {statusData.warnings.length} active warning(s).
                  </label>
                )}
              </div>

              <button
                onClick={handleApprove}
                disabled={submittingApproval || (statusData?.blockers?.length ?? 0) > 0}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ShieldCheck size={15} />
                {submittingApproval ? "Recording Approval..." : "Approve Production Deployment"}
              </button>
            </section>

            {/* Recent Audit Logs */}
            <section className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
              <h2 className="text-sm font-bold text-white">Recent Immutable Audit Log</h2>
              <div className="max-h-60 overflow-y-auto divide-y divide-slate-800 text-xs font-mono">
                {(statusData?.recentAudits || []).length === 0 ? (
                  <div className="text-slate-500 py-2">No audit events recorded yet.</div>
                ) : (
                  statusData!.recentAudits.map((a) => (
                    <div key={a._id} className="py-2 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className={a.allowed ? "text-emerald-400" : "text-rose-400"}>
                          {a.allowed ? "ALLOW" : "DENY"}
                        </span>{" "}
                        <span className="text-white">{a.action}</span>{" "}
                        <span className="text-slate-400">{a.resource}</span>
                      </div>
                      <div className="text-slate-500">
                        {a.actorEmail || "system"} &middot; {new Date(a.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </main>
        </div>

        {/* Logs & Details Drawer Modal */}
        {logModal && (
          <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-white text-sm">
                    {MODULE_META[logModal.module]?.label ?? logModal.module} — Logs &amp; Details
                  </h3>
                  <StatusBadge status={logModal.status} />
                </div>
                <button onClick={() => setLogModal(null)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X size={18} />
                </button>
              </div>
              <div className="p-4 overflow-y-auto space-y-4 text-xs">
                {logModal.manualFollowUps?.length > 0 && (
                  <div className="rounded-xl bg-blue-950/40 border border-blue-800 p-3 text-blue-200 space-y-1">
                    <div className="font-bold">Manual Follow-Ups</div>
                    <ul className="list-disc pl-5 space-y-1">
                      {logModal.manualFollowUps.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <div className="font-bold text-slate-300 mb-1">Execution Logs</div>
                  <pre className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[11px] text-slate-300 overflow-x-auto whitespace-pre-wrap">
                    {(logModal.logs || []).join("\n") || "No logs."}
                  </pre>
                </div>
                <div>
                  <div className="font-bold text-slate-300 mb-1">Structured Evidence (Redacted)</div>
                  <pre className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[11px] text-emerald-200/90 overflow-x-auto whitespace-pre-wrap">
                    {JSON.stringify(logModal.details, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Report Preview Modal */}
        {reportModal && (
          <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <h3 className="font-bold text-white text-sm">{reportModal.filename}</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => downloadMarkdown(reportModal.filename, reportModal.markdown)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer"
                  >
                    <FileDown size={13} /> Download Markdown
                  </button>
                  <button onClick={() => setReportModal(null)} className="text-slate-400 hover:text-white cursor-pointer">
                    <X size={18} />
                  </button>
                </div>
              </div>
              <pre className="p-4 overflow-y-auto font-mono text-[11px] text-slate-200 whitespace-pre-wrap">
                {reportModal.markdown}
              </pre>
            </div>
          </div>
        )}

        {/* Client Clearance Modal */}
        {editingClient && (
          <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-sm">
                  Clearance: {editingClient.clientName}
                </h3>
                <button onClick={() => setEditingClient(null)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Status</label>
                  <select
                    value={clStatus}
                    onChange={(e) => setClStatus(e.target.value as any)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="withheld">Withheld</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">
                    Confirmed By (required for Approved)
                  </label>
                  <input
                    value={clConfirmedBy}
                    onChange={(e) => setClConfirmedBy(e.target.value)}
                    placeholder="e.g. Client Director via WhatsApp/email"
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Evidence Reference</label>
                  <input
                    value={clEvidenceRef}
                    onChange={(e) => setClEvidenceRef(e.target.value)}
                    placeholder="Email subject / ticket / doc link"
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Notes</label>
                  <textarea
                    value={clNote}
                    onChange={(e) => setClNote(e.target.value)}
                    rows={3}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setEditingClient(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={saveClientClearance}
                  disabled={savingClient}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
                >
                  {savingClient ? "Saving..." : "Save Clearance"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
