// types/scholarship.ts
export interface Country {
  name: string;
}

export interface Offer {
  id: string;
  _id: string;
  selectedCountry: Country;
  selectedUniversity: string;
  deadlineDate: string;
  packagePrice: string;
  scholarshipDetails: string;
  imgURL: string;
  B2BPrice: string;
}

export interface CityInfo {
  city: string;
  programs: string[];
}

export interface CountryInfo {
  country: string;
  cities: CityInfo[];
}

export interface ScholarshipFilterResponse {
  countryInfo: CountryInfo[];
  programs: string[];
}

export interface ScholarshipFilters {
  country: string | null;
  city: string | null;
  program: string | null;
  intake: string;
}