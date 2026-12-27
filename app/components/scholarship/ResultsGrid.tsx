// components/scholarship/ResultsGrid.tsx
"use client";
import { motion } from "framer-motion";
import { CardGridSkeleton } from "../skeleton/ScholarShipCardSkeleton";
import OfferCard from "@/app/(Public)/student-home-page/components/OfferCard";

interface ResultsGridProps {
  offers: any[];
  loading: boolean;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 22 },
  },
};

export function ResultsGrid({ offers, loading }: ResultsGridProps) {
  if (loading) return <CardGridSkeleton count={6} />;

  if (!offers || offers.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
          <span className="text-2xl">🔍</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          No scholarships found
        </h3>
        <p className="text-sm text-gray-500 max-w-sm">
          Try adjusting your filters or search criteria to see more results.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
    >
      {offers.map((offer) => (
        <motion.div key={offer._id} variants={item}>
          <OfferCard offer={offer} form="student" />
        </motion.div>
      ))}
    </motion.div>
  );
}
