import { Calculator, UserRound } from "lucide-react";

import { ProfileOption } from "@/app/components/entry/profile-option";
import { Brand } from "@/app/components/layout/brand";
import { allServices } from "@/app/lib/services";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-indigo-950 via-indigo-900 to-violet-900 px-4 py-16 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-32 size-112 rounded-full bg-indigo-500/30 blur-3xl motion-safe:animate-pulse"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-40 size-112 rounded-full bg-fuchsia-500/20 blur-3xl motion-safe:animate-pulse"
      />
      <div className="relative flex w-full max-w-2xl flex-col items-center gap-10">
        <div className="reveal flex flex-col items-center gap-5 text-center">
          <Brand />
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Sua contabilidade, sem idas e vindas
          </h1>
          <p className="max-w-md text-sm text-indigo-200">
            {allServices.length} serviços para pedir, acompanhar e receber em um
            só lugar.
          </p>
        </div>
        <div
          style={{ animationDelay: "150ms" }}
          className="reveal flex w-full flex-col gap-4 sm:flex-row"
        >
          <ProfileOption
            href="/cliente"
            title="Sou cliente"
            description="Peça um serviço ao seu contador."
            highlights={["Guias e notas fiscais", "Acompanhamento do pedido"]}
            icon={UserRound}
          />
          <ProfileOption
            href="/contador"
            title="Sou contador"
            description="Atenda os pedidos dos clientes."
            highlights={["Fila por status", "Entrega com arquivo"]}
            icon={Calculator}
          />
        </div>
      </div>
    </main>
  );
}
