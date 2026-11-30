import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PoojaVariant } from "@/lib/pooja";

type MantraSelectProps = {
  optionName: string;
  variants: PoojaVariant[];
  value: string;
  onChange: (variantId: string) => void;
};

const fold = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Searchable mantra list. Filtering stays in the browser; the catalog is the full variant set. */
export function MantraSelect({ optionName, variants, value, onChange }: MantraSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = variants.find((v) => v.id === value || v.numericId === value) ?? variants[0];

  const shown = useMemo(() => {
    const q = fold(query).trim();
    const list = [...variants].sort((a, b) => fold(a.title).localeCompare(fold(b.title)));
    if (!q) return list;
    return list.filter((v) => fold(v.title).includes(q) || fold(v.sku ?? "").includes(q));
  }, [query, variants]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-clay">{optionName}</p>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 border border-border bg-transparent px-3 py-2 text-left text-sm text-ink hover:border-gold"
      >
        <span>{selected?.title ?? "Choose a mantra"}</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-clay transition-transform", open && "rotate-180")} />
      </button>
      {open ? (
        <div className="absolute z-20 mt-1 w-full border border-border bg-card shadow-sm">
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search mantras"
            aria-label="Search mantras"
            className="w-full border-b border-border bg-transparent px-3 py-2 text-sm text-ink placeholder:text-muted-foreground focus:outline-none"
          />
          <ul id={listId} role="listbox" aria-label={optionName} className="max-h-64 overflow-y-auto">
            {shown.length ? (
              shown.map((variant) => {
                const isSelected = variant.id === selected?.id;
                return (
                  <li key={variant.id} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(variant.id);
                        setOpen(false);
                        setQuery("");
                      }}
                      className={cn(
                        "block w-full px-3 py-2 text-left text-sm",
                        isSelected ? "bg-ink text-parchment" : "text-ink hover:bg-muted",
                      )}
                    >
                      {variant.title}
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-2 text-sm text-muted-foreground">No matching mantra</li>
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
