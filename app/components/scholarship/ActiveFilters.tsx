// components/scholarship/ActiveFilters.tsx
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { FilterPill } from "./FilterPill";

interface ActiveFiltersProps {
  filters: { country: string | null; city: string | null; program: string | null; intake: string };
  onRemove: (key: "country" | "city" | "program" | "intake") => void;
}

export function ActiveFilters({ filters, onRemove }: ActiveFiltersProps) {
  const activeFilters = [
    filters.country && { key: "country" as const, label: filters.country },
    filters.city && { key: "city" as const, label: filters.city },
    filters.program && { key: "program" as const, label: filters.program },
    filters.intake && { key: "intake" as const, label: filters.intake },
  ].filter(Boolean) as { key: "country" | "city" | "program" | "intake"; label: string }[];

  if (activeFilters.length === 0) return null;

  return (
    <motion.div layout className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 mr-1">
        Active Filters
      </span>
      <AnimatePresence mode="popLayout">
        {activeFilters.map((f) => (
          <FilterPill
            key={f.key}
            label={f.label}
            onRemove={() => onRemove(f.key)}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}