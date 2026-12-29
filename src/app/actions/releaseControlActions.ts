import { apiClient, API_BASE_URL } from "@/app/config/api.config";
import { getAuthHeaders, getAuthToken } from "@/app/config/auth";

export type CheckStatus =
  | "PASS"
  | "FAIL"
  | "WARNING"
  | "NOT_RUN"
  | "MANUAL_APPROVAL_REQUIRED";

export type TargetKey = "production" | "staging" | "local";

export interface CheckRecord {
  runId: string;
  module: string;
  target: string;
  status: CheckStatus;
  summary: string;
  details: Record<string, unknown>;
  manualFollowUps: string[];
  files: string[];
  logs: string[];
  commitSha: string | null;
  actorEmail: string;
  startedAt: string;
  finishedAt: string;
  durationMs: number;
}

export interface ClientClearance {
  clientId: string;
  clientName: string;
  status: "pending" | "approved" | "withheld";
  pendingClaims: string[];
  note: string;
  confirmedBy: string;
  evidenceRef: string;
  updatedByEmail: string;
  updatedAt?: string;
}

export interface ReleaseApprovalRecord {
  _id: string;
  commitSha: string;
  candidateTarget: string;
  approvedByEmail: string;
  backupReference: string;
  notes: string;
  createdAt: string;
  expiresAt: string;
}

export interface ReleaseAuditEntry {
  _id: string;
  actorEmail: string;
  action: string;
  resource: string;
  allowed: boolean;
  createdAt: string;
}

export interface ReleaseStatusResponse {
  targets: Record<TargetKey, { siteUrl: string; apiBase: string } | null>;
  candidateTarget: TargetKey;
  activeRun: boolean;
  headSha: string | null;
  google: {
    configured: boolean;
    missingEnv: string[];
    connected: boolean;
    googleEmail: string | null;
    scopes: string[];
    gscSiteUrl: string | null;
    ga4PropertyId: string | null;
    updatedAt: string | null;
  };
  moduleOrder: string[];
  requiredForApproval: string[];
  moduleScope: Record<string, "candidate" | "production" | "any">;
  checks: Record<string, CheckRecord | null>;
  clearances: ClientClearance[];
  blockers: string[];
  warnings: string[];
  latestApproval: ReleaseApprovalRecord | null;
  recentAudits: ReleaseAuditEntry[];
  integrations: {
    googleOAuth: string;
    githubToken: boolean;
    sshConfigured: boolean;
    n8nWebhook: boolean;
  };
}

function extractError(err: any, fallback: string): string {
  const data = err?.response?.data;
  if (typeof data?.message === "string") return data.message;
  if (Array.isArray(data?.message)) return data.message.join(", ");
  return err?.message || fallback;
}

export async function fetchReleaseStatus(target?: TargetKey): Promise<{
  success: boolean;
  data?: ReleaseStatusResponse;
  message?: string;
  status?: number;
}> {
  try {
    const res = await apiClient.get("/release-control/status", {
      params: target ? { target } : undefined,
      headers: getAuthHeaders(),
    });
    return { success: true, data: res.data };
  } catch (err: any) {
    return {
      success: false,
      status: err?.response?.status,
      message: extractError(err, "Failed to load release control status."),
    };
  }
}

export async function runAllReleaseChecks(payload: {
  target: TargetKey;
  allowWrites: boolean;
  expectedBranch?: string;
  expectedSha?: string;
  expectedSitemapCount?: number;
  deepLinkCheck?: boolean;
}) {
  try {
    const res = await apiClient.post("/release-control/checks/run-all", payload, {
      headers: getAuthHeaders(),
      timeout: 300000,
    });
    return { success: true, data: res.data };
  } catch (err: any) {
    return { success: false, message: extractError(err, "Failed to run checks.") };
  }
}

export async function runSingleReleaseCheck(
  moduleId: string,
  payload: {
    target: TargetKey;
    allowWrites: boolean;
    expectedBranch?: string;
    expectedSha?: string;
    expectedSitemapCount?: number;
    deepLinkCheck?: boolean;
  },
) {
  try {
    const res = await apiClient.post(`/release-control/checks/${moduleId}`, payload, {
      headers: getAuthHeaders(),
      timeout: 240000,
    });
    return { success: true, data: res.data };
  } catch (err: any) {
    return { success: false, message: extractError(err, `Failed to run ${moduleId} check.`) };
  }
}

export async function updateClientClearance(
  clientId: string,
  payload: {
    status: "pending" | "approved" | "withheld";
    confirmedBy?: string;
    evidenceRef?: string;
    note?: string;
  },
) {
  try {
    const res = await apiClient.patch(`/release-control/clearances/${clientId}`, payload, {
      headers: getAuthHeaders(),
    });
    return { success: true, data: res.data };
  } catch (err: any) {
    return { success: false, message: extractError(err, "Failed to update clearance.") };
  }
}

export async function submitReleaseApproval(payload: {
  commitSha: string;
  backupReference: string;
  acknowledgedWarnings: string[];
  manualConfirmations: {
    reviewedEvidence: boolean;
    confirmedBackup: boolean;
    authorizeProductionDeploy: boolean;
  };
  notes?: string;
}) {
  try {
    const res = await apiClient.post("/release-control/approvals", payload, {
      headers: getAuthHeaders(),
    });
    return { success: true, data: res.data };
  } catch (err: any) {
    const blockers = err?.response?.data?.blockers;
    return {
      success: false,
      message: extractError(err, "Release approval rejected."),
      blockers: Array.isArray(blockers) ? blockers : undefined,
    };
  }
}

export async function generateReleaseReport(): Promise<{
  success: boolean;
  data?: { filename: string; markdown: string; savedPath: string };
  message?: string;
}> {
  try {
    const res = await apiClient.get("/release-control/report", {
      headers: getAuthHeaders(),
    });
    return { success: true, data: res.data };
  } catch (err: any) {
    return { success: false, message: extractError(err, "Failed to generate report.") };
  }
}

export async function startGoogleOAuth(): Promise<{
  success: boolean;
  authUrl?: string;
  message?: string;
}> {
  try {
    const res = await apiClient.get("/release-control/oauth/google/start", {
      headers: getAuthHeaders(),
    });
    return { success: true, authUrl: res.data?.authUrl };
  } catch (err: any) {
    return { success: false, message: extractError(err, "Google OAuth is not configured.") };
  }
}

export async function disconnectGoogleOAuth() {
  try {
    const res = await apiClient.delete("/release-control/oauth/google", {
      headers: getAuthHeaders(),
    });
    return { success: true, data: res.data };
  } catch (err: any) {
    return { success: false, message: extractError(err, "Failed to disconnect Google account.") };
  }
}

export async function downloadEvidenceFile(relPath: string) {
  const token = getAuthToken();
  const base =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "http://localhost:7001/api/v1"
      : API_BASE_URL;
  const res = await fetch(`${base}/release-control/evidence?path=${encodeURIComponent(relPath)}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) {
    throw new Error(`Download failed (HTTP ${res.status})`);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = relPath.split("/").pop() || "evidence";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
