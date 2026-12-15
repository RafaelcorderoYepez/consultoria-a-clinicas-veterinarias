import type { Lead, SurveyData } from "./vet-types";
import { OTHER_DEFAULT_PRICE, splitOthers } from "survey-kit/kit";

export interface PriceLine {
  label: string;
  qty: number;
  unit: number;
  /** Precio unitario calculado por el motor, antes de ajustes del consultor. */
  base: number;
  overridden: boolean;
}

export const CLP = (n: number) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);

const BASE_SITE = 1_450_000;
const SPECIALTY_PAGE = 95_000;
const ADDON_PRICE: Record<string, number> = {
  "Agendamiento de citas online con recordatorios": 780_000,
  "Portal del paciente / historial digital": 1_150_000,
  "Chatbot de triaje y FAQs con IA": 690_000,
  "e-Commerce de alimentos y medicamentos": 1_390_000,
};
const GATEWAY_PRICE = 240_000;
const AI_PRICE: Record<string, number> = {
  "Asistente virtual de triaje 24/7": 890_000,
  "Generador automático de resúmenes de consulta por voz": 1_050_000,
  "Motor de recomendación de cuidado preventivo": 640_000,
};
const PROCESS_PRICE: Record<string, number> = {
  "Integración con SII y DTE": 950_000,
  "Conciliación bancaria automática": 820_000,
  "Gestión de inventario y caducidad de fármacos": 740_000,
  "Recordatorios multicanal de vacunación y controles (anti no-show)": 560_000,
};
const AUTOMATION_DIAGNOSIS = 480_000;

type RawLine = Pick<PriceLine, "label" | "qty" | "unit">;

function buildRawLines(d: SurveyData): RawLine[] {
  const lines: RawLine[] = [];
  /** Cada "Otros" marcado es una línea aparte, con precio base editable por el consultor. */
  const others = (cat: string, list: string[]) =>
    splitOthers(list).others.forEach((t) =>
      lines.push({ label: `Otros (${cat}): ${t || "sin especificar"}`, qty: 1, unit: OTHER_DEFAULT_PRICE }),
    );
  const spec = splitOthers(d.specialties).regular;
  const addons = splitOthers(d.addons).regular;
  const gateways = splitOthers(d.gateways).regular;
  const ai = splitOthers(d.aiModules).regular;
  const procs = splitOthers(d.processes).regular;
  if (d.wantsWebsite) {
    lines.push({
      label: "Sitio corporativo (core + Maps + WhatsApp + formulario + WCAG 2.1 AA)",
      qty: 1,
      unit: BASE_SITE,
    });
    if (spec.length) lines.push({ label: "Landing por especialidad clínica", qty: spec.length, unit: SPECIALTY_PAGE });
    others("especialidad", d.specialties);
    addons.forEach((a) => lines.push({ label: `Add-on: ${a}`, qty: 1, unit: ADDON_PRICE[a] ?? 500_000 }));
    others("add-on", d.addons);
    if (gateways.length)
      lines.push({ label: `Integración pasarelas (${gateways.join(", ")})`, qty: gateways.length, unit: GATEWAY_PRICE });
    others("pasarela de pago", d.gateways);
    ai.forEach((m) => lines.push({ label: `Módulo IA: ${m}`, qty: 1, unit: AI_PRICE[m] ?? 700_000 }));
    others("módulo IA", d.aiModules);
  }
  if (d.wantsAutomation) {
    lines.push({ label: "Diagnóstico de cuellos de botella y roadmap modular", qty: 1, unit: AUTOMATION_DIAGNOSIS });
    procs.forEach((p) => lines.push({ label: `Automatización: ${p}`, qty: 1, unit: PROCESS_PRICE[p] ?? 600_000 }));
    others("automatización", d.processes);
  }
  return lines;
}

/** Líneas del motor con los precios unitarios ajustados por el consultor aplicados. */
export function buildPriceLines(d: SurveyData, overrides: Record<string, number> = {}): PriceLine[] {
  return buildRawLines(d).map((l) => {
    const o = overrides[l.label];
    const has = typeof o === "number" && Number.isFinite(o) && o >= 0;
    return { ...l, base: l.unit, unit: has ? Math.round(o) : l.unit, overridden: has && Math.round(o) !== l.unit };
  });
}

export function priceTotals(lead: Lead) {
  const lines = buildPriceLines(lead.data, lead.priceOverrides);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.unit, 0);
  const discount = Math.round((subtotal * (lead.discountPct || 0)) / 100);
  const net = subtotal - discount;
  const iva = Math.round(net * 0.19);
  return { lines, subtotal, discount, net, iva, total: net + iva };
}

export function autoDiagnosis(d: SurveyData): string {
  const parts: string[] = [];
  parts.push(
    `${d.businessName || "La clínica"} opera en Santiago atendiendo principalmente a ${
      d.audiences.length ? d.audiences.join(", ").toLowerCase() : "público general de tutores de mascotas"
    }.`,
  );
  if (d.wantsWebsite) {
    parts.push(
      `No cuenta con una presencia digital que convierta: se requiere un sitio corporativo con páginas core, ficha de Google Maps, contacto por WhatsApp, formulario y widget de accesibilidad WCAG 2.1 AA${
        d.hasDomain && d.domain ? ` sobre el dominio ${d.domain}` : " incluyendo registro de dominio"
      }.`,
    );
    if (d.specialties.length)
      parts.push(`Las ${d.specialties.length} especialidades declaradas no tienen contenido indexable propio, lo que limita la captación por búsqueda local.`);
    if (d.addons.includes("Agendamiento de citas online con recordatorios"))
      parts.push("El agendamiento telefónico genera fricción y no-shows evitables; se recomienda reserva online con recordatorios automáticos.");
  } else {
    parts.push("El foco declarado no es el sitio web, sino la eficiencia operativa interna.");
  }
  if (d.wantsAutomation) {
    parts.push(
      `Se detectan cuellos de botella administrativos abordables con un roadmap modular (SII, Fintoc/Belvo, ERP, Previred, OCR) sobre ${d.processes.length || "los"} procesos priorizados.`,
    );
  }
  parts.push("Impacto esperado: mayor captación local, reducción de no-shows y menos horas administrativas por semana.");
  return parts.join(" ");
}
