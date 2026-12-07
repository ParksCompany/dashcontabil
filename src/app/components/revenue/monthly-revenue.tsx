import { formatMoney } from "@/app/lib/format";
import type { ServiceRequest } from "@/app/lib/requests/types";
import { getIssueDate, sumAmounts } from "@/app/lib/revenue";

const monthName = new Intl.DateTimeFormat("pt-BR", { month: "long" });

export function MonthlyRevenue({ invoices }: { invoices: ServiceRequest[] }) {
  const months = Array.from({ length: 12 }, (_, month) => {
    const items = invoices.filter(
      (invoice) => getIssueDate(invoice).getMonth() === month,
    );

    return {
      name: monthName.format(new Date(2000, month, 1)),
      count: items.length,
      total: sumAmounts(items),
    };
  });
  const max = Math.max(1, ...months.map((month) => month.total));

  return (
    <section className="reveal flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-xs">
      <h2 className="font-semibold tracking-tight">Entradas por mês</h2>
      <ul className="flex flex-col gap-3">
        {months.map((month) => (
          <li
            key={month.name}
            title={`${month.count} nota(s)`}
            className="flex items-center gap-3 text-sm"
          >
            <span className="w-20 text-muted-foreground capitalize">
              {month.name}
            </span>
            <span className="flex h-2 flex-1">
              <span
                className="grow-x rounded-r-sm bg-primary print:[print-color-adjust:exact]"
                style={{ width: `${(month.total / max) * 100}%` }}
              />
            </span>
            <span className="w-28 text-right font-medium tabular-nums">
              {formatMoney(month.total)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
