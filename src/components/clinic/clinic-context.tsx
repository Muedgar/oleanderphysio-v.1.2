"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  clinics,
  defaultClinicId,
  getClinic,
  type Clinic,
  type ClinicId,
} from "../../../content";

const STORAGE_KEY = "oleander-clinic";

type ClinicContextValue = {
  clinic: Clinic;
  setClinicId: (id: ClinicId) => void;
};

const ClinicContext = createContext<ClinicContextValue | null>(null);

function isClinicId(value: unknown): value is ClinicId {
  return clinics.some((clinic) => clinic.id === value);
}

export function ClinicProvider({ children }: { children: ReactNode }) {
  const [clinicId, setClinicIdState] = useState<ClinicId>(defaultClinicId);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isClinicId(saved)) {
        setClinicIdState(saved);
        return;
      }
      // First visit: guess from the browser's time zone.
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (zone === "Africa/Kigali") setClinicIdState("rwanda");
    } catch {
      // Storage can be unavailable (private mode); keep the default.
    }
  }, []);

  const setClinicId = useCallback((id: ClinicId) => {
    setClinicIdState(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const value = useMemo(
    () => ({ clinic: getClinic(clinicId), setClinicId }),
    [clinicId, setClinicId],
  );

  return <ClinicContext.Provider value={value}>{children}</ClinicContext.Provider>;
}

export function useClinic() {
  const value = useContext(ClinicContext);
  if (!value) {
    return { clinic: getClinic(defaultClinicId), setClinicId: () => {} };
  }
  return value;
}
