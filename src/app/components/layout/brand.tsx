import { Calculator } from "lucide-react";

export function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-400 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
        <Calculator className="size-5" />
      </span>
      <span className="text-base font-semibold tracking-tight">
        DashContábil
      </span>
    </span>
  );
}
