export function normaliseReg(reg: string): string {
  return reg.toUpperCase().replace(/\s/g, "");
}

export function isPlausibleReg(reg: string): boolean {
  const norm = normaliseReg(reg);
  return /^[A-Z0-9]{2,8}$/.test(norm);
}
// UK number plate formats: current (AB12 CDE), prefix (A123 BCD), suffix (ABC 123D) and dateless
// (ABC 123, 1234 AB). Letters I and Q aren't checked strictly; this catches typos, not fraud.
const UK_FORMATS = [
  /^[A-Z]{2}[0-9]{2}[A-Z]{3}$/,
  /^[A-Z][0-9]{1,3}[A-Z]{3}$/,
  /^[A-Z]{3}[0-9]{1,3}[A-Z]$/,
  /^[A-Z]{1,3}[0-9]{1,4}$/,
  /^[0-9]{1,4}[A-Z]{1,3}$/,
];

export function isUkReg(reg: string): boolean {
  const norm = normaliseReg(reg);
  return UK_FORMATS.some((re) => re.test(norm));
}

// Puts the space where it goes on the plate, once the reg is recognisable.
export function formatUkReg(reg: string): string {
  const n = normaliseReg(reg).replace(/[^A-Z0-9]/g, "").slice(0, 7);
  if (/^[A-Z]{2}[0-9]{2}[A-Z]{1,3}$/.test(n)) return `${n.slice(0, 4)} ${n.slice(4)}`;
  if (/^[A-Z][0-9]{1,3}[A-Z]{3}$/.test(n)) return `${n.slice(0, n.length - 3)} ${n.slice(-3)}`;
  if (/^[A-Z]{3}[0-9]{1,3}[A-Z]$/.test(n)) return `${n.slice(0, 3)} ${n.slice(3)}`;
  const lead = n.match(/^([A-Z]{1,3})([0-9]{1,4})$/) ?? n.match(/^([0-9]{1,4})([A-Z]{1,3})$/);
  if (lead) return `${lead[1]} ${lead[2]}`;
  return n;
}
