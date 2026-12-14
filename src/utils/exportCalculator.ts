import {
  ChiliVariant,
  Incoterm,
  IndiaSourcingState,
  VariantCategory,
} from '../data/chiliVariants';

export type VariantFilter = 'all' | VariantCategory;
export type VariantSort = 'featured' | 'asta-desc' | 'shu-desc' | 'shu-asc';

export interface InquiryFormInput {
  fullName: string;
  companyName: string;
  email: string;
  destination: string;
  inquiryType: 'bulk-export' | 'lab-sample' | 'private-label';
  selectedVariantIds: string[];
  packagingId: string;
  volumeKg: string;
  incoterm: Incoterm;
  bilingualArabicLabel: boolean;
  notes: string;
}

export interface SubmittedInquiry extends InquiryFormInput {
  referenceId: string;
  submittedAt: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterAndSortVariants(
  variants: ChiliVariant[],
  filter: VariantFilter,
  sort: VariantSort
): ChiliVariant[] {
  const filtered =
    filter === 'all'
      ? [...variants]
      : variants.filter((item) => item.category === filter);

  switch (sort) {
    case 'asta-desc':
      return filtered.sort((a, b) => b.astaNumeric - a.astaNumeric);
    case 'shu-desc':
      return filtered.sort((a, b) => b.shuNumeric - a.shuNumeric);
    case 'shu-asc':
      return filtered.sort((a, b) => a.shuNumeric - b.shuNumeric);
    case 'featured':
    default:
      return filtered;
  }
}

export function getSourcingStateById(
  states: IndiaSourcingState[],
  stateId: string
): IndiaSourcingState {
  return states.find((s) => s.id === stateId) ?? states[0];
}

export function validateInquiryForm(
  input: InquiryFormInput
): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Enter the buyer or procurement contact name.';
  }

  if (!input.companyName.trim() || input.companyName.trim().length < 2) {
    errors.companyName = 'Enter your UAE importing company or trading LLC name.';
  }

  const emailTrimmed = input.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
    errors.email = 'Enter a valid business email address.';
  }

  if (!input.destination.trim() || input.destination.trim().length < 2) {
    errors.destination = 'Specify UAE emirate or discharge port (e.g. Jebel Ali, Dubai).';
  }

  if (!input.selectedVariantIds || input.selectedVariantIds.length === 0) {
    errors.selectedVariantIds = 'Select at least one chili powder variant.';
  }

  const parsedVolume = Number(input.volumeKg);
  if (
    input.inquiryType !== 'lab-sample' &&
    (!input.volumeKg.trim() || Number.isNaN(parsedVolume) || parsedVolume < 500)
  ) {
    errors.volumeKg = 'Bulk and private-label shipments require at least 500 kg.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createInquiryReference(existingCount: number): string {
  const seq = String(1001 + Math.max(0, existingCount)).padStart(4, '0');
  return `JT-UAE-${seq}`;
}
