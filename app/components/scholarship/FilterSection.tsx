// components/scholarship/FilterSection.tsx
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, GraduationCap, Building2 } from "lucide-react";
import { FilterPill } from "./FilterPill";
import type { CountryInfo } from "@/types/scholarship";

interface FilterSectionProps {
  filterData: { countryInfo: CountryInfo[]; programs: string[] };
  selectedCountry: string | null;
  selectedCity: string | null;
  selectedProgram: string | null;
  onSelectCountry: (country: string) => void;
  onSelectCity: (city: string) => void;
  onSelectProgram: (program: string) => void;
}

export function FilterSection({
  filterData,
  selectedCountry,
  selectedCity,
  selectedProgram,
  onSelectCountry,
  onSelectCity,
  onSelectProgram,
}: FilterSectionProps) {
  const selectedCountryData = filterData.countryInfo.find(
    (c) => c.country.toLowerCase() === selectedCountry?.toLowerCase(),
  );

  const selectedCityData = selectedCountryData?.cities.find(
    (cityObj) =>
      cityObj.city.trim().toLowerCase() === selectedCity?.trim().toLowerCase(),
  );

  return (
    <motion.div
      layout
      className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm space-y-6"
    >
      {/* Countries */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-md bg-red-50">
            <MapPin size={16} className="text-red-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Countries</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {filterData.countryInfo.map((c) => (
            <FilterPill
              key={c.country}
              label={c.country}
              active={selectedCountry === c.country}
              onClick={() => onSelectCountry(c.country)}
            />
          ))}
        </div>
      </div>

      {/* Cities */}
      <AnimatePresence mode="wait">
        {selectedCountry && selectedCountryData && (
          <motion.div
            key={selectedCountry}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-md bg-red-50">
                <Building2 size={16} className="text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900">
                Cities in {selectedCountry}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedCountryData.cities.map((cityObj) => (
                <FilterPill
                  key={cityObj.city}
                  label={cityObj.city.trim()}
                  active={selectedCity === cityObj.city}
                  onClick={() => onSelectCity(cityObj.city)}
                  variant="outline"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Programs (city-specific or all) */}
      <AnimatePresence mode="wait">
        {selectedCity && selectedCityData && (
          <motion.div
            key={selectedCity}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-md bg-red-50">
                <GraduationCap size={16} className="text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900">
                Programs in {selectedCity}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedCityData.programs.map((prog) => (
                <FilterPill
                  key={prog}
                  label={prog}
                  active={selectedProgram === prog}
                  onClick={() => onSelectProgram(prog)}
                  variant="outline"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All Programs */}
      {selectedCountry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-md bg-gray-100">
              <GraduationCap size={16} className="text-gray-600" />
            </div>
            <h3 className="font-semibold text-gray-900">All Programs</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {filterData.programs.map((p) => (
              <FilterPill
                key={p}
                label={p}
                active={selectedProgram === p}
                onClick={() => onSelectProgram(p)}
                variant="default"
              />
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}