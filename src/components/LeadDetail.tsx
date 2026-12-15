import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Check, Download, Mail, Save } from "lucide-react";
import type { Lead } from "@/lib/vet-types";
import { CLP, priceTotals } from "@/lib/pricing";
import { automationBlueprint, commercialProposal, websitePRD } from "@/lib/docs";
import { Field, GhostButton, PrimaryButton, TextArea, TextInput } from "./ui-kit";
import { cn } from "@/lib/utils";

import { printProposal } from "@/lib/proposal-document";
type TabKey = "prd" | "blueprint" | "proposal";

const TABS: { key: TabKey; label: string }[] = [
  { key: "prd", label: "Website PRD" },
  { key: "blueprint", label: "Automation Blueprint" },
  { key: "proposal", label: "Propuesta comercial" },
];

export function LeadDetail({
  lead,
  onBack,
  onUpdate,
}: {
  lead: Lead;
  onBack: () => void;
  onUpdate: (patch: Partial<Lead>) => void;
}) {
  const [draft, setDraft] = useState(lead);
  const [tab, setTab] = useState<TabKey>("prd");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const totals = useMemo(() => priceTotals(draft), [draft]);
  const docs: Record<TabKey, string> = {
    prd: websitePRD(draft),
    blueprint: automationBlueprint(draft),
    proposal: commercialProposal(draft),
  };
  const current = docs[tab];

  const save = () => {
    onUpdate({ diagnosis: draft.diagnosis, notes: draft.notes, paymentTerms: draft.paymentTerms, discountPct: draft.discountPct, priceOverrides: draft.priceOverrides ?? {}, status: "en_revision" });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  const downloadPdf = () => {
    const label = TABS.find((t) => t.key === tab)?.label ?? "Propuesta";
    printProposal({
      title: label,
      markdown: current,
      sector: "veterinarias",
      clientName: draft.data.businessName,
    });
  };

  const sendEmail = () => {
    onUpdate({ status: "propuesta_enviada" });
    const subject = encodeURIComponent(`Propuesta comercial — ${draft.data.businessName || "Clínica Veterinaria"}`);
    const body = encodeURIComponent(docs.proposal.slice(0, 1800));
    window.location.href = `mailto:${draft.data.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="surface-card mb-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-4">
          <GhostButton onClick={onBack} aria-label="Volver">
            <ArrowLeft className="size-4" />
          </GhostButton>
          <div>
            <h2 className="text-xl">{draft.data.businessName || "Solicitud"}</h2>
            <p className="text-sm text-muted-foreground">
              {draft.data.contactName} · {draft.data.contactEmail} · {draft.data.contactPhone}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <GhostButton onClick={save}>
            <Save className="size-4" /> {saved ? "Guardado" : "Guardar"}
          </GhostButton>
          <GhostButton onClick={downloadPdf}>
            <Download className="size-4" /> Descargar .PDF
          </GhostButton>
          <PrimaryButton onClick={sendEmail}>
            <Mail className="size-4" /> Aprobar y enviar propuesta por email
          </PrimaryButton>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="surface-card space-y-3 p-5">
            <h3 className="text-lg">Diagnóstico</h3>
            <TextArea rows={8} value={draft.diagnosis} onChange={(e) => setDraft({ ...draft, diagnosis: e.target.value })} />
          </div>

          <div className="surface-card space-y-3 p-5">
            <h3 className="text-lg">Motor de precios</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="py-2 font-semibold">Ítem</th>
                    <th className="py-2 text-right font-semibold">Cant.</th>
                    <th className="py-2 pl-3 text-right font-semibold">Valor unitario</th>
                    <th className="py-2 pl-3 text-right font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {totals.lines.map((l) => (
                    <tr key={l.label} className="border-t border-border">
                      <td className="py-2 pr-3">{l.label}</td>
                      <td className="px-3 py-2 text-right">{l.qty}</td>
                      <td className="py-2 pl-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {l.overridden && (
                            <button
                              type="button"
                              title={`Restaurar precio calculado (${CLP(l.base)})`}
                              aria-label="Restaurar precio calculado"
                              className="text-xs text-primary underline"
                              onClick={() => {
                                const next = { ...(draft.priceOverrides ?? {}) };
                                delete next[l.label];
                                setDraft({ ...draft, priceOverrides: next });
                              }}
                            >
                              restaurar
                            </button>
                          )}
                          <TextInput
                            type="number"
                            min={0}
                            step={1000}
                            aria-label={`Valor unitario: ${l.label}`}
                            className={cn("h-9 w-28 text-right", l.overridden && "border-primary")}
                            value={l.unit}
                            onChange={(e) =>
                              setDraft({
                                ...draft,
                                priceOverrides: {
                                  ...(draft.priceOverrides ?? {}),
                                  [l.label]: Math.max(0, Number(e.target.value) || 0),
                                },
                              })
                            }
                          />
                        </div>
                      </td>
                      <td className="py-2 pl-3 text-right font-semibold whitespace-nowrap">{CLP(l.qty * l.unit)}</td>
                    </tr>

                  ))}
                </tbody>
              </table>
            </div>
            <Field label="Descuento (%)">
              <TextInput
                type="number"
                min={0}
                max={40}
                value={draft.discountPct}
                onChange={(e) => setDraft({ ...draft, discountPct: Number(e.target.value) || 0 })}
              />
            </Field>
            <dl className="space-y-1 border-t border-border pt-3 text-sm">
              <Row label="Subtotal" value={CLP(totals.subtotal)} />
              <Row label={`Descuento (${draft.discountPct || 0}%)`} value={`-${CLP(totals.discount)}`} />
              <Row label="Neto" value={CLP(totals.net)} />
              <Row label="IVA 19%" value={CLP(totals.iva)} />
              <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd>{CLP(totals.total)}</dd>
              </div>
            </dl>
          </div>

          <div className="surface-card space-y-4 p-5">
            <h3 className="text-lg">Notas y condiciones</h3>
            <Field label="Términos de pago">
              <TextArea rows={3} value={draft.paymentTerms} onChange={(e) => setDraft({ ...draft, paymentTerms: e.target.value })} />
            </Field>
            <Field label="Observaciones del consultor">
              <TextArea rows={4} value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} placeholder="Contexto, riesgos, próximos pasos…" />
            </Field>
          </div>
        </div>

        <div className="surface-card flex flex-col overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-3">
            <div className="flex flex-wrap gap-1">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-semibold transition",
                    tab === t.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <GhostButton onClick={copy}>
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />} Copiar .md
            </GhostButton>
          </div>
          <pre className="max-h-[42rem] overflow-auto whitespace-pre-wrap p-5 font-mono text-xs leading-relaxed text-foreground">
            {current}
          </pre>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <dt>{label}</dt>
      <dd className="font-semibold text-foreground">{value}</dd>
    </div>
  );
}
