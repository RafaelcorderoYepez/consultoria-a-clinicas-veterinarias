import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Stethoscope, ArrowLeft, ShieldCheck } from "lucide-react";
import { Survey } from "@/components/Survey";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminDashboard } from "@/components/AdminDashboard";
import { LeadDetail } from "@/components/LeadDetail";
import { useLeads } from "@/lib/leads-store";
import { SurveyHeader, HeaderButton } from "@/components/survey-kit";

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
      <SurveyHeader
        icon={<Stethoscope className="size-5" />}
        title={isAdmin ? "Panel Consultor" : "Consultoría tecnológica"}
        subtitle={isAdmin ? "Revisión de diagnósticos" : "Para Clínicas Veterinarias en Santiago"}
        right={
          view === "survey" ? (
            <HeaderButton onClick={() => setView("admin")}>
              <ShieldCheck className="size-4" /> Admin
            </HeaderButton>
          ) : (
            <HeaderButton
              onClick={() => {
                setView("survey");
                setOpenId(null);
              }}
            >
              <ArrowLeft className="size-4" /> Volver al formulario
            </HeaderButton>
          )
        }
      />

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
