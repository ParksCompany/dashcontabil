"use client";

import { Tabs, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import {
  statusLabels,
  type RequestStatus,
  type ServiceRequest,
} from "@/app/lib/requests/types";

export type Filter = "todas" | RequestStatus;

const filters: Filter[] = ["todas", "aberta", "em_andamento", "concluida"];

export function StatusFilter({
  value,
  requests,
  onChange,
}: {
  value: Filter;
  requests: ServiceRequest[];
  onChange: (value: Filter) => void;
}) {
  return (
    <Tabs value={value} onValueChange={(next) => onChange(next as Filter)}>
      <TabsList variant="line" className="max-w-full overflow-x-auto">
        {filters.map((filter) => (
          <TabsTrigger key={filter} value={filter}>
            {filter === "todas" ? "Todas" : statusLabels[filter]}
            <span className="text-muted-foreground tabular-nums">
              {filter === "todas"
                ? requests.length
                : requests.filter((request) => request.status === filter).length}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
