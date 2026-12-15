import { useCallback, useEffect, useState } from "react";
import type { Lead, SurveyData } from "./vet-types";
import { autoDiagnosis } from "./pricing";
import { submitLead } from "@/lib/lead-sync";

const KEY = "vetconsult.leads.v1";

let memory: Lead[] = [];
const listeners = new Set<(l: Lead[]) => void>();

function load(): Lead[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Lead[]) : [];
  } catch {
    return [];
  }
}

function persist(leads: Lead[]) {
  memory = leads;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(leads));
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((fn) => fn(leads));
}

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>(memory);

  useEffect(() => {
    if (!memory.length) memory = load();
    setLeads(memory);
    listeners.add(setLeads);
    return () => {
      listeners.delete(setLeads);
    };
  }, []);

  const addLead = useCallback((data: SurveyData) => {
    const lead: Lead = {
      id: `LEAD-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: "nuevo",
      data,
      diagnosis: autoDiagnosis(data),
      notes: "",
      paymentTerms: "40% a la firma, 30% al inicio del Sprint 2, 30% contra entrega y puesta en producción. Facturación electrónica a 15 días.",
      discountPct: 0,
    };
    persist([lead, ...memory]);
    submitLead({
      sector: "veterinarias",
      source: "consultoria-a-clinicas-veterinarias",
      contact_name: data.contactName,
      company_name: data.businessName,
      email: data.contactEmail,
      phone: data.contactPhone,
      wants_website: data.wantsWebsite,
      wants_automation: data.wantsAutomation,
      answers: data,
    });
    return lead;
  }, []);

  const updateLead = useCallback((id: string, patch: Partial<Lead>) => {
    persist(memory.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }, []);

  return { leads, addLead, updateLead };
}
