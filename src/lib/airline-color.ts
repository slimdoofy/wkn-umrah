const PALETTE = ["#dc2626", "#0d9488", "#2563eb", "#c026d3", "#ea580c", "#059669", "#7c3aed", "#b91c1c"];

function hash(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return h;
}

export function airlineColor(name: string): string {
  return PALETTE[hash(name) % PALETTE.length];
}
