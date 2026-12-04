import React from "react";
import { isPricingVisible, formatNumber } from "@/lib/pricing";
import { pricingConfig } from "@/data/pricingConfig";

interface PriceProps {
  value?: number | string | null;
  /** unit = سعر منتج · total = إجمالي (سلة/ملخص/حاسبة) */
  variant?: "unit" | "total";
  placeholder?: string;
  currency?: string;
  showCurrency?: boolean;
  className?: string;
  currencyClassName?: string;
}

/**
 * مكوّن السعر المركزي.
 * - pricingConfig.visible = true  → يعرض "1,250 ج.م"
 * - pricingConfig.visible = false → يعرض "اطلب عرض سعر" / "يُحدَّد بعد المراجعة"
 * الرقم يفضل في الـ props والبيانات كما هو — الإخفاء عرض فقط.
 */
export default function Price({
  value,
  variant = "unit",
  placeholder,
  currency = "ج.م",
  showCurrency = true,
  className,
  currencyClassName,
}: PriceProps) {
  if (!isPricingVisible()) {
    const masked =
      placeholder ?? (variant === "total" ? pricingConfig.totalPlaceholder : pricingConfig.placeholder);
    return (
      <span data-price-masked="true" className={className}>
        {masked}
      </span>
    );
  }

  return (
    <span className={className}>
      <span dir="ltr">{formatNumber(value)}</span>
      {showCurrency ? <span className={currencyClassName}> {currency}</span> : null}
    </span>
  );
}

/** يعرض الأبناء فقط لو التسعير ظاهر (للسعر المشطوب وشرائط الخصم). */
export function WhenPricesVisible({ children }: { children: React.ReactNode }) {
  return isPricingVisible() ? <>{children}</> : null;
}

/** يعرض الأبناء فقط لو التسعير مخفي (نص بديل مخصص). */
export function WhenPricesHidden({ children }: { children: React.ReactNode }) {
  return isPricingVisible() ? null : <>{children}</>;
}
