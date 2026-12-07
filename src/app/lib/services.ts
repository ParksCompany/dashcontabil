import {
  Ban,
  CalendarCheck,
  FileBadge,
  FileText,
  HandCoins,
  Landmark,
  MapPinned,
  Receipt,
  RefreshCw,
  Scale,
  ShoppingBag,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import type { Tone } from "@/app/lib/tones";

export type ServiceField = {
  name: string;
  label: string;
  type:
    | "text"
    | "email"
    | "month"
    | "number"
    | "money"
    | "textarea"
    | "select"
    | "products";
  optional?: boolean;
  section?: string;
  placeholder?: string;
  options?: string[];
};

export type Service = {
  id: string;
  name: string;
  description: string;
  delivers: string;
  icon: LucideIcon;
  fields: ServiceField[];
};

export type ServiceCategory = {
  name: string;
  tone: Tone;
  icon: LucideIcon;
  services: Service[];
};

const competencia: ServiceField = {
  name: "competencia",
  label: "Mês de referência",
  type: "month",
};

const cidade: ServiceField = {
  name: "cidade",
  label: "Cidade e estado",
  type: "text",
  placeholder: "Ex.: Campinas, SP",
};

const atividade: ServiceField = {
  name: "atividade",
  label: "Atividade da empresa",
  type: "text",
};

const pagamento: ServiceField[] = [
  { name: "valor", label: "Valor da nota (R$)", type: "money" },
  {
    name: "pagamento",
    label: "Forma de pagamento",
    type: "select",
    options: [
      "Pix",
      "Dinheiro",
      "Cartão de crédito",
      "Cartão de débito",
      "Boleto",
      "Transferência",
    ],
  },
  {
    name: "frete",
    label: "Frete (R$), deixe vazio se não houve",
    type: "money",
    optional: true,
  },
];

// Dados de quem comprou (o cliente do MEI).
const comprador: ServiceField[] = [
  {
    name: "compradorNome",
    label: "Nome ou razão social",
    type: "text",
    section: "Quem comprou",
  },
  { name: "compradorDocumento", label: "CPF ou CNPJ", type: "text" },
  { name: "compradorEndereco", label: "Endereço", type: "text" },
  { name: "compradorEmail", label: "E-mail", type: "email", optional: true },
];

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Guias e declarações",
    tone: "indigo",
    icon: FileText,
    services: [
      {
        id: "guia-mei",
        name: "Guia mensal do MEI",
        description: "Receba a guia do mês para pagamento.",
        delivers: "Guia do mês em PDF",
        icon: FileText,
        fields: [competencia],
      },
      {
        id: "recalculo-guia",
        name: "Recálculo da guia mensal",
        description: "Atualize uma guia vencida.",
        delivers: "Guia atualizada em PDF",
        icon: RefreshCw,
        fields: [competencia],
      },
      {
        id: "declaracao-anual",
        name: "Declaração anual",
        description: "Envio da declaração anual do MEI.",
        delivers: "Recibo de entrega da declaração",
        icon: CalendarCheck,
        fields: [
          { name: "ano", label: "Ano de referência", type: "number" },
          { name: "faturamento", label: "Faturamento no ano (R$)", type: "money" },
        ],
      },
    ],
  },
  {
    name: "Notas fiscais",
    tone: "violet",
    icon: Receipt,
    services: [
      {
        id: "nota-servico",
        name: "Nota fiscal de serviço",
        description: "Emissão de nota para serviço prestado.",
        delivers: "Nota fiscal emitida",
        icon: Wrench,
        fields: [
          { name: "servico", label: "Serviço prestado", type: "textarea" },
          ...pagamento,
          ...comprador,
        ],
      },
      {
        id: "nota-comercio",
        name: "Nota fiscal avulsa de comércio",
        description: "Emissão de nota para venda de produto.",
        delivers: "Nota fiscal emitida",
        icon: ShoppingBag,
        fields: [
          { name: "produtos", label: "Produtos vendidos", type: "products" },
          ...pagamento,
          ...comprador,
        ],
      },
      {
        id: "cancelamento-nota",
        name: "Cancelamento de nota fiscal",
        description: "Cancele uma nota de serviço ou de comércio.",
        delivers: "Comprovante de cancelamento",
        icon: Ban,
        fields: [
          {
            name: "tipo",
            label: "Tipo da nota",
            type: "select",
            options: ["Serviço", "Comércio"],
          },
          { name: "numero", label: "Número da nota", type: "text" },
          { name: "motivo", label: "Motivo do cancelamento", type: "textarea" },
        ],
      },
    ],
  },
  {
    name: "Inscrições",
    tone: "teal",
    icon: FileBadge,
    services: [
      {
        id: "inscricao-municipal",
        name: "Inscrição municipal",
        description: "Cadastro da empresa na prefeitura.",
        delivers: "Número da inscrição municipal",
        icon: Landmark,
        fields: [cidade, atividade],
      },
      {
        id: "inscricao-estadual",
        name: "Inscrição estadual",
        description: "Cadastro da empresa no estado.",
        delivers: "Número da inscrição estadual",
        icon: MapPinned,
        fields: [cidade, atividade],
      },
    ],
  },
  {
    name: "Parcelamentos e dívidas",
    tone: "rose",
    icon: HandCoins,
    services: [
      {
        id: "parcelamento-receita",
        name: "Parcelamento na Receita",
        description: "Parcele débitos com a Receita Federal.",
        delivers: "Termo e primeira parcela",
        icon: Landmark,
        fields: [],
      },
      {
        id: "parcelamento-divida-ativa",
        name: "Parcelamento na Dívida Ativa",
        description: "Parcele débitos inscritos em Dívida Ativa.",
        delivers: "Termo e primeira parcela",
        icon: Scale,
        fields: [],
      },
      {
        id: "recalculo-parcelamento",
        name: "Recálculo de parcelamento",
        description: "Atualize parcelas em atraso.",
        delivers: "Parcelas atualizadas",
        icon: RefreshCw,
        fields: [
          {
            name: "parcelamento",
            label: "Onde está o parcelamento",
            type: "select",
            options: ["Receita Federal", "Dívida Ativa"],
          },
        ],
      },
      {
        id: "perdao-divida",
        name: "Adesão ao perdão da dívida",
        description: "Entre no programa de perdão de dívidas.",
        delivers: "Comprovante de adesão",
        icon: HandCoins,
        fields: [],
      },
    ],
  },
];

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({ ...service, category })),
);

export const invoiceServiceIds = ["nota-servico", "nota-comercio"];

export function findService(name: string) {
  return allServices.find((service) => service.name === name);
}
