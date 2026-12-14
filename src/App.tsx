/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CHILI_VARIANTS, ChiliVariant } from './data/chiliVariants';
import { PageLoader } from './components/PageLoader';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VariantsCatalog } from './components/VariantsCatalog';
import { IndiaSourcingMap } from './components/IndiaSourcingMap';
import { CertificationsSection } from './components/CertificationsSection';
import { SpecMatrixAndPackaging } from './components/SpecMatrixAndPackaging';
import { QualityAndLogistics } from './components/QualityAndLogistics';
import { ExportQuoteSection } from './components/ExportQuoteSection';
import { Footer } from './components/Footer';
import { VariantSpecModal } from './components/VariantSpecModal';
import { SubmittedInquiry } from './utils/exportCalculator';

const INQUIRIES_STORAGE_KEY = 'jananta_traders_uae_inquiries_v1';

function loadStoredInquiries(): SubmittedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedVariantIds, setSelectedVariantIds] = useState<string[]>([
    CHILI_VARIANTS[0].id,
  ]);
  const [inspectedVariant, setInspectedVariant] = useState<ChiliVariant | null>(null);
  const [submittedInquiries, setSubmittedInquiries] = useState<SubmittedInquiry[]>(() =>
    loadStoredInquiries()
  );
  const [packagingPrefill, setPackagingPrefill] = useState<{
    version: number;
    packagingId?: string;
  }>({ version: 0 });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        INQUIRIES_STORAGE_KEY,
        JSON.stringify(submittedInquiries)
      );
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [submittedInquiries]);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleVariant = (id: string) => {
    setSelectedVariantIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectPackagingForQuote = (packagingId: string) => {
    setPackagingPrefill((prev) => ({
      version: prev.version + 1,
      packagingId,
    }));
    scrollToQuote();
  };

  const handleInquirySubmitted = (inquiry: SubmittedInquiry) => {
    setSubmittedInquiries((prev) => [inquiry, ...prev]);
  };

  const handleClearInquiries = () => {
    setSubmittedInquiries([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#141413]">
      <PageLoader />

      <Header
        selectedCount={selectedVariantIds.length}
        onRequestQuote={scrollToQuote}
      />

      <main className="flex-1">
        <HeroSection onRequestQuote={scrollToQuote} />

        <VariantsCatalog
          variants={CHILI_VARIANTS}
          selectedVariantIds={selectedVariantIds}
          onToggleVariant={handleToggleVariant}
          onInspectVariant={setInspectedVariant}
        />

        <IndiaSourcingMap onRequestQuote={scrollToQuote} />

        <CertificationsSection />

        <SpecMatrixAndPackaging
          variants={CHILI_VARIANTS}
          selectedVariantIds={selectedVariantIds}
          onInspectVariant={setInspectedVariant}
          onSelectPackagingForQuote={handleSelectPackagingForQuote}
        />

        <QualityAndLogistics />

        <ExportQuoteSection
          variants={CHILI_VARIANTS}
          selectedVariantIds={selectedVariantIds}
          onToggleVariant={handleToggleVariant}
          packagingPrefill={packagingPrefill}
          submittedInquiries={submittedInquiries}
          onInquirySubmitted={handleInquirySubmitted}
          onClearInquiries={handleClearInquiries}
        />
      </main>

      <Footer />

      <VariantSpecModal
        variant={inspectedVariant}
        isQueued={
          inspectedVariant ? selectedVariantIds.includes(inspectedVariant.id) : false
        }
        onClose={() => setInspectedVariant(null)}
        onToggleVariant={handleToggleVariant}
      />
    </div>
  );
}
