// src/lib/loadingEmitter.js
const listeners = new Set();

export const loadingEmitter = {
  on: (callback) => listeners.add(callback),
  off: (callback) => listeners.delete(callback),
  emit: (isLoading) => listeners.forEach((callback) => callback(isLoading)),
};
