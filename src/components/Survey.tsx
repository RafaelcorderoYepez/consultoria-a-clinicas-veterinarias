import { useMemo, useState } from "react";
import { Globe, Cog, ShieldCheck, ArrowLeft, ArrowRight, Send, CheckCircle2 } from "lucide-react";
import {
  ADDONS,
  AI_MODULES,
  AUDIENCES,
  GATEWAYS,
  LEGAL_TEXT,
  PROCESSES,
  SPECIALTIES,
  STEPS,
  TONES,
  emptySurvey,
  type SurveyData,
} from "@/lib/vet-types";
import { CheckCard, Field, GhostButton, PrimaryButton, TextInput, ToggleRow } from "./ui-kit";
import { cn } from "@/lib/utils";

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export function Survey({ onSubmit }: { onSubmit: (d: SurveyData) => void }) {
  const [data, setData] = useState<SurveyData>(emptySurvey);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const set = <K extends keyof SurveyData>(k: K, v: SurveyData[K]) => setData((d) => ({ ...d, [k]: v }));

  const visibleSteps = useMemo(() => {
    const idx = [0, 1];
    if (data.wantsWebsite) idx.push(2, 3, 4);
    idx.push(5);
    return idx;
  }, [data.wantsWebsite]);

  const position = Math.max(0, visibleSteps.indexOf(step));
  const progress = ((position + 1) / visibleSteps.length) * 100;
  const isLast = position === visibleSteps.length - 1;

  const go = (dir: 1 | -1) => {
    const next = visibleSteps[position + dir];
    if (next !== undefined) setStep(next);
  };

  const submit = () => {
    onSubmit(data);
    setDone(true);
  };

  const restart = () => {
    setData(emptySurvey);
    setStep(0);
    setDone(false);
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-8">
      {/* Stepper */}
      <div className="mb-4 flex w-full items-center justify-between gap-1 text-sm sm:gap-2">
        {STEPS.map((label, i) => {
          const active = i === step;
          const enabled = visibleSteps.includes(i);
          return (
            <button
              key={label}
              type="button"
              disabled={!enabled}
              onClick={() => enabled && setStep(i)}
              className={cn(
                "flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-1 py-1.5 transition sm:justify-start sm:px-2",
                !enabled && "opacity-40",
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition",
                  active ? "bg-primary text-primary-foreground shadow-soft" : "bg-muted text-muted-foreground",
                )}
              >
                {i + 1}
              </span>
              <span
                className={cn(
                  "hidden truncate sm:inline",
                  active ? "font-semibold text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Progress */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted/60">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="surface-elegant mt-6 p-6 sm:p-8">
        <p className="mb-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Paso {position + 1} de {STEPS.length} · {STEPS[step]}
        </p>

        {step === 0 && (
          <Section title="Contacto" desc="¿Con quién coordinamos el diagnóstico?">
            <Field label="Nombre del contacto">
              <TextInput value={data.contactName} onChange={(e) => set("contactName", e.target.value)} placeholder="Dra. Camila Rojas" />
            </Field>
            <Field label="Email">
              <TextInput type="email" value={data.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} placeholder="contacto@clinica.cl" />
            </Field>
            <Field label="Teléfono">
              <TextInput value={data.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} placeholder="+56 9 1234 5678" />
            </Field>
          </Section>
        )}

        {step === 1 && (
          <Section title="Negocio" desc="Datos de la clínica veterinaria en Santiago.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nombre del negocio">
                <TextInput value={data.businessName} onChange={(e) => set("businessName", e.target.value)} placeholder="Clínica Veterinaria Providencia" />
              </Field>
              <Field label="Razón social">
                <TextInput value={data.legalName} onChange={(e) => set("legalName", e.target.value)} placeholder="Vet Providencia SpA" />
              </Field>
              <Field label="Dirección">
                <TextInput value={data.address} onChange={(e) => set("address", e.target.value)} placeholder="Av. Providencia 1234, Santiago" />
              </Field>
              <Field label="Teléfono">
                <TextInput value={data.businessPhone} onChange={(e) => set("businessPhone", e.target.value)} placeholder="+56 2 2345 6789" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Horario de atención">
                  <TextInput value={data.schedule} onChange={(e) => set("schedule", e.target.value)} />
                </Field>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold">Público objetivo <span className="font-normal text-muted-foreground">· recomendado para Santiago</span></p>
              <div className="grid gap-2 sm:grid-cols-3">
                {AUDIENCES.map((a) => (
                  <CheckCard key={a} label={a} checked={data.audiences.includes(a)} onToggle={() => set("audiences", toggle(data.audiences, a))} />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold">¿Qué alcance quiere solicitar?</p>
              <ToggleRow
                icon={<Globe className="size-5" />}
                title="Solicitar sitio web"
                subtitle="Sitio corporativo completo con páginas core, Google Maps, WhatsApp, formulario, widget de accesibilidad WCAG 2.1 AA y add-ons opcionales."
                checked={data.wantsWebsite}
                onChange={(v) => set("wantsWebsite", v)}
              />
            </div>
          </Section>
        )}

        {step === 2 && (
          <Section title="Presencia digital" desc="Identidad de marca y activos digitales existentes.">
            <div className="space-y-2">
              <p className="text-sm font-semibold">¿Tiene dominio propio?</p>
              <div className="flex gap-2">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    onClick={() => set("hasDomain", v)}
                    className={cn(
                      "rounded-lg border px-4 py-2 text-sm font-semibold transition",
                      data.hasDomain === v ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card text-muted-foreground",
                    )}
                  >
                    {v ? "Sí" : "No"}
                  </button>
                ))}
              </div>
              {data.hasDomain && (
                <Field label="Dominio">
                  <TextInput value={data.domain} onChange={(e) => set("domain", e.target.value)} placeholder="www.miclinica.cl" />
                </Field>
              )}
            </div>
            <Field label="Correo empresa">
              <TextInput value={data.companyEmail} onChange={(e) => set("companyEmail", e.target.value)} placeholder="hola@miclinica.cl" />
            </Field>
            <div className="space-y-2">
              <p className="text-sm font-semibold">Tono de marca</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {TONES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => set("tone", t.value)}
                    className={cn(
                      "rounded-xl border px-3 py-3 text-sm font-semibold transition",
                      data.tone === t.value ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <Field label="Preferencia de colores" hint="Sugerencia: Azul y Turquesa">
              <TextInput value={data.colorPreference} onChange={(e) => set("colorPreference", e.target.value)} placeholder="Azul y Turquesa" />
            </Field>
          </Section>
        )}

        {step === 3 && (
          <Section title="Especialidades" desc="Seleccione las áreas clínicas que ofrece.">
            <div className="grid gap-2 sm:grid-cols-2">
              {SPECIALTIES.map((s) => (
                <CheckCard key={s} label={s} checked={data.specialties.includes(s)} onToggle={() => set("specialties", toggle(data.specialties, s))} />
              ))}
            </div>
          </Section>
        )}

        {step === 4 && (
          <Section title="Funcionalidades avanzadas" desc="Add-ons, pagos y módulos de inteligencia artificial.">
            <Group title="Add-ons recomendados">
              {ADDONS.map((a) => (
                <CheckCard key={a} label={a} checked={data.addons.includes(a)} onToggle={() => set("addons", toggle(data.addons, a))} />
              ))}
            </Group>
            <Group title="Pasarelas de pago">
              {GATEWAYS.map((g) => (
                <CheckCard key={g} label={g} checked={data.gateways.includes(g)} onToggle={() => set("gateways", toggle(data.gateways, g))} />
              ))}
            </Group>
            <Group title="Módulos de IA recomendados">
              {AI_MODULES.map((m) => (
                <CheckCard key={m} label={m} checked={data.aiModules.includes(m)} onToggle={() => set("aiModules", toggle(data.aiModules, m))} />
              ))}
            </Group>
          </Section>
        )}

        {step === 5 && (
          <Section title="Automatización operativa" desc="Eficiencia administrativa y back-office.">
            <ToggleRow
              icon={<Cog className="size-5" />}
              title="Automatización operativa"
              subtitle="Diagnóstico de cuellos de botella y roadmap modular: SII, Fintoc/Belvo, ERP, Previred, OCR."
              checked={data.wantsAutomation}
              onChange={(v) => set("wantsAutomation", v)}
            />
            {data.wantsAutomation && (
              <Group title="Procesos automatizables recomendados">
                {PROCESSES.map((p) => (
                  <CheckCard key={p} label={p} checked={data.processes.includes(p)} onToggle={() => set("processes", toggle(data.processes, p))} />
                ))}
              </Group>
            )}
          </Section>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          {position > 0 ? (
            <GhostButton onClick={() => go(-1)}>
              <ArrowLeft className="size-4" /> Atrás
            </GhostButton>
          ) : (
            <span />
          )}
          {isLast ? (
            <PrimaryButton onClick={submit}>
              <Send className="size-4" /> Solicitar diagnóstico y propuesta
            </PrimaryButton>
          ) : (
            <PrimaryButton onClick={() => go(1)}>
              Continuar <ArrowRight className="size-4" />
            </PrimaryButton>
          )}
        </div>
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 shrink-0" />
        {LEGAL_TEXT}
      </p>

      {done && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4">
          <div className="surface-elegant w-full max-w-md p-8 text-center">

            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="size-8" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold">Diagnóstico recibido</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Nuestro equipo consultor revisará su información y le enviará el diagnóstico junto a la propuesta comercial
              dentro de <strong className="text-foreground">48 horas hábiles</strong>.
            </p>
            <PrimaryButton className="mt-6 w-full" onClick={restart}>
              Volver
            </PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      </div>
      {children}
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">{title}</p>
      <div className="grid gap-2 sm:grid-cols-2">{children}</div>
    </div>
  );
}
