"use client";

import { PrivyProvider, usePrivy } from "@privy-io/react-auth";
import { useEffect } from "react";
import { LocalIdentityProvider, useLocalIdentity } from "@/components/auth/local-identity";

function PrivyIdentityBridge() {
  const { ready, authenticated, user, login, logout } = usePrivy();
  const { setIdentity } = useLocalIdentity();
  const email = user?.email?.address ?? "creator@nomadstore.local";
  const userId = user?.id ?? "demo-user";

  useEffect(() => {
    if (ready && authenticated && user?.id) {
      setIdentity({ userId, email });
    }
  }, [authenticated, email, ready, setIdentity, user?.id, userId]);

  if (!ready) {
    return null;
  }

  if (!authenticated) {
    return (
      <div className="fixed bottom-4 right-4 z-50 retro-panel-sm bg-[var(--paper-soft)] p-3">
        <button
          type="button"
          onClick={login}
          className="focusable min-h-10 border-2 border-[var(--ink)] bg-[var(--audd)] px-3 text-sm text-[var(--paper-soft)]"
        >
          Sign in with Privy
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 retro-panel-sm max-w-[260px] bg-[var(--paper-soft)] p-3 text-xs">
      <p className="mb-2 truncate">Privy: {email}</p>
      <button
        type="button"
        onClick={logout}
        className="focusable min-h-10 border-2 border-[var(--ink)] bg-[var(--paper)] px-3"
      >
        Sign out
      </button>
    </div>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

  if (!appId) {
    return <LocalIdentityProvider>{children}</LocalIdentityProvider>;
  }

  return (
    <PrivyProvider
      appId={appId}
      config={{
        loginMethods: ["email", "wallet"],
        appearance: {
          theme: "light",
          accentColor: "#147c55"
        }
      }}
    >
      <LocalIdentityProvider>
        <PrivyIdentityBridge />
        {children}
      </LocalIdentityProvider>
    </PrivyProvider>
  );
}
