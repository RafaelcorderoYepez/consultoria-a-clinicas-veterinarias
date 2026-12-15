import type { Lead } from "./vet-types";
import { CLP, priceTotals } from "./pricing";
import { TONES } from "./vet-types";

const list = (items: string[]) => (items.length ? items.map((i) => `- ${i}`).join("\n") : "- (No seleccionado)");

const today = () => new Date().toLocaleDateString("es-CL", { day: "2-digit", month: "long", year: "numeric" });
const validUntil = () =>
  new Date(Date.now() + 30 * 86400000).toLocaleDateString("es-CL", { day: "2-digit", month: "long", year: "numeric" });

export function websitePRD(lead: Lead): string {
  const d = lead.data;
  const tone = TONES.find((t) => t.value === d.tone)?.label ?? "";
  return `# Website PRD — ${d.businessName || "Clínica Veterinaria"}

## 1. Datos base
- **Razón social:** ${d.legalName || "—"}
- **Dirección:** ${d.address || "—"} (Santiago de Chile)
- **Teléfono:** ${d.businessPhone || "—"}
- **Horario:** ${d.schedule || "—"}
- **Propuesta de valor / concepto:** ${d.valueProposition || "—"}
- **Contacto:** ${d.contactName || "—"} · ${d.contactEmail || "—"} · ${d.contactPhone || "—"}
- **Público objetivo:**
${list(d.audiences)}

## 2. Identidad y presencia digital
- **Dominio propio:** ${d.hasDomain ? `Sí — ${d.domain || "por definir"}` : "No — se gestiona registro"}
- **Correo empresa:** ${d.companyEmail || "—"}
- **Tono de marca:** ${tone}
- **Preferencia de colores:** ${d.colorPreference || "Azul y Turquesa"}

## 3. Alcance del sitio
- Páginas core: Home, Nosotros, Servicios, Equipo, Contacto.
- Integración Google Maps con ficha de la clínica.
- Botón flotante de WhatsApp.
- Formulario de contacto con validación y aviso Ley 19.628.
- Widget de accesibilidad WCAG 2.1 AA (tipografía, contraste, modo dislexia).
- SEO local Santiago: metadatos, schema LocalBusiness, sitemap.

## 4. Especialidades (landing por especialidad)
${list(d.specialties)}

## 5. Funcionalidades avanzadas
### Add-ons
${list(d.addons)}
### Pasarelas de pago
${list(d.gateways)}
### Módulos de IA
${list(d.aiModules)}

## 6. Requisitos no funcionales
- Performance: LCP < 2.5s en 4G.
- Accesibilidad: WCAG 2.1 AA verificada.
- Seguridad: HTTPS, hardening de formularios, respaldo diario.
- Analítica: GA4 + eventos de conversión (agenda, WhatsApp, formulario).

_Documento generado el ${today()}._
`;
}

export function automationBlueprint(lead: Lead): string {
  const d = lead.data;
  if (!d.wantsAutomation)
    return `# Automation Blueprint — ${d.businessName || "Clínica Veterinaria"}\n\nEl cliente no solicitó el módulo de automatización operativa en esta etapa.\n`;
  return `# Automation Blueprint — ${d.businessName || "Clínica Veterinaria"}

## 1. Diagnóstico de cuellos de botella
${lead.diagnosis}

## 2. Procesos priorizados
${list(d.processes)}

## 3. Roadmap modular
| Módulo | Integraciones | Sprint |
| --- | --- | --- |
| Facturación electrónica | SII / DTE | Sprint 1 |
| Conciliación bancaria | Fintoc, Belvo | Sprint 1 |
| Inventario y farmacia | ERP, OCR de guías | Sprint 2 |
| Personas y remuneraciones | Previred | Sprint 2 |
| Recordatorios multicanal | WhatsApp API, Email, SMS | Sprint 3 |

## 4. Métricas de éxito
- Reducción de horas administrativas semanales ≥ 30%.
- Tasa de no-show < 8%.
- Conciliación bancaria diaria automatizada al 95%.

## 5. Riesgos y dependencias
- Disponibilidad de certificado digital para SII.
- Credenciales de banco y ERP entregadas por el cliente.
- Calidad de los datos históricos a migrar.

_Documento generado el ${today()}._
`;
}

export function commercialProposal(lead: Lead): string {
  const d = lead.data;
  const t = priceTotals(lead);
  const tone = TONES.find((x) => x.value === d.tone)?.label ?? "";
  return `# Propuesta comercial — ${d.businessName || "Clínica Veterinaria"}

**Cliente:** ${d.businessName || "—"} (${d.legalName || "—"})
**Contacto:** ${d.contactName || "—"} · ${d.contactEmail || "—"} · ${d.contactPhone || "—"}
**Dirección:** ${d.address || "—"}, Santiago de Chile
**Fecha:** ${today()} · **Vigencia:** hasta ${validUntil()}

## 1. Resumen ejecutivo
${lead.diagnosis}

## 2. Objetivo
Implementar una plataforma digital y operativa que aumente la captación de pacientes en Santiago, reduzca la carga administrativa y entregue una experiencia accesible y confiable a los tutores de mascotas.

## 3. Alcance web detallado
${
  d.wantsWebsite
    ? `- Sitio corporativo con páginas core (Home, Nosotros, Servicios, Equipo, Contacto).
- Google Maps, WhatsApp, formulario de contacto con consentimiento Ley 19.628.
- Widget de accesibilidad WCAG 2.1 AA.
- Tono de marca: ${tone}. Paleta: ${d.colorPreference || "Azul y Turquesa"}.
- Dominio: ${d.hasDomain ? d.domain || "por definir" : "registro incluido"} · Correo: ${d.companyEmail || "—"}`
    : "- No aplica en esta etapa."
}

### 3.1 Especialidades
${list(d.specialties)}

### 3.2 Add-ons
${list(d.addons)}

### 3.3 Pasarelas de pago
${list(d.gateways)}

### 3.4 Módulos de IA
${list(d.aiModules)}

### 3.5 Automatización operativa
${d.wantsAutomation ? list(d.processes) : "- No solicitada."}

## 4. Inversión detallada
| Ítem | Cant. | Valor unitario | Total |
| --- | ---: | ---: | ---: |
${t.lines.map((l) => `| ${l.label} | ${l.qty} | ${CLP(l.unit)} | ${CLP(l.qty * l.unit)} |`).join("\n") || "| Sin ítems | 0 | — | — |"}

- **Subtotal:** ${CLP(t.subtotal)}
- **Descuento (${lead.discountPct || 0}%):** -${CLP(t.discount)}
- **Neto:** ${CLP(t.net)}
- **IVA 19%:** ${CLP(t.iva)}
- **Total:** **${CLP(t.total)}**

## 5. Cumplimiento normativo
- **Ley 19.628** sobre protección de la vida privada: consentimiento explícito y finalidad declarada.
- **Ley 19.799** sobre documentos y firma electrónica.
- **Normativa SII** para documentos tributarios electrónicos.
- **Accesibilidad WCAG 2.1 AA** mediante widget con controles de tipografía, contraste y modo dislexia.

## 6. Plan de trabajo (Sprint Roadmap)
- **Sprint 1 (semanas 1–3):** descubrimiento, arquitectura de información, diseño UI y páginas core.
- **Sprint 2 (semanas 4–6):** especialidades, add-ons, pasarelas e integraciones.
- **Sprint 3 (semanas 7–9):** módulos de IA / automatización, QA de accesibilidad, capacitación y salida a producción.

## 7. Condiciones de pago
${lead.paymentTerms}

## 8. SLA y mantenimiento
- Disponibilidad garantizada: **99,5% uptime** mensual.
- Soporte incidentes **P1 < 4 horas hábiles**; P2 < 1 día hábil.
- Mantenimiento evolutivo y respaldos diarios incluidos por 3 meses.

## 9. Supuestos y exclusiones
- El cliente entrega contenidos, imágenes y credenciales dentro de los primeros 10 días.
- No incluye pauta publicitaria, producción audiovisual ni licencias de terceros.
- Cambios de alcance se cotizan como adenda.

## 10. Notas del consultor
${lead.notes || "—"}

## 11. Aceptación y firma

| Cliente | Consultor |
| --- | --- |
| Nombre: ${d.contactName || "________________"} | Nombre: ________________ |
| RUT: ________________ | RUT: ________________ |
| Firma: ________________ | Firma: ________________ |
| Fecha: ____ / ____ / ______ | Fecha: ____ / ____ / ______ |

---
**Documento confidencial** — uso exclusivo de ${d.businessName || "el cliente"}.
`;
}
