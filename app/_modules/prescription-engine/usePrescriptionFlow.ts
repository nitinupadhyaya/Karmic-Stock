import { PrescriptionState } from './types';
import { setReturnTo } from './redirect';

const STORAGE_KEY = 'activePrescription';

export function usePrescriptionFlow(moduleId: string) {

  const saveState = (state: Omit<PrescriptionState, 'moduleId'>) => {
    const payload: PrescriptionState = {
      moduleId,
      ...state,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  };

  const loadState = (): PrescriptionState | null => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };

  const requireAuth = (returnPath: string) => {
    setReturnTo(returnPath);
    window.location.href = '/auth';
  };

  return {
    saveState,
    loadState,
    requireAuth,
  };
}
