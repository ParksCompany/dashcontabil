import { PageContainer } from "@/app/components/layout/page-container";
import { PageHero } from "@/app/components/layout/page-hero";
import { RequestList } from "@/app/components/requests/request-list";

export default function AccountantPage() {
  return (
    <PageContainer>
      <PageHero
        eyebrow="Painel do contador"
        title="Fila de atendimento"
        description="Pedidos recebidos dos clientes, do envio à entrega."
      />
      <RequestList role="contador" />
    </PageContainer>
  );
}
