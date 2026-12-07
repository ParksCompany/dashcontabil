import { CircleCheck, Clock, LoaderCircle } from "lucide-react";

export const statusStyles = {
  aberta: { icon: Clock, soft: "bg-amber-50 text-amber-700" },
  em_andamento: { icon: LoaderCircle, soft: "bg-sky-50 text-sky-700" },
  concluida: { icon: CircleCheck, soft: "bg-emerald-50 text-emerald-700" },
};
