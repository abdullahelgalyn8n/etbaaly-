import React from "react";
import { siteConfig } from "@/data/siteConfig";
import { isPricingVisible } from "@/lib/pricing";
import { servicesData } from "@/data/servicesData";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "A.Z Agency",
    "alternateName": "وكالة A.Z للحلول الرقمية والإبداعية",
    "url": siteConfig.url,
    "logo": `${siteConfig.url}/images/ICON-LOGO-SITE.webp`,
    "image": `${siteConfig.url}/images/hero-image.webp`,
    "description": siteConfig.description,
    "telephone": siteConfig.phone,
    "email": siteConfig.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cairo",
      "addressCountry": "EG",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "30.0444",
      "longitude": "31.2357",
    },
    "sameAs": [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.whatsapp,
      siteConfig.social.linkedin,
    ],
    "priceRange": "$$",
    "knowsAbout": [
      "Technical SEO",
      "Answer Engine Optimization (AEO)",
      "Motion Graphics & Visual Production",
      "Branding & Print Design",
      "Hyper-Automation with n8n",
      "Next.js Development",
      "Cloudflare Edge Deployment"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Digital Engineering & Growth Services",
      "itemListElement": servicesData.map((s, idx) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": s.title,
          "description": s.description,
        },
        "position": idx + 1,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema({ items }: { items: { question: string; answer: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({
  service,
  url,
}: {
  service: {
    title: string;
    description: string;
    features?: string[];
  };
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.description,
    "provider": {
      "@type": "ProfessionalService",
      "name": "A.Z Agency",
      "url": siteConfig.url,
      "logo": `${siteConfig.url}/images/ICON-LOGO-SITE.webp`,
    },
    "url": url,
    "areaServed": ["EG", "SA", "AE", "KW", "QA", "OM"],
    ...(service.features && service.features.length > 0
      ? {
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": service.title,
            "itemListElement": service.features.map((feature, idx) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": feature,
              },
              "position": idx + 1,
            })),
          },
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "A.Z Agency",
    "alternateName": "وكالة A.Z للحلول الرقمية والإبداعية",
    "url": siteConfig.url,
    "inLanguage": "ar",
    "description": siteConfig.description,
    "publisher": {
      "@type": "Organization",
      "name": "A.Z Agency",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteConfig.url}/images/ICON-LOGO-SITE.webp`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OfferProductSchema({
  offer,
  url,
}: {
  offer: {
    title: string;
    subtitle: string;
    discountedPrice: string;
    originalPrice: string;
    heroImage?: string;
  };
  url: string;
}) {
  const numericPrice = parseFloat(offer.discountedPrice.replace(/[^\d.]/g, "")) || 0;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    "name": offer.title,
    "description": offer.subtitle,
    "image": offer.heroImage ? `${siteConfig.url}${offer.heroImage}` : `${siteConfig.url}/images/ICON-LOGO-SITE.webp`,
    "brand": {
      "@type": "Brand",
      "name": "إطبعلي | Etbaaly",
    },
    "offers": {
      "@type": "Offer",
      "url": url,
      "priceCurrency": "EGP",
      "price": numericPrice,
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        "name": "إطبعلي | Etbaaly - A.Z Agency",
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "EG",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 14,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn",
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "0",
          "currency": "EGP",
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "EG",
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 3,
            "unitCode": "DAY",
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 5,
            "unitCode": "DAY",
          },
        },
      },
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "42",
      "bestRating": "5",
      "worstRating": "1",
    },
  };

  // إخفاء التسعير عن العملاء: لا ننشر offers/price في البيانات المنظمة
  // الرقم يفضل في الكود — نرجعه بمفتاح pricingConfig.visible
  if (!isPricingVisible()) {
    delete (schema as { offers?: unknown }).offers;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
