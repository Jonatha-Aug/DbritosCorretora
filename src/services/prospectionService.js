import { readStorage, writeStorage } from './storage.js';

const storageKey = 'd-britos-cold-leads';

function getScoreLabel(score) {
  if (score >= 70) {
    return 'alta';
  }

  if (score >= 40) {
    return 'media';
  }

  return 'baixa';
}

function createMockLead(form, index) {
  const score = Math.min(100, 42 + index * 17 + form.category.length);
  const city = form.city.trim();
  const state = form.state.trim().toUpperCase();
  const category = form.category.trim();
  const hasWebsite = index % 2 === 0;

  return {
    id: crypto.randomUUID(),
    companyName: `${category} ${city} ${index + 1}`,
    category,
    city,
    state,
    phone: `11972${index}17565`,
    whatsapp: `5511972${index}17565`,
    website: hasWebsite ? `https://empresa-${index + 1}.com.br` : '',
    instagram: `https://www.instagram.com/${category.toLowerCase().replaceAll(' ', '')}${index + 1}`,
    googleMapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(`${category} ${city} ${state}`)}`,
    hasWebsite,
    hasWhatsApp: true,
    rating: Number((4.1 + index * 0.2).toFixed(1)),
    reviewsCount: 18 + index * 31,
    opportunityScore: score,
    scoreLabel: getScoreLabel(score),
    reason: hasWebsite
      ? 'Empresa ativa com presença digital e potencial para seguro empresarial.'
      : 'Empresa sem site identificado, com oportunidade para abordagem consultiva.',
    status: 'novo',
    createdAt: new Date().toISOString(),
  };
}

export async function searchColdLeads(form) {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 700);
  });

  const generatedLeads = Array.from({ length: 5 }, (_, index) => createMockLead(form, index));
  const existingLeads = readStorage(storageKey, []);

  return writeStorage(storageKey, [...generatedLeads, ...existingLeads]);
}

export function getColdLeads() {
  return readStorage(storageKey, []);
}

export function updateColdLeadStatus(leadId, status) {
  const leads = readStorage(storageKey, []);
  const updatedLeads = leads.map((lead) => (lead.id === leadId ? { ...lead, status } : lead));

  writeStorage(storageKey, updatedLeads);
  return updatedLeads.find((lead) => lead.id === leadId) || null;
}

export function saveColdLead(leadId) {
  return updateColdLeadStatus(leadId, 'cliente_potencial');
}

export function discardColdLead(leadId) {
  return updateColdLeadStatus(leadId, 'descartado');
}
