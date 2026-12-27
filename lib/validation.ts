export const VALID_TSHIRT_SIZES = [
  "36",
  "38",
  "40",
  "42",
  "44",
] as const;

export function normaliseTshirtSize(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toUpperCase()
    .replace(/\.0$/, "");
}

export function isValidTshirtSize(value: unknown): boolean {
  return VALID_TSHIRT_SIZES.includes(
    normaliseTshirtSize(value) as (typeof VALID_TSHIRT_SIZES)[number]
  );
}

export function isValidMobile(value: unknown): boolean {
  return /^[6-9][0-9]{9}$/.test(String(value ?? "").trim());
}

export function isValidAdultAge(value: unknown): boolean {
  const age = Number(value);
  return Number.isInteger(age) && age >= 18 && age <= 100;
}
