import { PageContainer } from "@/app/components/layout/page-container";
import { PageHero } from "@/app/components/layout/page-hero";
import { ProfileForm } from "@/app/components/profile/profile-form";

export default function ProfilePage() {
  return (
    <PageContainer>
      <PageHero
        eyebrow="Cadastro"
        title="Dados da sua empresa"
        description="Preencha uma vez. Seus pedidos já saem com o CNPJ."
      />
      <ProfileForm />
    </PageContainer>
  );
}
