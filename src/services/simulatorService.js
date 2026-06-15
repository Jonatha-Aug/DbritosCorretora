import { readStorage, writeStorage } from './storage.js';

const storageKey = 'd-britos-simulator-config';

const defaultConfig = {
  enabledTypes: ['auto', 'residencial', 'vida', 'empresarial', 'saude', 'viagem'],
  submitButtonText: 'Solicitar Cotação',
  successMessage: 'Solicitação recebida. Em breve entraremos em contato.',
};

export function getSimulatorConfig() {
  return readStorage(storageKey, defaultConfig);
}

export function updateSimulatorConfig(config) {
  return writeStorage(storageKey, { ...getSimulatorConfig(), ...config });
}
