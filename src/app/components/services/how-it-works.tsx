import { Download, MousePointerClick, UserRoundCheck } from "lucide-react";

const steps = [
  { icon: MousePointerClick, title: "Escolha o serviço" },
  { icon: UserRoundCheck, title: "O contador atende" },
  { icon: Download, title: "Receba a entrega" },
];

export function HowItWorks() {
  return (
    <ol className="flex flex-col gap-3 sm:flex-row">
      {steps.map((step, index) => (
        <li
          key={step.title}
          style={{ animationDelay: `${150 + index * 100}ms` }}
          className="reveal flex flex-1 items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <step.icon className="size-4" />
          </span>
          <span className="flex flex-col">
            <span className="text-xs text-indigo-200">Passo {index + 1}</span>
            <span className="text-sm font-medium">{step.title}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
