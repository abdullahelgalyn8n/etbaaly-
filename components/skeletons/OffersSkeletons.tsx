import React from "react";
import { cn } from "@/lib/utils";
import { Skeleton, BreadcrumbSkeleton } from "./BaseSkeleton";

/**
 * OfferCardSkeleton
 * Matches OfferCard layout in components/offers/OfferCard.tsx
 */
export function OfferCardSkeleton() {
  return (
    <article className="relative rounded-3xl bg-white dark:bg-[#1a1c20] border border-slate-200 dark:border-white/[0.08] p-6 sm:p-7 space-y-5 flex flex-col justify-between overflow-hidden shadow-sm">
      <div className="space-y-5">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-lg" />
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-2">
          <Skeleton className="h-7 w-3/4 rounded-xl" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-2/3 rounded-md" />
        </div>

        {/* Pricing Box */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111215] border border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-24 rounded-lg" />
              <Skeleton className="h-4 w-14 rounded" />
            </div>
            <Skeleton className="h-3 w-20 rounded" />
          </div>
          <Skeleton className="h-7 w-20 rounded-lg" />
        </div>

        {/* Deliverables List */}
        <div className="space-y-2.5 pt-1">
          <Skeleton className="h-3.5 w-32 rounded" />
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="w-3.5 h-3.5 rounded-full shrink-0" />
                <Skeleton className="h-3.5 w-48 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Bonus Stack Highlight */}
        <div className="p-3 rounded-2xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 flex items-center gap-2.5">
          <Skeleton className="w-4 h-4 rounded-md shrink-0" />
          <Skeleton className="h-3.5 w-40 rounded" />
        </div>
      </div>

      {/* Footer / CTA Buttons */}
      <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] space-y-2.5">
        <Skeleton className="h-11 w-full rounded-2xl" />
        <Skeleton className="h-10 w-full rounded-2xl" />
      </div>
    </article>
  );
}

/**
 * OffersPageSkeleton
 * Matches Offers catalog page in app/offers/page.tsx
 */
export function OffersPageSkeleton() {
  return (
    <div className="space-y-16 pb-20">
      {/* Breadcrumb Skeleton */}
      <BreadcrumbSkeleton itemsCount={2} />

      {/* Hero Header */}
      <section className="relative pt-12 md:pt-16 pb-4 text-center max-w-4xl mx-auto px-4 space-y-4">
        <Skeleton className="h-7 w-80 rounded-full mx-auto" />
        <Skeleton className="h-10 sm:h-14 w-4/5 sm:w-3/4 rounded-2xl mx-auto" />
        <Skeleton className="h-4 w-5/6 sm:w-2/3 rounded-md mx-auto" />
        <Skeleton className="h-4 w-3/4 sm:w-1/2 rounded-md mx-auto" />

        {/* Service vs Offer Notice */}
        <div className="mt-8 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 max-w-2xl mx-auto flex items-center gap-3">
          <Skeleton className="w-5 h-5 rounded-lg shrink-0" />
          <div className="space-y-1.5 flex-grow">
            <Skeleton className="h-3.5 w-full rounded" />
            <Skeleton className="h-3.5 w-4/5 rounded" />
          </div>
        </div>
      </section>

      {/* Offers Grid (6 cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <OfferCardSkeleton key={i} />
          ))}
        </div>
      </section>

      {/* Hormozi Value Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-950 text-white dark:bg-[#111215] border border-slate-800 dark:border-white/[0.08] p-8 sm:p-12 shadow-2xl space-y-5">
          <Skeleton className="h-6 w-44 rounded-full bg-slate-800 dark:bg-white/10" />
          <Skeleton className="h-8 sm:h-10 w-3/4 rounded-2xl bg-slate-800 dark:bg-white/10" />
          <Skeleton className="h-4 w-full rounded bg-slate-800 dark:bg-white/10" />
          <Skeleton className="h-4 w-4/5 rounded bg-slate-800 dark:bg-white/10" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="w-4 h-4 rounded-full shrink-0 bg-slate-800 dark:bg-white/10" />
                <Skeleton className="h-4 w-40 rounded bg-slate-800 dark:bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * OfferDetailSkeleton
 * Matches Offer Detail layout in app/offers/[slug]/page.tsx
 */
export function OfferDetailSkeleton() {
  return (
    <div className="space-y-16 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Navigation Breadcrumb / Back Link */}
      <div className="pt-4 flex items-center justify-between flex-wrap gap-2">
        <Skeleton className="h-5 w-48 rounded-lg" />
        <Skeleton className="h-5 w-40 rounded-lg" />
      </div>

      {/* Distinction Header Banner */}
      <div className="rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-[#1a1c20] border border-slate-200 dark:border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-48 rounded" />
            <Skeleton className="h-4 w-32 rounded-md" />
          </div>
        </div>
        <Skeleton className="h-9 w-44 rounded-xl" />
      </div>

      {/* Main Hero & Conversion Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Offer Details & Value Proposition (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-28 rounded-full" />
          </div>

          <Skeleton className="h-9 sm:h-12 w-4/5 rounded-2xl" />
          <Skeleton className="h-5 w-3/4 rounded-md" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-5/6 rounded-md" />

          {/* Pricing Highlight Card */}
          <div className="p-6 rounded-3xl bg-slate-50 dark:bg-[#15171b] border-2 border-red-500/20 shadow-lg space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-40 rounded" />
                <div className="flex items-baseline gap-3">
                  <Skeleton className="h-10 w-32 rounded-xl" />
                  <Skeleton className="h-5 w-16 rounded" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-24 rounded" />
                <Skeleton className="h-5 w-20 rounded-md" />
              </div>
            </div>

            <Skeleton className="h-3.5 w-36 rounded" />

            {/* CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <Skeleton className="h-12 w-full rounded-2xl" />
              <Skeleton className="h-12 w-full rounded-2xl" />
            </div>
          </div>

          {/* Quick Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-slate-100/70 dark:bg-white/[0.04] flex items-center gap-2"
              >
                <Skeleton className="w-4 h-4 rounded-full shrink-0" />
                <Skeleton className="h-3.5 w-24 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual Artwork Showcase & Target Audience (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-[4/3] w-full rounded-3xl bg-slate-100 dark:bg-[#15171b] border border-slate-200 dark:border-white/[0.08] shadow-xl p-6 flex items-center justify-center">
            <Skeleton className="w-48 h-48 rounded-2xl bg-slate-300/60 dark:bg-white/10" />
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 dark:bg-[#181a1f] border border-slate-200 dark:border-white/[0.08] space-y-3">
            <Skeleton className="h-3.5 w-36 rounded" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-4/5 rounded-md" />
          </div>
        </div>
      </section>

      {/* Section 1: Detailed Deliverables */}
      <section className="space-y-6 pt-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-32 rounded" />
          <Skeleton className="h-8 w-64 rounded-xl" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-3xl p-6 bg-white dark:bg-[#181a1f] border border-slate-200 dark:border-white/[0.08] shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="w-8 h-8 rounded-xl" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
              <Skeleton className="h-5 w-40 rounded-lg" />
              <Skeleton className="h-3.5 w-full rounded" />
              <Skeleton className="h-3.5 w-4/5 rounded" />
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: The Bonus Stack */}
      <section className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-4 w-48 rounded" />
          <Skeleton className="h-8 w-72 rounded-xl" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-3xl p-6 bg-amber-500/[0.04] dark:bg-amber-500/[0.08] border border-amber-500/20 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="w-5 h-5 rounded-md" />
                <Skeleton className="h-5 w-16 rounded-lg" />
              </div>
              <Skeleton className="h-5 w-40 rounded-lg" />
              <Skeleton className="h-3.5 w-full rounded" />
              <Skeleton className="h-3.5 w-3/4 rounded" />
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Risk-Reversal Guarantee */}
      <section className="rounded-3xl bg-slate-900 dark:bg-[#121417] border border-slate-800 dark:border-white/[0.08] p-8 sm:p-10 shadow-xl space-y-3">
        <Skeleton className="h-6 w-52 rounded-full bg-slate-800 dark:bg-white/10" />
        <Skeleton className="h-7 w-3/4 rounded-xl bg-slate-800 dark:bg-white/10" />
        <Skeleton className="h-4 w-full rounded bg-slate-800 dark:bg-white/10" />
        <Skeleton className="h-4 w-4/5 rounded bg-slate-800 dark:bg-white/10" />
      </section>

      {/* Section 4: Specifications & Workflow Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Technical Specs Table (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <Skeleton className="h-6 w-44 rounded-lg" />
          <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] overflow-hidden bg-white dark:bg-[#1a1c20] divide-y divide-slate-100 dark:divide-white/[0.06]">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-3.5 flex items-center justify-between">
                <Skeleton className="h-4 w-28 rounded" />
                <Skeleton className="h-4 w-36 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Steps (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <Skeleton className="h-6 w-48 rounded-lg" />
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-white dark:bg-[#1a1c20] border border-slate-200 dark:border-white/[0.08] flex items-start gap-3"
              >
                <Skeleton className="w-7 h-7 rounded-lg shrink-0" />
                <div className="space-y-1.5 flex-grow">
                  <Skeleton className="h-4 w-44 rounded" />
                  <Skeleton className="h-3 w-5/6 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Offer FAQs */}
      <section className="space-y-6 pt-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-40 rounded" />
          <Skeleton className="h-7 w-60 rounded-xl" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-2xl p-5 bg-slate-50 dark:bg-[#181a1f] border border-slate-200 dark:border-white/[0.08] space-y-2.5"
            >
              <Skeleton className="h-4 w-3/4 rounded-md" />
              <Skeleton className="h-3.5 w-full rounded" />
              <Skeleton className="h-3.5 w-5/6 rounded" />
            </div>
          ))}
        </div>
      </section>

      {/* Parent Service Anchor Box */}
      <section className="rounded-3xl p-8 bg-gradient-to-r from-red-50 to-slate-50 dark:from-[#201516] dark:to-[#17181c] border border-red-200 dark:border-red-950/60 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-right flex-grow">
          <Skeleton className="h-3.5 w-24 rounded" />
          <Skeleton className="h-6 w-72 rounded-lg" />
          <Skeleton className="h-4 w-4/5 rounded" />
        </div>
        <Skeleton className="h-10 w-44 rounded-xl shrink-0" />
      </section>
    </div>
  );
}
