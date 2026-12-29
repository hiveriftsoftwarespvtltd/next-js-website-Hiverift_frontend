"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AdminGuard } from "../components/AdminGuard";
import { AdminSidebar } from "../components/AdminSidebar";
import { AdminHeader } from "../components/AdminHeader";
import { getAdminUser, normalizeRole } from "@/app/config/auth";
import {
  deleteMarketBenchmarkApi,
  formatMoney,
  getAdminPricingAnalyticsApi,
  getAdminPricingOverviewApi,
  togglePricingServiceApi,
  upsertHiveRiftRuleApi,
  upsertMarketBenchmarkApi,
  upsertPricingMarketApi,
} from "@/app/actions/pricingCalculatorActions";
import {
  BarChart3,
  Calculator,
  Database,
  Globe,
  Layers,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sliders,
  Trash2,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type TabId = "analytics" | "submissions" | "benchmarks" | "hiverift" | "markets";

export default function AdminPricingCalculatorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("analytics");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const [overview, setOverview] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [analyticsDays, setAnalyticsDays] = useState(30);
  const [searchLead, setSearchLead] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);

  // Edit forms
  const [benchmarkForm, setBenchmarkForm] = useState<any>({
    serviceSlug: "web-development",
    marketCode: "GLOBAL",
    oneTimeLowUsd: 4500,
    oneTimeMidUsd: 8500,
    oneTimeHighUsd: 15000,
    recurringMonthlyLowUsd: 250,
    recurringMonthlyMidUsd: 450,
    recurringMonthlyHighUsd: 900,
    sourceName: "",
    sourceUrl: "",
    sourceType: "industry_report",
    effectiveDate: new Date().toISOString().slice(0, 10),
    geographicScope: "",
    confidenceLevel: "high",
    methodologyNotes: "",
    isActive: true,
  });

  const [ruleForm, setRuleForm] = useState<any>({
    serviceSlug: "web-development",
    marketCode: "GLOBAL",
    oneTimeBaseUsd: 5200,
    oneTimeMinUsd: 1800,
    oneTimeMaxUsd: 35000,
    recurringMonthlyBaseUsd: 280,
    recurringMonthlyMinUsd: 99,
    recurringMonthlyMaxUsd: 2500,
    twoServiceDiscountPercent: 5,
    threePlusServiceDiscountPercent: 10,
    estimatedWeeksMin: 3,
    estimatedWeeksMax: 6,
    isActive: true,
  });

  const [marketForm, setMarketForm] = useState<any>({
    code: "IN",
    name: "India",
    currencyCode: "INR",
    currencySymbol: "₹",
    locale: "en-IN",
    dialCode: "+91",
    exchangeRateFromUsd: 84.5,
    marketMultiplier: 0.42,
    hiveriftMultiplier: 0.36,
    taxLabel: "GST",
    taxRatePercent: 18,
    isActive: true,
    sortOrder: 1,
  });

  const currentUser = getAdminUser();
  const role = normalizeRole(currentUser?.role);
  const canEditPricing = role === "SuperAdmin" || role === "Admin";

  const showToast = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    const [ov, an] = await Promise.all([
      getAdminPricingOverviewApi(),
      getAdminPricingAnalyticsApi(analyticsDays),
    ]);
    if (ov.success) setOverview(ov.data);
    if (an.success) setAnalytics(an.data);
    setLoading(false);
  }, [analyticsDays]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveBenchmark = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await upsertMarketBenchmarkApi({
      ...benchmarkForm,
      oneTimeLowUsd: Number(benchmarkForm.oneTimeLowUsd),
      oneTimeMidUsd: Number(benchmarkForm.oneTimeMidUsd),
      oneTimeHighUsd: Number(benchmarkForm.oneTimeHighUsd),
      recurringMonthlyLowUsd: Number(benchmarkForm.recurringMonthlyLowUsd),
      recurringMonthlyMidUsd: Number(benchmarkForm.recurringMonthlyMidUsd),
      recurringMonthlyHighUsd: Number(benchmarkForm.recurringMonthlyHighUsd),
    });
    setSaving(false);
    if (res.success) {
      showToast("ok", res.message || "Market benchmark saved.");
      loadAll();
    } else {
      showToast("err", res.message || "Failed to save benchmark.");
    }
  };

  const handleDeleteBenchmark = async (id: string) => {
    if (!confirm("Delete this market benchmark record?")) return;
    const res = await deleteMarketBenchmarkApi(id);
    if (res.success) {
      showToast("ok", "Benchmark deleted.");
      loadAll();
    } else {
      showToast("err", res.message || "Delete failed.");
    }
  };

  const handleSaveRule = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await upsertHiveRiftRuleApi({
      ...ruleForm,
      oneTimeBaseUsd: Number(ruleForm.oneTimeBaseUsd),
      oneTimeMinUsd: Number(ruleForm.oneTimeMinUsd),
      oneTimeMaxUsd: Number(ruleForm.oneTimeMaxUsd),
      recurringMonthlyBaseUsd: Number(ruleForm.recurringMonthlyBaseUsd),
      recurringMonthlyMinUsd: Number(ruleForm.recurringMonthlyMinUsd),
      recurringMonthlyMaxUsd: Number(ruleForm.recurringMonthlyMaxUsd),
      twoServiceDiscountPercent: Number(ruleForm.twoServiceDiscountPercent),
      threePlusServiceDiscountPercent: Number(
        ruleForm.threePlusServiceDiscountPercent
      ),
      estimatedWeeksMin: Number(ruleForm.estimatedWeeksMin),
      estimatedWeeksMax: Number(ruleForm.estimatedWeeksMax),
    });
    setSaving(false);
    if (res.success) {
      showToast("ok", res.message || "HiveRift pricing rule saved.");
      loadAll();
    } else {
      showToast("err", res.message || "Failed to save pricing rule.");
    }
  };

  const handleSaveMarket = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await upsertPricingMarketApi({
      ...marketForm,
      exchangeRateFromUsd: Number(marketForm.exchangeRateFromUsd),
      marketMultiplier: Number(marketForm.marketMultiplier),
      hiveriftMultiplier: Number(marketForm.hiveriftMultiplier),
      taxRatePercent: Number(marketForm.taxRatePercent),
      sortOrder: Number(marketForm.sortOrder || 0),
    });
    setSaving(false);
    if (res.success) {
      showToast("ok", res.message || "Market saved.");
      loadAll();
    } else {
      showToast("err", res.message || "Failed to save market.");
    }
  };

  const handleToggleService = async (slug: string, current: boolean) => {
    const res = await togglePricingServiceApi(slug, !current);
    if (res.success) {
      showToast("ok", `Service ${slug} updated.`);
      loadAll();
    } else {
      showToast("err", res.message || "Failed to update service.");
    }
  };

  const filteredSubmissions = (overview?.submissions || []).filter((s: any) => {
    if (!searchLead.trim()) return true;
    const q = searchLead.toLowerCase();
    return (
      String(s.name || "").toLowerCase().includes(q) ||
      String(s.businessEmail || "").toLowerCase().includes(q) ||
      String(s.businessName || "").toLowerCase().includes(q) ||
      String(s.marketCode || "").toLowerCase().includes(q) ||
      String(s.industry || "").toLowerCase().includes(q)
    );
  });

  const tabs: { id: TabId; label: string; icon: any }[] = [
    { id: "analytics", label: "Analytics & Funnel", icon: BarChart3 },
    { id: "submissions", label: "Submissions & Leads", icon: Users },
    { id: "benchmarks", label: "Market Benchmarks", icon: Database },
    { id: "hiverift", label: "HiveRift Pricing", icon: Sliders },
    { id: "markets", label: "Markets & Services", icon: Globe },
  ];

  return (
    <AdminGuard
      allowedRoles={["SuperAdmin", "Admin", "Sales"]}
      permission="pricing-calculator"
    >
      <div className="min-h-screen bg-slate-950 text-slate-100 flex">
        <AdminSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
          <AdminHeader
            title="Market Pricing Calculator & Analytics"
            subtitle="Manage researched market benchmarks, HiveRift pricing rules, currencies & conversion funnel"
            onOpenSidebar={() => setSidebarOpen(true)}
          />

          <main className="p-4 sm:p-6 space-y-6">
            {toast && (
              <div
                className={`px-4 py-3 rounded-xl text-xs font-bold border ${
                  toast.type === "ok"
                    ? "bg-emerald-950/70 border-emerald-700 text-emerald-300"
                    : "bg-rose-950/70 border-rose-700 text-rose-300"
                }`}
              >
                {toast.msg}
              </div>
            )}

            {/* Tabs Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {tabs.map((t) => {
                  const Icon = t.icon;
                  const active = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/40"
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      }`}
                    >
                      <Icon size={15} />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={loadAll}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                Refresh
              </button>
            </div>

            {loading ? (
              <div className="py-20 text-center text-slate-400 text-sm">
                Loading pricing engine data...
              </div>
            ) : (
              <>
                {/* ==================== TAB 1: ANALYTICS ==================== */}
                {activeTab === "analytics" && analytics && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-extrabold text-white">
                        Conversion Funnel &amp; Demand Intelligence
                      </h2>
                      <select
                        value={analyticsDays}
                        onChange={(e) => setAnalyticsDays(Number(e.target.value))}
                        className="bg-slate-900 border border-slate-700 text-xs font-bold text-white rounded-xl px-3 py-2"
                      >
                        <option value={7}>Last 7 Days</option>
                        <option value={30}>Last 30 Days</option>
                        <option value={90}>Last 90 Days</option>
                        <option value={365}>Last 365 Days</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                      {[
                        {
                          label: "Sessions",
                          val: analytics.kpis.calculatorSessions,
                        },
                        {
                          label: "Total Leads",
                          val: analytics.kpis.totalSubmissions,
                        },
                        {
                          label: "Unique Leads",
                          val: analytics.kpis.uniqueLeads,
                        },
                        {
                          label: "Duplicates",
                          val: analytics.kpis.duplicateLeads,
                        },
                        {
                          label: "Conv. Rate",
                          val: `${analytics.kpis.conversionRatePercent}%`,
                        },
                        {
                          label: "CTA Clicks",
                          val: analytics.kpis.consultationCtaClicks,
                        },
                      ].map((k) => (
                        <div
                          key={k.label}
                          className="bg-slate-900 border border-slate-800 rounded-2xl p-4"
                        >
                          <div className="text-[11px] font-bold text-slate-400 uppercase">
                            {k.label}
                          </div>
                          <div className="text-2xl font-black text-emerald-400 mt-1">
                            {k.val}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                        <h3 className="text-sm font-extrabold text-white mb-4">
                          Calculator Step Funnel
                        </h3>
                        <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analytics.funnel}>
                              <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="#1e293b"
                              />
                              <XAxis
                                dataKey="stage"
                                tick={{ fill: "#94a3b8", fontSize: 11 }}
                              />
                              <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "#0f172a",
                                  border: "1px solid #334155",
                                }}
                              />
                              <Bar
                                dataKey="count"
                                fill="#10b981"
                                radius={[6, 6, 0, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                        <h3 className="text-sm font-extrabold text-white mb-4">
                          Top Requested Services
                        </h3>
                        <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={analytics.byService}
                              layout="vertical"
                            >
                              <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="#1e293b"
                              />
                              <XAxis
                                type="number"
                                tick={{ fill: "#94a3b8", fontSize: 11 }}
                              />
                              <YAxis
                                dataKey="serviceSlug"
                                type="category"
                                width={130}
                                tick={{ fill: "#94a3b8", fontSize: 11 }}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "#0f172a",
                                  border: "1px solid #334155",
                                }}
                              />
                              <Bar
                                dataKey="count"
                                fill="#0ea5e9"
                                radius={[0, 6, 6, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================== TAB 2: SUBMISSIONS ==================== */}
                {activeTab === "submissions" && (
                  <div className="space-y-4">
                    <div className="relative max-w-md">
                      <Search
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        value={searchLead}
                        onChange={(e) => setSearchLead(e.target.value)}
                        placeholder="Search leads by name, email, business, market..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-800/70 text-slate-400 uppercase text-[10px]">
                          <tr>
                            <th className="p-3">Lead / Business</th>
                            <th className="p-3">Market</th>
                            <th className="p-3">Services</th>
                            <th className="p-3">HiveRift Year-1</th>
                            <th className="p-3">CRM Sync</th>
                            <th className="p-3">Date</th>
                            <th className="p-3">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {filteredSubmissions.map((sub: any) => {
                            const cur =
                              sub.calculation?.market?.currencyCode || "USD";
                            const loc =
                              sub.calculation?.market?.locale || "en-US";
                            return (
                              <tr
                                key={sub._id}
                                className="hover:bg-slate-800/40"
                              >
                                <td className="p-3">
                                  <div className="font-bold text-white flex items-center gap-2">
                                    <span>{sub.name}</span>
                                    {sub.isDuplicate && (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800 text-[9px]">
                                        DUP
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-slate-400">
                                    {sub.businessName} • {sub.businessEmail}
                                  </div>
                                </td>
                                <td className="p-3 font-mono text-emerald-400">
                                  {sub.marketCode}
                                </td>
                                <td className="p-3 text-slate-300">
                                  {(sub.selectedServices || []).join(", ")}
                                </td>
                                <td className="p-3 font-bold text-emerald-400">
                                  {formatMoney(
                                    sub.calculation?.hiveriftTotals
                                      ?.yearOneTotalWithTax || 0,
                                    cur,
                                    loc
                                  )}
                                </td>
                                <td className="p-3">
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px]">
                                    {sub.crmSyncStatus}
                                  </span>
                                </td>
                                <td className="p-3 text-slate-400">
                                  {sub.createdAt
                                    ? new Date(sub.createdAt)
                                        .toISOString()
                                        .slice(0, 10)
                                    : "-"}
                                </td>
                                <td className="p-3">
                                  <button
                                    onClick={() => setSelectedSubmission(sub)}
                                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-emerald-600 text-white text-[11px] font-bold cursor-pointer"
                                  >
                                    Inspect
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredSubmissions.length === 0 && (
                            <tr>
                              <td
                                colSpan={7}
                                className="p-8 text-center text-slate-500"
                              >
                                No pricing calculator submissions found yet.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {selectedSubmission && (
                      <div className="bg-slate-900 border border-emerald-700/50 rounded-2xl p-5 space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-extrabold text-emerald-400">
                            Submission Snapshot — {selectedSubmission.businessName}
                          </h3>
                          <button
                            onClick={() => setSelectedSubmission(null)}
                            className="text-xs text-slate-400 hover:text-white cursor-pointer"
                          >
                            Close
                          </button>
                        </div>
                        <pre className="text-[11px] bg-slate-950 p-4 rounded-xl overflow-auto max-h-80 text-slate-300">
                          {JSON.stringify(selectedSubmission, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== TAB 3: MARKET BENCHMARKS ==================== */}
                {activeTab === "benchmarks" && (
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-800/70 text-slate-400 uppercase text-[10px]">
                          <tr>
                            <th className="p-3">Service / Market</th>
                            <th className="p-3">One-Time (USD L/M/H)</th>
                            <th className="p-3">Monthly (USD L/M/H)</th>
                            <th className="p-3">Source &amp; Effective Date</th>
                            <th className="p-3">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {(overview?.benchmarks || []).map((b: any) => (
                            <tr key={b._id} className="hover:bg-slate-800/40">
                              <td className="p-3">
                                <div className="font-bold text-white">
                                  {b.serviceSlug}
                                </div>
                                <span className="text-[10px] font-mono text-emerald-400">
                                  {b.marketCode} • {b.confidenceLevel}
                                </span>
                              </td>
                              <td className="p-3 font-mono text-slate-300">
                                ${b.oneTimeLowUsd} / ${b.oneTimeMidUsd} / $
                                {b.oneTimeHighUsd}
                              </td>
                              <td className="p-3 font-mono text-slate-300">
                                ${b.recurringMonthlyLowUsd} / $
                                {b.recurringMonthlyMidUsd} / $
                                {b.recurringMonthlyHighUsd}
                              </td>
                              <td className="p-3 text-slate-300">
                                <div className="font-semibold">
                                  {b.sourceName}
                                </div>
                                <div className="text-[10px] text-slate-400">
                                  Effective:{" "}
                                  {b.effectiveDate
                                    ? new Date(b.effectiveDate)
                                        .toISOString()
                                        .slice(0, 10)
                                    : "-"}
                                </div>
                              </td>
                              <td className="p-3 flex items-center gap-2">
                                {canEditPricing && (
                                  <>
                                    <button
                                      onClick={() =>
                                        setBenchmarkForm({
                                          ...b,
                                          effectiveDate: b.effectiveDate
                                            ? new Date(b.effectiveDate)
                                                .toISOString()
                                                .slice(0, 10)
                                            : new Date()
                                                .toISOString()
                                                .slice(0, 10),
                                        })
                                      }
                                      className="px-2 py-1 rounded bg-slate-800 hover:bg-emerald-600 text-white text-[11px] font-bold cursor-pointer"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => handleDeleteBenchmark(b._id)}
                                      className="p-1.5 rounded bg-rose-950/60 hover:bg-rose-700 text-rose-300 cursor-pointer"
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  </>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {canEditPricing && (
                      <form
                        onSubmit={handleSaveBenchmark}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3"
                      >
                        <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                          <Plus size={15} className="text-emerald-400" />
                          Upsert Market Benchmark
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            required
                            placeholder="serviceSlug"
                            value={benchmarkForm.serviceSlug}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                serviceSlug: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            required
                            placeholder="GLOBAL / IN / US"
                            value={benchmarkForm.marketCode}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                marketCode: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="number"
                            required
                            placeholder="1-Time Low"
                            value={benchmarkForm.oneTimeLowUsd}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                oneTimeLowUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="1-Time Mid"
                            value={benchmarkForm.oneTimeMidUsd}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                oneTimeMidUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="1-Time High"
                            value={benchmarkForm.oneTimeHighUsd}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                oneTimeHighUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="number"
                            required
                            placeholder="Mo Low"
                            value={benchmarkForm.recurringMonthlyLowUsd}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                recurringMonthlyLowUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="Mo Mid"
                            value={benchmarkForm.recurringMonthlyMidUsd}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                recurringMonthlyMidUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="Mo High"
                            value={benchmarkForm.recurringMonthlyHighUsd}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                recurringMonthlyHighUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                        </div>
                        <input
                          required
                          placeholder="Source Reference Name (Required)"
                          value={benchmarkForm.sourceName}
                          onChange={(e) =>
                            setBenchmarkForm({
                              ...benchmarkForm,
                              sourceName: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                        />
                        <input
                          placeholder="Source URL (Optional)"
                          value={benchmarkForm.sourceUrl}
                          onChange={(e) =>
                            setBenchmarkForm({
                              ...benchmarkForm,
                              sourceUrl: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="date"
                            required
                            value={benchmarkForm.effectiveDate}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                effectiveDate: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <select
                            value={benchmarkForm.confidenceLevel}
                            onChange={(e) =>
                              setBenchmarkForm({
                                ...benchmarkForm,
                                confidenceLevel: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          >
                            <option value="high">Confidence: High</option>
                            <option value="medium">Confidence: Medium</option>
                            <option value="low">Confidence: Low</option>
                          </select>
                        </div>
                        <input
                          required
                          placeholder="Geographic Scope (e.g., India Tier-1 Agencies)"
                          value={benchmarkForm.geographicScope}
                          onChange={(e) =>
                            setBenchmarkForm({
                              ...benchmarkForm,
                              geographicScope: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                        />
                        <textarea
                          required
                          rows={3}
                          placeholder="Methodology notes shown on customer reports..."
                          value={benchmarkForm.methodologyNotes}
                          onChange={(e) =>
                            setBenchmarkForm({
                              ...benchmarkForm,
                              methodologyNotes: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                        />
                        <button
                          type="submit"
                          disabled={saving}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                        >
                          <Save size={14} />
                          Save Market Benchmark
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* ==================== TAB 4: HIVERIFT PRICING ==================== */}
                {activeTab === "hiverift" && (
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-slate-800/70 text-slate-400 uppercase text-[10px]">
                          <tr>
                            <th className="p-3">Service / Market</th>
                            <th className="p-3">One-Time Base (USD)</th>
                            <th className="p-3">Monthly Base (USD)</th>
                            <th className="p-3">Bundle Discounts</th>
                            <th className="p-3">Timeline</th>
                            <th className="p-3">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {(overview?.hiveriftRules || []).map((r: any) => (
                            <tr key={r._id} className="hover:bg-slate-800/40">
                              <td className="p-3">
                                <div className="font-bold text-white">
                                  {r.serviceSlug}
                                </div>
                                <span className="text-[10px] font-mono text-emerald-400">
                                  {r.marketCode}
                                </span>
                              </td>
                              <td className="p-3 font-mono text-emerald-300">
                                ${r.oneTimeBaseUsd} (min ${r.oneTimeMinUsd})
                              </td>
                              <td className="p-3 font-mono text-emerald-300">
                                ${r.recurringMonthlyBaseUsd}/mo
                              </td>
                              <td className="p-3 text-slate-300">
                                2-svc: {r.twoServiceDiscountPercent}% / 3+:{" "}
                                {r.threePlusServiceDiscountPercent}%
                              </td>
                              <td className="p-3 text-slate-300">
                                {r.estimatedWeeksMin}–{r.estimatedWeeksMax}w
                              </td>
                              <td className="p-3">
                                {canEditPricing && (
                                  <button
                                    onClick={() => setRuleForm({ ...r })}
                                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-emerald-600 text-white text-[11px] font-bold cursor-pointer"
                                  >
                                    Edit
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {canEditPricing && (
                      <form
                        onSubmit={handleSaveRule}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3"
                      >
                        <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                          <Calculator size={15} className="text-emerald-400" />
                          Upsert HiveRift Pricing Rule
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            required
                            placeholder="serviceSlug"
                            value={ruleForm.serviceSlug}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                serviceSlug: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            required
                            placeholder="GLOBAL / IN"
                            value={ruleForm.marketCode}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                marketCode: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="number"
                            required
                            placeholder="1-Time Base"
                            value={ruleForm.oneTimeBaseUsd}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                oneTimeBaseUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="1-Time Min"
                            value={ruleForm.oneTimeMinUsd}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                oneTimeMinUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="1-Time Max"
                            value={ruleForm.oneTimeMaxUsd}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                oneTimeMaxUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="number"
                            required
                            placeholder="Mo Base"
                            value={ruleForm.recurringMonthlyBaseUsd}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                recurringMonthlyBaseUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="Mo Min"
                            value={ruleForm.recurringMonthlyMinUsd}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                recurringMonthlyMinUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="Mo Max"
                            value={ruleForm.recurringMonthlyMaxUsd}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                recurringMonthlyMaxUsd: e.target.value,
                              })
                            }
                            className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            required
                            placeholder="2-Service Disc %"
                            value={ruleForm.twoServiceDiscountPercent}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                twoServiceDiscountPercent: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                          <input
                            type="number"
                            required
                            placeholder="3+ Service Disc %"
                            value={ruleForm.threePlusServiceDiscountPercent}
                            onChange={(e) =>
                              setRuleForm({
                                ...ruleForm,
                                threePlusServiceDiscountPercent: e.target.value,
                              })
                            }
                            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={saving}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                        >
                          <Save size={14} />
                          Save HiveRift Rule
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* ==================== TAB 5: MARKETS & SERVICES ==================== */}
                {activeTab === "markets" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                      <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-slate-800/70 text-slate-400 uppercase text-[10px]">
                            <tr>
                              <th className="p-3">Market</th>
                              <th className="p-3">Currency / FX</th>
                              <th className="p-3">Geo Multipliers (Mkt / HR)</th>
                              <th className="p-3">Tax</th>
                              <th className="p-3">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {(overview?.markets || []).map((m: any) => (
                              <tr key={m._id} className="hover:bg-slate-800/40">
                                <td className="p-3 font-bold text-white">
                                  {m.name}{" "}
                                  <span className="font-mono text-emerald-400">
                                    ({m.code})
                                  </span>
                                </td>
                                <td className="p-3 font-mono text-slate-300">
                                  {m.currencyCode} ({m.exchangeRateFromUsd}/USD)
                                </td>
                                <td className="p-3 font-mono text-slate-300">
                                  {m.marketMultiplier}x / {m.hiveriftMultiplier}x
                                </td>
                                <td className="p-3 text-slate-300">
                                  {m.taxRatePercent}% {m.taxLabel}
                                </td>
                                <td className="p-3">
                                  {canEditPricing && (
                                    <button
                                      onClick={() => setMarketForm({ ...m })}
                                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-emerald-600 text-white text-[11px] font-bold cursor-pointer"
                                    >
                                      Edit
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {canEditPricing && (
                        <form
                          onSubmit={handleSaveMarket}
                          className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3"
                        >
                          <h3 className="text-sm font-extrabold text-white">
                            Upsert Market &amp; Tax Config
                          </h3>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              required
                              placeholder="Code (e.g., SG)"
                              value={marketForm.code}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  code: e.target.value,
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                            <input
                              required
                              placeholder="Name"
                              value={marketForm.name}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  name: e.target.value,
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <input
                              required
                              placeholder="Currency"
                              value={marketForm.currencyCode}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  currencyCode: e.target.value,
                                })
                              }
                              className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                            <input
                              required
                              placeholder="Symbol"
                              value={marketForm.currencySymbol}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  currencySymbol: e.target.value,
                                })
                              }
                              className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                            <input
                              type="number"
                              step="0.01"
                              required
                              placeholder="FX / USD"
                              value={marketForm.exchangeRateFromUsd}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  exchangeRateFromUsd: e.target.value,
                                })
                              }
                              className="px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="number"
                              step="0.01"
                              required
                              placeholder="Market Mult"
                              value={marketForm.marketMultiplier}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  marketMultiplier: e.target.value,
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                            <input
                              type="number"
                              step="0.01"
                              required
                              placeholder="HiveRift Mult"
                              value={marketForm.hiveriftMultiplier}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  hiveriftMultiplier: e.target.value,
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              required
                              placeholder="Tax Label"
                              value={marketForm.taxLabel}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  taxLabel: e.target.value,
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                            <input
                              type="number"
                              step="0.1"
                              required
                              placeholder="Tax %"
                              value={marketForm.taxRatePercent}
                              onChange={(e) =>
                                setMarketForm({
                                  ...marketForm,
                                  taxRatePercent: e.target.value,
                                })
                              }
                              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs"
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={saving}
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                          >
                            <Save size={14} />
                            Save Market
                          </button>
                        </form>
                      )}
                    </div>

                    {/* Services Toggle List */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                      <h3 className="text-sm font-extrabold text-white mb-4 flex items-center gap-2">
                        <Layers size={15} className="text-emerald-400" />
                        Configured Services
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        {(overview?.services || []).map((svc: any) => (
                          <div
                            key={svc._id}
                            className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2"
                          >
                            <div>
                              <div className="text-xs font-bold text-white">
                                {svc.name}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {svc.billingModel} • {(svc.questions || []).length}{" "}
                                questions
                              </div>
                            </div>
                            {canEditPricing && (
                              <button
                                onClick={() =>
                                  handleToggleService(svc.slug, svc.isActive)
                                }
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                                  svc.isActive
                                    ? "bg-emerald-950 text-emerald-400 border border-emerald-700"
                                    : "bg-slate-800 text-slate-400"
                                }`}
                              >
                                {svc.isActive ? "Active" : "Paused"}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
