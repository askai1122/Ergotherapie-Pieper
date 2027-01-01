import { createFileRoute } from "@tanstack/react-router";

import { AdminPanel } from "@/components/admin/AdminPanel";

export const Route = createFileRoute("/admin")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const tab = search["tab"];
    return typeof tab === "string" ? { tab } : {};
  },
  head: () => ({
    meta: [
      { title: "Admin – Ergotherapie Pieper" },
      { name: "description", content: "Verwaltungsbereich der Demo-Website." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminRoute,
});

function AdminRoute() {
  const { tab } = Route.useSearch();
  return <AdminPanel tab={tab ?? "uebersicht"} />;
}
