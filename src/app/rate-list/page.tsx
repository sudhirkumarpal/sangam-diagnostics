'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Clock,
  FlaskConical,
  ShoppingCart,
  Calendar,
  Phone,
  FileSpreadsheet,
  PackageCheck,
  ArrowRight,
  X,
  Check,
  Sparkles,
  Droplet,
} from 'lucide-react';
import { INITIAL_PACKAGES, INITIAL_TESTS, TEST_CATEGORIES } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { DiagnosticTest } from '@/types';

export default function RateListPage() {
  const { addItem, bookNow, itemCount, subtotal } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'packages' | 'single_tests' | 'panels'>('all');
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const handleAdd = (type: 'package' | 'test', id: string, slug: string, name: string, price: number) => {
    addItem({ type, id, slug, name, price });
    setAddedSlug(slug);
    setTimeout(() => setAddedSlug(null), 1500);
  };

  // Filtered Packages
  const filteredPackages = useMemo(() => {
    if (typeFilter === 'single_tests' || typeFilter === 'panels') return [];
    const q = searchQuery.trim().toLowerCase();
    return INITIAL_PACKAGES.filter((pkg) => {
      if (!pkg.isActive) return false;
      if (selectedCategory !== 'all') return false;
      if (!q) return true;
      return (
        pkg.name.toLowerCase().includes(q) ||
        pkg.subtitle.toLowerCase().includes(q) ||
        pkg.offerPrice.toString().includes(q) ||
        pkg.inclusionsSummary.some((inc) => inc.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory, typeFilter]);

  // Filtered Tests
  const filteredTests = useMemo(() => {
    if (typeFilter === 'packages') return [];
    const q = searchQuery.trim().toLowerCase();

    return INITIAL_TESTS.filter((test) => {
      if (!test.isActive) return false;

      if (typeFilter === 'single_tests' && test.parametersCount > 5) return false;
      if (typeFilter === 'panels' && test.parametersCount <= 5) return false;

      if (selectedCategory !== 'all') {
        const matchesPrimary = test.category === selectedCategory;
        const matchesMulti = test.categories?.includes(selectedCategory);
        if (!matchesPrimary && !matchesMulti) return false;
      }

      if (!q) return true;
      const offerPrice = test.discountedPrice ?? test.price;
      return (
        test.name.toLowerCase().includes(q) ||
        (test.shortCode && test.shortCode.toLowerCase().includes(q)) ||
        test.categoryLabel.toLowerCase().includes(q) ||
        test.parameters.some((p) => p.toLowerCase().includes(q)) ||
        offerPrice.toString().includes(q) ||
        test.price.toString().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, typeFilter]);

  // Group filtered tests neatly for easy one-page reading
  // Use primary category when viewing 'all' so every unique test appears once cleanly without clutter
  const groupedSections = useMemo(() => {
    if (selectedCategory !== 'all') {
      const catInfo = TEST_CATEGORIES.find((c) => c.slug === selectedCategory);
      return filteredTests.length > 0
        ? [
            {
              slug: selectedCategory,
              title: catInfo?.name || selectedCategory,
              description: catInfo?.description || '',
              tests: filteredTests,
            },
          ]
        : [];
    }

    const coreGroup: DiagnosticTest[] = [];
    const sectionsMap = new Map<string, DiagnosticTest[]>();

    filteredTests.forEach((t) => {
      if (
        ['haematology', 'lipid-profile', 'kidney-function', 'diabetes', 'urine-tests'].includes(t.category) &&
        t.id.startsWith('test-') &&
        !t.id.startsWith('test-sg-')
      ) {
        coreGroup.push(t);
      } else {
        const slug = t.category;
        if (!sectionsMap.has(slug)) sectionsMap.set(slug, []);
        sectionsMap.get(slug)!.push(t);
      }
    });

    const result: { slug: string; title: string; description: string; tests: DiagnosticTest[] }[] = [];

    if (coreGroup.length > 0) {
      result.push({
        slug: 'core-routine',
        title: 'Essential Routine Pathology Tests (Sangam Core Rates)',
        description: 'Most frequently prescribed everyday pathology investigations with rapid 8–14 hr digital reporting.',
        tests: coreGroup,
      });
    }

    TEST_CATEGORIES.forEach((cat) => {
      const list = sectionsMap.get(cat.slug);
      if (list && list.length > 0) {
        result.push({
          slug: cat.slug,
          title: cat.name,
          description: cat.description,
          tests: list,
        });
      }
    });

    return result;
  }, [filteredTests, selectedCategory]);

  return (
    <div className="bg-slate-50 min-h-screen py-8 px-4 print:bg-white print:py-2">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Banner & Action Controls */}
        <div className="bg-gradient-to-r from-[#071d36] via-[#0b3866] to-[#007a78] text-white p-6 sm:p-8 rounded-3xl shadow-xl print:bg-white print:text-slate-900 print:border print:border-slate-300 print:shadow-none">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold print:text-emerald-800 print:border-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  NABL Accredited (MC-7078)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan-200 text-xs font-semibold print:text-slate-700">
                  Updated Complete Rate List ({INITIAL_PACKAGES.length} Packages &amp; {INITIAL_TESTS.length} Tests)
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
                Sangam Diagnostics — Complete Rate List
              </h1>
              <p className="text-xs sm:text-sm text-blue-100 max-w-2xl print:text-slate-600">
                One-page transparent tariff schedule for all preventive Health Check-up Packages, specialized risk panels, and individual diagnostic blood &amp; urine tests. Free Home Sample Collection on orders ₹500+.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 bg-white text-[#0b3866] hover:bg-blue-50 font-extrabold text-xs sm:text-sm rounded-xl shadow transition-colors flex items-center gap-2"
              >
                <Printer className="w-4 h-4 text-[#00a896]" />
                <span>Print / Save Rate List PDF</span>
              </button>
              <a
                href="tel:8796645850"
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Helpline: 8796645850</span>
              </a>
            </div>
          </div>

          {/* Search & Quick Jump Controls */}
          <div className="mt-6 pt-5 border-t border-white/15 space-y-4 print:hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Search Box */}
              <div className="lg:col-span-6 relative">
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Quick search rate list (e.g. Basic Health, TSH, Lipid, Dengue, 299, 999...)"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-cyan-300 shadow"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Dropdown */}
              <div className="lg:col-span-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full py-3 px-3.5 rounded-xl bg-white/95 text-slate-900 text-xs sm:text-sm font-bold focus:outline-none shadow"
                >
                  <option value="all">All Categories ({INITIAL_TESTS.length} Tests)</option>
                  {TEST_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Type Filter Buttons */}
              <div className="lg:col-span-3 flex items-center bg-white/10 p-1 rounded-xl gap-1">
                {[
                  { id: 'all', label: 'All Rates' },
                  { id: 'packages', label: 'Packages' },
                  { id: 'single_tests', label: 'Single Tests' },
                  { id: 'panels', label: 'Panels' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTypeFilter(tab.id as any)}
                    className={`flex-1 py-2 px-2 rounded-lg text-[11px] font-bold transition-colors ${
                      typeFilter === tab.id
                        ? 'bg-white text-[#0b3866] shadow'
                        : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Section Jump Anchors */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-cyan-200 font-bold">Quick Jump:</span>
              <a
                href="#packages-rate-list"
                className="px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold hover:bg-amber-300 transition-colors"
              >
                Health Packages ({filteredPackages.length})
              </a>
              <a
                href="#tests-rate-list"
                className="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
              >
                Diagnostic Tests ({filteredTests.length})
              </a>
              {groupedSections.slice(0, 8).map((sec) => (
                <a
                  key={sec.slug}
                  href={`#cat-${sec.slug}`}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 transition-colors hidden sm:inline-block"
                >
                  {sec.title}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION 1: SEPARATE RATE LIST FOR ALL HEALTH PACKAGES */}
        {filteredPackages.length > 0 && (
          <section id="packages-rate-list" className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 sm:p-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#00a896] uppercase tracking-wider">
                  <PackageCheck className="w-4 h-4" />
                  <span>Part 1 • Official Preventive Packages Tariff</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#0b3866] mt-0.5">
                  Health Check-up Packages Rate List
                </h2>
              </div>
              <Link
                href="/packages"
                className="text-xs font-bold text-[#0b3866] hover:text-[#00a896] flex items-center gap-1 print:hidden"
              >
                <span>Open Full Package Brochures</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 text-[#0b3866] text-xs font-extrabold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3.5 px-4 w-12 text-center">#</th>
                    <th className="py-3.5 px-4 min-w-[220px]">Package Name</th>
                    <th className="py-3.5 px-4 min-w-[260px]">Tests Included &amp; Parameters</th>
                    <th className="py-3.5 px-4">Fasting &amp; Report</th>
                    <th className="py-3.5 px-4 text-right">MRP Rate</th>
                    <th className="py-3.5 px-4 text-right">Single Offer Rate</th>
                    <th className="py-3.5 px-4 text-right">Couple (2 Persons)</th>
                    <th className="py-3.5 px-4 text-center print:hidden">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {filteredPackages.map((pkg, index) => {
                    const isAdded = addedSlug === pkg.slug;
                    return (
                      <tr key={pkg.id} className="hover:bg-blue-50/40 transition-colors">
                        <td className="py-4 px-4 text-center font-mono font-bold text-slate-400">
                          {index + 1}
                        </td>
                        <td className="py-4 px-4">
                          <Link
                            href={`/packages/${pkg.slug}`}
                            className="font-black text-[#0b3866] hover:text-[#00a896] text-sm sm:text-base block"
                          >
                            {pkg.name}
                          </Link>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            {pkg.tag && (
                              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                                {pkg.tag}
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                              Free Home Visit
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-bold text-slate-800 text-xs">
                            {pkg.includedTests.length} Profiles • {pkg.parametersCount} Parameters
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                            {pkg.includedTests.map((t) => t.name).join(', ')}
                          </p>
                        </td>
                        <td className="py-4 px-4 text-xs text-slate-600">
                          <div className="font-semibold text-slate-700">
                            {pkg.fastingRequired ? `${pkg.fastingHours || 10}h Fasting` : 'No Fasting'}
                          </div>
                          <div className="text-[11px] text-slate-500">{pkg.reportDeliveryHours}h Report</div>
                        </td>
                        <td className="py-4 px-4 text-right text-slate-400 line-through font-medium">
                          ₹{pkg.originalPrice.toLocaleString('en-IN')}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <span className="text-lg font-black text-[#0b3866]">
                            ₹{pkg.offerPrice.toLocaleString('en-IN')}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          {pkg.couplePrice ? (
                            <span className="font-extrabold text-emerald-700">
                              ₹{pkg.couplePrice.toLocaleString('en-IN')}
                            </span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="py-4 px-4 print:hidden">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleAdd('package', pkg.id, pkg.slug, pkg.name, pkg.offerPrice)}
                              className={`p-2 rounded-xl border text-xs font-bold transition-colors ${
                                isAdded
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                              title="Add to Cart"
                            >
                              {isAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                bookNow({
                                  type: 'package',
                                  id: pkg.id,
                                  slug: pkg.slug,
                                  name: pkg.name,
                                  price: pkg.offerPrice,
                                })
                              }
                              className="px-3 py-2 bg-[#0b3866] hover:bg-[#082848] text-white text-xs font-bold rounded-xl shadow-sm transition-colors whitespace-nowrap"
                            >
                              Book Now
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* SECTION 2: COMPLETE CATEGORY-WISE DIAGNOSTIC TESTS RATE LIST */}
        <section id="tests-rate-list" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold text-[#00a896] uppercase tracking-wider flex items-center gap-1.5">
                <FlaskConical className="w-4 h-4" />
                Part 2 • Individual &amp; Specialized Clinical Tests Tariff
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0b3866] mt-0.5">
                Pathology Tests Rate List ({filteredTests.length} Investigations)
              </h2>
            </div>

            {selectedCategory !== 'all' || searchQuery !== '' || typeFilter !== 'all' ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setTypeFilter('all');
                }}
                className="px-3.5 py-2 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-bold hover:bg-red-100 print:hidden"
              >
                Reset Rate List Filters
              </button>
            ) : null}
          </div>

          {groupedSections.length === 0 && filteredPackages.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <FileSpreadsheet className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800">No Matching Tests or Packages</h3>
              <p className="text-xs text-slate-500 mt-1">
                Try clearing your filter or upload your doctor prescription directly for an instant itemized estimate.
              </p>
              <div className="mt-4 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setTypeFilter('all');
                  }}
                  className="px-4 py-2 bg-[#0b3866] text-white text-xs font-bold rounded-xl"
                >
                  Show Complete Rate List
                </button>
                <Link
                  href="/prescription-upload"
                  className="px-4 py-2 bg-teal-50 text-[#00a896] border border-teal-200 text-xs font-bold rounded-xl"
                >
                  Upload Prescription
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedSections.map((section) => (
                <div
                  key={section.slug}
                  id={`cat-${section.slug}`}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden break-inside-avoid-page"
                >
                  <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-[#0b3866]">
                        {section.title}
                      </h3>
                      {section.description && (
                        <p className="text-[11px] text-slate-500">{section.description}</p>
                      )}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0b3866] text-[11px] font-bold border border-blue-100">
                      {section.tests.length} Tests
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50/50 text-slate-500 text-[11px] font-bold uppercase tracking-wider border-b border-slate-200">
                          <th className="py-2.5 px-4 w-12 text-center">#</th>
                          <th className="py-2.5 px-4 min-w-[240px]">Investigation / Test Name</th>
                          <th className="py-2.5 px-4">Specimen &amp; Prep</th>
                          <th className="py-2.5 px-4 text-center">Report Time</th>
                          <th className="py-2.5 px-4 text-right">MRP</th>
                          <th className="py-2.5 px-4 text-right">Offer Rate</th>
                          <th className="py-2.5 px-4 text-center print:hidden">Book</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {section.tests.map((test, idx) => {
                          const offer = test.discountedPrice ?? test.price;
                          const hasDisc = offer < test.price;
                          const isAdded = addedSlug === test.slug;

                          return (
                            <tr key={test.id} className="hover:bg-slate-50 transition-colors">
                              <td className="py-3 px-4 text-center font-mono text-slate-400 font-semibold">
                                {idx + 1}
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <Link
                                    href={`/tests/${test.slug}`}
                                    className="font-bold text-slate-900 hover:text-[#0b3866] text-xs sm:text-sm"
                                  >
                                    {test.name}
                                  </Link>
                                  {test.shortCode && (
                                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-mono text-[10px] font-bold">
                                      {test.shortCode}
                                    </span>
                                  )}
                                </div>
                                {test.parameters && test.parameters.length > 0 && (
                                  <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                                    Includes ({test.parametersCount} {test.parametersCount === 1 ? 'param' : 'params'}):{' '}
                                    {test.parameters.slice(0, 4).join(', ')}
                                    {test.parameters.length > 4 ? '...' : ''}
                                  </div>
                                )}
                              </td>
                              <td className="py-3 px-4 text-slate-600">
                                <div className="flex items-center gap-1 font-medium">
                                  <Droplet className="w-3 h-3 text-rose-500 flex-shrink-0" />
                                  <span>{test.sampleType}</span>
                                </div>
                                <span
                                  className={`text-[10px] font-semibold ${
                                    test.fastingRequired ? 'text-amber-700' : 'text-emerald-700'
                                  }`}
                                >
                                  {test.fastingRequired
                                    ? `${test.fastingHours || 10}h Fasting Required`
                                    : 'No Fasting'}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-center text-slate-600 font-medium whitespace-nowrap">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-blue-500" />
                                  {test.reportDeliveryHours} hrs
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right text-slate-400 line-through whitespace-nowrap">
                                {hasDisc ? `₹${test.price.toLocaleString('en-IN')}` : '—'}
                              </td>
                              <td className="py-3 px-4 text-right whitespace-nowrap">
                                <span className="text-sm sm:text-base font-black text-[#0b3866]">
                                  ₹{offer.toLocaleString('en-IN')}
                                </span>
                                {hasDisc && (
                                  <span className="block text-[10px] font-bold text-emerald-600">
                                    Save ₹{test.price - offer}
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-4 print:hidden">
                                <div className="flex items-center justify-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleAdd('test', test.id, test.slug, test.name, offer)}
                                    className={`p-1.5 rounded-lg border text-xs font-bold transition-colors ${
                                      isAdded
                                        ? 'bg-emerald-600 text-white border-emerald-600'
                                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                    title="Add to Cart"
                                  >
                                    {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      bookNow({
                                        type: 'test',
                                        id: test.id,
                                        slug: test.slug,
                                        name: test.name,
                                        price: offer,
                                      })
                                    }
                                    className="px-2.5 py-1.5 bg-[#00a896] hover:bg-[#008f80] text-white text-[11px] font-bold rounded-lg transition-colors whitespace-nowrap"
                                  >
                                    Book
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Bottom Certified Branches & Booking Strip */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 print:bg-slate-50 print:text-slate-900 print:border print:border-slate-300">
          <div className="space-y-1 text-xs">
            <div className="font-black text-base text-cyan-300 print:text-[#0b3866]">
              Sangam Diagnostics — Delhi &amp; Greater Noida
            </div>
            <div>
              <strong>Central Lab:</strong> Gali No. 3, New Chandrawal, Near Kamla Nagar Market, Delhi - 110007 | Tel: <strong>7982348151</strong>
            </div>
            <div>
              <strong>Greater Noida Hub:</strong> Shop No: 02, Paramount Golf Forest Main Market, Zeta 1 | Incharge: <strong>Aryan Saini (8796645850)</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 print:hidden">
            {itemCount > 0 && (
              <Link
                href="/booking"
                className="px-5 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs sm:text-sm rounded-xl shadow-lg flex items-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Proceed to Checkout ({itemCount} • ₹{subtotal})</span>
              </Link>
            )}
            <Link
              href="/prescription-upload"
              className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Upload Prescription</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
