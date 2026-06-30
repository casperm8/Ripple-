import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import defaultConfig from "../data/deck-config";

export interface DeckConfig {
  demoUrl: string;
  demoLabel: string;
  contactEmail: string;
  socialHandles: string;
}

interface DeckConfigContextValue {
  config: DeckConfig;
  setConfig: (patch: Partial<DeckConfig>) => void;
}

const DeckConfigContext = createContext<DeckConfigContextValue | null>(null);

export function DeckConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfigState] = useState<DeckConfig>({ ...defaultConfig });

  const setConfig = (patch: Partial<DeckConfig>) =>
    setConfigState((prev) => ({ ...prev, ...patch }));

  return (
    <DeckConfigContext.Provider value={{ config, setConfig }}>
      {children}
    </DeckConfigContext.Provider>
  );
}

export function useDeckConfig(): DeckConfigContextValue {
  const ctx = useContext(DeckConfigContext);
  if (!ctx) throw new Error("useDeckConfig must be used inside DeckConfigProvider");
  return ctx;
}
