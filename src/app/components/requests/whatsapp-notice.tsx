import { MessageCircle } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { formatProtocol } from "@/app/lib/format";
import type { ServiceRequest } from "@/app/lib/requests/types";

// Abre o WhatsApp com a mensagem pronta; o envio é feito pelo contador.
export function WhatsappNotice({ request }: { request: ServiceRequest }) {
  const digits = request.clientPhone?.replace(/\D/g, "");
  if (!digits || request.status !== "concluida") return null;

  const phone = digits.length <= 11 ? `55${digits}` : digits;
  const message = `Olá! Seu pedido ${formatProtocol(request.id)} (${request.serviceName}) foi concluído e está disponível no DashContábil.`;

  return (
    <Button
      variant="outline"
      nativeButton={false}
      render={
        <a
          href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        />
      }
    >
      <MessageCircle />
      Avisar no WhatsApp
    </Button>
  );
}
