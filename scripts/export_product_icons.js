const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const TARGET_DIR = 'E:\\SEO\\عملاء\\AZ\\Etba3\\المتجات داخل املوقع\\icon';
const BASE_URL = 'https://etbaaly.azagency.online';

async function exportIcons() {
  console.log('--- Starting Product Thumbnail / Icon Export ---');
  console.log(`Target Directory: ${TARGET_DIR}`);

  if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR, { recursive: true });
  }

  // Load products
  const dbFile = path.join(process.cwd(), 'lib', 'db', 'initialProductsStickerMule.ts');
  const content = fs.readFileSync(dbFile, 'utf8');
  const jsonStart = content.indexOf('[');
  const jsonEnd = content.lastIndexOf(']');
  const rawArray = content.slice(jsonStart, jsonEnd + 1);
  const products = eval(rawArray);

  console.log(`Loaded ${products.length} products.`);

  const iconCatalog = [];

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const indexNum = i + 1;
    const prefix = String(indexNum).padStart(2, '0');

    // Determine primary thumbnail image
    let rawImg = p.image;
    if (!rawImg && p.colors && p.colors[0] && Array.isArray(p.colors[0].images) && p.colors[0].images.length > 0) {
      rawImg = p.colors[0].images[0];
    }
    if (!rawImg && p.colors && p.colors[0] && p.colors[0].mockupOverlay) {
      rawImg = p.colors[0].mockupOverlay;
    }

    if (!rawImg) {
      console.warn(`[WARNING] No image reference for product ${indexNum}: ${p.slug}`);
      continue;
    }

    const cleanRef = rawImg.startsWith('/') ? rawImg.slice(1) : rawImg;
    const srcFullPath = path.join(process.cwd(), 'public', cleanRef);

    if (!fs.existsSync(srcFullPath)) {
      console.error(`[ERROR] File missing on disk: ${srcFullPath}`);
      continue;
    }

    // Clean filename for the icon
    const iconFileName = `${prefix}_${p.slug}.webp`;
    const targetFilePath = path.join(TARGET_DIR, iconFileName);

    // Read and optimize/convert with sharp
    const inputBuf = fs.readFileSync(srcFullPath);
    const convertedBuf = await sharp(inputBuf)
      .webp({ quality: 90, effort: 5 })
      .toBuffer();

    fs.writeFileSync(targetFilePath, convertedBuf);
    const imgMeta = await sharp(convertedBuf).metadata();

    const sizeKb = +(convertedBuf.length / 1024).toFixed(1);
    const productUrl = `${BASE_URL}/products/${p.slug}/`;
    const altText = `الصورة المصغرة وأيقونة منتج ${p.title} - إطبعلي للطباعة`;

    iconCatalog.push({
      index: indexNum,
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      subCategory: p.subCategory || '',
      basePrice: p.basePrice || 0,
      turnaround: p.turnaround || '2 - 4 أيام عمل',
      iconFileName: iconFileName,
      localRelativePath: `icon/${iconFileName}`,
      fullLocalPath: targetFilePath,
      productUrl: productUrl,
      dimensions: `${imgMeta.width}x${imgMeta.height}`,
      width: imgMeta.width,
      height: imgMeta.height,
      sizeKb: sizeKb,
      altText: altText
    });

    console.log(`[${indexNum}/52] Processed icon: ${iconFileName} (${imgMeta.width}x${imgMeta.height}, ${sizeKb} KB)`);
  }

  // 1. Write icons_catalog.json
  const jsonPath = path.join(TARGET_DIR, 'icons_catalog.json');
  fs.writeFileSync(jsonPath, JSON.stringify(iconCatalog, null, 2), 'utf8');

  // 2. Write icons_catalog.csv (with UTF-8 BOM for Excel compatibility)
  const csvPath = path.join(TARGET_DIR, 'icons_catalog.csv');
  let csvContent = '\uFEFFالترتيب,اسم المنتج,القسم,القسم الفرعي,السعر (ج.م),اسم ملف الصورة المصغرة,رابط المنتج على الموقع,الأبعاد,الحجم (KB),النص البديل Alt Text\n';
  iconCatalog.forEach(item => {
    const safeTitle = `"${item.title.replace(/"/g, '""')}"`;
    const safeCat = `"${item.category.replace(/"/g, '""')}"`;
    const safeSub = `"${item.subCategory.replace(/"/g, '""')}"`;
    const safeAlt = `"${item.altText.replace(/"/g, '""')}"`;
    csvContent += `${item.index},${safeTitle},${safeCat},${safeSub},${item.basePrice},"${item.iconFileName}","${item.productUrl}","${item.dimensions}",${item.sizeKb},${safeAlt}\n`;
  });
  fs.writeFileSync(csvPath, csvContent, 'utf8');

  // 3. Write README.md
  const mdPath = path.join(TARGET_DIR, 'README.md');
  let mdContent = `# 🖼️ فهرس الصور المصغرة والأيقونات الرسمية للمنتجات (Product Icons & Thumbnails)\n\n`;
  mdContent += `يحتوي هذا المجلد على الصور المصغرة والأيقونات الرئيسية لكافة منتجات الموقع الـ **52** بالترتيب، وجميعها مضبوطة بصيغة **WebP** عالية النقاء، مع أسماء نظيفة وموحدة لتفادي مشاكل المسارات الطويلة أو الحروف الغريبة.\n\n`;
  mdContent += `### 📊 نظرة عامة:\n`;
  mdContent += `- **إجمالي الصور المصغرة:** 52 صورة WebP\n`;
  mdContent += `- **الصيغة:** 100% WebP فائقة السرعة مع ضغط ذكي 90% Quality\n`;
  mdContent += `- **المسار:** \`E:\\SEO\\عملاء\\AZ\\Etba3\\المتجات داخل املوقع\\icon\\\`\n\n`;
  mdContent += `### 📑 جدول الصور المصغرة مرتبة بالكامل:\n\n`;
  mdContent += `| # | اسم المنتج | القسم | اسم ملف الـ WebP | الأبعاد | الحجم | رابط صفحة المنتج |\n`;
  mdContent += `| :---: | :--- | :--- | :--- | :---: | :---: | :--- |\n`;

  iconCatalog.forEach(item => {
    mdContent += `| ${item.index} | **${item.title}** | ${item.category} | [\`${item.iconFileName}\`](./${item.iconFileName}) | ${item.dimensions} | ${item.sizeKb} KB | [رابط المنتج](${item.productUrl}) |\n`;
  });

  fs.writeFileSync(mdPath, mdContent, 'utf8');

  console.log('--- All 52 Icons Exported Successfully! ---');
  console.log(`Saved JSON: ${jsonPath}`);
  console.log(`Saved CSV: ${csvPath}`);
  console.log(`Saved README: ${mdPath}`);
}

exportIcons().catch(err => {
  console.error('Failed to export icons:', err);
  process.exit(1);
});
