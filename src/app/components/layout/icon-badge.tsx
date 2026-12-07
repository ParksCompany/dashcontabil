import type { LucideIcon } from "lucide-react";

export function IconBadge({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className: string;
}) {
  return (
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${className}`}
    >
      <Icon className="size-5" />
    </span>
  );
}
