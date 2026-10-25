const small = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
  "twenty-one", "twenty-two"];

/** Spell out small counts in body copy ("fourteen districts"); digits beyond that. */
export const words = (n: number) => small[n] ?? String(n);

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
