import { CircleCheck, Clock, LoaderCircle } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

const summary = [
  { title: "Abertas", icon: Clock, total: 0 },
  { title: "Em andamento", icon: LoaderCircle, total: 0 },
  { title: "Concluídas", icon: CircleCheck, total: 0 },
];

export function SummaryCards() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      {summary.map((item) => (
        <Card key={item.title} className="flex-1">
          <CardHeader>
            <CardDescription className="flex items-center gap-2">
              <item.icon className="size-4" />
              {item.title}
            </CardDescription>
            <CardTitle className="text-3xl">{item.total}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
