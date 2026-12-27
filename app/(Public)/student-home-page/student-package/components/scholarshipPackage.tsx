// components/ScholarshipPackage.tsx
"use client";
import { Suspense } from "react";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import { useScholarshipFilters } from "@/hooks/useScholarshipFilters";
import type { ScholarshipFilterResponse } from "@/types/scholarship";
import { ScholarshipCardProps } from "../../components/OfferCard";
import { SearchBar } from "@/app/components/scholarship/SearchBar";
import { IntakeSelect } from "@/app/components/scholarship/IntakeSelect";
import { FilterSection } from "@/app/components/scholarship/FilterSection";
import { ActiveFilters } from "@/app/components/scholarship/ActiveFilters";
import { CardGridSkeleton } from "@/app/components/skeleton/ScholarShipCardSkeleton";
import { ResultsGrid } from "@/app/components/scholarship/ResultsGrid";

interface ScholarshipPackageProps {
  packageData: ScholarshipCardProps[];
  filterData: ScholarshipFilterResponse;
}

function HeaderSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-10 w-96 bg-gray-200 rounded" />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-9 w-24 bg-gray-200 rounded-full" />
        ))}
      </div>
    </div>
  );
}

export default function ScholarshipPackage({
  packageData,
  filterData,
}: ScholarshipPackageProps) {
  const {
    filters,
    search,
    setSearch,
    visibleOffers,
    loading,
    selectedCountryData,
    selectCountry,
    selectCity,
    selectProgram,
    setIntake,
    removeFilter,
  } = useScholarshipFilters({
    initialData: packageData || [],
    filterData,
  });

  const cityCount = selectedCountryData
    ? selectedCountryData.cities.length
    : packageData?.length || 0;

  return (
    <div className="w-full min-h-screen bg-gray-50/40">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-linear-to-br from-white via-white to-red-50/40 border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Found <span className="text-red-600">{cityCount}</span>{" "}
              {selectedCountryData ? "Cities" : "Scholarships"} in{" "}
              <span className="text-red-600">
                {filters.country || "Worldwide"}
              </span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-2xl">
              Browse and filter through curated scholarship packages tailored
              for international students.
            </p>
          </div>

          {/* Search + Intake row */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Filter size={16} className="text-red-600" />
              Filter Scholarships
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <SearchBar value={search} onChange={setSearch} />
              <IntakeSelect value={filters.intake} onChange={setIntake} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Filter Panel */}
        <Suspense fallback={<HeaderSkeleton />}>
          <FilterSection
            filterData={filterData}
            selectedCountry={filters.country}
            selectedCity={filters.city}
            selectedProgram={filters.program}
            onSelectCountry={selectCountry}
            onSelectCity={selectCity}
            onSelectProgram={selectProgram}
          />
        </Suspense>

        {/* Active Filters */}
        <ActiveFilters filters={filters} onRemove={removeFilter} />

        {/* Results */}
        <Suspense fallback={<CardGridSkeleton />}>
          <ResultsGrid offers={visibleOffers} loading={loading} />
        </Suspense>
      </div>
    </div>
  );
}
