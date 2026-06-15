import { readStorage, writeStorage } from './storage.js';

const storageKey = 'd-britos-auth';

export function login({ email, password }) {
  if (email !== 'admin@dbritos.com.br' || password !== 'admin123') {
    throw new Error('Credenciais inválidas.');
  }

  return writeStorage(storageKey, {
    token: 'mock-jwt-token',
    user: { email, name: 'Administrador' },
  });
}

export function getSession() {
  return readStorage(storageKey, null);
}

export function logout() {
  localStorage.removeItem(storageKey);
}
