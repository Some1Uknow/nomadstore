import BigNumber from "bignumber.js";

export function formatAud(cents: number) {
  return `A$${(cents / 100).toLocaleString("en-AU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export function formatAudd(cents: number) {
  return `${formatAud(cents).replace("A$", "$")} AUDD`;
}

export function centsToAuddBaseUnits(cents: number, decimals: number) {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new Error("Amount must be a non-negative integer in cents.");
  }

  const unitsPerAud = new BigNumber(10).pow(decimals);
  return new BigNumber(cents).div(100).times(unitsPerAud).integerValue().toFixed(0);
}

export function centsToAuddAmount(cents: number) {
  return new BigNumber(cents).div(100);
}
