import { PageContainer } from "@/app/components/layout/page-container";
import { PageHero } from "@/app/components/layout/page-hero";
import { RevenueReport } from "@/app/components/revenue/revenue-report";

export default function RevenuePage() {
  return (
    <PageContainer>
      <PageHero
        eyebrow="Relatório anual"
        title="Seu faturamento"
        description="Tudo o que entrou, a partir das notas emitidas e da declaração anual."
      />
      <RevenueReport />
    </PageContainer>
  );
}
