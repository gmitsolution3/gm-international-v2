// hooks/useScholarshipFilters.ts
"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import type { ScholarshipFilters } from "@/types/scholarship";
import { ScholarshipCardProps } from "@/app/(Public)/student-home-page/components/OfferCard";

interface UseScholarshipFiltersParams {
  initialData: ScholarshipCardProps[];
  filterData: { countryInfo: any[]; programs: string[] };
}

const hasActiveFilters = (f: ScholarshipFilters) =>
  Boolean(f.country || f.city || f.program || f.intake);

export function useScholarshipFilters({
  initialData,
  filterData,
}: UseScholarshipFiltersParams) {
  const [filters, setFilters] = useState<ScholarshipFilters>({
    country: null,
    city: null,
    program: null,
    intake: "",
  });
  const [search, setSearch] = useState("");
  const [offers, setOffers] = useState<ScholarshipCardProps[]>(initialData);
  const [loading, setLoading] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  const selectedCountryData = useMemo(
    () =>
      filterData.countryInfo.find(
        (c) => c.country.toLowerCase() === filters.country?.toLowerCase(),
      ),
    [filters.country, filterData.countryInfo],
  );

  const selectedCityData = useMemo(
    () =>
      selectedCountryData?.cities.find(
        (c: any) =>
          c.city.trim().toLowerCase() === filters.city?.trim().toLowerCase(),
      ),
    [selectedCountryData, filters.city],
  );

  const fetchFiltered = useCallback(
    async (currentFilters: ScholarshipFilters) => {
      // ✅ Only skip API if EVERYTHING is empty
      if (!hasActiveFilters(currentFilters)) {
        abortRef.current?.abort();
        setOffers(initialData);
        setLoading(false);
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (currentFilters.country)
          params.set("country", currentFilters.country);
        if (currentFilters.city) params.set("city", currentFilters.city);
        if (currentFilters.program)
          params.set("program", currentFilters.program);
        if (currentFilters.intake) params.set("intake", currentFilters.intake);

        const url = `${process.env.NEXT_PUBLIC_EXPRESS_BASE_URL}/scholarship-package/api/v1/get-filter-data-based-country?${params.toString()}`;

        const res = await fetch(url, { signal: controller.signal });
        const response = await res.json();

        if (!res.ok || !response.success) {
          throw new Error(response.message || "Failed to fetch scholarships");
        }

        setOffers(response.data ?? []);
      } catch (err: any) {
        if (err.name === "AbortError") return;
        toast.error(
          err instanceof Error ? err.message : "Something went wrong",
        );
        setOffers([]);
      } finally {
        setLoading(false);
      }
    },
    [initialData],
  );

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchFiltered(filters);
    }, 250);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [filters, fetchFiltered]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const visibleOffers = useMemo(() => {
    if (!search.trim()) return offers;
    const q = search.toLowerCase();
    return offers.filter((o) =>
      [o.universityName, o.city, o.country, o.programs?.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [offers, search]);

  const selectCountry = (country: string) => {
    setFilters((prev) => ({
      ...prev,
      country,
      city: null,
      program: null,
      // keep intake
    }));
  };

  const selectCity = (city: string) => {
    setFilters((prev) => ({ ...prev, city, program: null }));
  };

  const selectProgram = (program: string) => {
    setFilters((prev) => ({ ...prev, program }));
  };

  const setIntake = (intake: string) => {
    // If country is selected, backend result already depends on it.
    // If not selected, still call API (backend should return all matching intakes).
    setFilters((prev) => ({ ...prev, intake }));
  };

  const removeFilter = (key: keyof ScholarshipFilters) => {
    setFilters((prev) => {
      if (key === "country") {
        return {
          country: null,
          city: null,
          program: null,
          intake: prev.intake,
        };
      }
      if (key === "city") {
        return { ...prev, city: null, program: null };
      }
      return { ...prev, [key]: key === "intake" ? "" : null };
    });
  };

  return {
    filters,
    search,
    setSearch,
    offers,
    visibleOffers,
    loading,
    selectedCountryData,
    selectedCityData,
    selectCountry,
    selectCity,
    selectProgram,
    setIntake,
    removeFilter,
  };
}
