import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PreflightChecker from "@/components/PreflightChecker";
import { siteConfig } from "@/data/siteConfig";
import {
  ShieldCheck,
  BookOpen,
  Truck,
  Calculator,
  ChevronLeft,
  Home,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";
import DashboardNavButton from "@/components/DashboardNavButton";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "فحص وتجهيز ملفات الطباعة (Preflight) | مطابع إطبعلي - Etbaaly",
  description:
    "أداة ودليل فحص ملفات التصميم والطباعة (Preflight): مراجعة ألوان CMYK، دقة 300 DPI، هوامش القص والتمدد Bleed، وتضمين الخطوط Outlines لضمان جودة إنتاج مطبوعاتك 100%.",
  alternates: {
    canonical: `${siteConfig.url}/preflight/`,
  },
  openGraph: {
    title: "فحص وتجهيز ملفات الطباعة (Preflight) | مطابع إطبعلي - Etbaaly",
    description:
      "أداة ودليل فحص ملفات التصميم والطباعة (Preflight): مراجعة ألوان CMYK، دقة 300 DPI، هوامش القص والتمدد Bleed، وتضمين الخطوط Outlines.",
    url: `${siteConfig.url}/preflight/`,
    type: "website",
  },
};

export default function PreflightPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* 1. Breadcrumbs Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-5xl mx-auto flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-[#c93b41] flex items-center gap-1 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>الرئيسية</span>
        </Link>
        <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-white font-bold">
          فحص وتجهيز الملفات (Preflight)
        </span>
      </nav>

      {/* 2. Top Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full badge-crimson text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-[#c93b41]" />
          نظام الفحص الفني المسبق (Preflight QA Standards)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          فحص وتدقيق جاهزية <span className="text-[#c93b41]">ملفات التصميم للطباعة</span>
        </h1>
        <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          تأكد من مطابقة تصميمك للمواصفات الهندسية ومقاييس ماكينات الأوفست والديجيتال: فحص الألوان CMYK، دقة 300 DPI، وهوامش القص والتمدد Bleed قبل بدء السحب الفعلي.
        </p>
      </div>

      {/* 3. Preflight Checker Tool & Guidelines Component */}
      <div className="w-full">
        <PreflightChecker />
      </div>

      {/* 4. Related Guides & Complementary Tools */}
      <div className="max-w-5xl mx-auto pt-6 border-t border-slate-200 dark:border-white/[0.08] space-y-6">
        <div className="text-right space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            أدلة ومراجع هندسية تهم مصممي الطباعة والتغليف
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            روابط سريعة لأدلة الجودة وحساب التكاليف ومتابعة الإنتاج.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Guide Card 1 */}
          <Link
            href="/دليل-تجهيز-ملفات-الطباعة-cmyk/"
            className="p-5 rounded-2xl bg-white dark:bg-[#242424] border border-slate-200 dark:border-white/[0.08] hover:border-[#c93b41]/40 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 text-[#c93b41] flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#c93b41] transition-colors">
                دليل CMYK وهوامش القص والتفريغ
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                شرح تفصيلي لقواعد ضبط التغطية TAC والأسود الغني وتجنب أخطاء الألوان الشائعة في المطابع.
              </p>
            </div>
            <div className="text-xs font-bold text-[#c93b41] flex items-center gap-1 pt-1">
              <span>قراءة الدليل الفني</span>
              <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Guide Card 2 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#242424] border border-slate-200 dark:border-white/[0.08] hover:border-[#c93b41]/40 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 text-[#c93b41] flex items-center justify-center">
                <Calculator className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                حاسبة المقايسات وبوابة الشركات
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                احسب تكلفة طلبك فورياً أو اطلب عرض سعر رسمي مخصص للكميات التجارية والمؤسسية.
              </p>
            </div>
            <DashboardNavButton className="text-xs font-bold text-[#c93b41] flex items-center gap-1 pt-1 cursor-pointer">
              <span>فتح حاسبة المقايسات</span>
              <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </DashboardNavButton>
          </div>

          {/* Guide Card 3 */}
          <Link
            href="/track/"
            className="p-5 rounded-2xl bg-white dark:bg-[#242424] border border-slate-200 dark:border-white/[0.08] hover:border-[#c93b41]/40 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 text-[#c93b41] flex items-center justify-center">
                <Truck className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#c93b41] transition-colors">
                تتبع شحنتك وأمر الشغل
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                راقب خطوات تنفيذ طلبك من فحص الملفات واعتماد البروفة وحتى استلام مندوب الشحن.
              </p>
            </div>
            <div className="text-xs font-bold text-[#c93b41] flex items-center gap-1 pt-1">
              <span>تتبع طلبك الآن</span>
              <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
