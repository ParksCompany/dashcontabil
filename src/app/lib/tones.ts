// Cor de cada categoria de serviço. Classes escritas por extenso para o Tailwind.
export const tones = {
  indigo: {
    soft: "bg-indigo-50 text-indigo-600",
    border: "hover:border-indigo-300 hover:shadow-indigo-500/10",
  },
  violet: {
    soft: "bg-violet-50 text-violet-600",
    border: "hover:border-violet-300 hover:shadow-violet-500/10",
  },
  teal: {
    soft: "bg-teal-50 text-teal-600",
    border: "hover:border-teal-300 hover:shadow-teal-500/10",
  },
  rose: {
    soft: "bg-rose-50 text-rose-600",
    border: "hover:border-rose-300 hover:shadow-rose-500/10",
  },
};

export type Tone = keyof typeof tones;
