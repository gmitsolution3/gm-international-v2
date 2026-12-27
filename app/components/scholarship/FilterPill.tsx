// components/scholarship/FilterPill.tsx
"use client";
import { motion } from "framer-motion";
import { X } from "lucide-react";

interface FilterPillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  variant?: "default" | "outline" | "active";
}

export function FilterPill({
  label,
  active,
  onClick,
  onRemove,
  variant = "default",
}: FilterPillProps) {
  if (onRemove) {
    return (
      <motion.button
        layout
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        onClick={onRemove}
        className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-red-100 transition-colors"
      >
        <span className="capitalize">{label}</span>
        <X size={14} className="text-red-500" />
      </motion.button>
    );
  }

  return (
    <motion.button
      layout
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
        active
          ? "bg-red-600 text-white shadow-md shadow-red-200"
          : variant === "outline"
            ? "bg-white border border-gray-300 text-gray-700 hover:border-red-300 hover:text-red-600"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {label}
    </motion.button>
  );
}