import os
import sys
import json

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

import openpyxl
from openpyxl.styles import Font, Alignment, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

# 1. Core 23 products data for the 9 main categories
core_products = [
    {
        "code": "BC-01",
        "category": "كروت شخصية",
        "name": "كارت شخصي كوشيه 300 جم (بدون سلوفان)",
        "desc": "طباعة ديجيتال ألوان وجهين مقاس 9×5.5 سم على ورق كوشيه عالي البياض مناسب للاستخدام السريع واليومي.",
        "unit": "باكو (100 كارت)",
        "price_tier1": 120,
        "price_tier2": 95,
        "price_tier3": 75,
        "label_tier1": "120 ج.م (1 باكو)",
        "label_tier2": "95 ج.م (3 - 5 باكو)",
        "label_tier3": "75 ج.م (10 باكو فأكثر)",
        "notes": "السعر للباكو الواحد داخل الشريحة",
        "limits": "ش1: 1 باكو | ش2: 3-5 باكو | ش3: 10 باكو+"
    },
    {
        "code": "BC-02",
        "category": "كروت شخصية",
        "name": "كارت شخصي كوشيه 350 جم + سلوفان (مط/لامع)",
        "desc": "طباعة أوفست/ديجيتال فاخرة مع طبقة حماية سلوفان وجهين ضد الرطوبة والبصمات، الأكثر طلباً للشركات والمكاتب.",
        "unit": "ألاية (1000 كارت)",
        "price_tier1": 550,
        "price_tier2": 480,
        "price_tier3": 420,
        "label_tier1": "550 ج.م (1000 كارت)",
        "label_tier2": "480 ج.م (3000 كارت)",
        "label_tier3": "420 ج.م (5000 كارت+)",
        "notes": "إمكانية إضافة كيرف (حواف دائرية) +50 ج",
        "limits": "ش1: 1000 | ش2: 3000 | ش3: 5000+ (الكيرف +50ج)"
    },
    {
        "code": "BC-03",
        "category": "كروت شخصية",
        "name": "كارت شخصي فاخر (سبوت UV / بصمة ذهبي أو فضي)",
        "desc": "كارت كوشيه ثقيل سلوفان مط مع معالجة سبوت UV لامع أو بصمة ذهبية/فضية حرارية تبرز الشعار بهيبة استثنائية.",
        "unit": "ألاية (1000 كارت)",
        "price_tier1": 950,
        "price_tier2": 850,
        "price_tier3": 750,
        "label_tier1": "950 ج.م (1000 كارت)",
        "label_tier2": "850 ج.م (3000 كارت)",
        "label_tier3": "750 ج.م (5000 كارت+)",
        "notes": "السعر للألف كارت؛ يتطلب تجهيز كليشيهات زنك وبصمة",
        "limits": "ش1: 1000 | ش2: 3000 | ش3: 5000+"
    },
    {
        "code": "FL-01",
        "category": "فلايرز وبروشورات",
        "name": "فلاير مقاس A6 (10×15 سم) كوشيه 130 جم",
        "desc": "نشرة دعائية صغيرة اقتصادية ومثالية لتوزيع العروض السريعة وافتتاحات المحلات وحملات السحب في الشوارع والمولات.",
        "unit": "ألاية (1000 فلاير)",
        "price_tier1": 650,
        "price_tier2": 550,
        "price_tier3": 480,
        "label_tier1": "650 ج.م (1000 قطعة)",
        "label_tier2": "550 ج.م (3000 قطعة)",
        "label_tier3": "480 ج.م (5000 قطعة+)",
        "notes": "طباعة 4 لون وجهين؛ السعر لكل 1000 قطعة",
        "limits": "ش1: 1000 | ش2: 3000 | ش3: 5000+ (طباعة وجهين)"
    },
    {
        "code": "FL-02",
        "category": "فلايرز وبروشورات",
        "name": "فلاير مقاس A5 (15×21 سم) كوشيه 130-150 جم",
        "desc": "المقاس الأكثر طلباً للمحلات والمطاعم والعيادات؛ مساحة ممتازة لعرض المنيو والخدمات بألوان زاهية وتقطيع ليزري نظيف.",
        "unit": "ألاية (1000 فلاير)",
        "price_tier1": 1150,
        "price_tier2": 1000,
        "price_tier3": 880,
        "label_tier1": "1,150 ج.م (1000 قطعة)",
        "label_tier2": "1,000 ج.م (3000 قطعة)",
        "label_tier3": "880 ج.م (5000 قطعة+)",
        "notes": "طباعة 4 لون وجهين؛ السعر لكل 1000 قطعة",
        "limits": "ش1: 1000 | ش2: 3000 | ش3: 5000+ (طباعة وجهين)"
    },
    {
        "code": "FL-03",
        "category": "فلايرز وبروشورات",
        "name": "بروشور/منيو مقاس A4 مطوي (كوشيه 150 جم)",
        "desc": "مطوية إعلانية ثنائية أو ثلاثية الطي (Bi-fold / Tri-fold) مع ريجة وثني احترافي لعرض قوائم الطعام والملفات التعريفية.",
        "unit": "ألاية (1000 بروشور)",
        "price_tier1": 2300,
        "price_tier2": 2050,
        "price_tier3": 1850,
        "label_tier1": "2,300 ج.م (1000 قطعة)",
        "label_tier2": "2,050 ج.م (3000 قطعة)",
        "label_tier3": "1,850 ج.م (5000 قطعة+)",
        "notes": "يشمل الريجة والطي؛ إضافة سلوفان يحسب منفصلاً",
        "limits": "ش1: 1000 | ش2: 3000 | ش3: 5000+ (شامل الريجة والطي)"
    },
    {
        "code": "BN-01",
        "category": "يفط وبنرات",
        "name": "طباعة بنر عادي (Outdoor)",
        "desc": "بنر يفط خارجية وفعاليات ومؤتمرات خامة 440 جم مقاومة للمطر والرياح وأشعة الشمس، مع كباسين تثبيت ولحام أطراف مقوى.",
        "unit": "متر مربع (م²)",
        "price_tier1": 140,
        "price_tier2": 115,
        "price_tier3": 95,
        "label_tier1": "140 ج.م (1 - 5 م²)",
        "label_tier2": "115 ج.م (6 - 20 م²)",
        "label_tier3": "95 ج.م (أكثر من 20 م²)",
        "notes": "شامل الكباسين واللحام",
        "limits": "ش1: 1-5 م2 | ش2: 6-20 م2 | ش3: +20 م2 (شامل الكباسين)"
    },
    {
        "code": "BN-02",
        "category": "يفط وبنرات",
        "name": "طباعة فينيل (لامع أو مط) + سلوفان حماية",
        "desc": "ملصق فينيل عالي الدقة لواجهات الزجاج وديكورات المكاتب والمحلات والسيارات مع سلوفان حماية شفاف مضاد للخدش.",
        "unit": "متر مربع (م²)",
        "price_tier1": 200,
        "price_tier2": 175,
        "price_tier3": 150,
        "label_tier1": "200 ج.م (1 - 5 م²)",
        "label_tier2": "175 ج.م (6 - 20 م²)",
        "label_tier3": "150 ج.م (أكثر من 20 م²)",
        "notes": "طباعة إن دور عالية الدقة مع طبقة حماية",
        "limits": "ش1: 1-5 م2 | ش2: 6-20 م2 | ش3: +20 م2"
    },
    {
        "code": "BN-03",
        "category": "يفط وبنرات",
        "name": "استاند رول أب (Roll-up Stand) مقاس 85×200 سم",
        "desc": "ماكينة رول أب ألومنيوم مستوردة خفيفة وسهلة الفك والتركيب، شاملة شنطة قماش وبنر كوتيد ناعم معالج لا يلتف من الأطراف.",
        "unit": "بالقطعة",
        "price_tier1": 950,
        "price_tier2": 875,
        "price_tier3": 800,
        "label_tier1": "950 ج.م (1 قطعة)",
        "label_tier2": "875 ج.م (3 - 5 قطع)",
        "label_tier3": "800 ج.م (10 قطع+)",
        "notes": "طباعة بنر كوتيد أو معالج لا يلتف من الجوانب",
        "limits": "ش1: 1 قطعة | ش2: 3-5 قطع | ش3: +10 قطع"
    },
    {
        "code": "PK-01",
        "category": "تغليف وأكياس",
        "name": "شنط ورقية كرافت (بني/أبيض) يد مجدولة",
        "desc": "شنط تسوق كرافت عملية وصديقة للبيئة للكافيهات والمطاعم ومحلات الملابس، خامة قوية تتحمل الأوزان مع طباعة ألوان الشعار.",
        "unit": "بالمائة / بالألف",
        "price_tier1": 12.0,
        "price_tier2": 9.5,
        "price_tier3": 7.5,
        "label_tier1": "12 ج.م/للشنطة (100 قطعة)",
        "label_tier2": "9.5 ج.م/للشنطة (500 قطعة)",
        "label_tier3": "7.5 ج.م/للشنطة (1000 قطعة+)",
        "notes": "مقاس متوسط؛ السعر للقطعة الواحدة",
        "limits": "ش1: 100 قطعة | ش2: 500 قطعة | ش3: 1000 قطعة+"
    },
    {
        "code": "PK-02",
        "category": "تغليف وأكياس",
        "name": "شنط ورقية كوشيه 250 جم بالسلوفان والدوبارة",
        "desc": "شنط براندات وهدايا فاخرة ورق كوشيه مقوى 250 جم مغطى بسلوفان مط، مزودة بدوبارة قماشية أو شريط ستان وكعب كرتون مقوى.",
        "unit": "بالمائة / بالألف",
        "price_tier1": 25.0,
        "price_tier2": 19.0,
        "price_tier3": 15.0,
        "label_tier1": "25 ج.م/للشنطة (100 قطعة)",
        "label_tier2": "19 ج.م/للشنطة (500 قطعة)",
        "label_tier3": "15 ج.م/للشنطة (1000 قطعة+)",
        "notes": "مقاس متوسط؛ شامل التكسير والتقفيل والدوبارة",
        "limits": "ش1: 100 قطعة | ش2: 500 قطعة | ش3: 1000 قطعة+"
    },
    {
        "code": "PK-03",
        "category": "تغليف وأكياس",
        "name": "أكياس بلاستيك مطبوعة باسم النشاط",
        "desc": "أكياس تسوق بلاستيكية للمحلات والصيدليات خامة بيور درجة أولى (هايدنسيتي أو لودنسيتي) يد سوفت لوب أو موزة بطباعة وجهين.",
        "unit": "بالكيلو",
        "price_tier1": 160.0,
        "price_tier2": 145.0,
        "price_tier3": 130.0,
        "label_tier1": "160 ج.م/كجم (30 كجم)",
        "label_tier2": "145 ج.م/كجم (50 - 100 كجم)",
        "label_tier3": "130 ج.م/كجم (200 كجم+)",
        "notes": "يضاف سعر الكليشيه لأول مرة فقط",
        "limits": "ش1: 30 كجم | ش2: 50-100 كجم | ش3: 200 كجم+"
    },
    {
        "code": "ST-01",
        "category": "ستيكرز وليبلز",
        "name": "ستيكر ورقي مع شق ظهر (مقاس فرخ جاير 33×48 سم)",
        "desc": "ملصقات اقتصادية لتغليف الكراتين والمنتجات الجافة مع سهولة تقشير فائقة، شاملة القص ليزر كتر بلوتر بأي شكل دائري أو مفرغ.",
        "unit": "بالفرخ (33×48 سم)",
        "price_tier1": 25.0,
        "price_tier2": 18.0,
        "price_tier3": 14.0,
        "label_tier1": "25 ج.م (1 - 10 أفرخ)",
        "label_tier2": "18 ج.م (11 - 50 فرخ)",
        "label_tier3": "14 ج.م (100 فرخ+)",
        "notes": "شامل القص (كتر بلوتر) بأي شكل دائري أو مخصص",
        "limits": "ش1: 1-10 أفرخ | ش2: 11-50 فرخ | ش3: 100 فرخ+"
    },
    {
        "code": "ST-02",
        "category": "ستيكرز وليبلز",
        "name": "ستيكر بلاستيك PVC (أبيض أو شفاف) ضد الماء",
        "desc": "ملصقات فينيل بلاستيكية مقاومة للماء والزيوت والرطوبة ومناسبة لعلب الأغذية، مستحضرات التجميل، والبرطمانات المبردة.",
        "unit": "بالفرخ (33×48 سم)",
        "price_tier1": 40.0,
        "price_tier2": 32.0,
        "price_tier3": 25.0,
        "label_tier1": "40 ج.م (1 - 10 أفرخ)",
        "label_tier2": "32 ج.م (11 - 50 فرخ)",
        "label_tier3": "25 ج.م (100 فرخ+)",
        "notes": "شامل القص (كتر بلوتر)؛ ألوان ثابتة ضد الرطوبة",
        "limits": "ش1: 1-10 أفرخ | ش2: 11-50 فرخ | ش3: 100 فرخ+"
    },
    {
        "code": "NB-01",
        "category": "دفاتر وفواتير",
        "name": "دفاتر فواتير مكربنة (أصل + صورة) 50 فاتورة",
        "desc": "دفاتر إيصالات وفواتير ورق أوتوكوبي مكربن مقاس A5 (أصل أبيض + صورة ملونة) مع الترقيم المتسلسل والتشريط لسهولة القطع.",
        "unit": "بالدفتر",
        "price_tier1": 65.0,
        "price_tier2": 50.0,
        "price_tier3": 38.0,
        "label_tier1": "65 ج.م (5 دفاتر)",
        "label_tier2": "50 ج.م (10 - 20 دفتر)",
        "label_tier3": "38 ج.م (50 دفتر+)",
        "notes": "مقاس A5 (نصف A4) شامل الترقيم والتشرط",
        "limits": "ش1: 5 دفاتر | ش2: 10-20 دفتر | ش3: 50 دفتر+"
    },
    {
        "code": "NB-02",
        "category": "دفاتر وفواتير",
        "name": "روشتات طبية / ورق مراسلات (Letterhead)",
        "desc": "بلوكات روشتات عيادات وأوراق مراسلات رسمية للشركات ورق طبع 80-100 جم أبيض ممتاز ألوان واضحة وتجليد غراء علوي ناعم.",
        "unit": "بالبلوك / الباكو",
        "price_tier1": 85.0,
        "price_tier2": 70.0,
        "price_tier3": 55.0,
        "label_tier1": "85 ج.م (5 بلوكات روشتة)",
        "label_tier2": "70 ج.م (10 بلوكات)",
        "label_tier3": "55 ج.م (20 بلوك+)",
        "notes": "البلوك 100 ورقة مقاس A5 ملصوق غراء",
        "limits": "ش1: 5 بلوكات | ش2: 10 بلوكات | ش3: 20 بلوك+"
    },
    {
        "code": "SM-01",
        "category": "أختام",
        "name": "ختم أوتوماتيك صغير / متوسط",
        "desc": "ختم إداري وطبي بمكينة أوتوماتيكية متينة (تودات / شايني) مزودة بوسادة حبر داخلية محفورة ليزر بأعلى دقة ووضوح.",
        "unit": "بالقطعة",
        "price_tier1": 220.0,
        "price_tier2": 195.0,
        "price_tier3": 170.0,
        "label_tier1": "220 ج.م (1 قطعة)",
        "label_tier2": "195 ج.م (3 - 5 قطع)",
        "label_tier3": "170 ج.م (10 قطع+)",
        "notes": "متوفر حبر أزرق، أسود، أو أحمر",
        "limits": "ش1: 1 قطعة | ش2: 3-5 قطع | ش3: 10 قطع+"
    },
    {
        "code": "SM-02",
        "category": "أختام",
        "name": "ختم أوتوماتيك كبير (شركات / دائري أو مستطيل)",
        "desc": "ختم شركات ومؤسسات كبير الحجم مخصص للوغو والسجل التجاري والبطاقة الضريبية وتفاصيل الفروع مع حفر مطاطي دقيق.",
        "unit": "بالقطعة",
        "price_tier1": 320.0,
        "price_tier2": 290.0,
        "price_tier3": 260.0,
        "label_tier1": "320 ج.م (1 قطعة)",
        "label_tier2": "290 ج.م (3 - 5 قطع)",
        "label_tier3": "260 ج.م (10 قطع+)",
        "notes": "حفر ليزر عالي الدقة على كاوتش أصلي",
        "limits": "ش1: 1 قطعة | ش2: 3-5 قطع | ش3: 10 قطع+"
    },
    {
        "code": "DS-01",
        "category": "هوية وتصميم",
        "name": "تصميم مطبوعة مفردة (كارت / فلاير / يفطة)",
        "desc": "تجهيز تصميم إعلاني احترافي مدروس تسويقياً من فريق وكالة A.Z، جاهز مباشرة للمطبعة بدقة 300 DPI ونظام ألوان CMYK.",
        "unit": "بالتصميم",
        "price_tier1": 150.0,
        "price_tier2": 250.0,
        "price_tier3": 200.0,
        "label_tier1": "150 ج.م (وجه واحد)",
        "label_tier2": "250 ج.م (وجهين)",
        "label_tier3": "200 ج.م (عند طلب الطباعة)",
        "notes": "يشمل تعديلين؛ تسليم ملف الطباعة",
        "limits": "ش1: وجه واحد | ش2: وجهين | ش3: سعر خاص مع الطباعة"
    },
    {
        "code": "DS-02",
        "category": "هوية وتصميم",
        "name": "تصميم شعار (Logo) وهوية بصرية أساسية",
        "desc": "بناء علامة تجارية متكاملة: ابتكار الشعار الأصلي، تحديد كود الألوان والخطوط، وتصميم المطبوعات الرسمية وتسليم الملفات المفتوحة.",
        "unit": "بالباقة",
        "price_tier1": 1500.0,
        "price_tier2": 2800.0,
        "price_tier3": 4500.0,
        "label_tier1": "1,500 ج.م (باقة أساسية)",
        "label_tier2": "2,800 ج.م (باقة متكاملة)",
        "label_tier3": "4,500 ج.م (هوية شاملة + سوشيال)",
        "notes": "تسليم الملفات المفتوحة (AI, PDF, PNG)",
        "limits": "ش1: باقة أساسية | ش2: متكاملة | ش3: شاملة + سوشيال"
    },
    {
        "code": "PR-01",
        "category": "مواد دعائية",
        "name": "مج سيراميك أبيض مطبوع (Sublimation)",
        "desc": "مج سيراميك ناصع البياض سعة 11 أونصة بطباعة حرارية بألوان كاملة زاهية، شامل العلبة الكرتونية المستقلة المقواة.",
        "unit": "بالقطعة",
        "price_tier1": 110.0,
        "price_tier2": 85.0,
        "price_tier3": 70.0,
        "label_tier1": "110 ج.م (1 - 5 قطع)",
        "label_tier2": "85 ج.م (10 - 30 قطعة)",
        "label_tier3": "70 ج.م (50 قطعة+)",
        "notes": "شامل العلبة الكرتون لكل مج",
        "limits": "ش1: 1-5 قطع | ش2: 10-30 قطعة | ش3: 50 قطعة+"
    },
    {
        "code": "PR-02",
        "category": "مواد دعائية",
        "name": "أقلام دعائية مطبوعة (بلاستيك / معدن)",
        "desc": "أقلام كتابة دعائية مطبوعة بشعار الشركة طباعة UV ملونة أو محفورة بالليزر، خيار اقتصادي ومثالي للمؤتمرات والمعارض.",
        "unit": "بالقطعة",
        "price_tier1": 25.0,
        "price_tier2": 18.0,
        "price_tier3": 14.0,
        "label_tier1": "25 ج.م (50 قطعة)",
        "label_tier2": "18 ج.م (100 - 300 قطعة)",
        "label_tier3": "14 ج.م (500 قطعة+)",
        "notes": "السعر يختلف حسب خامة القلم (بلاستيك أو معدن)",
        "limits": "ش1: 50 قطعة | ش2: 100-300 قطعة | ش3: 500 قطعة+"
    },
    {
        "code": "PR-03",
        "category": "مواد دعائية",
        "name": "كارنيهات ID بلاستيك (PVC)",
        "desc": "بطاقات وبطاقات تعريف PVC صلبة بجودة بطاقات البنوك مقاومة للكسر والمسح، مع إمكانية إضافة ثقب علوي ولانيارد مطبوع.",
        "unit": "بالقطعة",
        "price_tier1": 35.0,
        "price_tier2": 25.0,
        "price_tier3": 18.0,
        "label_tier1": "35 ج.م (1 - 10 قطع)",
        "label_tier2": "25 ج.م (11 - 50 قطعة)",
        "label_tier3": "18 ج.م (100 قطعة+)",
        "notes": "يمكن إضافة جراب وريشة/لانيارد مطبوع",
        "limits": "ش1: 1-10 قطع | ش2: 11-50 قطعة | ش3: 100 قطعة+"
    }
]

# 2. Generate CSV file with UTF-8 BOM
csv_file_path = "E:/SEO/عملاء/AZ/Etba3/website/Etbaaly_Pricing.csv"
csv_header = "كود الصنف,القسم الرئيسي,المنتج الفرعي والمواصفات,الوصف المبسط للمنتج,وحدة البيع,سعر شريحة 1 (كمية صغيرة),سعر شريحة 2 (كمية متوسطة),سعر شريحة 3 (كمية كبيرة/جملة),حدود شرائح الكمية وملاحظات\n"

csv_lines = [csv_header]
for p in core_products:
    line = f'"{p["code"]}","{p["category"]}","{p["name"]}","{p["desc"]}","{p["unit"]}",{p["price_tier1"]},{p["price_tier2"]},{p["price_tier3"]},"{p["limits"]}"\n'
    csv_lines.append(line)

with open(csv_file_path, "w", encoding="utf-8-sig") as f:
    f.writelines(csv_lines)

print(f"Generated CSV successfully: {csv_file_path}")

# 3. Generate the Complete Master Excel Workbook
excel_file_path = "E:/SEO/عملاء/AZ/Etba3/website/قائمة_أسعار_منتجات_إطبعلي_Etba3li_Pricing_Catalog.xlsx"
wb = openpyxl.Workbook()
default_ws = wb.active

font_family = "Segoe UI"
font_main_title = Font(name=font_family, size=15, bold=True, color="FFFFFF")
font_subtitle = Font(name=font_family, size=10, bold=False, color="F8FAFC")
font_table_header = Font(name=font_family, size=10, bold=True, color="FFFFFF")
font_section_header = Font(name=font_family, size=12, bold=True, color="1E293B")
font_data = Font(name=font_family, size=10, color="0F172A")
font_data_bold = Font(name=font_family, size=10, bold=True, color="0F172A")
font_price_t1 = Font(name=font_family, size=10, bold=True, color="991B1E")
font_price_t2 = Font(name=font_family, size=10, bold=True, color="C93B41")
font_price_t3 = Font(name=font_family, size=10, bold=True, color="059669")
font_desc = Font(name=font_family, size=9, italic=True, color="475569")

fill_crimson = PatternFill(start_color="C93B41", end_color="C93B41", fill_type="solid")
fill_crimson_dark = PatternFill(start_color="991B1E", end_color="991B1E", fill_type="solid")
fill_charcoal = PatternFill(start_color="1E293B", end_color="1E293B", fill_type="solid")
fill_sub_header = PatternFill(start_color="F1F5F9", end_color="F1F5F9", fill_type="solid")
fill_accent_light = PatternFill(start_color="FEF2F2", end_color="FEF2F2", fill_type="solid")
fill_green_light = PatternFill(start_color="ECFDF5", end_color="ECFDF5", fill_type="solid")
fill_zebra = PatternFill(start_color="F8FAFC", end_color="F8FAFC", fill_type="solid")

align_center = Alignment(horizontal="center", vertical="center", wrap_text=True)
align_right = Alignment(horizontal="right", vertical="center", wrap_text=True)
align_left = Alignment(horizontal="left", vertical="center", wrap_text=True)

border_thin = Side(border_style="thin", color="CBD5E1")
border_thick_bottom = Side(border_style="medium", color="C93B41")
box_border = Border(left=border_thin, right=border_thin, top=border_thin, bottom=border_thin)
header_border = Border(left=border_thin, right=border_thin, top=border_thin, bottom=border_thick_bottom)

# ------------------------------------------------------------------
# SHEET 1: جدول تسعير الأقسام الـ9 الرئيسية (Official 9 Categories Matrix)
# ------------------------------------------------------------------
ws_core = wb.create_sheet(title="جدول تسعير الأقسام الـ9")
ws_core.views.sheetView[0].rightToLeft = True
ws_core.showGridLines = True
ws_core.freeze_panes = "D5"

# Banner
ws_core.merge_cells("A1:I2")
ws_core["A1"].value = "قائمة أسعار منتجات وخدمات موقع إطبعلي (Etbaaly) - الأقسام الـ 9 الرئيسية لعام 2026"
ws_core["A1"].font = font_main_title
ws_core["A1"].fill = fill_crimson
ws_core["A1"].alignment = align_center

ws_core.merge_cells("A3:I3")
ws_core["A3"].value = "تسعير استرشادي لمتوسط السوق المصري بالجنيه (EGP) مع شرائح الكميات والمواصفات الفنية المعتمدة"
ws_core["A3"].font = font_subtitle
ws_core["A3"].fill = fill_charcoal
ws_core["A3"].alignment = align_center

core_headers = [
    ("كود الصنف", 12),
    ("القسم الرئيسي (بالموقع)", 18),
    ("المنتج الفرعي / المواصفات الفنية", 32),
    ("الوصف المبسط للمنتج", 45),
    ("وحدة البيع", 16),
    ("سعر شريحة 1\n(كمية صغيرة)", 16),
    ("سعر شريحة 2\n(كمية متوسطة)", 16),
    ("سعر شريحة 3\n(كمية كبيرة / جملة)", 18),
    ("ملاحظات الكميات والتشطيب", 32)
]

for c_i, (h_name, h_w) in enumerate(core_headers, start=1):
    c = ws_core.cell(row=4, column=c_i, value=h_name)
    c.font = font_table_header
    c.fill = fill_charcoal
    c.alignment = align_center
    c.border = header_border
    ws_core.column_dimensions[get_column_letter(c_i)].width = h_w

ws_core.row_dimensions[4].height = 32

for idx, p in enumerate(core_products, start=1):
    r = idx + 4
    ws_core.row_dimensions[r].height = 36

    c1 = ws_core.cell(row=r, column=1, value=p["code"])
    c1.alignment = align_center
    c1.font = font_data_bold
    c1.border = box_border

    c2 = ws_core.cell(row=r, column=2, value=p["category"])
    c2.alignment = align_center
    c2.font = font_data_bold
    c2.border = box_border

    c3 = ws_core.cell(row=r, column=3, value=p["name"])
    c3.alignment = align_right
    c3.font = font_data_bold
    c3.border = box_border

    c4 = ws_core.cell(row=r, column=4, value=p["desc"])
    c4.alignment = align_right
    c4.font = font_desc
    c4.border = box_border

    c5 = ws_core.cell(row=r, column=5, value=p["unit"])
    c5.alignment = align_center
    c5.font = font_data
    c5.border = box_border

    # Numerical prices for tiers so math/calculations work
    c6 = ws_core.cell(row=r, column=6, value=p["price_tier1"])
    c6.alignment = align_center
    c6.font = font_price_t1
    c6.number_format = '#,##0.00 "ج.م"'
    c6.border = box_border

    c7 = ws_core.cell(row=r, column=7, value=p["price_tier2"])
    c7.alignment = align_center
    c7.font = font_price_t2
    c7.number_format = '#,##0.00 "ج.م"'
    c7.border = box_border

    c8 = ws_core.cell(row=r, column=8, value=p["price_tier3"])
    c8.alignment = align_center
    c8.font = font_price_t3
    c8.number_format = '#,##0.00 "ج.م"'
    c8.fill = fill_green_light
    c8.border = box_border

    c9 = ws_core.cell(row=r, column=9, value=f"{p['limits']} | {p['notes']}")
    c9.alignment = align_right
    c9.font = font_data
    c9.border = box_border

    if idx % 2 == 0:
        for ci in [1, 2, 4, 5, 9]:
            ws_core.cell(row=r, column=ci).fill = fill_zebra

# ------------------------------------------------------------------
# SHEET 2: حاسبة عروض الأسعار الذكية (Interactive Quotation Calculator)
# ------------------------------------------------------------------
ws_calc = wb.create_sheet(title="حاسبة عروض الأسعار الذكية")
ws_calc.views.sheetView[0].rightToLeft = True
ws_calc.showGridLines = True

# Banner
ws_calc.merge_cells("A1:G2")
ws_calc["A1"].value = "حاسبة عروض الأسعار التلقائية لعملاء إطبعلي (Smart Quote Generator)"
ws_calc["A1"].font = font_main_title
ws_calc["A1"].fill = fill_crimson
ws_calc["A1"].alignment = align_center

ws_calc.merge_cells("A3:G3")
ws_calc["A3"].value = "أدخل بيانات العميل واختر كود الصنف والكمية؛ يتم احتساب الشريحة وسعر الوحدة والإجمالي تلقائياً بالمعادلات"
ws_calc["A3"].font = font_subtitle
ws_calc["A3"].fill = fill_charcoal
ws_calc["A3"].alignment = align_center

# Client Info Box
ws_calc["A5"] = "اسم العميل / الشركة:"
ws_calc["A5"].font = font_data_bold
ws_calc["B5"] = "شركة الأمل للتجارة والتوريدات"
ws_calc["B5"].font = font_data

ws_calc["D5"] = "رقم الهاتف / واتساب:"
ws_calc["D5"].font = font_data_bold
ws_calc["E5"] = "01000000000"
ws_calc["E5"].font = font_data

ws_calc["A6"] = "تاريخ عرض السعر:"
ws_calc["A6"].font = font_data_bold
ws_calc["B6"] = "=TODAY()"
ws_calc["B6"].number_format = "YYYY-MM-DD"
ws_calc["B6"].font = font_data

ws_calc["D6"] = "صلاحية العرض:"
ws_calc["D6"].font = font_data_bold
ws_calc["E6"] = "15 يوماً من تاريخ الإصدار"
ws_calc["E6"].font = font_data

for r in [5, 6]:
    for col_l in ["A", "B", "C", "D", "E", "F", "G"]:
        ws_calc[f"{col_l}{r}"].border = box_border
        if col_l in ["A", "D"]:
            ws_calc[f"{col_l}{r}"].fill = fill_sub_header

# Quotation Line Items Table
calc_headers = [
    ("م", 6),
    ("كود الصنف", 12),
    ("بيان المنتج والمواصفات", 36),
    ("وحدة البيع", 16),
    ("الكمية المطلوبة", 15),
    ("سعر الوحدة للشريحة (ج.م)", 20),
    ("الإجمالي (ج.م)", 20)
]

for c_i, (ch_name, ch_w) in enumerate(calc_headers, start=1):
    c = ws_calc.cell(row=8, column=c_i, value=ch_name)
    c.font = font_table_header
    c.fill = fill_charcoal
    c.alignment = align_center
    c.border = header_border
    ws_calc.column_dimensions[get_column_letter(c_i)].width = ch_w

ws_calc.row_dimensions[8].height = 28

# Pre-populate 8 lines with smart formulas linked to Sheet 'جدول تسعير الأقسام الـ9'
sample_codes = ["BC-02", "FL-02", "PK-02", "ST-02", "NB-01", "PR-01", "", ""]
sample_qtys = [3, 2, 500, 20, 15, 25, 0, 0]

for line_idx in range(1, 9):
    r = line_idx + 8
    ws_calc.row_dimensions[r].height = 26

    # 1. Line index
    ws_calc.cell(row=r, column=1, value=line_idx).alignment = align_center
    ws_calc.cell(row=r, column=1).font = font_data
    ws_calc.cell(row=r, column=1).border = box_border

    # 2. Product Code
    code_val = sample_codes[line_idx - 1]
    ws_calc.cell(row=r, column=2, value=code_val).alignment = align_center
    ws_calc.cell(row=r, column=2).font = font_data_bold
    ws_calc.cell(row=r, column=2).border = box_border

    # 3. Product Description (Formula VLOOKUP from Sheet 1)
    name_formula = f"=IF(B{r}=\"\",\"\",IFERROR(VLOOKUP(B{r},'جدول تسعير الأقسام الـ9'!A$5:I$27,3,FALSE),\"صنف غير معرف\"))"
    ws_calc.cell(row=r, column=3, value=name_formula).alignment = align_right
    ws_calc.cell(row=r, column=3).font = font_data
    ws_calc.cell(row=r, column=3).border = box_border

    # 4. Unit of Sale
    unit_formula = f"=IF(B{r}=\"\",\"\",IFERROR(VLOOKUP(B{r},'جدول تسعير الأقسام الـ9'!A$5:I$27,5,FALSE),\"\"))"
    ws_calc.cell(row=r, column=4, value=unit_formula).alignment = align_center
    ws_calc.cell(row=r, column=4).font = font_data
    ws_calc.cell(row=r, column=4).border = box_border

    # 5. Quantity Input
    qty_val = sample_qtys[line_idx - 1]
    ws_calc.cell(row=r, column=5, value=qty_val if code_val else "").alignment = align_center
    ws_calc.cell(row=r, column=5).font = font_data_bold
    ws_calc.cell(row=r, column=5).number_format = "#,##0"
    ws_calc.cell(row=r, column=5).border = box_border
    ws_calc.cell(row=r, column=5).fill = fill_accent_light

    # 6. Unit Price using user's smart tier logic:
    # IF(qty >= 10, tier3, IF(qty >= 3, tier2, tier1))
    price_formula = f"=IF(OR(B{r}=\"\",E{r}=\"\",E{r}<=0),0,IFERROR(IF(E{r}>=10,VLOOKUP(B{r},'جدول تسعير الأقسام الـ9'!A$5:I$27,8,FALSE),IF(E{r}>=3,VLOOKUP(B{r},'جدول تسعير الأقسام الـ9'!A$5:I$27,7,FALSE),VLOOKUP(B{r},'جدول تسعير الأقسام الـ9'!A$5:I$27,6,FALSE))),0))"
    ws_calc.cell(row=r, column=6, value=price_formula).alignment = align_center
    ws_calc.cell(row=r, column=6).font = font_price_t2
    ws_calc.cell(row=r, column=6).number_format = '#,##0.00 "ج.م"'
    ws_calc.cell(row=r, column=6).border = box_border

    # 7. Line Total: Quantity * Unit Price
    total_formula = f"=IF(OR(E{r}=\"\",F{r}=\"\"),0,E{r}*F{r})"
    ws_calc.cell(row=r, column=7, value=total_formula).alignment = align_center
    ws_calc.cell(row=r, column=7).font = font_data_bold
    ws_calc.cell(row=r, column=7).number_format = '#,##0.00 "ج.م"'
    ws_calc.cell(row=r, column=7).border = box_border

# Quotation Summary Rows
ws_calc.merge_cells("A17:E17")
ws_calc["A17"] = "المجموع الإجمالي للأصناف (Subtotal):"
ws_calc["A17"].alignment = align_right
ws_calc["A17"].font = font_data_bold
ws_calc["A17"].fill = fill_sub_header
ws_calc["A17"].border = box_border

ws_calc["G17"] = "=SUM(G9:G16)"
ws_calc["G17"].alignment = align_center
ws_calc["G17"].font = font_data_bold
ws_calc["G17"].number_format = '#,##0.00 "ج.م"'
ws_calc["G17"].border = box_border

ws_calc.merge_cells("A18:E18")
ws_calc["A18"] = "خصم تجاري خاص (Special Discount):"
ws_calc["A18"].alignment = align_right
ws_calc["A18"].font = font_data
ws_calc["A18"].border = box_border

ws_calc["G18"] = 0
ws_calc["G18"].alignment = align_center
ws_calc["G18"].font = font_data
ws_calc["G18"].number_format = '#,##0.00 "ج.م"'
ws_calc["G18"].border = box_border

ws_calc.merge_cells("A19:E19")
ws_calc["A19"] = "تكلفة الشحن والتوصيل (Shipping):"
ws_calc["A19"].alignment = align_right
ws_calc["A19"].font = font_data
ws_calc["A19"].border = box_border

ws_calc["G19"] = 80
ws_calc["G19"].alignment = align_center
ws_calc["G19"].font = font_data
ws_calc["G19"].number_format = '#,##0.00 "ج.م"'
ws_calc["G19"].border = box_border

ws_calc.merge_cells("A20:E20")
ws_calc["A20"] = "صافي المبلغ النهائي المطلوب سداده (Grand Total):"
ws_calc["A20"].alignment = align_right
ws_calc["A20"].font = Font(name=font_family, size=11, bold=True, color="FFFFFF")
ws_calc["A20"].fill = fill_crimson
ws_calc["A20"].border = box_border

ws_calc["G20"] = "=G17-G18+G19"
ws_calc["G20"].alignment = align_center
ws_calc["G20"].font = Font(name=font_family, size=12, bold=True, color="991B1E")
ws_calc["G20"].fill = fill_accent_light
ws_calc["G20"].number_format = '#,##0.00 "ج.م"'
ws_calc["G20"].border = header_border

# ------------------------------------------------------------------
# SHEET 3: بطاقات المنتجات والوصف المبسط (Product Cards)
# ------------------------------------------------------------------
ws_cards = wb.create_sheet(title="بطاقات المنتجات والوصف")
ws_cards.views.sheetView[0].rightToLeft = True
ws_cards.showGridLines = True

# Banner
ws_cards.merge_cells("A1:G2")
ws_cards["A1"].value = "كتالوج وبطاقات منتجات إطبعلي - الوصف الفني المفصل تحت كل منتج"
ws_cards["A1"].font = font_main_title
ws_cards["A1"].fill = fill_crimson
ws_cards["A1"].alignment = align_center

ws_cards.merge_cells("A3:G3")
ws_cards["A3"].value = "بطاقات جاهزة لفرق المبيعات وخدمة العملاء مع وصف الخامة وجدول تدرج الكميات"
ws_cards["A3"].font = font_subtitle
ws_cards["A3"].fill = fill_charcoal
ws_cards["A3"].alignment = align_center

card_col_w = {"A": 16, "B": 24, "C": 20, "D": 20, "E": 20, "F": 22, "G": 22}
for col_l, w in card_col_w.items():
    ws_cards.column_dimensions[col_l].width = w

card_row = 5
for idx, p in enumerate(core_products, start=1):
    # Card Header
    ws_cards.merge_cells(f"A{card_row}:D{card_row}")
    ws_cards[f"A{card_row}"].value = f"#{idx} | {p['code']} - {p['name']}"
    ws_cards[f"A{card_row}"].font = Font(name=font_family, size=11, bold=True, color="FFFFFF")
    ws_cards[f"A{card_row}"].fill = fill_charcoal
    ws_cards[f"A{card_row}"].alignment = align_right

    ws_cards.merge_cells(f"E{card_row}:F{card_row}")
    ws_cards[f"E{card_row}"].value = f"القسم: {p['category']} | الوحدة: {p['unit']}"
    ws_cards[f"E{card_row}"].font = Font(name=font_family, size=9, bold=True, color="F8FAFC")
    ws_cards[f"E{card_row}"].fill = fill_charcoal
    ws_cards[f"E{card_row}"].alignment = align_center

    ws_cards[f"G{card_row}"].value = f"أقل سعر: {p['price_tier3']} ج.م"
    ws_cards[f"G{card_row}"].font = Font(name=font_family, size=10, bold=True, color="FFFFFF")
    ws_cards[f"G{card_row}"].fill = fill_crimson
    ws_cards[f"G{card_row}"].alignment = align_center

    for c_i in range(1, 8):
        ws_cards[f"{get_column_letter(c_i)}{card_row}"].border = header_border

    ws_cards.row_dimensions[card_row].height = 24
    card_row += 1

    # Row 2: Description Directly Below the Product
    ws_cards.merge_cells(f"A{card_row}:G{card_row}")
    ws_cards[f"A{card_row}"].value = f"📄 الوصف والمواصفات: {p['desc']}"
    ws_cards[f"A{card_row}"].font = Font(name=font_family, size=9, italic=True, color="334155")
    ws_cards[f"A{card_row}"].fill = fill_accent_light
    ws_cards[f"A{card_row}"].alignment = align_right

    for c_i in range(1, 8):
        ws_cards[f"{get_column_letter(c_i)}{card_row}"].border = box_border

    ws_cards.row_dimensions[card_row].height = 24
    card_row += 1

    # Row 3: Pricing Table Subheaders
    tier_sh = ["البيان", "سعر شريحة 1 (كمية صغيرة)", "سعر شريحة 2 (كمية متوسطة)", "سعر شريحة 3 (كمية كبيرة/جملة)", "نسبة التوفير بالجملة", "ملاحظات التشطيب والتنفيذ", "حدود الكميات المعتمدة"]
    for c_i, sh_text in enumerate(tier_sh, start=1):
        c = ws_cards.cell(row=card_row, column=c_i, value=sh_text)
        c.font = font_table_header
        c.fill = fill_sub_header
        c.font = Font(name=font_family, size=9, bold=True, color="1E293B")
        c.alignment = align_center
        c.border = box_border

    ws_cards.row_dimensions[card_row].height = 22
    card_row += 1

    # Row 4: Values
    saving_pct = round(((p["price_tier1"] - p["price_tier3"]) / p["price_tier1"]) * 100, 1) if p["price_tier1"] > 0 else 0
    tier_vals = [
        "السعر الرسمي",
        p["label_tier1"],
        p["label_tier2"],
        p["label_tier3"],
        f"توفير {saving_pct}%",
        p["notes"],
        p["limits"]
    ]

    for c_i, tv in enumerate(tier_vals, start=1):
        c = ws_cards.cell(row=card_row, column=c_i, value=tv)
        c.border = box_border
        c.alignment = align_center if c_i in [1, 2, 3, 4, 5] else align_right
        if c_i == 1:
            c.font = font_data_bold
            c.fill = fill_zebra
        elif c_i == 4:
            c.font = font_price_t3
            c.fill = fill_green_light
        elif c_i == 5:
            c.font = Font(name=font_family, size=9, bold=True, color="059669")
        else:
            c.font = font_data

    ws_cards.row_dimensions[card_row].height = 22
    card_row += 2 # Space between cards

# ------------------------------------------------------------------
# SHEET 4: باقات وعروض الانطلاق المتكاملة (Turnkey Bundles)
# ------------------------------------------------------------------
scratch_dir = "C:/Users/dell/.gemini/antigravity/brain/f9cedee7-0582-44a1-8290-e1a362960c80/scratch"
with open(os.path.join(scratch_dir, "catalog.json"), "r", encoding="utf-8") as f:
    catalog_data = json.load(f)

offers = catalog_data["offers"]
services = catalog_data["services"]

ws_offers = wb.create_sheet(title="باقات وعروض الانطلاق المتكاملة")
ws_offers.views.sheetView[0].rightToLeft = True
ws_offers.showGridLines = True

ws_offers.merge_cells("A1:K2")
ws_offers["A1"].value = "باقات وعروض الانطلاق المتكاملة للمتاجر والشركات (Turnkey Launch Bundles)"
ws_offers["A1"].font = font_main_title
ws_offers["A1"].fill = fill_crimson
ws_offers["A1"].alignment = align_center

ws_offers.merge_cells("A3:K3")
ws_offers["A3"].value = "باقات مجهزة بالكامل توفر الوقت والتكلفة مع خصومات مجمعة وضمان جودة معتمد"
ws_offers["A3"].font = font_subtitle
ws_offers["A3"].fill = fill_charcoal
ws_offers["A3"].alignment = align_center

offer_headers = [
    ("م", 6),
    ("اسم الباقة والعرض", 34),
    ("الخدمة التابعة", 22),
    ("الكمية والمشتملات", 36),
    ("السعر الأصلي", 14),
    ("سعر العرض المخفض", 16),
    ("قيمة التوفير", 14),
    ("تكلفة الوحدة المحسوبة", 22),
    ("مدة التوريد", 15),
    ("الشارة والتميز", 18),
    ("الفئة المستهدفة", 26)
]

for col_idx, (oh_title, oh_w) in enumerate(offer_headers, start=1):
    cell = ws_offers.cell(row=4, column=col_idx, value=oh_title)
    cell.font = font_table_header
    cell.fill = fill_charcoal
    cell.alignment = align_center
    cell.border = header_border
    ws_offers.column_dimensions[get_column_letter(col_idx)].width = oh_w

ws_offers.row_dimensions[4].height = 28

for idx, off in enumerate(offers, start=1):
    r_num = idx + 4
    ws_offers.row_dimensions[r_num].height = 42

    ws_offers.cell(row=r_num, column=1, value=idx).alignment = align_center
    ws_offers.cell(row=r_num, column=1).font = font_data_bold
    ws_offers.cell(row=r_num, column=1).border = box_border

    ws_offers.cell(row=r_num, column=2, value=off["title"]).alignment = align_right
    ws_offers.cell(row=r_num, column=2).font = font_data_bold
    ws_offers.cell(row=r_num, column=2).border = box_border

    ws_offers.cell(row=r_num, column=3, value=off.get("serviceName", "")).alignment = align_right
    ws_offers.cell(row=r_num, column=3).font = font_data
    ws_offers.cell(row=r_num, column=3).border = box_border

    deliv_text = " + ".join([f"{d['qty']} {d['title']}" for d in off.get("deliverables", [])])
    ws_offers.cell(row=r_num, column=4, value=deliv_text or off.get("subtitle", "")).alignment = align_right
    ws_offers.cell(row=r_num, column=4).font = font_desc
    ws_offers.cell(row=r_num, column=4).border = box_border

    ws_offers.cell(row=r_num, column=5, value=off.get("originalPrice", "")).alignment = align_center
    ws_offers.cell(row=r_num, column=5).font = Font(name=font_family, size=10, strike=True, color="64748B")
    ws_offers.cell(row=r_num, column=5).border = box_border

    ws_offers.cell(row=r_num, column=6, value=off.get("discountedPrice", "")).alignment = align_center
    ws_offers.cell(row=r_num, column=6).font = font_price_t1
    ws_offers.cell(row=r_num, column=6).fill = fill_accent_light
    ws_offers.cell(row=r_num, column=6).border = box_border

    ws_offers.cell(row=r_num, column=7, value=off.get("savings", "")).alignment = align_center
    ws_offers.cell(row=r_num, column=7).font = Font(name=font_family, size=10, bold=True, color="059669")
    ws_offers.cell(row=r_num, column=7).border = box_border

    ws_offers.cell(row=r_num, column=8, value=off.get("unitPrice", "-")).alignment = align_center
    ws_offers.cell(row=r_num, column=8).font = font_data
    ws_offers.cell(row=r_num, column=8).border = box_border

    ws_offers.cell(row=r_num, column=9, value=off.get("turnaround", "")).alignment = align_center
    ws_offers.cell(row=r_num, column=9).font = font_data
    ws_offers.cell(row=r_num, column=9).border = box_border

    ws_offers.cell(row=r_num, column=10, value=off.get("badge", "")).alignment = align_center
    ws_offers.cell(row=r_num, column=10).font = font_data_bold
    ws_offers.cell(row=r_num, column=10).border = box_border

    ws_offers.cell(row=r_num, column=11, value=off.get("targetAudience", "")).alignment = align_right
    ws_offers.cell(row=r_num, column=11).font = font_desc
    ws_offers.cell(row=r_num, column=11).border = box_border

    if idx % 2 == 0:
        for c_i in [1, 2, 3, 4, 8, 9, 10, 11]:
            ws_offers.cell(row=r_num, column=c_i).fill = fill_zebra

# ------------------------------------------------------------------
# SHEET 5: إضافات ومعالجات التشطيب الفاخر (Configurator Add-ons)
# ------------------------------------------------------------------
ws_addons = wb.create_sheet(title="إضافات التشطيب والمعالجات")
ws_addons.views.sheetView[0].rightToLeft = True
ws_addons.showGridLines = True

ws_addons.merge_cells("A1:F2")
ws_addons["A1"].value = "قائمة إضافات التشطيب الفاخر والمعالجات الفنية (Finishing & Luxury Upgrades)"
ws_addons["A1"].font = font_main_title
ws_addons["A1"].fill = fill_crimson
ws_addons["A1"].alignment = align_center

ws_addons.merge_cells("A3:F3")
ws_addons["A3"].value = "خيارات إضافية تضاف على سعر القطعة الأساسي في المخصص ومحاكي التصميم ثلاثي الأبعاد"
ws_addons["A3"].font = font_subtitle
ws_addons["A3"].fill = fill_charcoal
ws_addons["A3"].alignment = align_center

addon_cols = [
    ("م", 6),
    ("اسم المعالجة أو الإضافة الفنية", 32),
    ("التصنيف الفني", 20),
    ("السعر الإضافي للقطعة (ج.م)", 20),
    ("المنتجات والخدمات المتوافقة", 30),
    ("الوصف الفني والتأثير البصري", 40)
]

for col_idx, (ah_title, ah_w) in enumerate(addon_cols, start=1):
    cell = ws_addons.cell(row=4, column=col_idx, value=ah_title)
    cell.font = font_table_header
    cell.fill = fill_charcoal
    cell.alignment = align_center
    cell.border = header_border
    ws_addons.column_dimensions[get_column_letter(col_idx)].width = ah_w

ws_addons.row_dimensions[4].height = 28

custom_addons_data = [
    ("بصمة فويل ذهبي حراري (Hot Gold Foil)", "بصمات ومعالجات بارزة", 18.00, "علب الكرتون الفاخرة، كروت شخصية، كروت شكر", "طبقة رقائق ذهبية لامعة عاكسة ومقاومة للخدش تبرز اللوجو بفخامة"),
    ("بصمة فويل فضي ليزري بارد (Silver Laser Foil)", "بصمات ومعالجات بارزة", 15.00, "علب صلبة، بروفايل شركات، شهادات", "تأثير فضي عاكس كالمعدن النقي مع بريق ليزري متميز"),
    ("سبوت UV بارز وملمع (Raised Spot UV)", "سلوفان ومعالجات ملمعة", 10.00, "كروت، علب منتجات، أغلفة كتالوجات", "طبقة ورنيش زجاجية شفافة بارزة تعطي تدرجاً ملموساً بين المط واللامع"),
    ("كوفراج حفر بارز بدون لون (Blind Debossing)", "حفر وكوفراج", 8.00, "كروت قطنية، علب فاخرة، شهادات", "ضغط هيدروليكي يبرز تفاصيل الشعار غائراً أو نافراً بدون حبر"),
    ("سلوفان مخملي سوفت تاتش (Soft-Touch)", "سلوفان وحماية", 6.00, "علب تغليف، كروت شخصية، فولدرات", "ملمس حريري مخملي ناعم للغاية مع حماية ضد بصمات الأصابع"),
    ("سلوفان مصفح مضاد للخدش (Anti-Scratch)", "سلوفان وحماية", 8.00, "كراتين شحن، منيو مطاعم، علب أدوات", "حماية قصوى تمنع أي تجريح أو تلف أطراف أثناء الشحن والاحتكاك"),
    ("حشوة إسفنج EVA مقصوصة ليزر بقطيفة", "حشوات داخلية", 14.00, "علب الهدايا الفاخرة، العطور، الساعات", "إسفنج أسود عالي الكثافة مقصوص بليزر CNC وملبس بقماش قطيفة فاخر"),
    ("قواطع كرتون مقواة مقسمة لخانات", "حشوات داخلية", 6.00, "علب الشوكولاتة، الكوزمتكس، الزجاجات", "شبكة كرتونية دوبلكس مقسمة لحماية وتنظيم المنتجات داخل البوكس"),
    ("قماش ستان حريري مموج فاخر", "حشوات داخلية", 12.00, "دروع التكريم، المصاحف، هدايا VIP", "قماش ستان ذهبي أو أحمر انسيابي يبطن قاع العلبة بأناقة ملكية"),
    ("طباعة بانورامية كاملة حول المج (Full Wrap)", "طباعة مخصصة", 20.00, "المجات السيراميك والمخروطية", "تغطية 360 درجة لمساحة المج بالكامل بدون فواصل بيضاء"),
    ("طباعة ملونة على وجهي التيشيرت (صدر + ظهر)", "طباعة ملابس", 40.00, "التيشيرتات القطن والهوديز", "طباعة لوجو الصدر + تصميم جرافيكي كامل على الظهر بدقة DTF"),
    ("تطريز كمبيوتر 3D بارز عالي الكثافة", "تطريز ملابس", 45.00, "الهوديز، الكابات، اليونيفورم المؤسسي", "تطريز خيوط بوليستر مذهبة أو ملونة بارزة 3D وثابتة مدى الحياة"),
    ("حفر ليزري دقيق على المعدن أو الخشب", "حفر ليزر", 15.00, "الترمس الذكي، الميداليات، الدروع", "حفر فايبر ليزر بالملليتر يزيل طبقة الطلاء ويكشف لمعان المعدن الأصلي"),
    ("طباعة حبر أبيض تحتي للاستيكر الشفاف", "طباعة استيكرات", 4.00, "الاستيكر الشفاف والهولوجرام", "طباعة طبقة بيضاء أسفل الألوان الملونة لضمان عتامة الألوان وظهورها على أي خلفية"),
    ("إغلاق مغناطيسي جانبي للعلب (Magnetic Flap)", "إكسسوارات علب", 12.00, "العلب الهارد بوكس والصلبة", "زوج من المغناطيسات النيوديميوم القوية المدمجة داخل حواف الكرتون")
]

for idx, (an_title, an_cat, an_price, an_compat, an_desc) in enumerate(custom_addons_data, start=1):
    r_num = idx + 4
    ws_addons.row_dimensions[r_num].height = 28

    ws_addons.cell(row=r_num, column=1, value=idx).alignment = align_center
    ws_addons.cell(row=r_num, column=1).font = font_data_bold
    ws_addons.cell(row=r_num, column=1).border = box_border

    ws_addons.cell(row=r_num, column=2, value=an_title).alignment = align_right
    ws_addons.cell(row=r_num, column=2).font = font_data_bold
    ws_addons.cell(row=r_num, column=2).border = box_border

    ws_addons.cell(row=r_num, column=3, value=an_cat).alignment = align_center
    ws_addons.cell(row=r_num, column=3).font = font_data
    ws_addons.cell(row=r_num, column=3).border = box_border

    ws_addons.cell(row=r_num, column=4, value=an_price).alignment = align_center
    ws_addons.cell(row=r_num, column=4).font = font_price_t1
    ws_addons.cell(row=r_num, column=4).number_format = '#,##0.00 "ج.م"'
    ws_addons.cell(row=r_num, column=4).border = box_border
    ws_addons.cell(row=r_num, column=4).fill = fill_accent_light

    ws_addons.cell(row=r_num, column=5, value=an_compat).alignment = align_right
    ws_addons.cell(row=r_num, column=5).font = font_data
    ws_addons.cell(row=r_num, column=5).border = box_border

    ws_addons.cell(row=r_num, column=6, value=an_desc).alignment = align_right
    ws_addons.cell(row=r_num, column=6).font = font_desc
    ws_addons.cell(row=r_num, column=6).border = box_border

    if idx % 2 == 0:
        for c_i in [1, 2, 3, 5, 6]:
            ws_addons.cell(row=r_num, column=c_i).fill = fill_zebra

# Remove default empty sheet
if default_ws.title == "Sheet":
    wb.remove(default_ws)

# Save Workbook
wb.save(excel_file_path)
print(f"Saved Master Excel Catalog successfully at: {excel_file_path}")

# Also save copy in artifact dir
artifact_excel = "C:/Users/dell/.gemini/antigravity/brain/f9cedee7-0582-44a1-8290-e1a362960c80/قائمة_أسعار_منتجات_إطبعلي_Etba3li_Pricing_Catalog.xlsx"
wb.save(artifact_excel)
print(f"Saved Artifact Excel copy at: {artifact_excel}")
