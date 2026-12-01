import { STORAGE_KEY } from './calendar.mjs';

export function createExperience(preview = false) {
  return {
    preview,
    storageKey: preview ? `${STORAGE_KEY}-demo` : STORAGE_KEY,
    now: (realNow = new Date()) => preview ? new Date('2026-12-25T12:00:00-05:00') : realNow
  };
}
