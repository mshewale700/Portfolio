import { useEffect } from "react";

const SITE_URL = "https://www.mayurshewale.online";

const SEOHead = ({
  title,
  description,
  keywords = "Mayur Shewale, Full Stack Developer, React Developer, Java Developer, Spring Boot, Node.js, MongoDB, MySQL, Portfolio, Web Developer, Software Engineer, Frontend Developer, Backend Developer",
  ogImage = "/og-image.png",
  canonical,
  structuredData,
}) => {
  useEffect(() => {
    // Brand handling
    const brandSuffix = "Mayur Shewale | Full Stack Developer";
    const lowerTitle = title.toLowerCase();

    if (lowerTitle.includes("mayur shewale")) {
      document.title = title;
    } else {
      document.title = `${title} | ${brandSuffix}`;
    }

    // Helper to set meta tags
    const setMetaTag = (name, content, isProperty = false) => {
      const selector = isProperty
        ? `meta[property="${name}"]`
        : `meta[name="${name}"]`;

      let meta = document.querySelector(selector);

      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(isProperty ? "property" : "name", name);
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", content);
    };

    // Basic SEO meta tags
    setMetaTag("description", description);
    setMetaTag("keywords", keywords);
    setMetaTag("viewport", "width=device-width, initial-scale=1.0");
    setMetaTag("robots", "index, follow");
    setMetaTag("author", "Mayur Shewale");

    // Canonical URL
    let finalCanonical = canonical || "";

    try {
      if (!finalCanonical) {
        finalCanonical = `${SITE_URL}${window.location.pathname}`;
      } else if (finalCanonical.startsWith("/")) {
        finalCanonical = `${SITE_URL}${finalCanonical}`;
      }
    } catch {
      finalCanonical = SITE_URL;
    }

    // Open Graph
    setMetaTag(
      "og:title",
      title.includes("Mayur Shewale")
        ? title
        : `${title} | Mayur Shewale`,
      true
    );
    setMetaTag("og:description", description, true);
    setMetaTag("og:type", "website", true);

    const finalOgImage = ogImage.startsWith("/")
      ? `${SITE_URL}${ogImage}`
      : ogImage;

    setMetaTag("og:image", finalOgImage, true);
    setMetaTag("og:site_name", "Mayur Shewale", true);
    setMetaTag("og:url", finalCanonical, true);

    // Twitter Card
    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag(
      "twitter:title",
      title.includes("Mayur Shewale")
        ? title
        : `${title} | Mayur Shewale`
    );
    setMetaTag("twitter:description", description);
    setMetaTag("twitter:image", finalOgImage);

    // Canonical link tag
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = finalCanonical;

    // Structured Data (JSON-LD)
    if (structuredData) {
      let script = document.querySelector(
        'script[type="application/ld+json"]'
      );
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }
  }, [title, description, keywords, ogImage, canonical, structuredData]);

  return null;
};

export default SEOHead;
