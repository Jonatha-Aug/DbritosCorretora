import { readStorage, writeStorage } from './storage.js';

const storageKey = 'd-britos-leads';

export function createLead(lead) {
  const leads = readStorage(storageKey, []);
  const newLead = {
    id: crypto.randomUUID(),
    status: 'novo',
    createdAt: new Date().toISOString(),
    ...lead,
  };

  return writeStorage(storageKey, [newLead, ...leads])[0];
}

export function getLeads() {
  return readStorage(storageKey, []);
}

export function updateLeadStatus(leadId, status) {
  const leads = readStorage(storageKey, []);
  const updatedLeads = leads.map((lead) => (lead.id === leadId ? { ...lead, status } : lead));

  writeStorage(storageKey, updatedLeads);
  return updatedLeads.find((lead) => lead.id === leadId) || null;
}
