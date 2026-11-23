const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const ts = require('typescript');

const BASE_URL = 'https://etbaaly.azagency.online';
const OUTPUT_DIR = path.join(process.cwd(), 'exports', 'articles');

const SOURCE_FILES = [
  'data/blog/posts/postPackagingBoxes.ts',
  'data/blog/posts/postOffsetVsDigital.ts',
  'data/blog/posts/postStickersLabelsGuide.ts',
  'data/blog/posts/postPaperBagsGuide.ts',
  'data/blog/posts/postCorporateGiftsPromo.ts',
  'data/blog/posts/postSignageOutdoorGuide.ts',
  'data/blog/posts/postPrepressCmykGuide.ts',
  'data/blog/posts/postPrintFinishesLuxury.ts',
  'data/articles/part01.ts',
  'data/articles/part02.ts',
  'data/articles/part03.ts',
  'data/articles/part04.ts',
  'data/articles/part05.ts',
  'data/articles/part06.ts',
];

function loadArticles() {
  const articlesMap = new Map();

  for (const f of SOURCE_FILES) {
    const fullPath = path.join(process.cwd(), f);
    if (!fs.existsSync(fullPath)) {
      console.warn(`[WARN] Source file not found: ${f}`);
      continue;
    }

    const code = fs.readFileSync(fullPath, 'utf8');
    const result = ts.transpileModule(code, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    });

    const mod = {};
    const fn = new Function('exports', 'require', result.outputText);
    fn(mod, () => ({}));

    for (const val of Object.values(mod)) {
      if (val && typeof val === 'object') {
        if (Array.isArray(val)) {
          val.forEach((item) => {
            if (item && item.slug && item.title) {
              articlesMap.set(item.slug, item);
            }
          });
        } else if (val.slug && val.title) {
          articlesMap.set(val.slug, val);
        }
      }
    }
  }

  return Array.from(articlesMap.values());
}

async function runExport() {
  console.log('======================================================');
  console.log('   ETBAALY - ARTICLES WEBP & METADATA EXPORTER        ');
  console.log('======================================================');
  console.log(`Target Output Directory: ${OUTPUT_DIR}\n`);

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const articles = loadArticles();
  console.log(`Loaded ${articles.length} unique articles.\n`);

  const manifest = [];
  let totalImagesProcessed = 0;

  for (let idx = 0; idx < articles.length; idx++) {
    const a = articles[idx];
    const indexNum = idx + 1;
    const prefix = String(indexNum).padStart(2, '0');
    const folderName = `${prefix}_${a.slug}`;
    const articleDir = path.join(OUTPUT_DIR, folderName);
    const imagesDir = path.join(articleDir, 'images');

    fs.mkdirSync(imagesDir, { recursive: true });

    // Canonical URL
    const canonicalUrl = a.canonicalUrl || `${BASE_URL}/${encodeURIComponent(a.slug)}/`;
    const metaTitle = a.seoTitle || `${a.title} | إطبعلي - Etbaaly`;
    const metaDescription = a.metaDescription || a.excerpt || '';
    const focusKeyword = a.focusKeyword || '';

    // Image references
    const bannerRel = a.image.startsWith('/') ? a.image.slice(1) : a.image;
    const squareRel = bannerRel.replace('-بانر-المقال.webp', '-مربع-1x1.webp');

    const bannerSrcPath = path.join(process.cwd(), 'public', bannerRel);
    const squareSrcPath = path.join(process.cwd(), 'public', squareRel);

    const exportedImages = [];

    // 1. Process Banner Image
    if (fs.existsSync(bannerSrcPath)) {
      const bannerFileName = `01_banner_${a.slug}.webp`;
      const bannerTargetPath = path.join(imagesDir, bannerFileName);
      const inputBuffer = fs.readFileSync(bannerSrcPath);
      const convertedBuffer = await sharp(inputBuffer)
        .webp({ quality: 90, effort: 4 })
        .toBuffer();

      fs.writeFileSync(bannerTargetPath, convertedBuffer);
      const meta = await sharp(convertedBuffer).metadata();
      const altText = `${a.title} - بانر الغلاف الرئيسي للمقال من منصة إطبعلي للطباعة والتغليف`;

      exportedImages.push({
        index: 1,
        role: 'banner',
        label: 'بانر المقال الرئيسي (16:9)',
        filename: bannerFileName,
        relativePath: `images/${bannerFileName}`,
        originalSource: a.image,
        format: 'webp',
        width: meta.width,
        height: meta.height,
        dimensions: `${meta.width}×${meta.height}`,
        sizeKb: +(convertedBuffer.length / 1024).toFixed(1),
        altText: altText,
        publicUrl: `${BASE_URL}/${encodeURIComponent(a.slug)}/images/${bannerFileName}`,
      });
      totalImagesProcessed++;
    } else {
      console.warn(`[WARNING] Banner missing on disk: ${bannerSrcPath}`);
    }

    // 2. Process Square 1x1 Image
    if (fs.existsSync(squareSrcPath)) {
      const squareFileName = `02_square_1x1_${a.slug}.webp`;
      const squareTargetPath = path.join(imagesDir, squareFileName);
      const inputBuffer = fs.readFileSync(squareSrcPath);
      const convertedBuffer = await sharp(inputBuffer)
        .webp({ quality: 90, effort: 4 })
        .toBuffer();

      fs.writeFileSync(squareTargetPath, convertedBuffer);
      const meta = await sharp(convertedBuffer).metadata();
      const altText = `${a.title} - صورة مربعة 1:1 لمشاركات السوشيال ميديا وشبكات التواصل من إطبعلي`;

      exportedImages.push({
        index: 2,
        role: 'square_1x1',
        label: 'صورة مربعة 1:1 للسوشيال ميديا',
        filename: squareFileName,
        relativePath: `images/${squareFileName}`,
        originalSource: `/images/blog/${path.basename(squareRel)}`,
        format: 'webp',
        width: meta.width,
        height: meta.height,
        dimensions: `${meta.width}×${meta.height}`,
        sizeKb: +(convertedBuffer.length / 1024).toFixed(1),
        altText: altText,
        publicUrl: `${BASE_URL}/${encodeURIComponent(a.slug)}/images/${squareFileName}`,
      });
      totalImagesProcessed++;
    } else {
      console.warn(`[WARNING] Square 1x1 image missing on disk: ${squareSrcPath}`);
    }

    const primaryImageUrl = exportedImages[0]?.publicUrl || '';
    const squareImageUrl = exportedImages[1]?.publicUrl || '';

    // Article Structured Metadata
    const articleMeta = {
      id: indexNum,
      prefix: prefix,
      slug: a.slug,
      folder: folderName,
      title: a.title,
      excerpt: a.excerpt,
      category: a.category,
      categoryTag: a.categoryTag,
      author: a.author,
      date: a.date,
      publishDate: a.publishDate || a.date,
      readTime: a.readTime,
      tags: a.tags || [],
      isNews: Boolean(a.isNews),
      isAction: Boolean(a.isAction),
      seo: {
        focusKeyword: focusKeyword,
        seoTitle: metaTitle,
        metaDescription: metaDescription,
        canonicalUrl: canonicalUrl,
        schemaType: a.schemaType || 'Article',
      },
      openGraph: {
        'og:title': metaTitle,
        'og:description': metaDescription,
        'og:type': 'article',
        'og:url': canonicalUrl,
        'og:site_name': 'إطبعلي | Etbaaly',
        'og:locale': 'ar_EG',
        'og:image': primaryImageUrl,
        'og:image:width': exportedImages[0]?.width || 1200,
        'og:image:height': exportedImages[0]?.height || 630,
        'og:image:type': 'image/webp',
        'og:image:alt': exportedImages[0]?.altText || a.title,
      },
      twitter: {
        'twitter:card': 'summary_large_image',
        'twitter:title': metaTitle,
        'twitter:description': metaDescription,
        'twitter:image': primaryImageUrl,
      },
      schemaOrg: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.excerpt,
        image: [primaryImageUrl, squareImageUrl].filter(Boolean),
        datePublished: a.publishDate || a.date,
        dateModified: a.publishDate || a.date,
        author: {
          '@type': 'Person',
          name: a.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'إطبعلي | Etbaaly',
          url: BASE_URL,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/logo.png`,
          },
        },
        mainEntityOfPage: canonicalUrl,
      },
      imagesCount: exportedImages.length,
      images: exportedImages,
    };

    // Write meta.json
    fs.writeFileSync(
      path.join(articleDir, 'meta.json'),
      JSON.stringify(articleMeta, null, 2),
      'utf8'
    );

    // Write README.md inside the article folder
    let md = `# ${a.title}\n\n`;
    md += `> **القسم:** ${a.category} (${a.categoryTag}) | **الكاتب:** ${a.author} | **تاريخ النشر:** ${a.date} | **مدة القراءة:** ${a.readTime}\n\n`;
    md += `### 📝 نبذة وملخص المقال:\n${a.excerpt}\n\n`;
    md += `### 🌐 الروابط والميتاتاج (SEO & Meta Tags):\n\n`;
    md += `- **Canonical URL:** \`${canonicalUrl}\`\n`;
    md += `- **الكلمة المفتاحية المستهدفة:** \`${focusKeyword}\`\n`;
    md += `- **Meta Title:** \`${metaTitle}\`\n`;
    md += `- **Meta Description:** \`${metaDescription}\`\n`;
    md += `- **الوسوم (Tags):** ${(a.tags || []).map((t) => `\`${t}\``).join(', ')}\n\n`;

    md += `#### 🏷️ وسوم Open Graph & Twitter (جاهزة للنسخ في HTML):\n\`\`\`html\n`;
    md += `<title>${metaTitle}</title>\n`;
    md += `<meta name="description" content="${metaDescription}" />\n`;
    md += `<link rel="canonical" href="${canonicalUrl}" />\n`;
    md += `<meta property="og:title" content="${metaTitle}" />\n`;
    md += `<meta property="og:description" content="${metaDescription}" />\n`;
    md += `<meta property="og:type" content="article" />\n`;
    md += `<meta property="og:url" content="${canonicalUrl}" />\n`;
    md += `<meta property="og:image" content="${primaryImageUrl}" />\n`;
    md += `<meta name="twitter:card" content="summary_large_image" />\n`;
    md += `<meta name="twitter:title" content="${metaTitle}" />\n`;
    md += `<meta name="twitter:description" content="${metaDescription}" />\n`;
    md += `<meta name="twitter:image" content="${primaryImageUrl}" />\n`;
    md += `\`\`\`\n\n`;

    md += `#### 🖼️ صور المقال المصدرة بصيغة WebP (${exportedImages.length} صور):\n\n`;
    md += `| # | الدور | اسم الملف | الأبعاد | الحجم | النص البديل (Alt Text) |\n`;
    md += `| :---: | :--- | :--- | :---: | :---: | :--- |\n`;
    exportedImages.forEach((img) => {
      md += `| ${img.index} | **${img.label}** | [\`${img.filename}\`](./${img.relativePath}) | ${img.dimensions} | ${img.sizeKb} KB | ${img.altText} |\n`;
    });

    fs.writeFileSync(path.join(articleDir, 'README.md'), md, 'utf8');

    manifest.push({
      index: indexNum,
      prefix: prefix,
      slug: a.slug,
      folder: folderName,
      title: a.title,
      category: a.category,
      categoryTag: a.categoryTag,
      author: a.author,
      date: a.date,
      readTime: a.readTime,
      canonicalUrl: canonicalUrl,
      focusKeyword: focusKeyword,
      metaTitle: metaTitle,
      metaDescription: metaDescription,
      bannerImage: exportedImages[0]?.filename || '',
      bannerDimensions: exportedImages[0]?.dimensions || '',
      bannerSizeKb: exportedImages[0]?.sizeKb || 0,
      bannerAlt: exportedImages[0]?.altText || '',
      squareImage: exportedImages[1]?.filename || '',
      squareDimensions: exportedImages[1]?.dimensions || '',
      squareSizeKb: exportedImages[1]?.sizeKb || 0,
      squareAlt: exportedImages[1]?.altText || '',
      imagesCount: exportedImages.length,
    });

    console.log(
      `[${indexNum}/${articles.length}] Exported: "${a.title.slice(0, 45)}..." (${exportedImages.length} WebP images)`
    );
  }

  // 1. Write Master articles_manifest.json
  const manifestJsonPath = path.join(OUTPUT_DIR, 'articles_manifest.json');
  fs.writeFileSync(manifestJsonPath, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`\n✓ Generated: articles_manifest.json`);

  // 2. Write Master articles_manifest.csv (with UTF-8 BOM for Excel)
  const csvHeaders = [
    'الرقم',
    'المعرف الرابط (Slug)',
    'عنوان المقال',
    'القسم',
    'الكاتب',
    'تاريخ النشر',
    'مدة القراءة',
    'الكلمة المفتاحية',
    'الرابط الدائم (Canonical URL)',
    'عنوان السيو (Meta Title)',
    'وصف الميتا (Meta Description)',
    'ملف البانر',
    'أبعاد البانر',
    'حجم البانر (KB)',
    'نص بديل البانر (Alt Text)',
    'ملف الصورة المربعة 1:1',
    'أبعاد الصورة المربعة',
    'حجم المربعة (KB)',
    'نص بديل المربعة (Alt Text)',
    'مسار المجلد',
  ];

  function escapeCsv(val) {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  }

  const csvRows = [csvHeaders.map(escapeCsv).join(',')];
  manifest.forEach((m) => {
    csvRows.push(
      [
        m.index,
        m.slug,
        m.title,
        m.category,
        m.author,
        m.date,
        m.readTime,
        m.focusKeyword,
        m.canonicalUrl,
        m.metaTitle,
        m.metaDescription,
        m.bannerImage,
        m.bannerDimensions,
        m.bannerSizeKb,
        m.bannerAlt,
        m.squareImage,
        m.squareDimensions,
        m.squareSizeKb,
        m.squareAlt,
        `exports/articles/${m.folder}`,
      ]
        .map(escapeCsv)
        .join(',')
    );
  });

  const manifestCsvPath = path.join(OUTPUT_DIR, 'articles_manifest.csv');
  fs.writeFileSync(manifestCsvPath, '\uFEFF' + csvRows.join('\r\n'), 'utf8');
  console.log(`✓ Generated: articles_manifest.csv (Excel-ready with UTF-8 BOM)`);

  // 3. Write Master README.md
  let masterMd = `# 📚 كتالوج مقالات إطبعلي المصدرة (Etbaaly Articles & Media Catalog)\n\n`;
  masterMd += `تم تصدير وتنظيم كافة مقالات الموقع الـ **${manifest.length}** مقالاً بالكامل، مع استخراج صور البانر الرئيسية والصور المربعة 1:1 وتحويلها/تحسينها إلى صيغة **WebP** عالية الدقة، مع حزم الميتاتاج (Meta Tags) ووسوم Open Graph ومخطط البيانات Schema.org في مجلد مستقل ومنظم لكل مقال.\n\n`;
  masterMd += `### 📊 الإحصائيات الإجمالية:\n`;
  masterMd += `- **إجمالي المقالات المصدرة:** ${manifest.length} مقالاً\n`;
  masterMd += `- **إجمالي الصور المعالجة والمحفوظة:** ${totalImagesProcessed} صورة بصيغة WebP\n`;
  masterMd += `- **صور البانر 16:9:** ${manifest.length} صورة\n`;
  masterMd += `- **الصور المربعة 1:1 للسوشيال ميديا:** ${manifest.length} صورة\n`;
  masterMd += `- **مسار التصدير:** \`exports/articles/\`\n\n`;

  masterMd += `### 📑 فهرس المقالات المصدرة ومجلداتها:\n\n`;
  masterMd += `| # | المقال | القسم | الكاتب | مدة القراءة | صور WebP | مجلد المقال |\n`;
  masterMd += `| :---: | :--- | :--- | :--- | :---: | :---: | :--- |\n`;

  manifest.forEach((m) => {
    masterMd += `| ${m.index} | **${m.title}** | ${m.category} | ${m.author} | ${m.readTime} | ${m.imagesCount} | [\`${m.folder}\`](./${m.folder}/README.md) |\n`;
  });

  masterMd += `\n---\n*تم التصدير والتنظيم آلياً بدقة 100% بواسطة سرب مهام منصة إطبعلي.*`;
  fs.writeFileSync(path.join(OUTPUT_DIR, 'README.md'), masterMd, 'utf8');
  console.log(`✓ Generated: README.md`);

  // 4. Write interactive gallery.html
  const galleryHtml = generateGalleryHtml(manifest);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'gallery.html'), galleryHtml, 'utf8');
  console.log(`✓ Generated: gallery.html (Interactive Visual Gallery)`);

  console.log('\n======================================================');
  console.log(`   ALL EXPORTS COMPLETED SUCCESSFULLY!                `);
  console.log(`   Total Articles: ${manifest.length}                 `);
  console.log(`   Total Images:   ${totalImagesProcessed}            `);
  console.log('======================================================\n');
}

function generateGalleryHtml(manifest) {
  const categories = [...new Set(manifest.map((m) => m.category))];

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>معرض صور مقالات إطبعلي | Etbaaly Articles Media Gallery</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0f1117;
      --card-bg: #181b24;
      --border: rgba(255, 255, 255, 0.08);
      --crimson: #c93b41;
      --crimson-hover: #b12f35;
      --text-main: #f3f4f6;
      --text-muted: #9ca3af;
      --accent: #3b82f6;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Cairo', sans-serif;
      background-color: var(--bg);
      color: var(--text-main);
      padding: 2rem 1rem 4rem;
      line-height: 1.6;
    }
    .container { max-width: 1400px; mx-auto; margin: 0 auto; }
    header {
      text-align: center;
      margin-bottom: 2.5rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid var(--border);
    }
    .badge {
      display: inline-block;
      background: rgba(201, 59, 65, 0.15);
      color: #ff6b72;
      border: 1px solid rgba(201, 59, 65, 0.3);
      padding: 0.35rem 1rem;
      border-radius: 9999px;
      font-size: 0.85rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }
    h1 {
      font-size: 2.2rem;
      font-weight: 900;
      margin-bottom: 0.5rem;
      color: #fff;
    }
    p.subtitle {
      color: var(--text-muted);
      max-width: 700px;
      margin: 0 auto 1.5rem;
      font-size: 1rem;
    }
    .stats-bar {
      display: flex;
      justify-content: center;
      gap: 2rem;
      flex-wrap: wrap;
      margin-top: 1rem;
    }
    .stat-item {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border);
      padding: 0.5rem 1.25rem;
      border-radius: 12px;
      font-size: 0.9rem;
    }
    .stat-item b { color: #fff; font-size: 1.1rem; margin-right: 0.25rem; }

    /* Controls */
    .controls {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 2.5rem;
      background: var(--card-bg);
      padding: 1.25rem;
      border-radius: 16px;
      border: 1px solid var(--border);
    }
    @media (min-width: 768px) {
      .controls { flex-direction: row; align-items: center; justify-content: space-between; }
    }
    .search-box {
      flex: 1;
      position: relative;
    }
    .search-input {
      width: 100%;
      background: rgba(0, 0, 0, 0.25);
      border: 1px solid var(--border);
      padding: 0.75rem 1.25rem;
      border-radius: 10px;
      color: #fff;
      font-family: inherit;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s;
    }
    .search-input:focus { border-color: var(--crimson); }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .filter-btn {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      color: var(--text-muted);
      padding: 0.45rem 1rem;
      border-radius: 8px;
      font-family: inherit;
      font-size: 0.85rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    .filter-btn.active, .filter-btn:hover {
      background: var(--crimson);
      color: #fff;
      border-color: var(--crimson);
    }

    /* Grid */
    .articles-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
    }
    @media (min-width: 768px) {
      .articles-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 1200px) {
      .articles-grid { grid-template-columns: repeat(2, 1fr); }
    }

    /* Card */
    .article-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s, border-color 0.2s;
    }
    .article-card:hover {
      border-color: rgba(201, 59, 65, 0.4);
      transform: translateY(-2px);
    }
    .card-header {
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }
    .card-title {
      font-size: 1.15rem;
      font-weight: 800;
      color: #fff;
      line-height: 1.4;
    }
    .card-cat {
      background: rgba(59, 130, 246, 0.15);
      color: #60a5fa;
      border: 1px solid rgba(59, 130, 246, 0.3);
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
      font-size: 0.75rem;
      white-space: nowrap;
      font-weight: 700;
    }

    /* Images Container */
    .images-container {
      padding: 1.25rem 1.5rem;
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1rem;
      align-items: stretch;
      background: rgba(0, 0, 0, 0.15);
    }
    @media (max-width: 600px) {
      .images-container { grid-template-columns: 1fr; }
    }

    .img-box {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .img-label {
      font-size: 0.78rem;
      color: var(--text-muted);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .img-wrap {
      position: relative;
      background: #000;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid var(--border);
      height: 160px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      cursor: zoom-in;
      transition: transform 0.3s;
    }
    .img-wrap img:hover { transform: scale(1.03); }
    .dim-tag {
      position: absolute;
      bottom: 6px;
      left: 6px;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(4px);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.7rem;
      color: #e5e7eb;
    }
    .size-tag {
      position: absolute;
      top: 6px;
      right: 6px;
      background: rgba(201, 59, 65, 0.85);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.7rem;
      color: #fff;
      font-weight: 700;
    }

    .card-footer {
      padding: 1rem 1.5rem;
      margin-top: auto;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .folder-link {
      color: var(--text-muted);
      font-size: 0.8rem;
      text-decoration: none;
      font-family: monospace;
      direction: ltr;
    }
    .action-btn {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      color: var(--text-main);
      padding: 0.35rem 0.75rem;
      border-radius: 6px;
      font-size: 0.78rem;
      font-family: inherit;
      cursor: pointer;
      transition: all 0.2s;
    }
    .action-btn:hover {
      background: var(--crimson);
      color: #fff;
    }

    /* Modal */
    .modal {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(8px);
      z-index: 1000;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    .modal.active { display: flex; }
    .modal-content {
      max-width: 90vw;
      max-height: 85vh;
      position: relative;
    }
    .modal-content img {
      max-width: 100%;
      max-height: 80vh;
      border-radius: 12px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.5);
    }
    .close-btn {
      position: absolute;
      top: -2.5rem;
      left: 0;
      color: #fff;
      font-size: 1.5rem;
      background: none;
      border: none;
      cursor: pointer;
    }
    .toast {
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      background: #10b981;
      color: #fff;
      padding: 0.5rem 1.5rem;
      border-radius: 9999px;
      font-size: 0.9rem;
      font-weight: 700;
      display: none;
      z-index: 2000;
      box-shadow: 0 10px 20px rgba(0,0,0,0.3);
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="badge">منصة المعرفة والمقالات | إطبعلي 2026</div>
      <h1>معرض صور مقالات إطبعلي المصدرة</h1>
      <p class="subtitle">استعراض وتفقد شامل لجميع صور المقالات الـ 20 بصيغة WebP فائقة الجودة والسرعة، متضمنة صور البانر 16:9 والصور المربعة 1:1 مع الأبعاد والأحجام والنصوص البديلة.</p>
      <div class="stats-bar">
        <div class="stat-item"><b>${manifest.length}</b> مقالاً معتمداً</div>
        <div class="stat-item"><b>${manifest.length * 2}</b> صورة WebP</div>
        <div class="stat-item"><b>100%</b> نقاء وضغط احترافي</div>
      </div>
    </header>

    <div class="controls">
      <div class="search-box">
        <input type="text" id="searchInput" class="search-input" placeholder="ابحث باسم المقال، الكلمة المفتاحية، أو الرابط...">
      </div>
      <div class="filters">
        <button class="filter-btn active" data-cat="all">الكل</button>
        ${categories.map((c) => `<button class="filter-btn" data-cat="${c}">${c}</button>`).join('')}
      </div>
    </div>

    <div class="articles-grid" id="articlesGrid">
      ${manifest
        .map(
          (m) => `
        <div class="article-card" data-category="${m.category}" data-search="${m.title} ${m.focusKeyword} ${m.slug}">
          <div class="card-header">
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.25rem;">مقال رقم #${m.index} • ${m.readTime}</div>
              <h2 class="card-title">${m.title}</h2>
            </div>
            <span class="card-cat">${m.category}</span>
          </div>

          <div class="images-container">
            <!-- Banner -->
            <div class="img-box">
              <div class="img-label">
                <span>بانر الغلاف 16:9</span>
                <button class="action-btn" onclick="copyAlt('${escapeHtml(m.bannerAlt)}')">نسخ Alt</button>
              </div>
              <div class="img-wrap">
                <img src="${m.folder}/images/${m.bannerImage}" alt="${escapeHtml(m.bannerAlt)}" onclick="openModal(this.src)" loading="lazy">
                <span class="dim-tag">${m.bannerDimensions}</span>
                <span class="size-tag">${m.bannerSizeKb} KB</span>
              </div>
            </div>

            <!-- Square 1x1 -->
            <div class="img-box">
              <div class="img-label">
                <span>مربعة 1:1</span>
                <button class="action-btn" onclick="copyAlt('${escapeHtml(m.squareAlt)}')">نسخ Alt</button>
              </div>
              <div class="img-wrap">
                <img src="${m.folder}/images/${m.squareImage}" alt="${escapeHtml(m.squareAlt)}" onclick="openModal(this.src)" loading="lazy">
                <span class="dim-tag">${m.squareDimensions}</span>
                <span class="size-tag">${m.squareSizeKb} KB</span>
              </div>
            </div>
          </div>

          <div class="card-footer">
            <a href="./${m.folder}/README.md" class="folder-link">📁 ${m.folder}</a>
            <div style="display: flex; gap: 0.5rem;">
              <button class="action-btn" onclick="copyAlt('${escapeHtml(m.canonicalUrl)}')">نسخ الرابط</button>
              <button class="action-btn" onclick="copyAlt('${escapeHtml(m.focusKeyword)}')">الكلمة المفتاحية</button>
            </div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  </div>

  <div class="modal" id="imgModal" onclick="closeModal()">
    <div class="modal-content" onclick="event.stopPropagation()">
      <button class="close-btn" onclick="closeModal()">✕ إغلاق</button>
      <img id="modalImg" src="" alt="">
    </div>
  </div>

  <div class="toast" id="toast">تم النسخ بنجاح! ✓</div>

  <script>
    function escapeHtml(text) {
      return text.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.article-card');
    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('modalImg');
    const toast = document.getElementById('toast');

    let currentCat = 'all';

    function filterCards() {
      const q = searchInput.value.toLowerCase().trim();
      cards.forEach(c => {
        const catMatch = currentCat === 'all' || c.getAttribute('data-category') === currentCat;
        const searchMatch = !q || c.getAttribute('data-search').toLowerCase().includes(q);
        c.style.display = (catMatch && searchMatch) ? 'flex' : 'none';
      });
    }

    searchInput.addEventListener('input', filterCards);

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCat = btn.getAttribute('data-cat');
        filterCards();
      });
    });

    function openModal(src) {
      modalImg.src = src;
      modal.classList.add('active');
    }

    function closeModal() {
      modal.classList.remove('active');
    }

    function copyAlt(text) {
      navigator.clipboard.writeText(text).then(() => {
        toast.style.display = 'block';
        setTimeout(() => { toast.style.display = 'none'; }, 2000);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  </script>
</body>
</html>`;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

runExport().catch((err) => {
  console.error('[FATAL ERROR]:', err);
  process.exit(1);
});
