export function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

// "2026-11" -> "11/2026"
export function formatMonth(month: string) {
  return month.split("-").reverse().join("/");
}

// "1.234,56" -> 1234.56
export function parseMoney(value: string) {
  return Number(value.replace(/\./g, "").replace(",", "."));
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

// Aceita o CNPJ numérico e o alfanumérico.
export function formatCnpj(value: string) {
  const chars = value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 14);
  const separators: Record<number, string> = { 2: ".", 5: ".", 8: "/", 12: "-" };

  return [...chars]
    .map((char, index) => (separators[index] ?? "") + char)
    .join("");
}

// Compara textos ignorando acentos e maiúsculas.
export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function formatProtocol(id: string) {
  return `#${id.slice(0, 6).toUpperCase()}`;
}
