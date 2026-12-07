import { findService, serviceCategories } from "@/app/lib/services";
import type { ServiceRequest } from "@/app/lib/requests/types";

export function CategoryBreakdown({
  requests,
}: {
  requests: ServiceRequest[];
}) {
  const rows = serviceCategories.map((category) => ({
    name: category.name,
    total: requests.filter(
      (request) =>
        findService(request.serviceName)?.category.name === category.name,
    ).length,
  }));
  const max = Math.max(1, ...rows.map((row) => row.total));

  return (
    <section className="reveal flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-xs">
      <h2 className="font-semibold tracking-tight">Pedidos por categoria</h2>
      <ul className="flex flex-col gap-3">
        {rows.map((row) => (
          <li
            key={row.name}
            className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <span className="text-sm text-muted-foreground sm:w-48">
              {row.name}
            </span>
            <span className="flex flex-1 items-center gap-3">
              <span className="flex h-2 flex-1">
                <span
                  className="grow-x rounded-r-sm bg-primary"
                  style={{ width: `${(row.total / max) * 100}%` }}
                />
              </span>
              <span className="w-6 text-right text-sm font-medium tabular-nums">
                {row.total}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
