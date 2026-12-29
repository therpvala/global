import type { ComponentType } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { resolveModulePath, normalizeModulePath } from "@/lib/module-resolver";
import { ModulePage } from "@/components/ModulePage";
import { Button } from "@/components/ui/button";
import { SuperAdminCommand } from "@/components/specialty/SuperAdminCommand";
import { FranchisesDashboard } from "@/components/specialty/FranchisesDashboard";
import {
  CRMConsole,
  AccountingConsole,
  ApiManagerConsole,
  SEOConsole,
  ProjectsConsole,
  HRMConsole,
  MarketplaceConsole,
  SubscriptionsConsole,
  SecurityConsole,
  HomeApps,
} from "@/components/specialty/wave2";
import {
  ExecutiveConsole,
  AnalyticsConsole,
  ReportsConsole,
  AutomationConsole,
  SupportConsole,
  MessagingConsole,
  NotificationsConsole,
  ProfileConsole,
  SettingsConsole,
  AuditConsole,
  RolesConsole,
  KnowledgeConsole,
  ResellersConsole,
  CompaniesConsole,
  AIStudioConsole,
  CopilotConsole,
  InvoicesConsole,
  LicensesConsole,
  DocumentsConsole,
  WelcomeConsole,
} from "@/components/specialty/wave3";
import {
  OrgChartConsole, CalendarConsole, ActivityConsole, FavoritesConsole, BookmarksConsole,
  GoalsConsole, LiveConsole, HeatmapsConsole, OfflineConsole, SessionsConsole,
  DevicesConsole, ThreatsConsole, WalletConsole, LeaderboardConsole, ThemeConsole,
  MlmConsole, BranchesConsole, RecruitmentConsole, PosConsole, ErpConsole,
  InventoryConsole, ManufacturingConsole,
} from "@/components/specialty/wave4";
import { RoleSimulatorConsole, PermissionAuditConsole } from "@/components/specialty/access-lab";
import { RoleComparisonConsole } from "@/components/specialty/role-compare";
import { AchievementsConsole } from "@/components/specialty/AchievementsConsole";
import { AmsManager } from "@/components/specialty/AmsManager";
import { RequirePermission } from "@/components/permissions";
import { moduleKeyFromUrl } from "@/lib/permissions";

const specialty: Record<string, ComponentType> = {
  "/super-admin": SuperAdminCommand,
  "/franchises": FranchisesDashboard,
  "/crm": CRMConsole,
  "/accounting": AccountingConsole,
  "/api-manager": ApiManagerConsole,
  "/seo": SEOConsole,
  "/projects": ProjectsConsole,
  "/hrm": HRMConsole,
  "/marketplace": MarketplaceConsole,
  "/subscriptions": SubscriptionsConsole,
  "/security": SecurityConsole,
  "/apps": HomeApps,
  "/welcome": WelcomeConsole,
  "/executive": ExecutiveConsole,
  "/dashboard": ExecutiveConsole,
  "/analytics": AnalyticsConsole,
  "/reports": ReportsConsole,
  "/automation": AutomationConsole,
  "/support": SupportConsole,
  "/messaging": MessagingConsole,
  "/notifications": NotificationsConsole,
  "/profile": ProfileConsole,
  "/settings": SettingsConsole,
  "/audit": AuditConsole,
  "/trail": AuditConsole,
  "/roles": RolesConsole,
  "/knowledge": KnowledgeConsole,
  "/resellers": ResellersConsole,
  "/companies": CompaniesConsole,
  "/ai-studio": AIStudioConsole,
  "/copilot": CopilotConsole,
  "/invoices": InvoicesConsole,
  "/licenses": LicensesConsole,
  "/documents": DocumentsConsole,
  "/org-chart": OrgChartConsole,
  "/calendar": CalendarConsole,
  "/activity": ActivityConsole,
  "/favorites": FavoritesConsole,
  "/bookmarks": BookmarksConsole,
  "/goals": GoalsConsole,
  "/live": LiveConsole,
  "/heatmaps": HeatmapsConsole,
  "/offline": OfflineConsole,
  "/sessions": SessionsConsole,
  "/devices": DevicesConsole,
  "/threats": ThreatsConsole,
  "/wallet": WalletConsole,
  "/leaderboard": LeaderboardConsole,
  "/theme": ThemeConsole,
  "/mlm": MlmConsole,
  "/branches": BranchesConsole,
  "/recruitment": RecruitmentConsole,
  "/pos": PosConsole,
  "/erp": ErpConsole,
  "/inventory": InventoryConsole,
  "/manufacturing": ManufacturingConsole,
  "/achievements": AchievementsConsole,
  "/cp/ams-manager": AmsManager,
  "/role-simulator": RoleSimulatorConsole,
  "/permission-audit": PermissionAuditConsole,
  "/role-compare": RoleComparisonConsole,
};

export const Route = createFileRoute("/$")({
  validateSearch: (search: Record<string, unknown>): { recordQuery?: string; recordStatus?: string; recordSort?: string; recordPage?: number } => ({
    ...(typeof search["recordQuery"] === "string" ? { recordQuery: search["recordQuery"] } : {}),
    ...(typeof search["recordStatus"] === "string" ? { recordStatus: search["recordStatus"] } : {}),
    ...(typeof search["recordSort"] === "string" ? { recordSort: search["recordSort"] } : {}),
    ...(typeof search["recordPage"] === "number" && Number.isFinite(search["recordPage"]) ? { recordPage: search["recordPage"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Enterprise Module Workspace — SaaS Vala" },
      { name: "description", content: "A focused enterprise workspace for Vala teams and business operations." },
      { property: "og:title", content: "Enterprise Module Workspace — SaaS Vala" },
      { property: "og:description", content: "A focused enterprise workspace for Vala teams and business operations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  beforeLoad: ({ params }) => {
    const path = "/" + ((params as { _splat?: string })._splat ?? "");
    if (specialty[path]) return;
    const resolution = resolveModulePath(path);
    if (resolution.status === "redirect") {
      throw redirect({
        to: "/$",
        params: { _splat: resolution.target.replace(/^\//, "") },
        replace: true,
      });
    }
  },
  component: SplatRoute,
});

function SplatRoute() {
  const params = Route.useParams() as { _splat?: string };
  const path = "/" + (params._splat ?? "");
  const resolution = resolveModulePath(path);
  const module = resolution.module;
  const canonical = module ? normalizeModulePath(module.url) : normalizeModulePath(path);
  const Specialty = specialty[canonical] ?? specialty[path];
  const key = moduleKeyFromUrl(canonical);
  const permission = `${key}.view`;

  if (Specialty) {
    return (
      <RequirePermission permission={permission} label={module?.title ?? path}>
        <Specialty />
      </RequirePermission>
    );
  }

  if (module) {
    return (
      <RequirePermission permission={permission} label={module.title}>
        <ModulePage module={module} />
      </RequirePermission>
    );
  }

  return (
    <div className="grid place-items-center py-24 text-center">
      <div className="max-w-md">
        <h1 className="text-3xl font-bold">Module not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          No module is registered for <code className="bg-muted px-1 rounded">{path}</code>.
        </p>
        <Button asChild className="mt-4">
          <Link to="/">Back to dashboard</Link>
        </Button>
      </div>
    </div>
  );
}