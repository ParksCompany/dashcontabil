import { ServiceCard } from "@/app/components/services/service-card";
import type { Service, ServiceCategory } from "@/app/lib/services";
import { tones } from "@/app/lib/tones";

export function CategorySection({
  category,
  onSelect,
}: {
  category: ServiceCategory;
  onSelect: (service: Service) => void;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span
          className={`flex size-7 items-center justify-center rounded-lg ${tones[category.tone].soft}`}
        >
          <category.icon className="size-4" />
        </span>
        <h2 className="font-semibold tracking-tight">{category.name}</h2>
        <span className="text-sm text-muted-foreground tabular-nums">
          {category.services.length}
        </span>
      </div>
      <div className="flex flex-wrap gap-4">
        {category.services.map((service, index) => (
          <div
            key={service.id}
            style={{ animationDelay: `${index * 70}ms` }}
            className="reveal flex w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
          >
            <ServiceCard
              service={service}
              tone={category.tone}
              onSelect={onSelect}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
