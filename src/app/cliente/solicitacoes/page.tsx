import { PageContainer } from "@/app/components/layout/page-container";
import { PageHero } from "@/app/components/layout/page-hero";
import { RequestList } from "@/app/components/requests/request-list";

export default function MyRequestsPage() {
  return (
    <PageContainer>
      <PageHero
        eyebrow="Acompanhamento"
        title="Minhas solicitações"
        description="Veja em que etapa está cada pedido e baixe as entregas."
      />
      <RequestList role="cliente" />
    </PageContainer>
  );
}
