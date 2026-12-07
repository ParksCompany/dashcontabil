import { PageContainer } from "@/app/components/layout/page-container";
import { PageHero } from "@/app/components/layout/page-hero";
import { ClientSummary } from "@/app/components/requests/client-summary";
import { HowItWorks } from "@/app/components/services/how-it-works";
import { ServiceCatalog } from "@/app/components/services/service-catalog";

export default function ServicesPage() {
  return (
    <PageContainer>
      <PageHero
        eyebrow="Serviços"
        title="Do que você precisa hoje?"
        description="Escolha o serviço, preencha o essencial e envie para o seu contador."
      >
        <HowItWorks />
      </PageHero>
      <ClientSummary />
      <ServiceCatalog />
    </PageContainer>
  );
}
