/**
 * طبقة التسعير المركزية — المصدر الوحيد لتنسيق/إخفاء الأسعار في الواجهة.
 *
 * لا تحسب أي شيء هنا: الحسابات في lib/db و lib/cart كما هي.
 * هذه الطبقة تتحكم فقط في:
 *   1) هل نعرض السعر للعميل؟   (pricingConfig.visible)
 *   2) كيف ننسّقه؟             (formatPrice / formatNumber)
 *   3) ما النص البديل؟          (placeholder / totalPlaceholder)
 *   4) هل نرسل السعر في نص واتساب؟ (priceFragment)
 */

import { pricingConfig } from "@/data/pricingConfig";

/** هل التسعير ظاهر للعميل الآن؟ */
export function isPricingVisible(): boolean {
  return pricingConfig.visible;
}

/** تنسيق رقم بفواصل الآلاف بدون عملة */
export function formatNumber(value: number | string | null | undefined): string {
  const n = typeof value === "string" ? Number(value.replace(/[^\d.-]/g, "")) : value;
  if (n === null || n === undefined || !Number.isFinite(n)) return "0";
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

/** تنسيق سعر كامل مع العملة: "1,250 ج.م" */
export function formatPrice(value: number | string | null | undefined): string {
  return `${formatNumber(value)} ج.م`;
}

/**
 * نص السعر الجاهز للعرض:
 * - ظاهر   → "1,250 ج.م"
 * - مخفي   → النص البديل (افتراضي: اطلب عرض سعر)
 */
export function priceLabel(
  value: number | string | null | undefined,
  placeholder: string = pricingConfig.placeholder
): string {
  return isPricingVisible() ? formatPrice(value) : placeholder;
}

/** نص الإجمالي: مخفي → totalPlaceholder */
export function totalLabel(value: number | string | null | undefined): string {
  return isPricingVisible() ? formatPrice(value) : pricingConfig.totalPlaceholder;
}

/**
 * جزء السعر داخل نصوص رسائل واتساب.
 * مخفي → سلسلة فارغة (الرسالة تُبنى بدون أي رقم).
 * مثال: `المنتج: علبة فاخرة${priceFragment(p.total)}`
 */
export function priceFragment(
  value: number | string | null | undefined,
  prefix = " - السعر: "
): string {
  return isPricingVisible() ? `${prefix}${formatPrice(value)}` : "";
}

/** إخفاء شرائط الخصم عند إخفاء التسعير */
export function showDiscounts(): boolean {
  return isPricingVisible() || !pricingConfig.hideDiscounts;
}

/** إخفاء السعر المشطوب (قبل الخصم) */
export function showCompareAt(): boolean {
  return isPricingVisible() || !pricingConfig.hideCompareAt;
}
