"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type LocalIdentity = {
  userId: string;
  email: string;
  setIdentity: (identity: { userId: string; email: string }) => void;
  apiHeaders: HeadersInit;
};

const identityContext = createContext<LocalIdentity | null>(null);

const defaultIdentity = {
  userId: "demo-user",
  email: "creator@nomadstore.local"
};

export function LocalIdentityProvider({ children }: { children: React.ReactNode }) {
  const [identity, setIdentityState] = useState(defaultIdentity);

  useEffect(() => {
    const stored = window.localStorage.getItem("nomadstore.identity");
    if (stored) {
      setIdentityState(JSON.parse(stored));
    }
  }, []);

  const setIdentity = useCallback((nextIdentity: { userId: string; email: string }) => {
    setIdentityState((current) => {
      if (current.userId === nextIdentity.userId && current.email === nextIdentity.email) {
        return current;
      }

      window.localStorage.setItem("nomadstore.identity", JSON.stringify(nextIdentity));
      return nextIdentity;
    });
  }, []);

  const value = useMemo<LocalIdentity>(
    () => ({
      ...identity,
      setIdentity,
      apiHeaders: {
        "x-nomad-user-id": identity.userId
      }
    }),
    [identity, setIdentity]
  );

  return <identityContext.Provider value={value}>{children}</identityContext.Provider>;
}

export function useLocalIdentity() {
  const value = useContext(identityContext);

  if (!value) {
    throw new Error("useLocalIdentity must be used within LocalIdentityProvider.");
  }

  return value;
}
