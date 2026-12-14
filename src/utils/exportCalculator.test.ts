import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS,
  CHILI_VARIANTS,
  INDIA_SOURCING_STATES,
} from '../data/chiliVariants';
import {
  createInquiryReference,
  filterAndSortVariants,
  getSourcingStateById,
  validateInquiryForm,
} from './exportCalculator';

test('filterAndSortVariants filters by category and sorts by ASTA or SHU', () => {
  const highHeat = filterAndSortVariants(CHILI_VARIANTS, 'high-heat', 'shu-desc');
  assert.equal(highHeat.length, 2);
  assert.equal(highHeat[0].id, 'teja-s17');
  assert.equal(highHeat[1].id, 'guntur-s4');

  const byColor = filterAndSortVariants(CHILI_VARIANTS, 'all', 'asta-desc');
  assert.equal(byColor[0].id, 'kashmiri');
  assert.equal(byColor[1].id, 'byadgi');

  const mildest = filterAndSortVariants(CHILI_VARIANTS, 'all', 'shu-asc');
  assert.equal(mildest[0].id, 'kashmiri');
});

test('getSourcingStateById resolves pan-India chili states and falls back safely', () => {
  assert.equal(INDIA_SOURCING_STATES.length, 9);
  const guntur = getSourcingStateById(INDIA_SOURCING_STATES, 'andhra-pradesh');
  assert.equal(guntur.stateName, 'Andhra Pradesh');
  assert.ok(guntur.gradesSourced.some((g) => g.includes('Guntur')));

  const fallback = getSourcingStateById(INDIA_SOURCING_STATES, 'unknown-state');
  assert.equal(fallback.id, 'gujarat');

  assert.equal(CERTIFICATIONS.length, 6);
});

test('validateInquiryForm enforces UAE inquiry fields and accepts valid sample or bulk orders', () => {
  const invalid = validateInquiryForm({
    fullName: '',
    companyName: '',
    email: 'invalid-email',
    destination: '',
    inquiryType: 'bulk-export',
    selectedVariantIds: [],
    packagingId: '25kg-kraft',
    volumeKg: '200',
    incoterm: 'CIF',
    bilingualArabicLabel: true,
    notes: '',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.companyName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.destination);
  assert.ok(invalid.errors.selectedVariantIds);
  assert.ok(invalid.errors.volumeKg);

  const validSample = validateInquiryForm({
    fullName: 'Tariq Al-Mansoor',
    companyName: 'Al-Bahr Foodstuff Trading LLC',
    email: 'procurement@albahrtrading.ae',
    destination: 'Jebel Ali Port, Dubai, UAE',
    inquiryType: 'lab-sample',
    selectedVariantIds: ['kashmiri', 'guntur-s4'],
    packagingId: '25kg-kraft',
    volumeKg: '',
    incoterm: 'CIF',
    bilingualArabicLabel: true,
    notes: 'Include Halal and Dubai Municipality COA.',
  });

  assert.equal(validSample.isValid, true);
  assert.deepEqual(validSample.errors, {});
});

test('createInquiryReference generates sequential UAE trade reference codes', () => {
  assert.equal(createInquiryReference(0), 'JT-UAE-1001');
  assert.equal(createInquiryReference(3), 'JT-UAE-1004');
});
