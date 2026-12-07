"use client";

import { useState } from "react";
import { Search, SearchX } from "lucide-react";

import { IconBadge } from "@/app/components/layout/icon-badge";
import { CategoryFilter } from "@/app/components/services/category-filter";
import { CategorySection } from "@/app/components/services/category-section";
import { RequestForm } from "@/app/components/services/request-form";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/app/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/app/components/ui/input-group";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/app/components/ui/sheet";
import { findService, serviceCategories, type Service } from "@/app/lib/services";
import { normalize } from "@/app/lib/format";
import { tones } from "@/app/lib/tones";

export function ServiceCatalog() {
  const [service, setService] = useState<Service | null>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = serviceCategories
    .filter((item) => !category || item.name === category)
    .map((item) => ({
      ...item,
      services: item.services.filter(({ name, description }) =>
        normalize(`${name} ${description}`).includes(normalize(search)),
      ),
    }))
    .filter((item) => item.services.length > 0);

  const tone = service && findService(service.name)?.category.tone;

  function handleSelect(selected: Service) {
    setService(selected);
    setOpen(true);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <InputGroup className="h-11 rounded-xl bg-card">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Buscar serviço"
            placeholder="Buscar serviço"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </InputGroup>
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {categories.length === 0 && (
        <Empty className="border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle>Nenhum serviço encontrado</EmptyTitle>
            <EmptyDescription>Tente buscar por outro termo.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {categories.map((item) => (
        <CategorySection
          key={item.name}
          category={item}
          onSelect={handleSelect}
        />
      ))}

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
          {service && tone && (
            <>
              <SheetHeader className="gap-3 border-b p-5">
                <IconBadge icon={service.icon} className={tones[tone].soft} />
                <div className="flex flex-col gap-1">
                  <SheetTitle>{service.name}</SheetTitle>
                  <SheetDescription>
                    {service.description} Você recebe:{" "}
                    {service.delivers.toLowerCase()}.
                  </SheetDescription>
                </div>
              </SheetHeader>
              <RequestForm
                key={service.id}
                service={service}
                onSent={() => setOpen(false)}
              />
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
