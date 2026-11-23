import sys
import json
import os

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

import openpyxl
from openpyxl.styles import Font, Alignment, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

def build_excel_pricing_catalog():
    scratch_dir = "C:/Users/dell/.gemini/antigravity/brain/f9cedee7-0582-44a1-8290-e1a362960c80/scratch"
    with open(os.path.join(scratch_dir, "catalog.json"), "r", encoding="utf-8") as f:
        catalog_data = json.load(f)

    products = catalog_data["products"]
    services = catalog_data["services"]
    offers = catalog_data["offers"]

    configurator_products = [
        {
            "id": "prod-mug-ceramic",
            "title": "مج سيراميك حراري فاخر (Custom Ceramic Mug)",
            "category": "هدايا شخصية وحفر ليزر",
            "categorySlug": "gifts",
            "subCategory": "مجات وأكواب حرارية",
            "subCategorySlug": "mugs",
            "basePrice": 85,
            "badge": "الأكثر مبيعاً ☕",
            "turnaround": "24 - 48 ساعة",
            "description": "مج سيراميك حراري ناصع البياض سعة 11 أونصة، مع طباعة حرارية سبلميشن بألوان كاملة زاهية ومقاومة لغسالة الأطباق والميكروويف."
        },
        {
            "id": "prod-tapered-two-tone-mug",
            "title": "مج سيراميك كافيه مخروطي فاخر (Tapered Two-Tone Mug)",
            "category": "هدايا شخصية وحفر ليزر",
            "categorySlug": "gifts",
            "subCategory": "مجات وأكواب حرارية",
            "subCategorySlug": "mugs",
            "basePrice": 120,
            "badge": "ستايل عصري ✨",
            "turnaround": "24 - 48 ساعة",
            "description": "مج مخروطي إيطالي بتصميم كافيهات عصري، يد وقلب ملون (أسود، أحمر، كحلي، بني كراميل) مع طباعة شعارات دقيقة وتشطيب سيراميك لامع."
        },
        {
            "id": "prod-cotton-tshirt",
            "title": "تيشيرت أوفر سايز قطن 100% فاخر (Custom Luxury T-Shirt)",
            "category": "ملابس وهوديز",
            "categorySlug": "apparel",
            "subCategory": "تيشيرتات وبولو",
            "subCategorySlug": "tshirts",
            "basePrice": 280,
            "badge": "قطن مصري 100% 👕",
            "turnaround": "48 - 72 ساعة",
            "description": "تيشيرت قطن مصري فاخر 220 جم ممشط، خياطة مزدوجة معالجة ضد الانكماش والوبر، مع طباعة DTF ألترا إتش دي للصدر والظهر وتفاصيل حادة."
        },
        {
            "id": "prod-winter-hoodie",
            "title": "هودي شتوي مبطن ميلتون ثقيل (Winter Oversized Hoodie)",
            "category": "ملابس وهوديز",
            "categorySlug": "apparel",
            "subCategory": "هوديز وسويت شيرت",
            "subCategorySlug": "hoodies",
            "basePrice": 490,
            "badge": "ميلتون ثقيل 420 جم ❄️",
            "turnaround": "3 - 5 أيام عمل",
            "description": "هودي شتوي ميلتون 420 جم قطن 100% مبطن بالكامل، كابيشون دبل بدون حبال، خياطة أوفرلوك متينة، وطباعة ألوان غير محدودة وثبات تام للغسيل المتكرر."
        },
        {
            "id": "prod-canvas-tote",
            "title": "حقيبة توت باج قماش كانفاس طبيعي (Canvas Tote Bag)",
            "category": "علب وتغليف",
            "categorySlug": "packaging",
            "subCategory": "أكياس قماشية وتوت باج",
            "subCategorySlug": "tote-bags",
            "basePrice": 95,
            "badge": "صديق للبيئة 🌿",
            "turnaround": "24 - 48 ساعة",
            "description": "حقيبة قماش كانفاس طبيعي سميك 12 أونصة، أيادي قماشية مقواة بحياكة متقاطعة X، طباعة ديجيتال مباشرة صديقة للبيئة وواسعة للتسوق والكتب."
        },
        {
            "id": "prod-travel-tumbler",
            "title": "ترمس حراري استانلس بشاشة ديجيتال الذكي (Smart LED Tumbler)",
            "category": "هدايا شخصية وحفر ليزر",
            "categorySlug": "gifts",
            "subCategory": "أدوات مكاتب وضيافة",
            "subCategorySlug": "tumblers",
            "basePrice": 220,
            "badge": "شاشة لمس ذكية 🌡️",
            "turnaround": "24 - 48 ساعة",
            "description": "موج حراري استانلس ستيل 304 صحي مزدوج الجدار عازل للحرارة والبرودة 12 ساعة، مزود بشاشة LED تاتش لعرض درجة الحرارة وحفر ليزري للشعار أو الاسم."
        },
        {
            "id": "prod-packaging-rigid-box",
            "title": "علب هدايا وتغليف فاخرة هارد بوكس (Luxury Rigid Packaging Box)",
            "category": "علب وتغليف",
            "categorySlug": "packaging",
            "subCategory": "علب صلبة وهدايا",
            "subCategorySlug": "rigid-boxes",
            "basePrice": 45,
            "badge": "فخامة استثنائية 🎁",
            "turnaround": "5 - 7 أيام عمل",
            "description": "علبة كرتون مقوى هارد بورد رمادي 2 مم ملبس بورق كوشيه مسلفن مط أو لامع، مع غطاء مغناطيسي أو درج سحاب وبصمة فويل حراري فاخرة للشعار."
        }
    ]

    all_products = products + configurator_products

    wb = openpyxl.Workbook()
    # Remove default sheet
    default_sheet = wb.active

    # Styling definitions
    font_family = "Segoe UI"
    
    font_main_title = Font(name=font_family, size=16, bold=True, color="FFFFFF")
    font_subtitle = Font(name=font_family, size=11, bold=False, color="F8FAFC")
    font_section_header = Font(name=font_family, size=13, bold=True, color="1E293B")
    font_table_header = Font(name=font_family, size=11, bold=True, color="FFFFFF")
    font_sub_header = Font(name=font_family, size=10, bold=True, color="334155")
    
    font_data = Font(name=font_family, size=10, color="0F172A")
    font_data_bold = Font(name=font_family, size=10, bold=True, color="0F172A")
    font_data_price = Font(name=font_family, size=10, bold=True, color="C93B41")
    font_desc = Font(name=font_family, size=9, italic=True, color="475569")
    
    fill_crimson = PatternFill(start_color="C93B41", end_color="C93B41", fill_type="solid")
    fill_crimson_dark = PatternFill(start_color="991B1E", end_color="991B1E", fill_type="solid")
    fill_charcoal = PatternFill(start_color="1E293B", end_color="1E293B", fill_type="solid")
    fill_sub_header = PatternFill(start_color="F1F5F9", end_color="F1F5F9", fill_type="solid")
    fill_accent_light = PatternFill(start_color="FEF2F2", end_color="FEF2F2", fill_type="solid")
    fill_zebra_light = PatternFill(start_color="F8FAFC", end_color="F8FAFC", fill_type="solid")
    fill_gold = PatternFill(start_color="D97706", end_color="D97706", fill_type="solid")
    fill_emerald = PatternFill(start_color="059669", end_color="059669", fill_type="solid")

    align_center = Alignment(horizontal="center", vertical="center", wrap_text=True)
    align_right = Alignment(horizontal="right", vertical="center", wrap_text=True)
    align_left = Alignment(horizontal="left", vertical="center", wrap_text=True)
    
    border_thin = Side(border_style="thin", color="CBD5E1")
    border_thick_bottom = Side(border_style="medium", color="C93B41")
    box_border = Border(left=border_thin, right=border_thin, top=border_thin, bottom=border_thin)
    header_border = Border(left=border_thin, right=border_thin, top=border_thin, bottom=border_thick_bottom)

    # -------------------------------------------------------------
    # SHEET 1: لوحة المؤشرات ودليل التسعير (Dashboard)
    # -------------------------------------------------------------
    ws_dash = wb.create_sheet(title="لوحة المؤشرات ودليل الأسعار")
    ws_dash.views.sheetView[0].rightToLeft = True
    ws_dash.showGridLines = True

    # Title Banner
    ws_dash.merge_cells("A2:K3")
    title_cell = ws_dash["A2"]
    title_cell.value = "موقع إطبعلي (Etbaaly) - دليل التسعير الشامل وسياسة شرائح الكميات 2026"
    title_cell.font = font_main_title
    title_cell.fill = fill_crimson
    title_cell.alignment = align_center

    ws_dash.merge_cells("A4:K4")
    sub_cell = ws_dash["A4"]
    sub_cell.value = "الذراع الطباعي والصناعي لوكالة A.Z للدعاية والإعلان - حلول الأوفست والديجيتال وتصنيع التغليف للغير"
    sub_cell.font = font_subtitle
    sub_cell.fill = fill_charcoal
    sub_cell.alignment = align_center

    # KPI Summary Cards (Row 6 to 8)
    kpis = [
        ("A", "B", "إجمالي المنتجات المسعرة", f"{len(all_products)} منتجاً", fill_accent_light, "C93B41"),
        ("D", "E", "خدمات الطباعة والتصنيع", f"{len(services)} خدمات رئيسية", fill_sub_header, "1E293B"),
        ("G", "H", "باقات الانطلاق التجارية", f"{len(offers)} باقات جاهزة", fill_sub_header, "1E293B"),
        ("J", "K", "أقصى نسبة خصم كميات", "تصل إلى 55% خصم", fill_accent_light, "059669")
    ]

    for c1, c2, label, val, bg, txt_color in kpis:
        ws_dash.merge_cells(f"{c1}6:{c2}6")
        ws_dash.merge_cells(f"{c1}7:{c2}7")
        lbl_cell = ws_dash[f"{c1}6"]
        lbl_cell.value = label
        lbl_cell.font = Font(name=font_family, size=9, bold=True, color="64748B")
        lbl_cell.fill = bg
        lbl_cell.alignment = align_center

        val_cell = ws_dash[f"{c1}7"]
        val_cell.value = val
        val_cell.font = Font(name=font_family, size=13, bold=True, color=txt_color)
        val_cell.fill = bg
        val_cell.alignment = align_center

        # Borders for card
        for r in range(6, 8):
            for col_l in [c1, c2]:
                ws_dash[f"{col_l}{r}"].border = box_border

    # Section 1: هيكل شرائح تسعير الكميات (Volume Discount Matrix)
    ws_dash["A10"] = "📌 جدول شرائح تسعير الكميات وسياسة الخصم التراكمي (Bulk Pricing Rules)"
    ws_dash["A10"].font = font_section_header
    ws_dash["A10"].alignment = align_right

    tier_headers = [
        "شريحة الكمية (Quantity Tier)",
        "نسبة الخصم المعتمدة",
        "معامل الضرب (Multiplier)",
        "الاستخدام والهدف التجاري",
        "الحد الأدنى للطلب",
        "ملاحظات التنفيذ والتجهيز"
    ]

    for col_idx, h in enumerate(tier_headers, start=1):
        cell = ws_dash.cell(row=11, column=col_idx)
        cell.value = h
        cell.font = font_table_header
        cell.fill = fill_charcoal
        cell.alignment = align_center
        cell.border = header_border

    tiers_data = [
        ("القطعة الفردية (1 - 9 قطع)", "0% (السعر الأساسي)", "1.00", "عينات أولية، طلبات شخصية، وتجارب البراندينج", "قطعة واحدة", "تنفيذ فوري خلال 24 - 48 ساعة"),
        ("الشريحة الأولى (10 - 49 قطعة)", "10% خصم", "0.90", "طلبات الفرق، المجموعات، والكافيهات الصغيرة", "10 قطع", "شحن وتوريد خلال 2 - 4 أيام عمل"),
        ("الشريحة الثانية (50 - 99 قطعة)", "18% خصم", "0.82", "فعاليات، مؤتمرات، وحملات ترويجية متوسطة", "50 قطعة", "متاح تنويع المقاسات والألوان بحرية"),
        ("الشريحة الثالثة (100 - 249 قطعة)", "28% خصم", "0.72", "باقات الشركات والمؤسسات والبراندات الناشئة", "100 قطعة", "تغليف فردي مع فحص جودة صارم"),
        ("الشريحة الرابعة (250 - 499 قطعة)", "38% خصم", "0.62", "كميات نصف الجملة والتوزيع الإقليمي الموسع", "250 قطعة", "طباعة عالية الإنتاجية وتغليف شحن مقوى"),
        ("الشريحة الخامسة (500 - 999 قطعة)", "48% خصم", "0.52", "توريدات تجارية كبرى وسلاسل المتاجر", "500 قطعة", "أسعار خاصة للموزعين والوكلاء"),
        ("الشريحة السادسة (1,000 قطعة فأكثر)", "55% خصم (جملة مصانع)", "0.45", "تصنيع كامل للغير (Private Label) وتصدير", "1,000 قطعة", "أعلى نسبة وفر مع تخصيص كامل للعلامة التجارية"),
    ]

    for row_idx, row_vals in enumerate(tiers_data, start=12):
        for col_idx, val in enumerate(row_vals, start=1):
            cell = ws_dash.cell(row=row_idx, column=col_idx)
            cell.value = val
            cell.font = font_data_bold if col_idx in [1, 2] else font_data
            cell.alignment = align_center if col_idx in [2, 3, 5] else align_right
            cell.border = box_border
            if row_idx % 2 == 0:
                cell.fill = fill_zebra_light

    # Section 2: أقسام الموقع ودليل التصفح
    ws_dash["A21"] = "📑 أقسام الكتالوج وتوزيع المنتجات في هذا الملف"
    ws_dash["A21"].font = font_section_header
    ws_dash["A21"].alignment = align_right

    sheets_guide = [
        ("ورقة العمل", "المحتوى بالتفصيل", "الفئة المستهدفة", "عدد البنود"),
        ("1. قائمة الأسعار والكميات (المفصلة)", "جميع منتجات الطباعة والاستيكرات والملابس مع جدول أسعار لكل شريحة كمية ووصف فني تحت كل منتج", "مسؤولو المبيعات، التسويق، والعملاء الباحثين عن تسعير سريع", f"{len(all_products)} منتجاً"),
        ("2. بطاقات المنتجات والوصف (العرض الفني)", "عرض بطاقة شاملة لكل منتج: الاسم، الوصف التفصيلي، مواصفات الخامة، وجدول التكلفة الإجمالية للكميات", "فرق التصميم، المشتريات، وتجهيز عروض الأسعار (Quotations)", f"{len(all_products)} بطاقة"),
        ("3. خدمات الطباعة التجارية والتصنيع", "الخدمات الـ 9 الكبرى (الأوفست، الهارد بوكس، الأكياس الورقية، اللافتات 3D، الكلادينج، وتصنيع الهوديز)", "المصانع، الشركات الكبرى، والطلبيات المليونية والأوفست", f"{len(services)} خدمات رئيسية"),
        ("4. باقات وعروض الانطلاق المتكاملة", "باقات الانطلاق الشاملة المجهزة للمتاجر، الشركات، والمعارض بتوفير مالي يصل لـ 5,500 ج.م", "رواد الأعمال والمتاجر الإلكترونية الراغبة في حزمة جاهزة", f"{len(offers)} باقات تجارية"),
        ("5. إضافات المخصص ثلاثي الأبعاد", "قائمة أسعار الإضافات الفنية (الفويل الحراري، السبوت UV، السلوفان، التطريز، الحشوات الداخلية)", "تخصيص العلب الفاخرة، الهدايا، والمطبوعات الخاصة", "15 معالجة فنية"),
    ]

    for row_idx, row_vals in enumerate(sheets_guide, start=22):
        for col_idx, val in enumerate(row_vals, start=1):
            cell = ws_dash.cell(row=row_idx, column=col_idx)
            cell.value = val
            if row_idx == 22:
                cell.font = font_table_header
                cell.fill = fill_crimson
                cell.alignment = align_center
                cell.border = header_border
            else:
                cell.font = font_data_bold if col_idx == 1 else font_data
                cell.alignment = align_center if col_idx in [1, 4] else align_right
                cell.border = box_border
                if row_idx % 2 == 1:
                    cell.fill = fill_zebra_light

    # Section 3: معلومات الاتصال والضمان
    ws_dash["A30"] = "📞 سياسات التوريد، الدفع، وضمان الجودة المعتمد من إطبعلي"
    ws_dash["A30"].font = font_section_header
    ws_dash["A30"].alignment = align_right

    policies = [
        ("ضمان مطابقة الألوان وجودة الخامات", "نلتزم بمعايير الطباعة القياسية ISO ومعايرة ألوان CMYK و Pantone مع فحص دقيق قبل التعبئة والشحن."),
        ("سياسة العينات والبروتوتايب", "نوفر إمكانية طلب عينة حقيقية معتمدة قبل بدء الإنتاج الكمي، وتُخصم قيمة العينة بالكامل عند التعاقد الكمي."),
        ("مدة التجهيز والتوريد", "الطلبات الرقمية والـ POD: من 24 إلى 48 ساعة | طلبيات الأوفست والكميات الكبرى: من 3 إلى 7 أيام عمل."),
        ("الشحن والتوصيل", "شحن وتوصيل فوري لباب الشركة أو المخازن في كافة محافظات مصر، مع كود تتبع حي لكل شحنة."),
        ("قنوات التواصل والمبيعات", "الموقع: etbaaly.com | واتساب المبيعات: 01018599427 | وكالة A.Z للدعاية والإعلان")
    ]

    for idx, (pol_title, pol_desc) in enumerate(policies, start=31):
        ws_dash.merge_cells(f"A{idx}:B{idx}")
        ws_dash.merge_cells(f"C{idx}:F{idx}")
        t_cell = ws_dash[f"A{idx}"]
        t_cell.value = f"✔ {pol_title}"
        t_cell.font = font_data_bold
        t_cell.fill = fill_sub_header
        t_cell.alignment = align_right
        t_cell.border = box_border

        d_cell = ws_dash[f"C{idx}"]
        d_cell.value = pol_desc
        d_cell.font = font_data
        d_cell.alignment = align_right
        d_cell.border = box_border

    # Set column widths for Dashboard
    ws_dash.column_dimensions["A"].width = 28
    ws_dash.column_dimensions["B"].width = 22
    ws_dash.column_dimensions["C"].width = 22
    ws_dash.column_dimensions["D"].width = 30
    ws_dash.column_dimensions["E"].width = 20
    ws_dash.column_dimensions["F"].width = 32
    ws_dash.column_dimensions["G"].width = 20
    ws_dash.column_dimensions["H"].width = 20
    ws_dash.column_dimensions["I"].width = 20
    ws_dash.column_dimensions["J"].width = 22
    ws_dash.column_dimensions["K"].width = 22

    # -------------------------------------------------------------
    # SHEET 2: جدول تسعير المنتجات والكميات المباشر (Direct Matrix)
    # -------------------------------------------------------------
    ws_matrix = wb.create_sheet(title="جدول أسعار المنتجات والكميات")
    ws_matrix.views.sheetView[0].rightToLeft = True
    ws_matrix.showGridLines = True
    ws_matrix.freeze_panes = "D5"

    # Header Banner
    ws_matrix.merge_cells("A1:N2")
    m_title = ws_matrix["A1"]
    m_title.value = "قائمة أسعار منتجات موقع إطبعلي (Etbaaly) الرسمية مع تدرج الكميات ونسب الخصم"
    m_title.font = font_main_title
    m_title.fill = fill_crimson
    m_title.alignment = align_center

    ws_matrix.merge_cells("A3:N3")
    m_sub = ws_matrix["A3"]
    m_sub.value = "الأسعار بالجنيه المصري (EGP) - معادلات التسعير حية في خلايا الكميات وترتبط تلقائياً بالسعر الأساسي"
    m_sub.font = font_subtitle
    m_sub.fill = fill_charcoal
    m_sub.alignment = align_center

    matrix_cols = [
        ("م", 6),
        ("كود المنتج", 14),
        ("اسم المنتج (عربي / إنجليزي)", 38),
        ("التصنيف الرئيسي", 18),
        ("التصنيف الفرعي", 18),
        ("مدة التجهيز", 14),
        ("السعر الأساسي\n(1-9 قطع)\nبدون خصم", 15),
        ("سعر القطعة\n(10-49 قطعة)\n[خصم 10%]", 15),
        ("سعر القطعة\n(50-99 قطعة)\n[خصم 18%]", 15),
        ("سعر القطعة\n(100-249 قطعة)\n[خصم 28%]", 15),
        ("سعر القطعة\n(250-499 قطعة)\n[خصم 38%]", 15),
        ("سعر القطعة\n(500-999 قطعة)\n[خصم 48%]", 15),
        ("سعر القطعة\n(1,000+ قطعة)\n[خصم 55%]", 15),
        ("وصف فني ومواصفات الخامة", 45)
    ]

    for col_idx, (col_name, col_w) in enumerate(matrix_cols, start=1):
        cell = ws_matrix.cell(row=4, column=col_idx)
        cell.value = col_name
        cell.font = font_table_header
        cell.fill = fill_crimson_dark if col_idx == 7 else fill_charcoal
        cell.alignment = align_center
        cell.border = header_border
        col_letter = get_column_letter(col_idx)
        ws_matrix.column_dimensions[col_letter].width = col_w

    ws_matrix.row_dimensions[4].height = 42

    for idx, p in enumerate(all_products, start=1):
        row_num = idx + 4
        ws_matrix.row_dimensions[row_num].height = 28

        # 1. Row #
        c1 = ws_matrix.cell(row=row_num, column=1, value=idx)
        c1.alignment = align_center
        c1.font = font_data_bold
        c1.border = box_border

        # 2. SKU
        sku = p.get("sku") or p["id"].replace("sm-prod-", "ETB-").replace("prod-", "ETB-")
        c2 = ws_matrix.cell(row=row_num, column=2, value=sku)
        c2.alignment = align_center
        c2.font = font_data
        c2.border = box_border

        # 3. Title
        c3 = ws_matrix.cell(row=row_num, column=3, value=p["title"])
        c3.alignment = align_right
        c3.font = font_data_bold
        c3.border = box_border

        # 4. Category
        c4 = ws_matrix.cell(row=row_num, column=4, value=p.get("category", "عام"))
        c4.alignment = align_center
        c4.font = font_data
        c4.border = box_border

        # 5. SubCategory
        c5 = ws_matrix.cell(row=row_num, column=5, value=p.get("subCategory", "-"))
        c5.alignment = align_center
        c5.font = font_data
        c5.border = box_border

        # 6. Turnaround
        c6 = ws_matrix.cell(row=row_num, column=6, value=p.get("turnaround", "24 - 48 ساعة"))
        c6.alignment = align_center
        c6.font = font_data
        c6.border = box_border

        # 7. Base Price (G column)
        base_price = float(p.get("basePrice", 0))
        c7 = ws_matrix.cell(row=row_num, column=7, value=base_price)
        c7.alignment = align_center
        c7.font = font_data_price
        c7.number_format = '#,##0.00 "ج.م"'
        c7.border = box_border
        c7.fill = fill_accent_light

        # 8 to 13: Tier formulas linking to column G
        multipliers = [
            (8, 0.90),
            (9, 0.82),
            (10, 0.72),
            (11, 0.62),
            (12, 0.52),
            (13, 0.45)
        ]

        for col_pos, mult in multipliers:
            formula = f"=ROUND(G{row_num}*{mult}, 2)"
            c_tier = ws_matrix.cell(row=row_num, column=col_pos, value=formula)
            c_tier.alignment = align_center
            c_tier.font = font_data
            c_tier.number_format = '#,##0.00 "ج.م"'
            c_tier.border = box_border

        # 14. Description
        desc = p.get("description", "")
        c14 = ws_matrix.cell(row=row_num, column=14, value=desc)
        c14.alignment = align_right
        c14.font = font_desc
        c14.border = box_border

        # Zebra striping
        if idx % 2 == 0:
            for c_i in [1, 2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14]:
                ws_matrix.cell(row=row_num, column=c_i).fill = fill_zebra_light

    # -------------------------------------------------------------
    # SHEET 3: بطاقات المنتجات مع وصف مفصل تحت كل منتج (Product Cards View)
    # -------------------------------------------------------------
    # The user specifically requested: "مع وصف بسيط تحتها و نظم الدنيا"
    # This sheet dedicates an executive card layout per product:
    # Row 1: Product Title & Category & SKU & Base Price
    # Row 2: Simple Description below it!
    # Row 3: Full Quantity Tiers Table with Unit Price & Total Order Price!
    # -------------------------------------------------------------
    ws_cards = wb.create_sheet(title="بطاقات المنتجات والوصف")
    ws_cards.views.sheetView[0].rightToLeft = True
    ws_cards.showGridLines = True

    # Header Banner
    ws_cards.merge_cells("A1:J2")
    c_banner = ws_cards["A1"]
    c_banner.value = "كتالوج منتجات إطبعلي - العرض الفني والوصفي المفصل لكل منتج مع جدول الكميات"
    c_banner.font = font_main_title
    c_banner.fill = fill_crimson
    c_banner.alignment = align_center

    ws_cards.merge_cells("A3:J3")
    c_sub = ws_cards["A3"]
    c_sub.value = "يحتوي على اسم المنتج، الوصف الفني تحته، وجدول التكلفة الفردية والإجمالية لكل شريحة كمية"
    c_sub.font = font_subtitle
    c_sub.fill = fill_charcoal
    c_sub.alignment = align_center

    card_col_widths = {
        "A": 16,
        "B": 14,
        "C": 14,
        "D": 14,
        "E": 14,
        "F": 14,
        "G": 14,
        "H": 16,
        "I": 16,
        "J": 16
    }
    for col_l, w in card_col_widths.items():
        ws_cards.column_dimensions[col_l].width = w

    curr_row = 5

    for idx, p in enumerate(all_products, start=1):
        base_p = float(p.get("basePrice", 0))
        sku = p.get("sku") or p["id"].replace("sm-prod-", "ETB-").replace("prod-", "ETB-")
        badge = p.get("badge", "")

        # Row 1: Card Header (Title, Category, SKU, Turnaround, Base Price)
        ws_cards.merge_cells(f"A{curr_row}:E{curr_row}")
        title_c = ws_cards[f"A{curr_row}"]
        title_c.value = f"#{idx} | {p['title']}  {badge}"
        title_c.font = Font(name=font_family, size=11, bold=True, color="FFFFFF")
        title_c.fill = fill_charcoal
        title_c.alignment = align_right

        ws_cards.merge_cells(f"F{curr_row}:G{curr_row}")
        cat_c = ws_cards[f"F{curr_row}"]
        cat_c.value = f"القسم: {p.get('category')} - {p.get('subCategory', '')}"
        cat_c.font = Font(name=font_family, size=9, bold=True, color="F8FAFC")
        cat_c.fill = fill_charcoal
        cat_c.alignment = align_center

        ws_cards[f"H{curr_row}"] = f"كود: {sku}"
        ws_cards[f"H{curr_row}"].font = Font(name=font_family, size=9, color="E2E8F0")
        ws_cards[f"H{curr_row}"].fill = fill_charcoal
        ws_cards[f"H{curr_row}"].alignment = align_center

        ws_cards[f"I{curr_row}"] = f"تسليم: {p.get('turnaround', '24 - 48 س')}"
        ws_cards[f"I{curr_row}"].font = Font(name=font_family, size=9, color="E2E8F0")
        ws_cards[f"I{curr_row}"].fill = fill_charcoal
        ws_cards[f"I{curr_row}"].alignment = align_center

        ws_cards[f"J{curr_row}"] = f"الأساسي: {base_p:.2f} ج.م"
        ws_cards[f"J{curr_row}"].font = Font(name=font_family, size=10, bold=True, color="FFFFFF")
        ws_cards[f"J{curr_row}"].fill = fill_crimson
        ws_cards[f"J{curr_row}"].alignment = align_center

        # Borders for Header row
        for c_idx in range(1, 11):
            col_ltr = get_column_letter(c_idx)
            ws_cards[f"{col_ltr}{curr_row}"].border = header_border

        ws_cards.row_dimensions[curr_row].height = 24
        curr_row += 1

        # Row 2: Description Box Directly Under the Product (as requested: "مع وصف بسيط تحتها")
        ws_cards.merge_cells(f"A{curr_row}:J{curr_row}")
        desc_c = ws_cards[f"A{curr_row}"]
        desc_text = f"📄 الوصف والمواصفات: {p.get('description', 'منتج مخصص فائق الجودة والوضوح مع قص ليزري دقيق ومعاينة فورية.')}"
        desc_c.value = desc_text
        desc_c.font = Font(name=font_family, size=9, italic=True, color="334155")
        desc_c.fill = fill_accent_light
        desc_c.alignment = align_right

        for c_idx in range(1, 11):
            col_ltr = get_column_letter(c_idx)
            ws_cards[f"{col_ltr}{curr_row}"].border = box_border

        ws_cards.row_dimensions[curr_row].height = 22
        curr_row += 1

        # Row 3: Pricing Table Header
        sub_headers = [
            "البيان",
            "1 - 9 قطع\n(قطعة فردية)",
            "10 - 49 قطعة\n(خصم 10%)",
            "50 - 99 قطعة\n(خصم 18%)",
            "100 - 249 قطعة\n(خصم 28%)",
            "250 - 499 قطعة\n(خصم 38%)",
            "500 - 999 قطعة\n(خصم 48%)",
            "1,000+ قطعة\n(خصم 55%)",
            "قيمة التوفير/القطعة\nعند الـ 1,000",
            "إجمالي طلب 100 قطعة"
        ]

        for s_idx, sh in enumerate(sub_headers, start=1):
            col_ltr = get_column_letter(s_idx)
            c_sh = ws_cards[f"{col_ltr}{curr_row}"]
            c_sh.value = sh
            c_sh.font = font_sub_header
            c_sh.fill = fill_sub_header
            c_sh.alignment = align_center
            c_sh.border = box_border

        ws_cards.row_dimensions[curr_row].height = 28
        curr_row += 1

        # Row 4: Pricing Values (Calculated Unit Rates and Sample Total)
        p1 = base_p
        p10 = round(base_p * 0.90, 2)
        p50 = round(base_p * 0.82, 2)
        p100 = round(base_p * 0.72, 2)
        p250 = round(base_p * 0.62, 2)
        p500 = round(base_p * 0.52, 2)
        p1000 = round(base_p * 0.45, 2)
        saving_1000 = round(base_p - p1000, 2)
        total_100 = round(p100 * 100, 2)

        row_vals = [
            "سعر القطعة (ج.م)",
            f"{p1:.2f}",
            f"{p10:.2f}",
            f"{p50:.2f}",
            f"{p100:.2f}",
            f"{p250:.2f}",
            f"{p500:.2f}",
            f"{p1000:.2f}",
            f"وفر {saving_1000:.2f} ج.م",
            f"{total_100:,.2f} ج.م"
        ]

        for v_idx, val in enumerate(row_vals, start=1):
            col_ltr = get_column_letter(v_idx)
            c_val = ws_cards[f"{col_ltr}{curr_row}"]
            c_val.value = val
            c_val.border = box_border
            c_val.alignment = align_center
            if v_idx == 1:
                c_val.font = font_data_bold
                c_val.fill = fill_zebra_light
            elif v_idx in [2, 8]:
                c_val.font = font_data_price
            elif v_idx in [9, 10]:
                c_val.font = Font(name=font_family, size=9, bold=True, color="059669")
                c_val.fill = PatternFill(start_color="ECFDF5", end_color="ECFDF5", fill_type="solid")
            else:
                c_val.font = font_data

        ws_cards.row_dimensions[curr_row].height = 22
        curr_row += 2 # Leave 1 blank row between product cards

    # -------------------------------------------------------------
    # SHEET 4: خدمات الطباعة والتصنيع التجاري (Commercial Services)
    # -------------------------------------------------------------
    ws_serv = wb.create_sheet(title="خدمات الطباعة والتصنيع التجاري")
    ws_serv.views.sheetView[0].rightToLeft = True
    ws_serv.showGridLines = True

    # Header Banner
    ws_serv.merge_cells("A1:G2")
    s_banner = ws_serv["A1"]
    s_banner.value = "خدمات الطباعة التجارية الكبرى وتصنيع التغليف للغير (Commercial Services & Manufacturing)"
    s_banner.font = font_main_title
    s_banner.fill = fill_crimson
    s_banner.alignment = align_center

    ws_serv.merge_cells("A3:G3")
    s_sub = ws_serv["A3"]
    s_sub.value = "خطوط إنتاج الأوفست، العلب الهارد بوكس، الأكياس الورقية، اللافتات 3D، وتصنيع الهوديز والملابس للبراندات"
    s_sub.font = font_subtitle
    s_sub.fill = fill_charcoal
    s_sub.alignment = align_center

    s_curr_row = 5

    for idx, s in enumerate(services, start=1):
        # Service Title Row
        ws_serv.merge_cells(f"A{s_curr_row}:D{s_curr_row}")
        st_cell = ws_serv[f"A{s_curr_row}"]
        st_cell.value = f"خدمة #{idx}: {s['title']}"
        st_cell.font = Font(name=font_family, size=11, bold=True, color="FFFFFF")
        st_cell.fill = fill_charcoal
        st_cell.alignment = align_right

        ws_serv.merge_cells(f"E{s_curr_row}:F{s_curr_row}")
        sc_cell = ws_serv[f"E{s_curr_row}"]
        sc_cell.value = f"التصنيف: {s.get('categoryTag', '')} | الكود: {s['id']}"
        sc_cell.font = Font(name=font_family, size=9, bold=True, color="F8FAFC")
        sc_cell.fill = fill_charcoal
        sc_cell.alignment = align_center

        ws_serv[f"G{s_curr_row}"] = f"الرابط: /services/{s['slug']}/"
        ws_serv[f"G{s_curr_row}"].font = Font(name=font_family, size=9, color="CBD5E1")
        ws_serv[f"G{s_curr_row}"].fill = fill_charcoal
        ws_serv[f"G{s_curr_row}"].alignment = align_center

        for c_i in range(1, 8):
            ws_serv[f"{get_column_letter(c_i)}{s_curr_row}"].border = header_border

        ws_serv.row_dimensions[s_curr_row].height = 25
        s_curr_row += 1

        # Service Subtitle & Description
        ws_serv.merge_cells(f"A{s_curr_row}:G{s_curr_row}")
        sd_cell = ws_serv[f"A{s_curr_row}"]
        sd_cell.value = f"📌 ملخص الخدمة: {s.get('subtitle', '')}\n📝 الوصف الفني: {s.get('description', '')}"
        sd_cell.font = font_data
        sd_cell.fill = fill_zebra_light
        sd_cell.alignment = align_right

        for c_i in range(1, 8):
            ws_serv[f"{get_column_letter(c_i)}{s_curr_row}"].border = box_border

        ws_serv.row_dimensions[s_curr_row].height = 42
        s_curr_row += 1

        # Deliverables & Capabilities
        deliv_str = " | ".join(s.get("deliverables", [])[:5])
        feat_str = " | ".join(s.get("features", [])[:4])
        ws_serv.merge_cells(f"A{s_curr_row}:G{s_curr_row}")
        sf_cell = ws_serv[f"A{s_curr_row}"]
        sf_cell.value = f"📦 أبرز المخرجات: {deliv_str}\n⭐ المزايا الفنية: {feat_str}"
        sf_cell.font = Font(name=font_family, size=9, color="475569")
        sf_cell.alignment = align_right

        for c_i in range(1, 8):
            ws_serv[f"{get_column_letter(c_i)}{s_curr_row}"].border = box_border

        ws_serv.row_dimensions[s_curr_row].height = 36
        s_curr_row += 1

        # If packages exist for this service (e.g. hoodies-printing-private-label)
        pkgs = s.get("packages", [])
        if pkgs:
            ws_serv.merge_cells(f"A{s_curr_row}:G{s_curr_row}")
            pkg_header = ws_serv[f"A{s_curr_row}"]
            pkg_header.value = "🎯 باقات وشرائح كميات الإنتاج المعتمدة لهذه الخدمة:"
            pkg_header.font = Font(name=font_family, size=10, bold=True, color="991B1E")
            pkg_header.fill = fill_accent_light
            pkg_header.alignment = align_right
            s_curr_row += 1

            # Packages table header
            p_headers = ["اسم الباقة / الشريحة", "نطاق الكمية", "سعر القطعة", "إجمالي التقدير", "مواصفات الخامة", "تقنية الطباعة", "مدة التنفيذ"]
            for ph_idx, ph in enumerate(p_headers, start=1):
                p_cell = ws_serv.cell(row=s_curr_row, column=ph_idx, value=ph)
                p_cell.font = font_table_header
                p_cell.fill = fill_crimson_dark
                p_cell.alignment = align_center
                p_cell.border = header_border

            ws_serv.row_dimensions[s_curr_row].height = 24
            s_curr_row += 1

            for p_item in pkgs:
                p_vals = [
                    p_item.get("name", ""),
                    p_item.get("quantityRange", ""),
                    p_item.get("pricePerUnit", ""),
                    p_item.get("totalEstimate", "-"),
                    p_item.get("fabricSpecs", ""),
                    p_item.get("printTechnique", ""),
                    p_item.get("turnaround", "")
                ]
                for pv_idx, pv in enumerate(p_vals, start=1):
                    pv_cell = ws_serv.cell(row=s_curr_row, column=pv_idx, value=pv)
                    pv_cell.border = box_border
                    pv_cell.alignment = align_center if pv_idx in [2, 3, 4, 7] else align_right
                    if pv_idx == 1:
                        pv_cell.font = font_data_bold
                    elif pv_idx == 3:
                        pv_cell.font = font_data_price
                    else:
                        pv_cell.font = font_data

                ws_serv.row_dimensions[s_curr_row].height = 22
                s_curr_row += 1

        s_curr_row += 1 # Space between services

    # Column dimensions for services sheet
    ws_serv.column_dimensions["A"].width = 24
    ws_serv.column_dimensions["B"].width = 18
    ws_serv.column_dimensions["C"].width = 16
    ws_serv.column_dimensions["D"].width = 22
    ws_serv.column_dimensions["E"].width = 30
    ws_serv.column_dimensions["F"].width = 26
    ws_serv.column_dimensions["G"].width = 22

    # -------------------------------------------------------------
    # SHEET 5: باقات وعروض الانطلاق المتكاملة (Turnkey Offers)
    # -------------------------------------------------------------
    ws_offers = wb.create_sheet(title="باقات وعروض الانطلاق المتكاملة")
    ws_offers.views.sheetView[0].rightToLeft = True
    ws_offers.showGridLines = True

    # Header Banner
    ws_offers.merge_cells("A1:K2")
    o_banner = ws_offers["A1"]
    o_banner.value = "باقات وعروض الانطلاق المتكاملة للمتاجر والشركات (Turnkey Launch Bundles)"
    o_banner.font = font_main_title
    o_banner.fill = fill_crimson
    o_banner.alignment = align_center

    ws_offers.merge_cells("A3:K3")
    o_sub = ws_offers["A3"]
    o_sub.value = "باقات مجهزة بالكامل توفر الوقت والتكلفة مع خصومات مجمعة وضمان جودة معتمد"
    o_sub.font = font_subtitle
    o_sub.fill = fill_charcoal
    o_sub.alignment = align_center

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

        # 1. Index
        c1 = ws_offers.cell(row=r_num, column=1, value=idx)
        c1.alignment = align_center
        c1.font = font_data_bold
        c1.border = box_border

        # 2. Offer Title
        c2 = ws_offers.cell(row=r_num, column=2, value=off["title"])
        c2.alignment = align_right
        c2.font = font_data_bold
        c2.border = box_border

        # 3. Service Name
        c3 = ws_offers.cell(row=r_num, column=3, value=off.get("serviceName", ""))
        c3.alignment = align_right
        c3.font = font_data
        c3.border = box_border

        # 4. Deliverables
        deliv_text = " + ".join([f"{d['qty']} {d['title']}" for d in off.get("deliverables", [])])
        c4 = ws_offers.cell(row=r_num, column=4, value=deliv_text or off.get("subtitle", ""))
        c4.alignment = align_right
        c4.font = font_desc
        c4.border = box_border

        # 5. Original Price
        c5 = ws_offers.cell(row=r_num, column=5, value=off.get("originalPrice", ""))
        c5.alignment = align_center
        c5.font = Font(name=font_family, size=10, strike=True, color="64748B")
        c5.border = box_border

        # 6. Discounted Price
        c6 = ws_offers.cell(row=r_num, column=6, value=off.get("discountedPrice", ""))
        c6.alignment = align_center
        c6.font = font_data_price
        c6.fill = fill_accent_light
        c6.border = box_border

        # 7. Savings
        c7 = ws_offers.cell(row=r_num, column=7, value=off.get("savings", ""))
        c7.alignment = align_center
        c7.font = Font(name=font_family, size=10, bold=True, color="059669")
        c7.border = box_border

        # 8. Unit Price
        c8 = ws_offers.cell(row=r_num, column=8, value=off.get("unitPrice", "-"))
        c8.alignment = align_center
        c8.font = font_data
        c8.border = box_border

        # 9. Turnaround
        c9 = ws_offers.cell(row=r_num, column=9, value=off.get("turnaround", ""))
        c9.alignment = align_center
        c9.font = font_data
        c9.border = box_border

        # 10. Badge
        c10 = ws_offers.cell(row=r_num, column=10, value=off.get("badge", ""))
        c10.alignment = align_center
        c10.font = font_data_bold
        c10.border = box_border

        # 11. Target Audience
        c11 = ws_offers.cell(row=r_num, column=11, value=off.get("targetAudience", ""))
        c11.alignment = align_right
        c11.font = font_desc
        c11.border = box_border

        if idx % 2 == 0:
            for c_i in [1, 2, 3, 4, 8, 9, 10, 11]:
                ws_offers.cell(row=r_num, column=c_i).fill = fill_zebra_light

    # -------------------------------------------------------------
    # SHEET 6: إضافات المخصص ثلاثي الأبعاد (Configurator Add-ons)
    # -------------------------------------------------------------
    ws_addons = wb.create_sheet(title="إضافات ومعالجات التشطيب الفاخر")
    ws_addons.views.sheetView[0].rightToLeft = True
    ws_addons.showGridLines = True

    # Header Banner
    ws_addons.merge_cells("A1:F2")
    a_banner = ws_addons["A1"]
    a_banner.value = "قائمة إضافات التشطيب الفاخر والمعالجات الفنية (Finishing & Luxury Upgrades)"
    a_banner.font = font_main_title
    a_banner.fill = fill_crimson
    a_banner.alignment = align_center

    ws_addons.merge_cells("A3:F3")
    a_sub = ws_addons["A3"]
    a_sub.value = "خيارات إضافية تضاف على سعر القطعة الأساسي في المخصص ومحاكي التصميم ثلاثي الأبعاد"
    a_sub.font = font_subtitle
    a_sub.fill = fill_charcoal
    a_sub.alignment = align_center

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

        c1 = ws_addons.cell(row=r_num, column=1, value=idx)
        c1.alignment = align_center
        c1.font = font_data_bold
        c1.border = box_border

        c2 = ws_addons.cell(row=r_num, column=2, value=an_title)
        c2.alignment = align_right
        c2.font = font_data_bold
        c2.border = box_border

        c3 = ws_addons.cell(row=r_num, column=3, value=an_cat)
        c3.alignment = align_center
        c3.font = font_data
        c3.border = box_border

        c4 = ws_addons.cell(row=r_num, column=4, value=an_price)
        c4.alignment = align_center
        c4.font = font_data_price
        c4.number_format = '#,##0.00 "ج.م"'
        c4.border = box_border
        c4.fill = fill_accent_light

        c5 = ws_addons.cell(row=r_num, column=5, value=an_compat)
        c5.alignment = align_right
        c5.font = font_data
        c5.border = box_border

        c6 = ws_addons.cell(row=r_num, column=6, value=an_desc)
        c6.alignment = align_right
        c6.font = font_desc
        c6.border = box_border

        if idx % 2 == 0:
            for c_i in [1, 2, 3, 5, 6]:
                ws_addons.cell(row=r_num, column=c_i).fill = fill_zebra_light

    # Remove default empty sheet if still present
    if default_sheet.title == "Sheet":
        wb.remove(default_sheet)

    # Save to workspace root
    output_path = "E:/SEO/عملاء/AZ/Etba3/website/قائمة_أسعار_منتجات_إطبعلي_Etba3li_Pricing_Catalog.xlsx"
    wb.save(output_path)
    print(f"Excel workbook created successfully at: {output_path}")

    # Also save a copy in the artifact directory
    artifact_output = "C:/Users/dell/.gemini/antigravity/brain/f9cedee7-0582-44a1-8290-e1a362960c80/قائمة_أسعار_منتجات_إطبعلي_Etba3li_Pricing_Catalog.xlsx"
    wb.save(artifact_output)
    print(f"Artifact copy saved at: {artifact_output}")

if __name__ == "__main__":
    build_excel_pricing_catalog()
