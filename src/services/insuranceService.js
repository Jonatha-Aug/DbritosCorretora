import { readStorage, writeStorage } from './storage.js';

const storageKey = 'd-britos-insurance-plans';

const defaultPlans = [
  { id: 'auto', name: 'Seguro Auto', status: 'ativo' },
  { id: 'residencial', name: 'Seguro Residencial', status: 'ativo' },
  { id: 'vida', name: 'Seguro Vida', status: 'ativo' },
  { id: 'empresarial', name: 'Seguro Empresarial', status: 'ativo' },
  { id: 'saude', name: 'Seguro Saúde', status: 'ativo' },
  { id: 'viagem', name: 'Seguro Viagem', status: 'ativo' },
];

export function getInsurancePlans() {
  return readStorage(storageKey, defaultPlans);
}

export function updateInsurancePlan(plan) {
  const plans = getInsurancePlans();
  const exists = plans.some((currentPlan) => currentPlan.id === plan.id);
  const updatedPlans = exists
    ? plans.map((currentPlan) => (currentPlan.id === plan.id ? { ...currentPlan, ...plan } : currentPlan))
    : [plan, ...plans];

  return writeStorage(storageKey, updatedPlans);
}
