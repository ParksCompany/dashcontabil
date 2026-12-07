"use client";

import { useState } from "react";
import { ChartColumn, Info, Printer } from "lucide-react";

import { MonthlyRevenue } from "@/app/components/revenue/monthly-revenue";
import { RevenueTotals } from "@/app/components/revenue/revenue-totals";
import { RegisterPrompt } from "@/app/components/services/register-prompt";
import { Button } from "@/app/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/app/components/ui/empty";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/app/components/ui/native-select";
import { Skeleton } from "@/app/components/ui/skeleton";
import { useProfile } from "@/app/hooks/use-profile";
import { useRequests } from "@/app/hooks/use-requests";
import { loadRevenueExamples } from "@/app/lib/requests/store";
import {
  getDeclaredAmount,
  getInvoices,
  getIssueDate,
  sumAmounts,
} from "@/app/lib/revenue";
import { findService } from "@/app/lib/services";

export function RevenueReport() {
  const requests = useRequests();
  const profile = useProfile();
  const [selectedYear, setYear] = useState<number | null>(null);

  if (!requests || profile === undefined) {
    return <Skeleton className="h-96 rounded-2xl" />;
  }
  if (!profile) return <RegisterPrompt />;

  const currentYear = new Date().getFullYear();
  const year = selectedYear ?? currentYear;
  const invoices = getInvoices(requests, profile.document);
  const years = [
    ...new Set([
      currentYear,
      currentYear - 1,
      ...invoices.map((invoice) => getIssueDate(invoice).getFullYear()),
    ]),
  ].sort((a, b) => b - a);
  const ofYear = invoices.filter(
    (invoice) => getIssueDate(invoice).getFullYear() === year,
  );
  const totalOf = (serviceId: string) =>
    sumAmounts(
      ofYear.filter(
        (invoice) => findService(invoice.serviceName)?.id === serviceId,
      ),
    );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 print:hidden">
        <NativeSelect
          aria-label="Ano do relatório"
          value={year}
          onChange={(event) => setYear(Number(event.target.value))}
        >
          {years.map((option) => (
            <NativeSelectOption key={option} value={option}>
              {option}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <Button variant="outline" onClick={() => window.print()}>
          <Printer />
          Imprimir ou salvar PDF
        </Button>
      </div>

      <p className="flex items-start gap-2 rounded-xl bg-muted p-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        {year < currentYear
          ? `Relatório de ${year} de ${profile.name}, CNPJ ${profile.document}.`
          : `Prévia de ${year}. O relatório fechado fica disponível em janeiro de ${year + 1}.`}
      </p>

      <RevenueTotals
        items={[
          { label: "Total em notas", value: sumAmounts(ofYear) },
          { label: "Serviços", value: totalOf("nota-servico") },
          { label: "Comércio", value: totalOf("nota-comercio") },
          {
            label: "Declaração anual",
            value: getDeclaredAmount(requests, profile.document, year),
          },
        ]}
      />

      {ofYear.length > 0 ? (
        <MonthlyRevenue invoices={ofYear} />
      ) : (
        <Empty className="border bg-card print:hidden">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ChartColumn />
            </EmptyMedia>
            <EmptyTitle>Sem notas em {year}</EmptyTitle>
            <EmptyDescription>
              As notas entregues pelo contador entram aqui.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              onClick={() => loadRevenueExamples(profile, year)}
            >
              Carregar exemplos
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}
