const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const BASE_URL = 'https://etbaaly.azagency.online';
const OUTPUT_DIR = path.join(process.cwd(), 'exports', 'products');

async function runExport() {
  console.log('--- Starting Products WebP & Meta Export ---');

  // 1. Read products from lib/db/initialProductsStickerMule.ts
  const filePath = path.join(process.cwd(), 'lib', 'db', 'initialProductsStickerMule.ts');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const jsonStart = fileContent.indexOf('[');
  const jsonEnd = fileContent.lastIndexOf(']');
  const rawArray = fileContent.slice(jsonStart, jsonEnd + 1);
  const products = eval(rawArray);

  console.log(`Loaded ${products.length} products.`);

  // Ensure output dir exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const catalogManifest = [];
  let totalProcessedImages = 0;
  let totalConvertedImages = 0;

  for (let idx = 0; idx < products.length; idx++) {
    const p = products[idx];
    const indexNum = idx + 1;
    const folderName = `${String(indexNum).padStart(2, '0')}_${p.slug}`;
    const productDir = path.join(OUTPUT_DIR, folderName);
    const imagesDir = path.join(productDir, 'images');

    fs.mkdirSync(imagesDir, { recursive: true });

    // Gather raw image references
    let rawImages = [];
    if (p.colors && p.colors[0] && Array.isArray(p.colors[0].images) && p.colors[0].images.length > 0) {
      rawImages = [...p.colors[0].images];
    } else if (p.image) {
      rawImages = [p.image];
    }

    const exportedImages = [];

    for (let imgIdx = 0; imgIdx < rawImages.length; imgIdx++) {
      const imgRef = rawImages[imgIdx];
      const cleanRef = imgRef.startsWith('/') ? imgRef.slice(1) : imgRef;
      const srcFullPath = path.join(process.cwd(), 'public', cleanRef);

      if (!fs.existsSync(srcFullPath)) {
        console.warn(`[WARNING] Image not found on disk: ${srcFullPath}`);
        continue;
      }

      const originalExt = path.extname(srcFullPath).toLowerCase();
      const baseNameWithoutExt = path.basename(srcFullPath, originalExt);

      // Standardized clean webp filename inside product folder
      const targetFileName = `${String(imgIdx + 1).padStart(2, '0')}_${baseNameWithoutExt}.webp`;
      const targetFullPath = path.join(imagesDir, targetFileName);

      // Convert or save as WebP with high quality
      const inputBuffer = fs.readFileSync(srcFullPath);
      const convertedBuffer = await sharp(inputBuffer)
        .webp({ quality: 85, effort: 4 })
        .toBuffer();

      fs.writeFileSync(targetFullPath, convertedBuffer);
      const imgMeta = await sharp(convertedBuffer).metadata();

      totalProcessedImages++;
      if (originalExt !== '.webp') {
        totalConvertedImages++;
      }

      // Generate descriptive Arabic alt text
      let altTextRole = '';
      if (imgIdx === 0) altTextRole = 'صورة الغلاف الرئيسية ونموذج العرض الأساسي';
      else if (imgIdx === 1) altTextRole = 'تفاصيل خامة وجودة الطباعة والتصنيع';
      else if (imgIdx === 2) altTextRole = 'معاينة واقعية واستخدام عملي للمنتج';
      else if (imgIdx === 3) altTextRole = 'زاوية تفصيلية ومظهر المنتج الواقعي';
      else altTextRole = 'نموذج مطبوع مع خلفية ديكورية وتفاصيل إضافية';

      const altText = `${p.title} - ${altTextRole} من مطابع إطبعلي`;

      exportedImages.push({
        index: imgIdx + 1,
        filename: targetFileName,
        relativePath: `images/${targetFileName}`,
        originalSource: imgRef,
        originalFormat: originalExt,
        format: 'webp',
        width: imgMeta.width,
        height: imgMeta.height,
        sizeKb: +(convertedBuffer.length / 1024).toFixed(1),
        altText: altText
      });
    }

    // Prepare SEO & Meta Tags
    const canonicalUrl = `${BASE_URL}/products/${p.slug}/`;
    const metaTitle = `${p.title} - طلب وتصميم فوري | إطبعلي - Etbaaly`;
    const metaDescription = p.description
      ? `${p.description.trim()} اطلب الآن بأعلى جودة وخامات فاخرة مع شحن سريع لكافة المحافظات.`
      : `صمم واطلب ${p.title} عبر منصة إطبعلي مع معاينة فورية وتشطيب فاخر وسرعة تنفيذ لكافة الكميات.`;

    const primaryImageRel = exportedImages.length > 0 ? exportedImages[0].relativePath : '';
    const primaryImageUrl = exportedImages.length > 0 ? `${BASE_URL}/products/${p.slug}/${primaryImageRel}` : `${BASE_URL}/images/brand-hero-business.webp`;

    const keywords = [
      p.title,
      p.category,
      p.subCategory,
      'إطبعلي',
      'Etbaaly',
      'طباعة أونلاين',
      'طباعة عند الطلب',
      'طباعة مصر',
      'A.Z Agency'
    ].filter(Boolean);

    // Schema.org JSON-LD
    const schemaOrg = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      'name': p.title,
      'image': exportedImages.map(img => `${BASE_URL}/products/${p.slug}/${img.relativePath}`),
      'description': metaDescription,
      'sku': p.id,
      'category': p.category,
      'brand': {
        '@type': 'Brand',
        'name': 'إطبعلي - Etbaaly'
      },
      'offers': {
        '@type': 'Offer',
        'url': canonicalUrl,
        'priceCurrency': 'EGP',
        'price': p.basePrice || 0,
        'availability': 'https://schema.org/InStock',
        'priceValidUntil': '2027-12-31',
        'itemCondition': 'https://schema.org/NewCondition'
      }
    };

    // Metadata Object
    const metadata = {
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      categorySlug: p.categorySlug || '',
      subCategory: p.subCategory || '',
      subCategorySlug: p.subCategorySlug || '',
      basePrice: p.basePrice || 0,
      currency: 'EGP',
      turnaround: p.turnaround || '2 - 4 أيام عمل',
      badge: p.badge || '',
      status: p.status || 'published',
      urls: {
        canonical: canonicalUrl,
        route: `/products/${p.slug}`
      },
      seo: {
        metaTitle: metaTitle,
        metaDescription: metaDescription,
        keywords: keywords
      },
      openGraph: {
        'og:title': metaTitle,
        'og:description': metaDescription,
        'og:type': 'product',
        'og:url': canonicalUrl,
        'og:site_name': 'إطبعلي | Etbaaly',
        'og:locale': 'ar_EG',
        'og:image': primaryImageUrl,
        'og:image:width': exportedImages[0]?.width || 1200,
        'og:image:height': exportedImages[0]?.height || 630,
        'og:image:type': 'image/webp',
        'og:image:alt': exportedImages[0]?.altText || p.title
      },
      twitter: {
        'twitter:card': 'summary_large_image',
        'twitter:title': metaTitle,
        'twitter:description': metaDescription,
        'twitter:image': primaryImageUrl
      },
      schemaOrg: schemaOrg,
      imagesCount: exportedImages.length,
      images: exportedImages
    };

    // Write meta.json
    fs.writeFileSync(path.join(productDir, 'meta.json'), JSON.stringify(metadata, null, 2), 'utf8');

    // Write README.md in product folder
    let mdContent = `# ${p.title}\n\n`;
    mdContent += `> **القسم:** ${p.category} ${p.subCategory ? `› ${p.subCategory}` : ''} | **السعر:** ابتداءً من ${p.basePrice} ج.م | **مدة التنفيذ:** ${p.turnaround}\n\n`;
    mdContent += `### 📝 الوصف:\n${p.description || 'منتج طباعة عالي الجودة متاح للتخصيص الفوري.'}\n\n`;
    mdContent += `### 🌐 الروابط والميتاتاج (SEO & Meta Tags):\n\n`;
    mdContent += `- **Canonical URL:** \`${canonicalUrl}\`\n`;
    mdContent += `- **Meta Title:** \`${metaTitle}\`\n`;
    mdContent += `- **Meta Description:** \`${metaDescription}\`\n`;
    mdContent += `- **الكلمات المفتاحية:** ${keywords.map(k => `\`${k}\``).join(', ')}\n\n`;

    mdContent += `#### 🏷️ وسوم Open Graph & Twitter (HTML):\n\`\`\`html\n`;
    mdContent += `<title>${metaTitle}</title>\n`;
    mdContent += `<meta name="description" content="${metaDescription}" />\n`;
    mdContent += `<link rel="canonical" href="${canonicalUrl}" />\n`;
    mdContent += `<meta property="og:title" content="${metaTitle}" />\n`;
    mdContent += `<meta property="og:description" content="${metaDescription}" />\n`;
    mdContent += `<meta property="og:type" content="product" />\n`;
    mdContent += `<meta property="og:url" content="${canonicalUrl}" />\n`;
    mdContent += `<meta property="og:image" content="${primaryImageUrl}" />\n`;
    mdContent += `<meta name="twitter:card" content="summary_large_image" />\n`;
    mdContent += `<meta name="twitter:title" content="${metaTitle}" />\n`;
    mdContent += `<meta name="twitter:description" content="${metaDescription}" />\n`;
    mdContent += `<meta name="twitter:image" content="${primaryImageUrl}" />\n`;
    mdContent += `\`\`\`\n\n`;

    mdContent += `#### 📦 معرض الصور بصيغة WebP (${exportedImages.length} صور):\n\n`;
    mdContent += `| # | اسم الملف | الأبعاد | الحجم | النص البديل (Alt Text) |\n`;
    mdContent += `| :---: | :--- | :---: | :---: | :--- |\n`;
    exportedImages.forEach(img => {
      mdContent += `| ${img.index} | [\`${img.filename}\`](./${img.relativePath}) | ${img.width}×${img.height} | ${img.sizeKb} KB | ${img.altText} |\n`;
    });

    fs.writeFileSync(path.join(productDir, 'README.md'), mdContent, 'utf8');

    catalogManifest.push({
      index: indexNum,
      id: p.id,
      slug: p.slug,
      folder: folderName,
      title: p.title,
      category: p.category,
      basePrice: p.basePrice,
      imagesCount: exportedImages.length,
      primaryImage: primaryImageRel,
      canonicalUrl: canonicalUrl
    });

    console.log(`[${indexNum}/${products.length}] Exported: ${p.title} (${exportedImages.length} WebP images)`);
  }

  // Write Master catalog_manifest.json
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'catalog_manifest.json'),
    JSON.stringify(catalogManifest, null, 2),
    'utf8'
  );

  // Write Master README.md
  let masterMd = `# 📦 كتالوج المنتجات المصدرة - إطبعلي (Etbaaly Products Catalog)\n\n`;
  masterMd += `تم تصدير وتجهيز كافة المنتجات الـ **52** مع تحويل جميع الصور إلى صيغة **WebP** فائقة السرعة، وتنظيم كامل للميتاتاج (Meta Tags) ووسوم Open Graph ومخطط البيانات Schema.org في مجلد مستقل لكل منتج.\n\n`;
  masterMd += `### 📊 الإحصائيات الإجمالية:\n`;
  masterMd += `- **إجمالي المنتجات:** 52 منتجاً\n`;
  masterMd += `- **إجمالي الصور المعالجة:** ${totalProcessedImages} صورة بصيغة WebP\n`;
  masterMd += `- **الصور المحولة حديثاً إلى WebP (من JPG و PNG):** ${totalConvertedImages} صورة\n`;
  masterMd += `- **مسار التصدير:** \`exports/products/\`\n\n`;

  masterMd += `### 📑 فهرس المنتجات المصدرة:\n\n`;
  masterMd += `| # | المنتج | القسم | السعر | عدد صور WebP | مجلد المنتج |\n`;
  masterMd += `| :---: | :--- | :--- | :---: | :---: | :--- |\n`;
  catalogManifest.forEach(item => {
    masterMd += `| ${item.index} | ${item.title} | ${item.category} | ${item.basePrice} ج.م | ${item.imagesCount} | [\`${item.folder}\`](./${item.folder}/README.md) |\n`;
  });

  fs.writeFileSync(path.join(OUTPUT_DIR, 'README.md'), masterMd, 'utf8');

  console.log('--- Export Completed Successfully! ---');
  console.log(`Total Products: ${products.length}`);
  console.log(`Total WebP Images: ${totalProcessedImages}`);
  console.log(`Converted Images: ${totalConvertedImages}`);
}

runExport().catch(err => {
  console.error('Export failed:', err);
  process.exit(1);
});
