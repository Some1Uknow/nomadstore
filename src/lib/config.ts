export const appConfig = {
  appName: "NomadStore",
  baseUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://127.0.0.1:3000",
  solanaRpcUrl: process.env.SOLANA_RPC_URL ?? "https://api.mainnet-beta.solana.com",
  auddMint:
    process.env.AUDD_SOLANA_MINT ??
    "AUDDttiEpCydTm7joUMbYddm72jAWXZnCpPZtDoxqBSw",
  auddDecimals: Number(process.env.AUDD_DECIMALS ?? "6"),
  allowMockPayments: process.env.ALLOW_MOCK_PAYMENTS !== "false",
  allowDevAuth: process.env.ALLOW_DEV_AUTH !== "false",
  adminUserIds: (process.env.ADMIN_USER_IDS ?? "demo-user")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
};

export function assertMainnetAuddConfig() {
  if (process.env.NODE_ENV === "production" && appConfig.auddMint.startsWith("So111")) {
    throw new Error("AUDD_SOLANA_MINT must be set to the official AUDD mint in production.");
  }
}
