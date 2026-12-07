import {
  Building2,
  ChartColumn,
  ClipboardList,
  Inbox,
  LayoutGrid,
} from "lucide-react";

export type Role = "cliente" | "contador";

export const navigation = {
  cliente: {
    label: "Área do cliente",
    items: [
      { title: "Serviços", href: "/cliente", icon: LayoutGrid },
      {
        title: "Minhas solicitações",
        href: "/cliente/solicitacoes",
        icon: ClipboardList,
      },
      { title: "Faturamento", href: "/cliente/faturamento", icon: ChartColumn },
      { title: "Meu cadastro", href: "/cliente/cadastro", icon: Building2 },
    ],
  },
  contador: {
    label: "Área do contador",
    items: [{ title: "Solicitações", href: "/contador", icon: Inbox }],
  },
};
