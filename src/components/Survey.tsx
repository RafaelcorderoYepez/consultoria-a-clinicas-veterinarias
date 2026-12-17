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
import { OptionPicker, PALETTE_CUSTOM_LABEL, PALETTE_PRESETS, Field, GhostButton, PrimaryButton, SurveyHero, SurveyStepper, TextArea, TextInput, ToggleRow, heroSubtitle } from "./survey-kit";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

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
  const isLast = position === visibleSteps.length - 1;

  const go = (dir: 1 | -1) => {
    if (dir === 1) {
      if (step === 0 && (!data.contactName.trim() || !/\S+@\S+\.\S+/.test(data.contactEmail))) {
        toast.error("Complete el nombre y un email de contacto válido.");
        return;
      }
      if (step === 1 && !data.businessName.trim()) {
        toast.error("Ingrese el nombre de la clínica.");
        return;
      }
      if (step === 1 && data.audiences.length === 0) {
        toast.error("Seleccione al menos un público objetivo.");
        return;
      }
      if (step === 2 && !data.tone) {
        toast.error("Seleccione el tono de marca.");
        return;
      }
      if (step === 2 && !data.colorPreference.trim()) {
        toast.error("Elija una paleta de colores o escriba su combinación.");
        return;
      }
      if (step === 2 && data.hasDomain && !data.domain.trim()) {
        toast.error("Indique el dominio actual.");
        return;
      }
    }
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
      <Toaster />
      <div className="pt-10 pb-8">
        <SurveyHero
          title="Diagnóstico tecnológico de su clínica"
          subtitle={heroSubtitle(visibleSteps.length, "clínica veterinaria")}
        />
      </div>
      <SurveyStepper steps={visibleSteps.map((i) => STEPS[i] ?? "")} current={position} />

      <div className="surface-elegant mt-6 p-6 sm:p-8">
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

            <Field label="Propuesta de valor / concepto">
              <TextArea rows={3} value={data.valueProposition} onChange={(e) => set("valueProposition", e.target.value)} placeholder="Ej.: Medicina preventiva cercana, con foco en mascotas senior y urgencias 24/7" />
            </Field>

            <div className="space-y-2">
              <p className="text-sm font-semibold">Público objetivo <span className="font-normal text-muted-foreground">· recomendado para Santiago</span></p>
              <OptionPicker multiple cols={3} options={AUDIENCES} value={data.audiences} onChange={(v) => set("audiences", v)} />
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
            <Field label="Preferencia de colores" hint="Elija una paleta o describa su propia combinación">
              <OptionPicker options={PALETTE_PRESETS} value={data.colorPreference} onChange={(v) => set("colorPreference", v)} custom={PALETTE_CUSTOM_LABEL} />
            </Field>
          </Section>
        )}

        {step === 3 && (
          <Section title="Especialidades" desc="Seleccione las áreas clínicas que ofrece.">
            <OptionPicker multiple cols={2} options={SPECIALTIES} value={data.specialties} onChange={(v) => set("specialties", v)} />
          </Section>
        )}

        {step === 4 && (
          <Section title="Funcionalidades avanzadas" desc="Add-ons, pagos y módulos de inteligencia artificial.">
            <Group title="Add-ons recomendados">
              <OptionPicker multiple cols={2} options={ADDONS} value={data.addons} onChange={(v) => set("addons", v)} />
            </Group>
            <Group title="Pasarelas de pago">
              <OptionPicker multiple cols={2} options={GATEWAYS} value={data.gateways} onChange={(v) => set("gateways", v)} />
            </Group>
            <Group title="Módulos de IA recomendados">
              <OptionPicker multiple cols={2} options={AI_MODULES} value={data.aiModules} onChange={(v) => set("aiModules", v)} />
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
                <OptionPicker multiple cols={2} options={PROCESSES} value={data.processes} onChange={(v) => set("processes", v)} />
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
      {children}
    </div>
  );
}
