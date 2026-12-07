"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import type { Role } from "@/app/components/layout/navigation";
import { CategoryBreakdown } from "@/app/components/requests/category-breakdown";
import { RequestDetails } from "@/app/components/requests/request-details";
import { RequestEmpty } from "@/app/components/requests/request-empty";
import { RequestRow } from "@/app/components/requests/request-row";
import { RequestStats } from "@/app/components/requests/request-stats";
import {
  StatusFilter,
  type Filter,
} from "@/app/components/requests/status-filter";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/app/components/ui/input-group";
import { Sheet, SheetContent } from "@/app/components/ui/sheet";
import { Skeleton } from "@/app/components/ui/skeleton";
import { useClientRequests } from "@/app/hooks/use-client-requests";
import { useRequests } from "@/app/hooks/use-requests";
import { formatProtocol, normalize } from "@/app/lib/format";

export function RequestList({ role }: { role: Role }) {
  const allRequests = useRequests();
  const clientRequests = useClientRequests();
  const requests = role === "cliente" ? clientRequests : allRequests;
  const [filter, setFilter] = useState<Filter>("todas");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  if (!requests) return <Skeleton className="h-64 rounded-2xl" />;

  const visible = requests.filter(
    (request) =>
      (filter === "todas" || request.status === filter) &&
      normalize(
        `${request.serviceName} ${request.clientName} ${formatProtocol(request.id)}`,
      ).includes(normalize(search)),
  );
  // Para o contador, o que está pendente há mais tempo vem primeiro.
  if (role === "contador") {
    visible.sort(
      (a, b) =>
        Number(a.status === "concluida") - Number(b.status === "concluida") ||
        a.createdAt.localeCompare(b.createdAt),
    );
  }
  const selected = requests.find((request) => request.id === selectedId);

  function handleSelect(id: string) {
    setSelectedId(id);
    setOpen(true);
  }

  return (
    <div className="flex flex-col gap-8">
      <RequestStats requests={requests} />
      {role === "contador" && requests.length > 0 && (
        <CategoryBreakdown requests={requests} />
      )}

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <StatusFilter
            value={filter}
            requests={requests}
            onChange={setFilter}
          />
          <InputGroup className="bg-card sm:w-64">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              aria-label="Buscar solicitação"
              placeholder={
                role === "contador" ? "Cliente, serviço ou protocolo" : "Buscar"
              }
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </InputGroup>
        </div>

        {visible.length === 0 ? (
          <RequestEmpty role={role} hasRequests={requests.length > 0} />
        ) : (
          <ul key={filter} className="flex flex-col gap-3">
            {visible.map((request, index) => (
              <li
                key={request.id}
                style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
                className="reveal flex"
              >
                <RequestRow
                  request={request}
                  role={role}
                  onSelect={handleSelect}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
          {selected && <RequestDetails request={selected} role={role} />}
        </SheetContent>
      </Sheet>
    </div>
  );
}
