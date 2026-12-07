// Armazenamento provisório no navegador, até o banco no Supabase existir.
// As telas só usam as funções exportadas aqui: a troca fica restrita a este arquivo.
import type { Profile } from "@/app/lib/profile/store";
import type { ServiceRequest } from "@/app/lib/requests/types";

const STORAGE_KEY = "dashcontabil:solicitacoes";

const listeners = new Set<() => void>();
// Arquivos entregues ficam só em memória: somem ao recarregar a página.
const files = new Map<string, string>();

let cachedRaw: string | null = null;
let cachedRequests: ServiceRequest[] = [];

export function getRequests(): ServiceRequest[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedRequests = raw ? JSON.parse(raw) : [];
    } catch {
      cachedRequests = [];
    }
  }

  return cachedRequests;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function save(requests: ServiceRequest[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  listeners.forEach((listener) => listener());
}

function update(id: string, changes: Partial<ServiceRequest>) {
  save(
    getRequests().map((request) =>
      request.id === id ? { ...request, ...changes } : request,
    ),
  );
}

export function createRequest(
  profile: Profile,
  data: Pick<
    ServiceRequest,
    "serviceName" | "details" | "amount" | "invoiceNumber" | "referenceYear"
  >,
) {
  save([
    {
      id: crypto.randomUUID(),
      ...data,
      clientName: profile.name,
      clientDocument: profile.document,
      clientPhone: profile.phone,
      status: "aberta",
      createdAt: new Date().toISOString(),
    },
    ...getRequests(),
  ]);
}

export function startRequest(id: string) {
  update(id, { status: "em_andamento", startedAt: new Date().toISOString() });
}

export function deliverRequest(
  id: string,
  message: string,
  file?: File,
  invoiceNumber?: string,
) {
  if (file) {
    files.set(id, URL.createObjectURL(file));
  }

  update(id, {
    status: "concluida",
    ...(invoiceNumber && { invoiceNumber }),
    delivery: {
      message,
      fileName: file?.name,
      deliveredAt: new Date().toISOString(),
    },
  });
}

// Dados fictícios para demonstrar as telas antes de existir o banco.
export function loadExamples() {
  const hoursAgo = (hours: number) =>
    new Date(Date.now() - hours * 3_600_000).toISOString();
  const example = (
    serviceName: string,
    clientName: string,
    status: ServiceRequest["status"],
    age: number,
  ): ServiceRequest => ({
    id: crypto.randomUUID(),
    serviceName,
    clientName: `${clientName} (exemplo)`,
    details: [{ label: "Observações", value: "Solicitação de exemplo." }],
    status,
    createdAt: hoursAgo(age),
    startedAt: status === "aberta" ? undefined : hoursAgo(age - 1),
    delivery:
      status === "concluida"
        ? { message: "Entrega de exemplo.", deliveredAt: hoursAgo(age - 2) }
        : undefined,
  });

  save([
    example("Guia mensal do MEI", "Padaria Central", "aberta", 2),
    example("Nota fiscal de serviço", "Studio Lima", "aberta", 5),
    example("Parcelamento na Receita", "Oficina Souza", "em_andamento", 26),
    example("Inscrição municipal", "Ateliê Flor", "em_andamento", 30),
    example("Declaração anual", "Mercado Bom Preço", "concluida", 50),
    example("Recálculo da guia mensal", "Barbearia Norte", "concluida", 74),
    ...getRequests(),
  ]);
}

// Notas fictícias para demonstrar o relatório de faturamento.
export function loadRevenueExamples(profile: Profile, year: number) {
  const values = [1200, 850, 2300, 1750, 980, 3100, 1420, 2650];

  save([
    ...values.map((amount, index): ServiceRequest => {
      const date = new Date(year, index, 10).toISOString();

      return {
        id: crypto.randomUUID(),
        serviceName:
          index % 3 === 0
            ? "Nota fiscal avulsa de comércio"
            : "Nota fiscal de serviço",
        clientName: profile.name,
        clientDocument: profile.document,
        clientPhone: profile.phone,
        amount,
        invoiceNumber: `EX-${index + 1}`,
        details: [{ label: "Observações", value: "Nota de exemplo." }],
        status: "concluida",
        createdAt: date,
        startedAt: date,
        delivery: { message: "Entrega de exemplo.", deliveredAt: date },
      };
    }),
    ...getRequests(),
  ]);
}

export function getFileUrl(id: string) {
  return files.get(id);
}
