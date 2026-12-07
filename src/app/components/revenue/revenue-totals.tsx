import { formatMoney } from "@/app/lib/format";

export function RevenueTotals({
  items,
}: {
  items: { label: string; value?: number }[];
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
      {items.map((item, index) => (
        <div
          key={item.label}
          style={{ animationDelay: `${index * 80}ms` }}
          className="reveal flex flex-1 flex-col gap-1 rounded-2xl border bg-card p-5 shadow-xs"
        >
          <span className="text-sm text-muted-foreground">{item.label}</span>
          <span className="text-2xl font-semibold tracking-tight">
            {item.value === undefined
              ? "Não informado"
              : formatMoney(item.value)}
          </span>
        </div>
      ))}
    </div>
  );
}
