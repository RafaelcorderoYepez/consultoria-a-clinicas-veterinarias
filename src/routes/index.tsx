import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Stethoscope, ArrowLeft, ShieldCheck } from "lucide-react";
import { Survey } from "@/components/Survey";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminDashboard } from "@/components/AdminDashboard";
import { LeadDetail } from "@/components/LeadDetail";
import { useLeads } from "@/lib/leads-store";
import { GhostButton } from "@/components/ui-kit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consultoría tecnológica para clínicas veterinarias en Santiago" },
      {
        name: "description",
        content:
          "Generador automatizado de diagnósticos, PRDs y propuestas comerciales para clínicas veterinarias en Santiago de Chile.",
      },
      { property: "og:title", content: "Consultoría tecnológica para clínicas veterinarias" },
      {
        property: "og:description",
        content: "Diagnóstico, PRD web y propuesta comercial automatizada para clínicas veterinarias en Santiago.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type View = "survey" | "admin";

function Index() {
  const [view, setView] = useState<View>("survey");
  const [authed, setAuthed] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const { leads, addLead, updateLead } = useLeads();
  const openLead = leads.find((l) => l.id === openId) ?? null;

  const isAdmin = view === "admin" && authed;

  return (
    <main className="surface-grid min-h-screen bg-background">
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-7 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
              <Stethoscope className="size-5" />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-2xl sm:text-3xl">{isAdmin ? "Panel Consultor" : "Consultoría tecnológica"}</h1>
              <p className="truncate text-sm text-slate-header-foreground/70">
                {isAdmin ? "Revisión de diagnósticos" : "Para Clínicas Veterinarias en Santiago"}
              </p>
            </div>
          </div>
          {view === "survey" ? (
            <GhostButton
              className="border-slate-header-foreground/25 bg-transparent text-slate-header-foreground hover:bg-slate-header-foreground/10"
              onClick={() => setView("admin")}
            >
              <ShieldCheck className="size-4" /> Admin
            </GhostButton>
          ) : (
            <GhostButton
              className="border-slate-header-foreground/25 bg-transparent text-slate-header-foreground hover:bg-slate-header-foreground/10"
              onClick={() => {
                setView("survey");
                setOpenId(null);
              }}
            >
              <ArrowLeft className="size-4" /> Volver al formulario
            </GhostButton>
          )}
        </div>
      </header>

      <div className="pt-8">
        {view === "survey" && <Survey onSubmit={(d) => addLead(d)} />}
        {view === "admin" && !authed && <AdminLogin onSuccess={() => setAuthed(true)} />}
        {isAdmin && !openLead && <AdminDashboard leads={leads} onOpen={setOpenId} />}
        {isAdmin && openLead && (
          <LeadDetail lead={openLead} onBack={() => setOpenId(null)} onUpdate={(p) => updateLead(openLead.id, p)} />
        )}
      </div>
    </main>
  );
}
