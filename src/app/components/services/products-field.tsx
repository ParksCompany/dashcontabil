"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Field, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";

export function ProductsField({ label }: { label: string }) {
  const [rows, setRows] = useState([0]);

  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      {rows.map((row, index) => (
        <div key={row} className="flex items-center gap-2">
          <Input
            name="produto"
            aria-label={`Produto ${index + 1}`}
            placeholder="Produto"
            required
          />
          <Input
            name="quantidade"
            aria-label={`Quantidade do produto ${index + 1}`}
            type="number"
            min={1}
            placeholder="Qtd."
            className="w-20"
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Remover produto ${index + 1}`}
            disabled={rows.length === 1}
            onClick={() => setRows(rows.filter((item) => item !== row))}
          >
            <Trash2 />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setRows([...rows, Math.max(...rows) + 1])}
      >
        <Plus />
        Adicionar produto
      </Button>
    </Field>
  );
}
