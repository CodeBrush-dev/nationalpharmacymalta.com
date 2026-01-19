// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.nationalpharmacymalta.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.nationalpharmacymalta.com/","title_tag":"Clinics & Health Services Hamrun | National Pharmacy Hamrun","meta_description":"National Pharmacy Hamrun provides ENT specialists, eye clinic, family doctor, foot clinic, nutritionist and walk-in health services in Hamrun. Call 2122 5539."},{"page_url":"https://www.nationalpharmacymalta.com/gp-doctors-timetable-national-pharmacy-hamrun","title_tag":"Walk-in Clinic Timetable Hamrun | National Pharmacy","meta_description":"See GP and walk-in clinic timetable at National Pharmacy Hamrun. Family doctor hours and specialists (ENT, eye, foot, nutrition). Appointments and walk-ins. Call 2122 5539."},{"page_url":"https://www.nationalpharmacymalta.com/dr-deo-debattista-gp-family-doctor-hamrun","title_tag":"Family Doctor Hamrun | National Pharmacy Hamrun","meta_description":"Dr Deo Debattista is a family doctor at National Pharmacy Hamrun. Walk-in clinic hours weekly — no appointment required. Call 2122 5539 for details."},{"page_url":"https://www.nationalpharmacymalta.com/john-cutajar-ent-specialist","title_tag":"ENT Specialist Hamrun | National Pharmacy Hamrun","meta_description":"Mr John Cutajar is an ENT specialist at National Pharmacy Hamrun treating ear, nose & throat and hearing conditions. ENT clinic by appointment. Call 2122 5539."},{"page_url":"https://www.nationalpharmacymalta.com/kenneth-muscat-ent-thyroid-specialist-hamrun-malta","title_tag":"ENT & Thyroid Specialist Hamrun | National Pharmacy Hamrun","meta_description":"Mr Kenneth Muscat offers ENT and thyroid care at National Pharmacy Hamrun, including voice pathology and advanced ENT services. Appointments weekly. Call 2122 5539."},{"page_url":"https://www.nationalpharmacymalta.com/matthew-schembri-foot-clinic-podologist","title_tag":"Foot Clinic Hamrun | National Pharmacy Hamrun","meta_description":"Matthew Schembri's foot clinic at National Pharmacy Hamrun provides podiatry, foot circulation tests and biomechanical care by appointment. Call 2122 5539."},{"page_url":"https://www.nationalpharmacymalta.com/dr-pierre-farrugia-eye-clinic-hamrun-malta","title_tag":"Eye Clinic Hamrun | National Pharmacy Hamrun","meta_description":"Dr Pierre Farrugia runs the eye clinic at National Pharmacy Hamrun offering sight tests and ophthalmology services by appointment. Protect your vision — call 2122 5539."},{"page_url":"https://www.nationalpharmacymalta.com/roxxane-meli-nutritionist","title_tag":"Nutritionist Hamrun | National Pharmacy Hamrun","meta_description":"Roxxane Meli, nutritionist at National Pharmacy Hamrun, offers clinical and paediatric nutrition consultations by appointment. Book now at 2122 5539."},{"page_url":"https://www.nationalpharmacymalta.com/donia-stellini-speech-therapist","title_tag":"Speech Therapy Hamrun | National Pharmacy Hamrun","meta_description":"Donia Stellini, speech therapist at National Pharmacy Hamrun, provides SLP services for children and adults by appointment. Contact 2122 5539 or via Messenger."}],"keywords":["National Pharmacy Hamrun","Family Doctor Hamrun","ENT Specialist Hamrun","Eye Clinic Hamrun","Foot Clinic Hamrun","Nutritionist Hamrun","Speech Therapy Hamrun","Walk-in Clinic Hamrun","Health Services Hamrun","Ear Nose Throat Hamrun"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  "@id": "https://www.nationalpharmacymalta.com/#pharmacy",
  "name": "National Pharmacy Hamrun",
  "url": "https://www.nationalpharmacymalta.com/",
  "logo": "https://static.wixstatic.com/media/b60c35_45d36ca8921247fcbe97b84ddb832188%7Emv2_d_1712_1712_s_2.jpg",
  "image": [
    "https://static.wixstatic.com/media/b60c35_45d36ca8921247fcbe97b84ddb832188%7Emv2_d_1712_1712_s_2.jpg",
    "https://static.wixstatic.com/media/b60c35_344ae72b95154c9d940feca37a2ac445%7Emv2_d_1646_1646_s_2.jpg"
  ],
  "description": "At National Pharmacy Malta we don't just sell packages of medicines, we sell packages of care. We provide personalised advice to our customers about their health needs. Our pharmacists are highly trained and knowledgeable about the medicines they dispense and tailor services and advice to every individual.",
  "telephone": "2122 5539",
  "email": "nationalpharmacyhamrun@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "17, Mary Street",
    "addressLocality": "Hamrun",
    "addressCountry": "Malta"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Malta"
  },
  "employee": [
    {
      "@type": "Person",
      "name": "Michael DeBrincat",
      "jobTitle": "Managing Pharmacist"
    },
    {
      "@type": "Person",
      "name": "Dr. Deo Debattista",
      "jobTitle": "GP Family Doctor",
      "url": "https://www.nationalpharmacymalta.com/dr-deo-debattista-gp-family-doctor-hamrun"
    },
    {
      "@type": "Person",
      "name": "Mr John Cutajar",
      "jobTitle": "ENT Specialist",
      "url": "https://www.nationalpharmacymalta.com/john-cutajar-ent-specialist"
    },
    {
      "@type": "Person",
      "name": "Mr Kenneth Muscat",
      "jobTitle": "ENT & Thyroid Specialist",
      "url": "https://www.nationalpharmacymalta.com/kenneth-muscat-ent-thyroid-specialist-hamrun-malta"
    },
    {
      "@type": "Person",
      "name": "Mr Matthew Schembri",
      "jobTitle": "Podologist / Foot Clinic",
      "url": "https://www.nationalpharmacymalta.com/matthew-schembri-foot-clinic-podologist"
    },
    {
      "@type": "Person",
      "name": "Dr Pierre Farrugia",
      "jobTitle": "Ophthalmologist / Eye Clinic",
      "url": "https://www.nationalpharmacymalta.com/dr-pierre-farrugia-eye-clinic-hamrun-malta"
    },
    {
      "@type": "Person",
      "name": "Ms Roxxane Meli",
      "jobTitle": "Nutritionist",
      "url": "https://www.nationalpharmacymalta.com/roxxane-meli-nutritionist"
    },
    {
      "@type": "Person",
      "name": "Ms Donia Stellini",
      "jobTitle": "Speech and Language Pathologist",
      "url": "https://www.nationalpharmacymalta.com/donia-stellini-speech-therapist"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services",
    "itemListElement": [
      {
        "@type": "Service",
        "name": "ENT Clinics"
      },
      {
        "@type": "Service",
        "name": "Ear Cleaning"
      },
      {
        "@type": "Service",
        "name": "Ear Nose and Throat"
      },
      {
        "@type": "Service",
        "name": "ENT Specialists"
      },
      {
        "@type": "Service",
        "name": "Hay Fever"
      },
      {
        "@type": "Service",
        "name": "Voice Clinic - Voice Specialist"
      },
      {
        "@type": "Service",
        "name": "Eye Clinic"
      },
      {
        "@type": "Service",
        "name": "Eye Tests"
      },
      {
        "@type": "Service",
        "name": "GP Clinic / Family Doctor"
      },
      {
        "@type": "Service",
        "name": "Walk-in Clinic"
      },
      {
        "@type": "Service",
        "name": "Foot Clinic / Podologist"
      },
      {
        "@type": "Service",
        "name": "Nutritionist"
      },
      {
        "@type": "Service",
        "name": "Speech Therapy"
      },
      {
        "@type": "Service",
        "name": "Stop Smoking"
      },
      {
        "@type": "Service",
        "name": "Morning After Pill"
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
