import { company } from '../constants/company.js';
import { readStorage, writeStorage } from './storage.js';

const storageKey = 'd-britos-company';

export function getCompany() {
  return readStorage(storageKey, company);
}

export function updateCompany(data) {
  return writeStorage(storageKey, { ...getCompany(), ...data });
}
