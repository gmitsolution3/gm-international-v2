// components/scholarship/IntakeSelect.tsx
"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "lucide-react";

interface IntakeSelectProps {
  value: string;
  onChange: (v: string) => void;
}

const INTAKES = [
  { value: "all", label: "All Intakes" },
  { value: "March", label: "March Intake" },
  { value: "September", label: "September Intake" },
];

export function IntakeSelect({ value, onChange }: IntakeSelectProps) {
  return (
    <Select
      value={value || "all"}
      onValueChange={(v) => onChange(v === "all" ? "" : v)}
    >
      <SelectTrigger className="w-full sm:w-45 bg-white">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-gray-500" />
          <SelectValue placeholder="All Intakes" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {INTAKES.map((i) => (
          <SelectItem key={i.value} value={i.value}>
            {i.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}