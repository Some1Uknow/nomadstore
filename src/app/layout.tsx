import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/auth/app-providers";

export const metadata: Metadata = {
  title: "NomadStore",
  description: "AUDD-native creator commerce on Solana"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
