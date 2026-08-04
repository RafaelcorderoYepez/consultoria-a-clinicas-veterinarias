import { Users, Sparkles, FileCheck2 } from "lucide-react";
import type { Lead } from "@/lib/vet-types";
import { STATUS_LABEL } from "@/lib/vet-types";
import { GhostButton } from "./ui-kit";

export function AdminDashboard({ leads, onOpen }: { leads: Lead[]; onOpen: (id: string) => void }) {
  const stats = [
    { label: "Total leads", value: leads.length, icon: Users },
    { label: "Nuevos", value: leads.filter((l) => l.status === "nuevo").length, icon: Sparkles },
    { label: "Propuestas enviadas", value: leads.filter((l) => l.status === "propuesta_enviada").length, icon: FileCheck2 },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-16">
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="surface-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">{s.label}</p>
              <s.icon className="size-4 text-accent" />
            </div>
            <p className="mt-2 font-display text-4xl font-semibold text-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="surface-card overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-xl">Listado de solicitudes</h2>
        </div>
        {leads.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">Aún no hay solicitudes recibidas.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-semibold">Empresa</th>
                  <th className="px-5 py-3 font-semibold">Contacto</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Estado</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l.id} className="border-t border-border">
                    <td className="px-5 py-3 font-semibold text-foreground">{l.data.businessName || "—"}</td>
                    <td className="px-5 py-3 text-muted-foreground">{l.data.contactName || "—"}</td>
                    <td className="px-5 py-3 text-muted-foreground">{l.data.contactEmail || "—"}</td>
                    <td className="px-5 py-3">
                      <span className="rounded-full bg-accent/20 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                        {STATUS_LABEL[l.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <GhostButton onClick={() => onOpen(l.id)}>Revisar</GhostButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
