import { Button } from "@/app/components/ui/button";
import { serviceCategories } from "@/app/lib/services";

export function CategoryFilter({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  const options = [null, ...serviceCategories.map((category) => category.name)];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option ?? "todos"}
          size="sm"
          variant={value === option ? "default" : "outline"}
          aria-pressed={value === option}
          className="rounded-full"
          onClick={() => onChange(option)}
        >
          {option ?? "Todos"}
        </Button>
      ))}
    </div>
  );
}
