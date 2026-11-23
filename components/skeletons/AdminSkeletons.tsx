import React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./BaseSkeleton";

/**
 * AdminOrdersTableSkeleton
 * Matches the tabular layout of the orders and production lifecycle table.
 */
export function AdminOrdersTableSkeleton() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 font-bold">
            <th className="pb-3 pr-2">رقم التتبع</th>
            <th className="pb-3">العميل والهاتف</th>
            <th className="pb-3">المنتج والمواصفات</th>
            <th className="pb-3">الكمية والإجمالي</th>
            <th className="pb-3">المرحلة الحالية</th>
            <th className="pb-3 text-left pl-2">تحديث خط الإنتاج</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
          {Array.from({ length: 6 }).map((_, idx) => (
            <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-[#191a1e] transition-colors">
              {/* Tracking Code */}
              <td className="py-4 pr-2">
                <Skeleton className="h-5 w-24 rounded font-mono" />
              </td>

              {/* Customer & Phone */}
              <td className="py-4">
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-28 rounded" />
                  <Skeleton className="h-3 w-20 rounded" />
                </div>
              </td>

              {/* Product & City */}
              <td className="py-4">
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-36 rounded" />
                  <Skeleton className="h-3 w-24 rounded" />
                </div>
              </td>

              {/* Quantity & Price */}
              <td className="py-4">
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-16 rounded" />
                  <Skeleton className="h-4 w-20 rounded" />
                </div>
              </td>

              {/* Stage Badge */}
              <td className="py-4">
                <Skeleton className="h-6 w-24 rounded-full" />
              </td>

              {/* Dropdown & Preview button */}
              <td className="py-4 text-left pl-2">
                <div className="flex items-center justify-end gap-2">
                  <Skeleton className="h-8 w-36 rounded-xl" />
                  <Skeleton className="h-8 w-8 rounded-xl" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * AdminOrdersSkeleton
 * Full page skeleton for app/admin/orders/loading.tsx
 */
export function AdminOrdersSkeleton() {
  return (
    <div className="space-y-6 select-none max-w-7xl mx-auto">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="space-y-2">
          <Skeleton className="h-8 w-80 rounded-xl" />
          <Skeleton className="h-4 w-96 max-w-full rounded" />
        </div>
        <Skeleton className="h-10 w-28 rounded-xl" />
      </div>

      {/* 2. Filter Tabs & Search Bar */}
      <div className="space-y-3">
        {/* Search */}
        <div className="relative max-w-md">
          <Skeleton className="h-10 w-full rounded-2xl" />
        </div>

        {/* 7 Lifecycle Stage Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <Skeleton className="h-8 w-24 rounded-xl shrink-0" />
          <Skeleton className="h-8 w-28 rounded-xl shrink-0" />
          <Skeleton className="h-8 w-36 rounded-xl shrink-0" />
          <Skeleton className="h-8 w-32 rounded-xl shrink-0" />
          <Skeleton className="h-8 w-32 rounded-xl shrink-0" />
          <Skeleton className="h-8 w-36 rounded-xl shrink-0" />
          <Skeleton className="h-8 w-32 rounded-xl shrink-0" />
          <Skeleton className="h-8 w-28 rounded-xl shrink-0" />
        </div>
      </div>

      {/* 3. Orders Table Container */}
      <div className="bg-white dark:bg-[#202227] border border-slate-200 dark:border-white/[0.08] rounded-3xl p-6 shadow-xl overflow-x-auto">
        <AdminOrdersTableSkeleton />
      </div>
    </div>
  );
}

/**
 * AdminProductsTableSkeleton
 * Tabular skeleton matching components/admin/products/ProductsTable.tsx
 */
export function AdminProductsTableSkeleton() {
  return (
    <table className="w-full text-right text-xs sm:text-sm">
      <thead>
        <tr className="border-b border-slate-100 dark:border-white/[0.06] text-slate-400 font-bold">
          <th className="pb-3 pr-2">المنتج والتصنيف</th>
          <th className="pb-3">السعر الأساسي</th>
          <th className="pb-3">الألوان المتاحة</th>
          <th className="pb-3">الصور والزوايا</th>
          <th className="pb-3">الحالة</th>
          <th className="pb-3 text-left pl-2">إجراءات التحكم</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
        {Array.from({ length: 6 }).map((_, idx) => (
          <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-[#1f2126] transition-colors">
            {/* Title & Category */}
            <td className="py-4 pr-2">
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-36 sm:w-44 rounded" />
                <Skeleton className="h-3 w-28 rounded" />
              </div>
            </td>

            {/* Base Price */}
            <td className="py-4">
              <Skeleton className="h-5 w-16 rounded font-mono" />
            </td>

            {/* Colors */}
            <td className="py-4">
              <div className="flex items-center gap-1.5">
                <Skeleton className="w-4 h-4 rounded-full" />
                <Skeleton className="w-4 h-4 rounded-full" />
                <Skeleton className="w-4 h-4 rounded-full" />
                <Skeleton className="h-3 w-12 rounded mr-1" />
              </div>
            </td>

            {/* Image Views Badge */}
            <td className="py-4">
              <Skeleton className="h-6 w-16 rounded-full" />
            </td>

            {/* Status */}
            <td className="py-4">
              <Skeleton className="h-6 w-20 rounded-full" />
            </td>

            {/* Actions */}
            <td className="py-4 text-left pl-2">
              <div className="flex items-center justify-end gap-2">
                <Skeleton className="h-8 w-24 rounded-xl" />
                <Skeleton className="h-8 w-8 rounded-xl" />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * AdminProductsSkeleton
 * Full page skeleton for app/admin/products/loading.tsx
 */
export function AdminProductsSkeleton() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64 rounded-xl" />
          <Skeleton className="h-4 w-80 max-w-full rounded" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-36 rounded-xl" />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-[#242424] border border-slate-200 dark:border-white/[0.08] rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <Skeleton className="h-11 w-full md:w-80 rounded-2xl" />
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <Skeleton className="h-11 w-1/2 md:w-44 rounded-2xl" />
          <Skeleton className="h-11 w-1/2 md:w-36 rounded-2xl" />
        </div>
      </div>

      {/* Products Table Card */}
      <div className="bg-white dark:bg-[#242424] border border-slate-200 dark:border-white/[0.08] rounded-3xl p-6 shadow-sm overflow-x-auto">
        <AdminProductsTableSkeleton />
      </div>
    </div>
  );
}

/**
 * AdminProductStudioSkeleton
 * 3-Column Visual Studio Skeleton for Product Configurator & Studio Routes:
 * - app/admin/products/new/loading.tsx
 * - app/admin/products/[id]/loading.tsx
 * - app/admin/products/[id]/studio/loading.tsx
 * - app/admin/products/configurator/loading.tsx
 */
export function AdminProductStudioSkeleton() {
  return (
    <div dir="ltr" className="fixed inset-0 z-50 h-screen w-screen bg-[#111215] text-slate-200 flex flex-col font-sans overflow-hidden select-none">
      {/* 1. TOP TOOLBAR */}
      <div className="h-14 bg-[#18191f] border-b border-slate-800 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <Skeleton className="h-8 w-8 rounded-lg bg-slate-800" />
          <Skeleton className="h-5 w-44 rounded bg-slate-800" />
          <div className="hidden sm:flex items-center gap-1.5 ml-4">
            <Skeleton className="h-7 w-20 rounded-lg bg-slate-800" />
            <Skeleton className="h-7 w-20 rounded-lg bg-slate-800" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-24 rounded-lg bg-slate-800 hidden sm:block" />
          <Skeleton className="h-8 w-20 rounded-lg bg-slate-800" />
          <Skeleton className="h-8 w-28 rounded-lg bg-[#c93b41]/60" />
        </div>
      </div>

      {/* 2. MAIN 3-PANE WORKSPACE */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* PANE 1: LEFT LAYERS TREE */}
        <div className="w-72 sm:w-80 border-r border-slate-800 bg-[#15161a] p-4 flex flex-col gap-3 shrink-0">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <Skeleton className="h-5 w-24 rounded bg-slate-800" />
            <Skeleton className="h-7 w-7 rounded-lg bg-slate-800" />
          </div>
          <div className="space-y-2.5 pt-1">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800/80"
              >
                <div className="flex items-center gap-2">
                  <Skeleton className="w-4 h-4 rounded bg-slate-800" />
                  <Skeleton className={cn("h-4 rounded bg-slate-800", idx % 2 === 0 ? "w-28" : "w-36")} />
                </div>
                <div className="flex items-center gap-1.5">
                  <Skeleton className="w-4 h-4 rounded bg-slate-800" />
                  <Skeleton className="w-4 h-4 rounded bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PANE 2: CENTER STAGE WITH LIVE CANVAS */}
        <div className="flex-1 bg-[#0c0d0f] flex flex-col items-center justify-center p-8 relative overflow-hidden">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#18191f]/80 p-1.5 rounded-xl border border-slate-800">
            <Skeleton className="h-6 w-16 rounded bg-slate-800" />
            <Skeleton className="h-6 w-16 rounded bg-slate-800" />
          </div>
          <div className="aspect-square max-w-sm sm:max-w-md w-full rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 flex flex-col items-center justify-center gap-4 relative shadow-2xl">
            <Skeleton className="w-48 h-48 sm:w-64 sm:h-64 rounded-2xl bg-slate-800/60" />
            <Skeleton className="h-4 w-32 rounded bg-slate-800" />
          </div>
        </div>

        {/* PANE 3: RIGHT CONFIGURATION SIDEBAR */}
        <div className="w-72 sm:w-84 border-l border-slate-800 bg-[#15161a] p-4 flex flex-col gap-4 shrink-0">
          <div className="grid grid-cols-3 gap-1 bg-slate-900/80 p-1 rounded-xl">
            <Skeleton className="h-7 rounded-lg bg-slate-800" />
            <Skeleton className="h-7 rounded-lg bg-slate-800" />
            <Skeleton className="h-7 rounded-lg bg-slate-800" />
          </div>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-20 rounded bg-slate-800" />
              <Skeleton className="h-9 w-full rounded-xl bg-slate-800" />
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-24 rounded bg-slate-800" />
              <Skeleton className="h-9 w-full rounded-xl bg-slate-800" />
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-16 rounded bg-slate-800" />
              <div className="grid grid-cols-4 gap-2 pt-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-8 rounded-lg bg-slate-800" />
                ))}
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <Skeleton className="h-3 w-28 rounded bg-slate-800" />
              <Skeleton className="h-24 w-full rounded-xl bg-slate-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * AdminPostsTableSkeleton
 * Matches the tabular post list in components/admin/posts/PostsTable.tsx
 */
export function AdminPostsTableSkeleton() {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full text-right text-xs">
        <thead>
          <tr className="border-b border-slate-100 dark:border-white/[0.06] text-slate-500 font-bold">
            <th className="pb-3 pr-2">عنوان المقال</th>
            <th className="pb-3">التصنيف</th>
            <th className="pb-3">الكاتب والوقت</th>
            <th className="pb-3">الحالة</th>
            <th className="pb-3 text-center">السيو (Rank Math)</th>
            <th className="pb-3 text-left pl-2">إجراءات التحكم</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
          {Array.from({ length: 6 }).map((_, idx) => (
            <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-[#1f2126] transition-colors">
              {/* Title, Excerpt, Slug */}
              <td className="py-4 pr-2 max-w-md">
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-48 sm:w-64 rounded" />
                  <Skeleton className="h-3 w-full max-w-sm rounded" />
                  <Skeleton className="h-2.5 w-24 rounded font-mono" />
                </div>
              </td>

              {/* Category */}
              <td className="py-4 whitespace-nowrap">
                <Skeleton className="h-6 w-20 rounded-full" />
              </td>

              {/* Author & Date */}
              <td className="py-4 whitespace-nowrap">
                <div className="space-y-1">
                  <Skeleton className="h-4 w-20 rounded" />
                  <Skeleton className="h-3 w-16 rounded" />
                </div>
              </td>

              {/* Status */}
              <td className="py-4 whitespace-nowrap">
                <Skeleton className="h-6 w-16 rounded-full" />
              </td>

              {/* SEO Score Badge */}
              <td className="py-4 text-center whitespace-nowrap">
                <Skeleton className="h-6 w-12 rounded-full mx-auto" />
              </td>

              {/* Actions */}
              <td className="py-4 text-left pl-2 whitespace-nowrap">
                <div className="flex items-center justify-end gap-1.5">
                  <Skeleton className="h-7 w-7 rounded-lg" />
                  <Skeleton className="h-7 w-7 rounded-lg" />
                  <Skeleton className="h-7 w-7 rounded-lg" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * AdminPostsSkeleton
 * Full page skeleton for app/admin/posts/loading.tsx
 */
export function AdminPostsSkeleton() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* 1. TOP HEADER & ACTIONS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-60 rounded-xl" />
            <Skeleton className="h-5 w-24 rounded-full" />
          </div>
          <Skeleton className="h-4 w-96 max-w-full rounded" />
        </div>
        <Skeleton className="h-10 w-36 rounded-xl" />
      </div>

      {/* 2. KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white dark:bg-[#242424] border border-slate-200 dark:border-white/[0.08] shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-20 rounded" />
              <Skeleton className="w-8 h-8 rounded-xl" />
            </div>
            <Skeleton className="h-8 w-16 rounded font-mono" />
            <Skeleton className="h-3 w-28 rounded" />
          </div>
        ))}
      </div>

      {/* 3. TABS & FILTER BAR & TABLE */}
      <div className="bg-white dark:bg-[#242424] border border-slate-200 dark:border-white/[0.08] p-5 sm:p-7 shadow-xl rounded-3xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <Skeleton className="h-8 w-20 rounded-xl" />
            <Skeleton className="h-8 w-24 rounded-xl" />
            <Skeleton className="h-8 w-20 rounded-xl" />
            <Skeleton className="h-8 w-28 rounded-xl" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-48 rounded-xl" />
            <Skeleton className="h-10 w-36 rounded-xl" />
          </div>
        </div>

        <AdminPostsTableSkeleton />
      </div>
    </div>
  );
}

/**
 * AdminPostEditorSkeleton
 * Editor and Rich Text skeleton for:
 * - app/admin/posts/new/loading.tsx
 * - app/admin/posts/[id]/loading.tsx
 */
export function AdminPostEditorSkeleton() {
  return (
    <div className="-m-4 sm:-m-6 lg:-m-8">
      {/* Top Header Bar */}
      <div className="h-16 border-b border-slate-200 dark:border-white/[0.08] px-4 sm:px-8 flex items-center justify-between bg-white dark:bg-[#18191f]">
        <div className="space-y-1.5">
          <Skeleton className="h-5 w-56 sm:w-72 rounded-lg" />
          <Skeleton className="h-3 w-36 rounded" />
        </div>
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-9 w-28 rounded-xl" />
          <Skeleton className="h-9 w-32 rounded-xl" />
        </div>
      </div>

      {/* Main 3-Column Layout */}
      <div className="p-4 sm:p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor & SEO Box (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-[#18191f] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-5 shadow-xs space-y-4">
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-20 w-full rounded-xl" />
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-white/5 pb-2.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-7 w-7 rounded-md" />
              ))}
            </div>
            <Skeleton className="h-64 sm:h-80 w-full rounded-xl" />
          </div>

          {/* Rank Math SEO Box */}
          <div className="bg-white dark:bg-[#18191f] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5">
              <Skeleton className="h-6 w-44 rounded-xl" />
              <Skeleton className="w-12 h-12 rounded-full" />
            </div>
            <Skeleton className="h-10 w-full rounded-xl" />
            <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 space-y-2">
              <Skeleton className="h-4 w-40 rounded" />
              <Skeleton className="h-5 w-3/4 rounded" />
              <Skeleton className="h-3.5 w-full rounded" />
            </div>
            <div className="space-y-2 pt-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-4 w-2/3 rounded" />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar (1 Col) */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#18191f] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-4 space-y-3">
            <Skeleton className="h-5 w-24 rounded" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-9 w-full rounded-xl" />
          </div>

          <div className="bg-white dark:bg-[#18191f] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-4 space-y-3">
            <Skeleton className="h-5 w-28 rounded" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>

          <div className="bg-white dark:bg-[#18191f] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-4 space-y-3">
            <Skeleton className="h-5 w-28 rounded" />
            <Skeleton className="h-36 w-full rounded-xl" />
          </div>

          <div className="bg-white dark:bg-[#18191f] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-4 space-y-3">
            <Skeleton className="h-5 w-20 rounded" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * AdminNotificationItemSkeleton
 * Single notification row skeleton
 */
export function AdminNotificationItemSkeleton() {
  return (
    <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4">
      <div className="flex items-center gap-3 shrink-0">
        <Skeleton className="w-4 h-4 rounded" />
        <Skeleton className="w-11 h-11 rounded-2xl shrink-0" />
      </div>
      <div className="flex-1 min-w-0 w-full space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-44 rounded" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <Skeleton className="h-3 w-24 rounded" />
        </div>
        <Skeleton className="h-3.5 w-4/5 rounded" />
        <Skeleton className="h-5 w-28 rounded-lg" />
      </div>
    </div>
  );
}

/**
 * AdminNotificationsSkeleton
 * Full page skeleton for app/admin/notifications/loading.tsx
 */
export function AdminNotificationsSkeleton() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="space-y-2">
          <Skeleton className="h-8 w-56 rounded-xl" />
          <Skeleton className="h-4 w-72 max-w-full rounded" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-28 rounded-xl" />
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
      </div>

      {/* 2. Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-3xl bg-white dark:bg-[#22242a] border border-slate-200/80 dark:border-white/10 shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24 rounded" />
              <Skeleton className="w-9 h-9 rounded-xl" />
            </div>
            <Skeleton className="h-8 w-16 rounded font-mono mt-2" />
            <Skeleton className="h-3 w-28 rounded" />
          </div>
        ))}
      </div>

      {/* 3. Filter Pill Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-9 w-24 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
      </div>

      {/* 4. Notifications List Container */}
      <div className="bg-white dark:bg-[#202227] border border-slate-200 dark:border-white/[0.08] rounded-3xl overflow-hidden shadow-xl divide-y divide-slate-100 dark:divide-white/5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <AdminNotificationItemSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}

/**
 * AdminSeoSkeleton
 * Full page skeleton for app/admin/seo/loading.tsx
 */
export function AdminSeoSkeleton() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="space-y-2">
          <Skeleton className="h-6 w-36 rounded-full" />
          <Skeleton className="h-8 w-80 rounded-xl" />
          <Skeleton className="h-4 w-96 max-w-full rounded" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <Skeleton className="h-10 w-36 rounded-xl" />
        </div>
      </div>

      {/* 2. Top Metric / Health Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-[#202227] border border-slate-200 dark:border-white/10 shadow-xs flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-4 w-24 rounded" />
            <Skeleton className="h-8 w-16 rounded font-mono" />
          </div>
          <Skeleton className="w-14 h-14 rounded-full" />
        </div>
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="p-5 rounded-3xl bg-white dark:bg-[#202227] border border-slate-200 dark:border-white/10 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-28 rounded" />
              <Skeleton className="w-8 h-8 rounded-xl" />
            </div>
            <Skeleton className="h-8 w-20 rounded font-mono" />
            <Skeleton className="h-3 w-32 rounded" />
          </div>
        ))}
      </div>

      {/* 3. Navigation Tabs */}
      <div className="flex items-center gap-1 bg-white dark:bg-[#18191f] p-1 rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-xs w-fit">
        <Skeleton className="h-8 w-32 rounded-xl" />
        <Skeleton className="h-8 w-28 rounded-xl" />
        <Skeleton className="h-8 w-28 rounded-xl" />
      </div>

      {/* 4. Keywords Table Card */}
      <div className="bg-white dark:bg-[#18191f] border border-slate-200 dark:border-white/[0.08] rounded-3xl p-6 shadow-sm overflow-x-auto space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-10 w-64 rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-xl" />
        </div>
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-white/[0.06] text-slate-400 font-bold">
              <th className="pb-3 pr-2">الكلمة المفتاحية / الرابط</th>
              <th className="pb-3">حجم البحث المقدر</th>
              <th className="pb-3">الترتيب في البحث</th>
              <th className="pb-3 text-center">درجة السيو</th>
              <th className="pb-3 text-left pl-2">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
            {Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-[#1f2126] transition-colors">
                <td className="py-4 pr-2">
                  <div className="space-y-1.5">
                    <Skeleton className="h-4 w-44 rounded" />
                    <Skeleton className="h-3 w-28 rounded font-mono" />
                  </div>
                </td>
                <td className="py-4">
                  <Skeleton className="h-4 w-20 rounded" />
                </td>
                <td className="py-4">
                  <Skeleton className="h-6 w-16 rounded-full" />
                </td>
                <td className="py-4 text-center">
                  <Skeleton className="h-6 w-12 rounded-full mx-auto" />
                </td>
                <td className="py-4 text-left pl-2">
                  <Skeleton className="h-8 w-20 rounded-xl mr-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
