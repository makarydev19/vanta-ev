"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type ConfigContextValue = {
  /** Human-readable build summary used to pre-fill the reserve form */
  summary: string;
  setSummary: (s: string) => void;
};

const ConfigContext = createContext<ConfigContextValue | null>(null);

export function ConfigProvider({ children }: { children: ReactNode }) {
  const [summary, setSummary] = useState("");
  const value = useMemo(() => ({ summary, setSummary }), [summary]);
  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
}

export function useConfigSummary(): ConfigContextValue {
  const ctx = useContext(ConfigContext);
  if (!ctx) throw new Error("useConfigSummary must be used inside <ConfigProvider>");
  return ctx;
}
