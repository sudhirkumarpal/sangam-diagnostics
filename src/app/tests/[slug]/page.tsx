import React, { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { INITIAL_TESTS } from '@/lib/data';
import { TestDetailClient } from './TestDetailClient';

const LEGACY_TEST_SLUG_ALIASES: Record<string, string> = {
  'thyroid-profile': 'thyroid-profile-total',
  'tsh-test-thyroid-stimulating-hormone': 'tsh',
  'typhi-dot-salmonella-typhi-igg-and-igm': 'typhidot-igm',
  'ra-factor-quantitative-rheumatoid-factor': 'ra-factor',
  'ra-factor-qualitative-rheumatoid-factor': 'ra-factor',
  'anti-ccp': 'anti-ccp',
  'dengue-ns1-antigen-elisa': 'dengue-ns1-antigen',
  'psa-total-prostate-specific-antigen-total': 'psa-total',
  'psa-free-prostate-specific-antigen-free': 'psa-free',
  'amh-anti-mullerian-hormone': 's-amh',
  'luteinising-hormone-lh': 'lh',
  'follicle-stimulating-hormone-fsh': 'fsh',
  'serum-prolactin-prl': 'prolactin',
  'serum-ferritin': 's-ferritin',
  'beta-hcg-total-quantitativematernal': 's-beta-hcg',
  'progesterone-serum': 's-progesterone',
  'folic-acid-serum-folate': 'folic-acid',
  'serum-folic-acid-folate-vitamin-b9': 'folic-acid',
  'g6pd-quantitative': 'g6pd',
  'hiv-1-and-2-antibodies': 'hiv-1-and-2nd',
  'ca-125-ovarian-cancer-markerserum': 'ca125',
  'ca-199-pancreatic-cancer-markerserum': 'ca19-9',
  'afp-alpha-fetoprotein-tumor-marker': 'afp',
};

export function generateStaticParams() {
  return INITIAL_TESTS.slice(0, 6).map((t) => ({ slug: t.slug }));
}

export default async function TestDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (LEGACY_TEST_SLUG_ALIASES[slug] && LEGACY_TEST_SLUG_ALIASES[slug] !== slug) {
    redirect(`/tests/${LEGACY_TEST_SLUG_ALIASES[slug]}`);
  }

  const test = INITIAL_TESTS.find((t) => t.slug === slug);

  if (!test) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading Test Details...</div>}>
      <TestDetailClient test={test} />
    </Suspense>
  );
}
