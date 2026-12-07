"use client";

import { RequestStats } from "@/app/components/requests/request-stats";
import { useClientRequests } from "@/app/hooks/use-client-requests";

export function ClientSummary() {
  return <RequestStats requests={useClientRequests()} />;
}
