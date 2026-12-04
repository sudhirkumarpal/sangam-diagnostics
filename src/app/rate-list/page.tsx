'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Printer,
  ShieldCheck,
  Clock,
  FlaskConical,
  ShoppingCart,
  Phone,
  FileSpreadsheet,
  PackageCheck,
  ArrowRight,
  X,
  Check,
  Sparkles,
  Droplet,
  ListOrdered,
  LayoutGrid,
} from 'lucide-react';
import { INITIAL_PACKAGES, INITIAL_TESTS, TEST_CATEGORIES } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { DiagnosticTest } from '@/types';

const PDF_PAGE_TITLES: Record<number, { title: string; subtitle: string }> = {
  1: {
    title: 'RATE LIST – PAGE 1',
    subtitle: 'Core Pathology, Culture, Arthritis, Autoimmune, Coagulation & Pancreatic Panels (S. No. 1–27)',
  },
  2: {
    title: 'RATE LIST – PAGE 2',
    subtitle: 'Iron, Fever & Vector Profiles, Maternal Screen, Dengue, Hormonal, Cardiac & Sepsis Markers (S. No. 1–29)',
  },
  3: {
    title: 'RATE LIST – PAGE 3',
    subtitle: 'Thyroid, ANC, IgE Allergy, Hormones, TB Molecular, PSA, Renal Urine, Fertility & Viral Loads (S. No. 1–31)',
  },
  4: {
    title: 'ADDITIONAL TESTS – PAGE 4',
    subtitle: 'LDH, Cancer Tumor Markers, Bile Acid, Folic Acid, G6PD, QuantiFERON Gold, ENA, SPEP & eGFR (S. No. 1–12)',
  },
};

export default function RateListPage() {
  const { addItem, bookNow, itemCount, subtotal } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'pdf_pages' | 'category'>('pdf_pages');
  const [typeFilter, setTypeFilter] = useState<'all' | 'packages' | 'tests'>('all');
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const handleAdd = (type: 'package' | 'test', id: string, slug: string, name: string, price: number) => {
    addItem({ type, id, slug, name, price });
    setAddedSlug(slug);
    setTimeout(() => setAddedSlug(null), 1500);
  };

  // Filtered Packages
  const filteredPackages = useMemo(() => {
    if (typeFilter === 'tests') return [];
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
        test.clinicalSignificance.toLowerCase().includes(q) ||
        test.parameters.some((p) => p.toLowerCase().includes(q)) ||
        offerPrice.toString().includes(q) ||
        test.price.toString().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, typeFilter]);

  // Sections for "Official Rate List Order (Pages 1–4)" OR "Grouped by Category"
  const rateSections = useMemo<
    {
      key: string;
      title: string;
      subtitle: string;
      rows: { displaySno: number; test: DiagnosticTest; note?: string }[];
    }[]
  >(() => {
    if (viewMode === 'pdf_pages' && selectedCategory === 'all') {
      const ironStudies = INITIAL_TESTS.find((t) => t.id === 'test-pdf-iron-studies');
      const result: {
        key: string;
        title: string;
        subtitle: string;
        rows: { displaySno: number; test: DiagnosticTest; note?: string }[];
      }[] = [];

      [1, 2, 3, 4].forEach((pageNum) => {
        const pageItems: { displaySno: number; test: DiagnosticTest; note?: string }[] = filteredTests
          .filter((t) => t.rateListPage === pageNum)
          .sort((a, b) => (a.rateListOrder || 0) - (b.rateListOrder || 0))
          .map((t) => ({ displaySno: t.rateListOrder || 0, test: t }));

        // Match Page 2 S. No. 1 (Iron Studies ₹799) cleanly when searching/viewing all
        if (pageNum === 2 && ironStudies && filteredTests.some((t) => t.id === ironStudies.id)) {
          pageItems.unshift({
            displaySno: 1,
            test: ironStudies,
            note: 'Same as Page 1 S. No. 8',
          });
        }

        if (pageItems.length > 0) {
          result.push({
            key: `page-${pageNum}`,
            title: PDF_PAGE_TITLES[pageNum].title,
            subtitle: PDF_PAGE_TITLES[pageNum].subtitle,
            rows: pageItems,
          });
        }
      });
      return result;
    }

    // Category view
    if (selectedCategory !== 'all') {
      const catInfo = TEST_CATEGORIES.find((c) => c.slug === selectedCategory);
      return filteredTests.length > 0
        ? [
            {
              key: `cat-${selectedCategory}`,
              title: catInfo?.name || selectedCategory,
              subtitle: catInfo?.description || '',
              rows: filteredTests.map((t, idx) => ({ displaySno: idx + 1, test: t })),
            },
          ]
        : [];
    }

    const groups: {
      key: string;
      title: string;
      subtitle: string;
      rows: { displaySno: number; test: DiagnosticTest; note?: string }[];
    }[] = [];

    // Group by primary category cleanly so every unique test shows once
    const remainingMap = new Map<string, DiagnosticTest[]>();
    filteredTests.forEach((t) => {
      const c = t.category;
      if (!remainingMap.has(c)) remainingMap.set(c, []);
      remainingMap.get(c)!.push(t);
    });

    // Core Haematology first
    if (remainingMap.has('haematology')) {
      const list = remainingMap.get('haematology')!;
      groups.push({
        key: 'cat-haematology',
        title: 'Haematology & Coagulation Tests',
        subtitle: 'Complete blood count, clotting profiles (PT/INR, APTT), G6PD screening.',
        rows: list.map((t, idx) => ({ displaySno: idx + 1, test: t })),
      });
      remainingMap.delete('haematology');
    }

    TEST_CATEGORIES.forEach((cat) => {
      const list = remainingMap.get(cat.slug);
      if (list && list.length > 0) {
        groups.push({
          key: `cat-${cat.slug}`,
          title: cat.name,
          subtitle: cat.description,
          rows: list.map((t, idx) => ({ displaySno: idx + 1, test: t })),
        });
      }
    });

    return groups;
  }, [filteredTests, selectedCategory, viewMode]);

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
                  Official Rate List ({INITIAL_PACKAGES.length} Packages &amp; {INITIAL_TESTS.length} Tests)
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
                Sangam Diagnostics — Official Rate List
              </h1>
              <p className="text-xs sm:text-sm text-blue-100 max-w-2xl print:text-slate-600">
                Complete transparent rate schedule across all 4 official tariff pages plus our 5 curated Health Check-up Packages. Free Home Sample Collection on orders ₹500+.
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
                <span>Mobile: 8796645850</span>
              </a>
            </div>
          </div>

          {/* Search & View Mode Controls */}
          <div className="mt-6 pt-5 border-t border-white/15 space-y-4 print:hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Search Box */}
              <div className="lg:col-span-5 relative">
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rate list (e.g. CBC, LFT, TSH, Iron Studies, HLA, 399, 999...)"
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
                  <option value="all">All Risk Areas ({INITIAL_TESTS.length} Tests)</option>
                  {TEST_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* View Mode Switcher */}
              <div className="lg:col-span-4 flex items-center bg-white/10 p-1 rounded-xl gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('pdf_pages');
                    setSelectedCategory('all');
                  }}
                  className={`flex-1 py-2 px-2.5 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 ${
                    viewMode === 'pdf_pages' && selectedCategory === 'all'
                      ? 'bg-white text-[#0b3866] shadow'
                      : 'text-blue-100 hover:bg-white/10'
                  }`}
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>Pages 1–4 Order</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('category')}
                  className={`flex-1 py-2 px-2.5 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1 ${
                    viewMode === 'category' || selectedCategory !== 'all'
                      ? 'bg-white text-[#0b3866] shadow'
                      : 'text-blue-100 hover:bg-white/10'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>By Category</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTypeFilter(typeFilter === 'packages' ? 'all' : 'packages')}
                  className={`py-2 px-2.5 rounded-lg text-[11px] font-bold transition-colors ${
                    typeFilter === 'packages'
                      ? 'bg-amber-400 text-slate-950 shadow'
                      : 'text-blue-100 hover:bg-white/10'
                  }`}
                >
                  Packages
                </button>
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
              {rateSections.map((sec) => (
                <a
                  key={sec.key}
                  href={`#${sec.key}`}
                  className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
                >
                  {sec.title}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION 1: HEALTH CHECK-UP PACKAGES RATE LIST */}
        {filteredPackages.length > 0 && (
          <section id="packages-rate-list" className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 sm:p-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#00a896] uppercase tracking-wider">
                  <PackageCheck className="w-4 h-4" />
                  <span>Part 1 • Preventive Health Check-up Packages Tariff</span>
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
                    <th className="py-3.5 px-4 w-14 text-center">S. No.</th>
                    <th className="py-3.5 px-4 min-w-[220px]">Package Name</th>
                    <th className="py-3.5 px-4 min-w-[260px]">Tests Included &amp; Parameters</th>
                    <th className="py-3.5 px-4">Fasting &amp; Report</th>
                    <th className="py-3.5 px-4 text-right">Actual Price</th>
                    <th className="py-3.5 px-4 text-right">Offer Price</th>
                    <th className="py-3.5 px-4 text-right">Couple (2 Persons)</th>
                    <th className="py-3.5 px-4 text-center print:hidden">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {filteredPackages.map((pkg, index) => {
                    const isAdded = addedSlug === pkg.slug;
                    return (
                      <tr key={pkg.id} className="hover:bg-blue-50/40 transition-colors">
                        <td className="py-4 px-4 text-center font-mono font-bold text-slate-500">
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

        {/* SECTION 2: DIAGNOSTIC TESTS OFFICIAL RATE LIST */}
        <section id="tests-rate-list" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold text-[#00a896] uppercase tracking-wider flex items-center gap-1.5">
                <FlaskConical className="w-4 h-4" />
                Part 2 • Official Pathology Test Tariff Schedule
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0b3866] mt-0.5">
                Diagnostic Tests Rate List ({filteredTests.length} Investigations)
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

          {rateSections.length === 0 && filteredPackages.length === 0 ? (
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
              {rateSections.map((section) => (
                <div
                  key={section.key}
                  id={section.key}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden break-inside-avoid-page"
                >
                  <div className="px-5 py-4 bg-[#0b3866] text-white flex flex-wrap items-center justify-between gap-2 print:bg-slate-100 print:text-slate-900 print:border-b print:border-slate-300">
                    <div>
                      <h3 className="text-base sm:text-lg font-black tracking-wide">
                        {section.title}
                      </h3>
                      {section.subtitle && (
                        <p className="text-[11px] text-cyan-200 print:text-slate-600">{section.subtitle}</p>
                      )}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold print:bg-slate-200 print:text-slate-900">
                      {section.rows.length} Tests
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-200">
                          <th className="py-2.5 px-4 w-16 text-center">S. NO.</th>
                          <th className="py-2.5 px-4 min-w-[230px]">TEST NAME</th>
                          <th className="py-2.5 px-4">Specimen &amp; Prep</th>
                          <th className="py-2.5 px-4 text-center">Report Time</th>
                          <th className="py-2.5 px-4 text-right">MRP (₹)</th>
                          <th className="py-2.5 px-4 text-center print:hidden">Book</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {section.rows.map(({ displaySno, test, note }) => {
                          const rate = test.discountedPrice ?? test.price;
                          const isAdded = addedSlug === test.slug;

                          return (
                            <tr key={`${section.key}-${displaySno}-${test.id}`} className="hover:bg-blue-50/30 transition-colors">
                              <td className="py-3 px-4 text-center font-mono text-slate-600 font-bold">
                                {displaySno}
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Link
                                    href={`/tests/${test.slug}`}
                                    className="font-extrabold text-slate-900 hover:text-[#0b3866] text-xs sm:text-sm"
                                  >
                                    {test.name}
                                  </Link>
                                  {test.shortCode && test.shortCode.toLowerCase() !== test.name.toLowerCase() && (
                                    <span className="text-[11px] text-slate-500 font-medium">
                                      — {test.shortCode}
                                    </span>
                                  )}
                                  {note && (
                                    <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-semibold">
                                      {note}
                                    </span>
                                  )}
                                </div>
                                {test.parameters && test.parameters.length > 0 && (
                                  <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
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
                                    ? `${test.fastingHours || 10}h Fasting`
                                    : 'No Fasting'}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-center text-slate-600 font-medium whitespace-nowrap">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-blue-500" />
                                  {test.reportDeliveryHours} hrs
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right whitespace-nowrap">
                                <span className="text-sm sm:text-base font-black text-[#0b3866]">
                                  ₹{rate.toLocaleString('en-IN')}/-
                                </span>
                              </td>
                              <td className="py-3 px-4 print:hidden">
                                <div className="flex items-center justify-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleAdd('test', test.id, test.slug, test.name, rate)}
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
                                        price: rate,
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
              Sangam Diagnostics — Accuracy | Clarity | Reliable Results
            </div>
            <div>
              <strong>Central Lab:</strong> Gali No. 3, New Chandrawal, Near Kamla Nagar Market, Delhi - 110007 | Tel: <strong>7982348151</strong>
            </div>
            <div>
              <strong>Greater Noida Hub:</strong> PF - 02 (Shop No. 2), Paramount Golf Forest Main Market, Zeta 1 | Incharge: <strong>Aryan Saini (8796645850)</strong>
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
