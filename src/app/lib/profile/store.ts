// Cadastro provisório no navegador, até existir login no Supabase.
export type Profile = {
  name: string;
  document: string;
  email: string;
  phone: string;
  city: string;
};

const STORAGE_KEY = "dashcontabil:cadastro";
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedProfile: Profile | null = null;

export function getProfile() {
  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedProfile = raw ? JSON.parse(raw) : null;
    } catch {
      cachedProfile = null;
    }
  }

  return cachedProfile;
}

export function subscribeProfile(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function saveProfile(profile: Profile) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  listeners.forEach((listener) => listener());
}
