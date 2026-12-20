import crypto from "crypto";

export function generate12DigitId() {
  return crypto.randomInt(100_000_000_000, 1_000_000_000_000);
}
