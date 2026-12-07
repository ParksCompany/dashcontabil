import { OverviewHeading } from "@/app/components/dashboard/overview-heading";
import { RecentRequests } from "@/app/components/dashboard/recent-requests";
import { SummaryCards } from "@/app/components/dashboard/summary-cards";
import { AppHeader } from "@/app/components/layout/app-header";

export default function Home() {
  return (
    <>
      <AppHeader title="Início" />
      <div className="flex flex-1 flex-col gap-6 p-6">
        <OverviewHeading />
        <SummaryCards />
        <RecentRequests />
      </div>
    </>
  );
}
