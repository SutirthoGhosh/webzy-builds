import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Fingerprint,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  User,
} from "lucide-react";
import { useState } from "react";
import type { Inquiry } from "../backend.d";
import { useAuth } from "../hooks/useAuth";
import {
  useGetAllInquiries,
  useInitializeAdmin,
  useIsCallerAdmin,
} from "../hooks/useQueries";

function formatTimestamp(ns: bigint): string {
  const ms = Number(ns / 1_000_000n);
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(ms));
}

/* ─── Login screen ─────────────────────────────────────────────────────── */
function LoginPrompt({
  login,
  isLoggingIn,
}: {
  login: () => void;
  isLoggingIn: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      {/* Decorative orb */}
      <div
        className="w-24 h-24 rounded-full mb-8 flex items-center justify-center relative"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.21 253 / 0.15) 0%, transparent 70%)",
          border: "1px solid oklch(0.62 0.21 253 / 0.2)",
          boxShadow: "0 0 40px oklch(0.62 0.21 253 / 0.15)",
        }}
      >
        <Fingerprint
          size={40}
          className="text-[oklch(0.72_0.19_253)]"
          strokeWidth={1.5}
        />
      </div>

      <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight mb-3">
        <span className="gradient-text-bright">Admin</span> Access
      </h2>
      <p className="text-foreground/50 text-sm max-w-xs mb-8 leading-relaxed">
        Sign in with Internet Identity to access the Webzy Builds admin
        dashboard and manage contact inquiries.
      </p>

      <Button
        onClick={login}
        disabled={isLoggingIn}
        className="inline-flex items-center gap-2.5 px-7 py-3 h-auto rounded-full text-sm font-semibold btn-gradient shadow-none border-0 text-white"
        data-ocid="admin.login.primary_button"
      >
        {isLoggingIn ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Connecting…
          </>
        ) : (
          <>
            <Fingerprint size={16} />
            Login with Internet Identity
          </>
        )}
      </Button>

      <a
        href="/"
        className="mt-6 text-xs text-foreground/35 hover:text-foreground/55 transition-colors underline underline-offset-2"
        data-ocid="admin.login.back.link"
      >
        ← Back to Webzy Builds
      </a>
    </div>
  );
}

/* ─── No-access screen ─────────────────────────────────────────────────── */
function NoAccess({ logout }: { logout: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <div
        className="w-20 h-20 rounded-full mb-8 flex items-center justify-center"
        style={{
          background: "oklch(0.62 0.22 27 / 0.1)",
          border: "1px solid oklch(0.62 0.22 27 / 0.25)",
        }}
      >
        <ShieldAlert
          size={36}
          className="text-[oklch(0.78_0.18_27)]"
          strokeWidth={1.5}
        />
      </div>

      <h2 className="font-display font-black text-3xl tracking-tight mb-3">
        Access Denied
      </h2>
      <p className="text-foreground/50 text-sm max-w-xs mb-8 leading-relaxed">
        Your account doesn't have admin privileges for Webzy Builds. Contact the
        site owner to request access.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Button
          onClick={logout}
          variant="outline"
          className="inline-flex items-center gap-2 border-white/10 hover:border-white/20 text-foreground/70 hover:text-foreground bg-white/5 rounded-full px-5 h-10"
          data-ocid="admin.noaccess.logout.button"
        >
          <LogOut size={14} />
          Logout
        </Button>
        <a href="/" data-ocid="admin.noaccess.back.link">
          <Button
            variant="ghost"
            className="inline-flex items-center gap-2 text-foreground/50 hover:text-foreground rounded-full px-5 h-10"
          >
            <ArrowLeft size={14} />
            Back to Site
          </Button>
        </a>
      </div>
    </div>
  );
}

/* ─── Setup admin access screen ────────────────────────────────────────── */
function SetupAdminAccess({ logout }: { logout: () => void }) {
  const [token, setToken] = useState("");
  const [succeeded, setSucceeded] = useState(false);
  const queryClient = useQueryClient();
  const initializeAdmin = useInitializeAdmin();

  async function handleClaim() {
    if (!token.trim()) return;
    try {
      await initializeAdmin.mutateAsync(token.trim());
      setSucceeded(true);
      await queryClient.invalidateQueries({ queryKey: ["isCallerAdmin"] });
      await queryClient.invalidateQueries({ queryKey: ["inquiries"] });
    } catch {
      // error is shown via initializeAdmin.isError
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      {/* Decorative orb */}
      <div
        className="w-24 h-24 rounded-full mb-8 flex items-center justify-center relative"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.18 290 / 0.15) 0%, transparent 70%)",
          border: "1px solid oklch(0.72 0.18 290 / 0.25)",
          boxShadow: "0 0 40px oklch(0.72 0.18 290 / 0.12)",
        }}
      >
        <KeyRound
          size={40}
          className="text-[oklch(0.78_0.17_290)]"
          strokeWidth={1.5}
        />
      </div>

      {succeeded ? (
        <>
          <div className="flex items-center gap-2.5 mb-3">
            <CheckCircle2
              size={24}
              className="text-[oklch(0.72_0.17_155)]"
              strokeWidth={1.5}
            />
            <h2 className="font-display font-black text-3xl tracking-tight gradient-text-bright">
              Access Granted
            </h2>
          </div>
          <p className="text-foreground/50 text-sm max-w-xs mb-8 leading-relaxed">
            You're now registered as administrator. The dashboard is loading…
          </p>
          <div
            className="flex items-center gap-2 text-sm text-foreground/40"
            data-ocid="admin.setup.success_state"
          >
            <Loader2 size={14} className="animate-spin" />
            Refreshing permissions…
          </div>
        </>
      ) : (
        <>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight mb-3">
            <span className="gradient-text-bright">Claim</span> Admin Access
          </h2>
          <p className="text-foreground/50 text-sm max-w-sm mb-8 leading-relaxed">
            Enter the admin token to register as administrator. This can only be
            done once per account.
          </p>

          <div className="w-full max-w-sm flex flex-col gap-3">
            <Input
              type="password"
              placeholder="Admin token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void handleClaim();
              }}
              className="h-11 bg-white/5 border-white/10 text-foreground placeholder:text-foreground/30 rounded-xl focus:border-[oklch(0.72_0.18_290/0.5)] focus:ring-[oklch(0.72_0.18_290/0.25)]"
              data-ocid="admin.setup.token.input"
              autoComplete="off"
            />

            {initializeAdmin.isError && (
              <div
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[oklch(0.62_0.22_27/0.08)] border border-[oklch(0.62_0.22_27/0.2)] text-[oklch(0.78_0.18_27)]"
                data-ocid="admin.setup.error_state"
                role="alert"
              >
                <ShieldAlert size={14} className="shrink-0" />
                <p className="text-xs text-left">
                  Invalid token. Please check and try again.
                </p>
              </div>
            )}

            <Button
              onClick={() => void handleClaim()}
              disabled={initializeAdmin.isPending || !token.trim()}
              className="inline-flex items-center gap-2.5 h-11 rounded-xl text-sm font-semibold btn-gradient shadow-none border-0 text-white disabled:opacity-50"
              data-ocid="admin.setup.claim.primary_button"
            >
              {initializeAdmin.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Verifying…
                </>
              ) : (
                <>
                  <KeyRound size={16} />
                  Claim Admin Access
                </>
              )}
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
            <Button
              onClick={logout}
              variant="outline"
              className="inline-flex items-center gap-2 border-white/10 hover:border-white/20 text-foreground/70 hover:text-foreground bg-white/5 rounded-full px-5 h-10"
              data-ocid="admin.setup.logout.button"
            >
              <LogOut size={14} />
              Logout
            </Button>
            <a href="/" data-ocid="admin.setup.back.link">
              <Button
                variant="ghost"
                className="inline-flex items-center gap-2 text-foreground/50 hover:text-foreground rounded-full px-5 h-10"
              >
                <ArrowLeft size={14} />
                Back to Site
              </Button>
            </a>
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Table skeleton ────────────────────────────────────────────────────── */
function InquirySkeleton() {
  return (
    <div className="space-y-3" data-ocid="admin.inquiries.loading_state">
      {(["sk-1", "sk-2", "sk-3", "sk-4"] as const).map((sk) => (
        <div
          key={sk}
          className="glass-card rounded-2xl p-5 border border-white/6 flex flex-col gap-2.5"
        >
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-32 bg-white/6" />
            <Skeleton className="h-4 w-28 bg-white/6" />
          </div>
          <Skeleton className="h-3.5 w-48 bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/4" />
        </div>
      ))}
    </div>
  );
}

/* ─── Empty state ───────────────────────────────────────────────────────── */
function EmptyInquiries() {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="admin.inquiries.empty_state"
    >
      <div
        className="w-16 h-16 rounded-full mb-5 flex items-center justify-center"
        style={{
          background: "oklch(0.62 0.21 253 / 0.08)",
          border: "1px solid oklch(0.62 0.21 253 / 0.15)",
        }}
      >
        <Inbox
          size={28}
          className="text-[oklch(0.62_0.21_253/0.5)]"
          strokeWidth={1.5}
        />
      </div>
      <h3 className="font-display font-bold text-lg text-foreground/70 mb-1">
        No inquiries yet
      </h3>
      <p className="text-sm text-foreground/35">
        Contact form submissions will appear here.
      </p>
    </div>
  );
}

/* ─── Inquiry card (mobile) ─────────────────────────────────────────────── */
function InquiryCard({ inquiry, index }: { inquiry: Inquiry; index: number }) {
  const ocidBase = `admin.inquiry.item.${index}`;
  return (
    <div
      className="glass-card rounded-2xl p-5 border border-white/6 hover:border-[oklch(0.62_0.21_253/0.2)] transition-colors duration-200"
      data-ocid={ocidBase}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-[oklch(0.62_0.21_253/0.12)] border border-[oklch(0.62_0.21_253/0.2)]">
            <User size={14} className="text-[oklch(0.72_0.19_253)]" />
          </div>
          <span className="font-display font-bold text-sm text-foreground truncate">
            {inquiry.name}
          </span>
        </div>
        <Badge
          variant="outline"
          className="shrink-0 text-[10px] border-white/10 text-foreground/40 rounded-full px-2.5 py-0.5"
        >
          <Clock size={9} className="mr-1" />
          {formatTimestamp(inquiry.timestamp)}
        </Badge>
      </div>
      <div className="flex items-center gap-1.5 mb-3">
        <Mail size={11} className="text-[oklch(0.72_0.19_253)] shrink-0" />
        <a
          href={`mailto:${inquiry.email}`}
          className="text-xs text-[oklch(0.72_0.19_253)] hover:text-[oklch(0.82_0.17_253)] transition-colors truncate"
        >
          {inquiry.email}
        </a>
      </div>
      <p className="text-sm text-foreground/55 leading-relaxed line-clamp-3">
        {inquiry.message}
      </p>
    </div>
  );
}

/* ─── Desktop table ─────────────────────────────────────────────────────── */
function InquiriesTable({ inquiries }: { inquiries: Inquiry[] }) {
  return (
    <div
      className="glass-card rounded-2xl border border-white/8 overflow-hidden hidden lg:block"
      data-ocid="admin.inquiries.table"
    >
      <Table>
        <TableHeader>
          <TableRow className="border-white/8 hover:bg-transparent">
            <TableHead className="text-foreground/40 font-medium text-xs tracking-widest uppercase py-4 pl-6 w-[180px]">
              Name
            </TableHead>
            <TableHead className="text-foreground/40 font-medium text-xs tracking-widest uppercase py-4 w-[200px]">
              Email
            </TableHead>
            <TableHead className="text-foreground/40 font-medium text-xs tracking-widest uppercase py-4">
              Message
            </TableHead>
            <TableHead className="text-foreground/40 font-medium text-xs tracking-widest uppercase py-4 pr-6 w-[180px] text-right">
              Timestamp
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inquiries.map((inquiry, i) => (
            <TableRow
              key={`${inquiry.email}-${String(inquiry.timestamp)}`}
              className="border-white/5 hover:bg-white/2 transition-colors"
              data-ocid={`admin.inquiry.row.${i + 1}`}
            >
              <TableCell className="py-4 pl-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[oklch(0.62_0.21_253/0.12)] border border-[oklch(0.62_0.21_253/0.15)]">
                    <User size={12} className="text-[oklch(0.72_0.19_253)]" />
                  </div>
                  <span className="font-semibold text-sm text-foreground">
                    {inquiry.name}
                  </span>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <a
                  href={`mailto:${inquiry.email}`}
                  className="text-sm text-[oklch(0.72_0.19_253)] hover:text-[oklch(0.82_0.17_253)] transition-colors"
                >
                  {inquiry.email}
                </a>
              </TableCell>
              <TableCell className="py-4 max-w-xs">
                <p className="text-sm text-foreground/55 truncate">
                  {inquiry.message}
                </p>
              </TableCell>
              <TableCell className="py-4 pr-6 text-right">
                <span className="text-xs text-foreground/35">
                  {formatTimestamp(inquiry.timestamp)}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/* ─── Main admin panel ─────────────────────────────────────────────────── */
export default function AdminPage() {
  const {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    login,
    logout,
    principal,
  } = useAuth();

  const {
    data: isAdmin,
    isLoading: isAdminLoading,
    isError: isAdminError,
  } = useIsCallerAdmin();

  const {
    data: inquiries,
    isLoading: inquiriesLoading,
    isError: inquiriesError,
    refetch,
  } = useGetAllInquiries();

  /* ── Loading / initializing ── */
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div
          className="flex flex-col items-center gap-4"
          data-ocid="admin.loading_state"
        >
          <Loader2
            size={32}
            className="animate-spin text-[oklch(0.62_0.21_253)]"
          />
          <p className="text-sm text-foreground/40">Initializing…</p>
        </div>
      </div>
    );
  }

  /* ── Not logged in ── */
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Background orbs */}
        <div
          className="orb orb-blue absolute"
          style={{ width: 400, height: 400, top: "-10%", right: "-5%" }}
          aria-hidden="true"
        />
        <div
          className="orb orb-purple absolute"
          style={{ width: 300, height: 300, bottom: "10%", left: "-5%" }}
          aria-hidden="true"
        />
        <LoginPrompt login={login} isLoggingIn={isLoggingIn} />
      </div>
    );
  }

  /* ── Checking admin role ── */
  if (isAdminLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div
          className="flex flex-col items-center gap-4"
          data-ocid="admin.loading_state"
        >
          <Loader2
            size={32}
            className="animate-spin text-[oklch(0.62_0.21_253)]"
          />
          <p className="text-sm text-foreground/40">Checking permissions…</p>
        </div>
      </div>
    );
  }

  /* ── Unregistered user — show first-time setup ── */
  if (isAdminError) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        <div
          className="orb orb-purple absolute opacity-40"
          style={{ width: 350, height: 350, top: "5%", right: "5%" }}
          aria-hidden="true"
        />
        <div
          className="orb orb-blue absolute opacity-25"
          style={{ width: 300, height: 300, bottom: "10%", left: "-5%" }}
          aria-hidden="true"
        />
        <SetupAdminAccess logout={logout} />
      </div>
    );
  }

  /* ── No admin access ── */
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        <div
          className="orb orb-blue absolute opacity-40"
          style={{ width: 300, height: 300, top: "20%", right: "10%" }}
          aria-hidden="true"
        />
        <NoAccess logout={logout} />
      </div>
    );
  }

  /* ── Admin dashboard ── */
  const inquiryList = inquiries ?? [];
  const isLoading = inquiriesLoading;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle background orbs */}
      <div
        className="orb orb-blue absolute opacity-20 pointer-events-none"
        style={{ width: 500, height: 500, top: "-15%", right: "-10%" }}
        aria-hidden="true"
      />
      <div
        className="orb orb-purple absolute opacity-15 pointer-events-none"
        style={{ width: 400, height: 400, bottom: "5%", left: "-8%" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* ── Header ── */}
        <header className="flex items-start justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <a
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-foreground/35 hover:text-foreground/55 transition-colors"
                data-ocid="admin.header.back.link"
              >
                <ArrowLeft size={12} />
                Back to site
              </a>
            </div>
            <div className="flex items-center gap-3 mb-1">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: "oklch(0.62 0.21 253 / 0.12)",
                  border: "1px solid oklch(0.62 0.21 253 / 0.2)",
                }}
              >
                <ShieldCheck
                  size={18}
                  className="text-[oklch(0.72_0.19_253)]"
                />
              </div>
              <h1 className="font-display font-black text-2xl sm:text-3xl tracking-tight gradient-text-bright">
                Admin Panel
              </h1>
            </div>
            <p className="text-sm text-foreground/40 ml-12">
              Webzy Builds — Contact Inquiries
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Principal badge */}
            {principal && (
              <div
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-white/8 text-foreground/40"
                style={{ background: "oklch(1 0 0 / 3%)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.65_0.18_155)] animate-pulse" />
                {principal.toString().slice(0, 12)}…
              </div>
            )}
            <Button
              onClick={logout}
              variant="outline"
              size="sm"
              className="inline-flex items-center gap-1.5 border-white/10 hover:border-white/20 text-foreground/60 hover:text-foreground bg-white/4 hover:bg-white/7 rounded-full px-4 h-9 text-xs"
              data-ocid="admin.header.logout.button"
            >
              <LogOut size={12} />
              Logout
            </Button>
          </div>
        </header>

        {/* ── Stats bar ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <div
            className="glass-card rounded-2xl p-4 border border-white/6"
            data-ocid="admin.stats.panel"
          >
            <p className="text-xs text-foreground/40 tracking-widest uppercase mb-1">
              Total Inquiries
            </p>
            <p className="font-display font-black text-3xl gradient-text-bright">
              {isLoading ? (
                <Skeleton className="h-8 w-12 bg-white/8" />
              ) : (
                inquiryList.length
              )}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-4 border border-white/6">
            <p className="text-xs text-foreground/40 tracking-widest uppercase mb-1">
              Status
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-[oklch(0.65_0.18_155)] animate-pulse" />
              <span className="text-sm font-semibold text-[oklch(0.72_0.17_155)]">
                Live
              </span>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4 border border-white/6 col-span-2 sm:col-span-1">
            <p className="text-xs text-foreground/40 tracking-widest uppercase mb-1">
              Access Level
            </p>
            <Badge
              className="mt-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
              style={{
                background: "oklch(0.62 0.21 253 / 0.15)",
                border: "1px solid oklch(0.62 0.21 253 / 0.25)",
                color: "oklch(0.82 0.17 253)",
              }}
            >
              Administrator
            </Badge>
          </div>
        </div>

        {/* ── Inquiries section ── */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-lg text-foreground/80">
              Contact Inquiries
            </h2>
            <Button
              onClick={() => void refetch()}
              variant="ghost"
              size="sm"
              className="inline-flex items-center gap-1.5 text-xs text-foreground/40 hover:text-foreground/70 rounded-full px-3 h-8"
              data-ocid="admin.inquiries.refresh.button"
            >
              <RefreshCw size={12} />
              Refresh
            </Button>
          </div>

          {/* Error state */}
          {inquiriesError && (
            <div
              className="flex items-center gap-3 p-4 rounded-xl bg-[oklch(0.62_0.22_27/0.08)] border border-[oklch(0.62_0.22_27/0.2)] text-[oklch(0.78_0.18_27)] mb-4"
              data-ocid="admin.inquiries.error_state"
              role="alert"
            >
              <ShieldAlert size={16} className="shrink-0" />
              <p className="text-sm">
                Failed to load inquiries. Make sure you have admin access and
                try refreshing.
              </p>
            </div>
          )}

          {/* Loading */}
          {isLoading && <InquirySkeleton />}

          {/* Empty state */}
          {!isLoading && !inquiriesError && inquiryList.length === 0 && (
            <EmptyInquiries />
          )}

          {/* Desktop table */}
          {!isLoading && !inquiriesError && inquiryList.length > 0 && (
            <>
              <InquiriesTable inquiries={inquiryList} />

              {/* Mobile cards */}
              <div className="lg:hidden space-y-3">
                {inquiryList.map((inquiry, i) => (
                  <InquiryCard
                    key={`${inquiry.email}-${String(inquiry.timestamp)}`}
                    inquiry={inquiry}
                    index={i + 1}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* ── Footer attribution ── */}
        <footer className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/25">
            © {new Date().getFullYear()} Webzy Builds. All rights reserved.
          </p>
          <p className="text-xs text-foreground/20">
            Built with <span className="text-[oklch(0.7_0.2_15)]">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/30 hover:text-foreground/50 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
