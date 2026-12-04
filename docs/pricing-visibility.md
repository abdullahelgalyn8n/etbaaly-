# إخفاء التسعير — مفتاح واحد (Pricing Visibility Switch)

## الفكرة

الأسعار **متبقّية بالكامل** في الكود والبيانات والحسابات والطلبات والفواتير.
اللي بيتغيّر هو **العرض للعميل** فقط، عن طريق مفتاح واحد.

## المفتاح

`data/pricingConfig.ts`

```ts
export const pricingConfig: PricingConfig = {
  visible: false,                 // ← false = الأسعار مخفية عن العملاء
  placeholder: "اطلب عرض سعر",     // النص البديل في كروت المنتجات
  totalPlaceholder: "يُحدَّد بعد المراجعة", // النص البديل في الإجماليات
  hideDiscounts: true,            // إخفاء شرائط "وفر X%"
  hideCompareAt: true,            // إخفاء السعر المشطوب
};
```

- **إرجاع التسعير:** `visible: true` → build + deploy. لا أي تعديل آخر.
- **إخفاء التسعير:** `visible: false` → build + deploy.
- القيمة تُحقن وقت البناء، فالتبديل يحتاج `npm run build` + نشر على الـ worker.

## الطبقة المركزية

| الملف | الدور |
|---|---|
| `data/pricingConfig.ts` | المفتاح + النصوص البديلة |
| `lib/pricing.ts` | `isPricingVisible()` · `formatPrice()` · `formatNumber()` · `priceLabel()` · `totalLabel()` · `priceFragment()` (لرسائل واتساب) |
| `components/pricing/Price.tsx` | `<Price value variant="unit\|total" />` + `<WhenPricesVisible>` + `<WhenPricesHidden>` |

أي سطح جديد لازم يعرض سعر يستخدم `<Price>` أو `priceFragment()` — مش سلسلة `X ج.م` مكتوبة يدوي.

## اللي بيتأثر بالإخفاء (واجهة العملاء فقط)

- كروت المنتجات وصفحة المنتج (السعر، المشطوب، "وفر 20%")
- صفحات العروض والباقات + رسائل واتساب الخاصة بها
- السلة والـ Drawer وصفحة إتمام الطلب (الإجماليات → "يُحدَّد بعد المراجعة")
- الحاسبة (Print Calculator / Shipping)
- الكونفيجريتور (منتجات، خيارات، شريط الطلب)
- صفحة الخدمات والتسعير الجغرافي (LocalizedPricing / ServicePackages)
- JSON-LD: عند الإخفاء يُحذف `offers` (price/priceCurrency) من `OfferProductSchema` حتى لا تنشر جوجل السعر في نتائج البحث

## اللي **ما** بيتأثرش (مقصود)

- `lib/db/*` والحسابات وأكواد الكوبونات
- إنشاء الطلبات: `orders.unit_price` / `total_price` تُحفظ بالقيمة الحقيقية
- `app/admin/*` و`components/admin/*` — لوحة الإدارة تشوف الأسعار
- `components/dashboard/*` — بوابة العميل (طلباته وفواتيره)
- `InvoiceModal` و`order-tracker` — الفواتير والتتبع
- صفحة تأكيد الطلب بعد الشراء (`completedOrder.total_price`)
- ملفات البيانات: `data/offersData.ts`, `data/countries/*`, `lib/db/seeds/*`, `lib/db/initialProductsStickerMule.ts`

## ملاحظة تشغيلية

`NEXT_PUBLIC_*` و`wrangler.jsonc → vars` بتتحقن وقت البناء، فلو المفتاح اتحوّل لمتغير بيئة مستقبلاً، التغيير يظل محتاج rebuild + redeploy.

## أوامر النشر (نسخة اللايف)

```bash
# 1) بناء الـ worker
env -u CLOUDFLARE_API_TOKEN npm run build:worker

# 2) النشر — لاحظ: CLOUDFLARE_API_TOKEN في البيئة صلاحياته ناقصة، لازم يتشال
env -u CLOUDFLARE_API_TOKEN CI=1 node node_modules/wrangler/bin/wrangler.js deploy
```

`npm run deploy:worker` على Windows بيعمل retry مطوّل لرفع الـ assets (`.open-next/assets` ~208MB منها 102MB كاش) — الأمر المباشر في الخطوة 2 بيعمل نفس الشغل وينجح من أول مرة.

