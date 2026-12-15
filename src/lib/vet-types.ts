export type Tone = "tradicional" | "moderno" | "tecnico" | "calido";

export interface SurveyData {
  // Paso 1
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  // Paso 2
  businessName: string;
  legalName: string;
  address: string;
  businessPhone: string;
  schedule: string;
  /** Propuesta de valor / concepto del negocio (entra al PRD del sitio). */
  valueProposition: string;
  audiences: string[];
  wantsWebsite: boolean;
  // Paso 3
  hasDomain: boolean;
  domain: string;
  companyEmail: string;
  tone: Tone;
  colorPreference: string;
  // Paso 4
  specialties: string[];
  // Paso 5
  addons: string[];
  gateways: string[];
  aiModules: string[];
  // Paso 6
  wantsAutomation: boolean;
  processes: string[];
}

export type LeadStatus = "nuevo" | "en_revision" | "propuesta_enviada";

export interface Lead {
  id: string;
  createdAt: string;
  status: LeadStatus;
  data: SurveyData;
  diagnosis: string;
  notes: string;
  paymentTerms: string;
  discountPct: number;
  /** Precio unitario fijado por el consultor, por ítem (clave = etiqueta del ítem). */
  priceOverrides?: Record<string, number>;
}

export const emptySurvey: SurveyData = {
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  businessName: "",
  legalName: "",
  address: "",
  businessPhone: "",
  schedule: "Lun a Vie 09:00–20:00 · Sáb 10:00–14:00",
  valueProposition: "",
  audiences: [],
  wantsWebsite: true,
  hasDomain: false,
  domain: "",
  companyEmail: "",
  tone: "moderno",
  colorPreference: "",
  specialties: [],
  addons: [],
  gateways: [],
  aiModules: [],
  wantsAutomation: false,
  processes: [],
};

export const AUDIENCES = [
  "Dueños urbanos de mascotas",
  "Familias con animales múltiples",
  "Tutores de mascotas senior",
];

export const SPECIALTIES = [
  "Medicina general y preventiva",
  "Cirugía y traumatología",
  "Imagenología avanzada",
  "Laboratorio clínico",
  "Farmacia y pet shop",
  "Urgencias y hospitalización 24/7",
];

export const ADDONS = [
  "Agendamiento de citas online con recordatorios",
  "Portal del paciente / historial digital",
  "Chatbot de triaje y FAQs con IA",
  "e-Commerce de alimentos y medicamentos",
];

export const GATEWAYS = ["Flow", "Webpay", "Mercado Pago", "Transbank"];

export const AI_MODULES = [
  "Asistente virtual de triaje 24/7",
  "Generador automático de resúmenes de consulta por voz",
  "Motor de recomendación de cuidado preventivo",
];

export const PROCESSES = [
  "Integración con SII y DTE",
  "Conciliación bancaria automática",
  "Gestión de inventario y caducidad de fármacos",
  "Recordatorios multicanal de vacunación y controles (anti no-show)",
];

export const TONES: { value: Tone; label: string }[] = [
  { value: "tradicional", label: "Tradicional / Formal" },
  { value: "moderno", label: "Moderno / Cercano" },
  { value: "tecnico", label: "Técnico / Experto" },
  { value: "calido", label: "Cálido / Consultivo" },
];

export const LEGAL_TEXT =
  "Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros.";

export const STEPS = [
  "Contacto",
  "Negocio",
  "Presencia digital",
  "Especialidades",
  "Web avanzada",
  "Automatización",
];

export const STATUS_LABEL: Record<LeadStatus, string> = {
  nuevo: "Nuevo",
  en_revision: "En revisión",
  propuesta_enviada: "Propuesta enviada",
};
