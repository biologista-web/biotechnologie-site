// benahmed-ai.js
// Assistant IA "Benahmed AI" conçu par Biologiste Omar Benahmed
// Répond directement à partir des "branches" de la plateforme (sans dépendre du proxy)

(function () {
  const STYLE_ID = "benahmed-ai-platform-styles";
  const MODAL_ID = "benahmedAiPlatformModal";

  const STOP_WORDS = new Set(
    ("a au aux avec ce ces dans de des du elle en et eux il je la le leur lui ma mais me meme mes moi mon ne nos notre nous on ou par pas pour qu que quel quelle quels quelles qui sa sans se ses son sur ta te tes toi ton tu un une vos votre vous est sont " +
      "comment pourquoi expliquer explique donne donner fais faire trouver cherche recherche veux voudrais pouvez peut quoi quest cest svp stp the what how explain tell me is are a an and or to in on " +
      "ما ماذا كيف لماذا هل هو هي من في على الى عن مع هذا هذه تلك ذلك كان تكون اشرح اشرحلي اعطني اريد اريد ان ممكن")
      .split(/\s+/)
      .filter(Boolean)
  );
  const QUERY_SYNONYMS = {
    صيغة: ["formule"],
    صيغه: ["formule"],
    معادلة: ["formule", "equation"],
    معادله: ["formule", "equation"],
    قانون: ["formule", "loi"],
    التكبير: ["grossissement"],
    تكبير: ["grossissement"],
    الكلي: ["total"],
    كلي: ["total"],
    الاجمالي: ["total"],
    المجهر: ["microscope", "microscopie"],
    مجهر: ["microscope", "microscopie"],
    ميكروسكوب: ["microscope"],
    دقة: ["resolution"],
    دقه: ["resolution"],
    الخلية: ["cellule"],
    الخليه: ["cellule"],
    الخلايا: ["cellules"],
    احصاء: ["biostatistique", "statistique"],
    احصائية: ["biostatistique", "statistique"],
    احصائيه: ["biostatistique", "statistique"],
    تمارين: ["td", "exercices"],
    امتحان: ["examen"],
    امتحانات: ["examens"],
    اختبار: ["quiz", "examen"],
    محاكاة: ["simulation"],
    محاكاه: ["simulation"],
    فرع: ["branche"],
    فروع: ["branches"],
    درس: ["cours"],
    دروس: ["cours"],
    مقرر: ["cours"],
    حرارة: ["thermodynamique"],
    حراره: ["thermodynamique"],
    ميكانيك: ["mecanique"]
  };
  const RESOURCE_CACHE = new Map();
  const DOM_TEXT_SELECTOR =
    "h1,h2,h3,h4,p,li,td,th,blockquote,figcaption,summary,caption,a[href],button,[data-title],[data-content],[data-description],[data-topic],section,article,[role='region'],iframe[src],video[title],audio[title],[class*='formula'],[class*='equation'],[class*='course-content'],[class*='module-content']";
  const GLOBAL_DATA_NAME = /(branch|branche|course|cours|quiz|exam|td|simul|biolog|thermo|mecan|micro|gluc|cell|axis|data|content|lesson|module|tp|atom|analyse|analysis)/i;

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\u0600-\u06ff\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanText(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
  }

  function sourceKind(label) {
    const text = normalizeText(label);
    if (/\bquiz\b|\bqcm\b/.test(text)) return "Quiz";
    if (/\bexamen\b|\bexamens\b|\bannale\b/.test(text)) return "Examens";
    if (/\btd\b|travaux diriges|exercices diriges/.test(text)) return "TD";
    if (/\bsimulation\b|\bsimulateur\b/.test(text)) return "Simulation";
    if (/\btp\b|travaux pratiques/.test(text)) return "TP";
    if (/\bcours\b|\bcourse\b|lecon/.test(text)) return "Cours";
    if (/\bbranche\b|\bdiscipline\b/.test(text)) return "Branche";
    return "Section";
  }

  function makeSourceLabel(label, hint) {
    const cleanLabel = cleanText(label);
    if (!cleanLabel) return cleanText(hint) || "Contenu de la plateforme";
    if (/^(cours|td|examens?|quiz|simulation|tp|branche|section)\s*[:\-—]/i.test(cleanLabel)) {
      return cleanLabel;
    }
    return `${sourceKind(`${cleanLabel} ${hint || ""}`)} ${cleanLabel}`;
  }

  function elementText(el) {
    const chunks = [];
    if (el.textContent) chunks.push(el.textContent);
    ["data-title", "data-content", "data-description", "data-topic", "aria-label", "title"].forEach((name) => {
      const value = el.getAttribute && el.getAttribute(name);
      if (value) chunks.push(value);
    });
    return cleanText(chunks.join(" "));
  }

  function getElementSource(el, baseSource) {
    const headings = [];
    const hints = [];
    let node = el;
    for (let depth = 0; node && depth < 8; depth += 1, node = node.parentElement) {
      if (node.id) hints.push(node.id);
      if (typeof node.className === "string" && node.className) hints.push(node.className);
      ["data-title", "data-course", "data-branch", "data-section", "aria-label"].forEach((name) => {
        const value = node.getAttribute && node.getAttribute(name);
        if (value) headings.push(cleanText(value));
      });

      if (node.matches && node.matches("h1,h2,h3,h4")) {
        headings.push(cleanText(node.textContent));
      } else if (
        node.matches &&
        (
          node.matches("section,article,[role='region'],[id],[data-course],[data-branch],[data-section]") ||
          /course|content|branch|module|quiz|(?:^|[-_])td(?:[-_]|$)|(?:^|[-_])tp(?:[-_]|$)/i.test(node.className || "")
        )
      ) {
        const heading = node.querySelector("h1,h2,h3,h4,[data-title]");
        if (heading) headings.push(cleanText(heading.textContent || heading.getAttribute("data-title")));
      }
    }

    const uniqueHeadings = Array.from(new Set(headings.filter(Boolean))).slice(0, 2);
    const label = uniqueHeadings.join(" — ") || baseSource || "Contenu de la plateforme";
    const baseSuffix = baseSource && !normalizeText(label).includes(normalizeText(baseSource))
      ? ` (${baseSource})`
      : "";
    const href = (el.matches && el.matches("a[href]") && el.getAttribute("href")) ||
      (el.querySelector && el.querySelector("a[href]") && el.querySelector("a[href]").getAttribute("href")) ||
      (el.matches && el.matches("iframe[src]") && el.getAttribute("src")) ||
      "";
    const id = el.id ? `#${el.id}` : "";
    return {
      source: `${makeSourceLabel(label, hints.join(" "))}${baseSuffix}`,
      href: href || id
    };
  }

  function addIndexEntry(entries, seen, text, source, href, kind, priority) {
    const clean = cleanText(text);
    if (!clean || clean.length < 18) return;
    const key = `${normalizeText(source)}|${normalizeText(clean).slice(0, 260)}`;
    if (seen.has(key)) return;
    seen.add(key);
    entries.push({
      title: clean.slice(0, 150),
      text: clean,
      source: source || "Contenu de la plateforme",
      href: href || "",
      kind: kind || "dom",
      priority: priority || 1
    });
  }

  function addChunkedEntry(entries, seen, text, source, href, kind, priority) {
    const clean = cleanText(text);
    if (clean.length <= 1100) {
      addIndexEntry(entries, seen, clean, source, href, kind, priority);
      return;
    }
    const parts = clean.match(/[^.!?؟؛]+[.!?؟؛]?/g) || [clean];
    let chunk = "";
    parts.forEach((part) => {
      const next = `${chunk} ${part}`.trim();
      if (next.length > 900 && chunk.length > 80) {
        addIndexEntry(entries, seen, chunk, source, href, kind, priority);
        chunk = part.trim();
      } else {
        chunk = next;
      }
    });
    addIndexEntry(entries, seen, chunk, source, href, kind, priority);
  }

  function extractDomEntries(root, baseSource, baseUrl, entries, seen) {
    if (!root || !root.querySelectorAll) return;
    const candidates = new Set(root.querySelectorAll(DOM_TEXT_SELECTOR));
    Array.from(root.querySelectorAll("*")).forEach((el) => {
      if (Array.from(el.attributes || []).some((attribute) => attribute.name.startsWith("data-"))) {
        candidates.add(el);
      }
    });
    Array.from(candidates).forEach((el) => {
      if (
        el.closest(`#${MODAL_ID}`) ||
        el.closest("script,style,noscript,template") ||
        el.classList.contains("bai-hero-btn")
      ) return;

      const text = elementText(el);
      if (el.matches("section,article,[role='region']") && text.length > 2600) return;
      const context = getElementSource(el, baseSource);
      let href = context.href;
      if (href && baseUrl && !href.startsWith("#")) {
        try {
          href = new URL(href, baseUrl).href;
        } catch (error) {
          href = context.href;
        }
      }
      const source = context.source;
      const kind = el.matches("h1,h2,h3,h4") ? "heading"
        : el.matches("a[href]") ? "link"
          : el.matches("button") ? "control"
            : el.matches("iframe[src]") ? "iframe"
              : "dom";
      addChunkedEntry(entries, seen, text, source, href, kind, 2);

      Array.from(el.attributes || []).forEach((attribute) => {
        if (!attribute.name.startsWith("data-") || attribute.value.length < 18) return;
        addChunkedEntry(
          entries,
          seen,
          `${attribute.name.replace(/^data-/, "")}: ${attribute.value}`,
          source,
          href,
          "data",
          2
        );
      });

      if (el.matches("iframe[src]")) {
        try {
          if (el.contentDocument && el.contentDocument.body) {
            extractDomEntries(el.contentDocument, source, el.src, entries, seen);
          }
        } catch (error) {
          addIndexEntry(entries, seen, `Document intégré non accessible depuis cette page : ${el.title || el.src}`, source, el.src, "iframe", 1);
        }
      }
    });
  }

  function extractWindowData(entries, seen) {
    const ignored = new Set([
      "window", "self", "top", "parent", "frames", "document", "location", "history",
      "navigator", "localStorage", "sessionStorage", "customElements", "performance",
      "console", "crypto", "indexedDB", "caches", "visualViewport"
    ]);
    const roots = Object.keys(window).filter((key) => GLOBAL_DATA_NAME.test(key) && !ignored.has(key));
    const visited = new WeakSet();
    let visitedCount = 0;

    function walk(value, path, depth) {
      if (visitedCount > 1600 || depth > 5 || value == null) return;
      if (typeof value === "string") {
        if (value.length >= 28) {
          addChunkedEntry(entries, seen, value, `Données JavaScript : ${path}`, "", "global", 1.5);
        }
        return;
      }
      if (typeof value !== "object" || value.nodeType || value === window) return;
      const prototype = Object.getPrototypeOf(value);
      if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) return;
      if (visited.has(value)) return;
      visited.add(value);
      visitedCount += 1;
      Object.keys(value).slice(0, 100).forEach((key) => {
        let child;
        try {
          child = value[key];
        } catch (error) {
          return;
        }
        walk(child, `${path}.${key}`, depth + 1);
      });
    }

    roots.forEach((key) => {
      let value;
      try {
        value = window[key];
      } catch (error) {
        return;
      }
      walk(value, key, 0);
    });
  }

  function sameOriginUrl(value, baseUrl) {
    try {
      const url = new URL(value, baseUrl);
      if (url.origin !== new URL(baseUrl).origin || url.hash && !url.pathname.match(/\.(html?|js)$/i)) return "";
      url.hash = "";
      return url.href;
    } catch (error) {
      return "";
    }
  }

  function collectResourceUrls() {
    const base = document.baseURI;
    const urls = new Set();
    Array.from(document.querySelectorAll("script[src],iframe[src],a[href]")).forEach((el) => {
      const value = el.getAttribute("src") || el.getAttribute("href") || "";
      const url = sameOriginUrl(value, base);
      if (!url || /benahmed-ai\.js(?:$|\?)/i.test(url)) return;
      if (/\.(?:js|html?)$/i.test(new URL(url).pathname)) urls.add(url);
    });
    return Array.from(urls).slice(0, 50);
  }

  async function loadResource(url) {
    if (RESOURCE_CACHE.has(url)) return RESOURCE_CACHE.get(url);
    const pending = fetch(url, { credentials: "same-origin" })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => ({ url, text }))
      .catch((error) => ({ url, text: "", error: error.message || String(error) }));
    RESOURCE_CACHE.set(url, pending);
    return pending;
  }

  function resourceFileName(url) {
    try {
      return decodeURIComponent(new URL(url).pathname.split("/").pop() || url);
    } catch (error) {
      return url;
    }
  }

  function extractScriptStrings(source, fileName, entries, seen) {
    const literals = [];
    const templatePattern = /`((?:\\.|[^`\\])*)`/gs;
    let match;
    while ((match = templatePattern.exec(source))) literals.push(match[1]);
    const quotedPattern = /(["'])((?:\\.|(?!\1)[^\r\n]){35,}?)\1/g;
    while ((match = quotedPattern.exec(source))) literals.push(match[2]);

    literals.forEach((literal) => {
      const decodedLiteral = literal
        .replace(/\$\{[^}]*\}/g, " ")
        .replace(/\\n/g, "\n")
        .replace(/\\r/g, "\n")
        .replace(/\\t/g, " ")
        .replace(/\\(["'`\\])/g, "$1");
      if (/<(?:section|article|div|p|table|h[1-4]|ul|ol)\b/i.test(decodedLiteral)) {
        const parsed = new DOMParser().parseFromString(decodedLiteral, "text/html");
        const before = entries.length;
        extractDomEntries(parsed, `Module JavaScript : ${fileName}`, "", entries, seen);
        if (entries.length > before) return;
      }

      let text = literal
        .replace(/\$\{[^}]*\}/g, " ")
        .replace(/\\n/g, " ")
        .replace(/\\r/g, " ")
        .replace(/\\t/g, " ")
        .replace(/\\(["'`\\])/g, "$1")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;|&#160;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'");
      text = cleanText(text);
      if (
        text.length < 35 ||
        !/[a-z\u00c0-\u024f\u0600-\u06ff]{3}/i.test(text) ||
        /\b(function|return|const|document|addEventListener|className)\b/i.test(text) ||
        /^(?:[.#]?[a-z_-]+[\s.#:[\]{}()-]*\s*[{:]|--[a-z-]+\s*:)/i.test(text)
      ) return;
      addChunkedEntry(entries, seen, text, `Module JavaScript : ${fileName}`, "", "script", 1);
    });
  }

  function referencedHtmlUrls(source, baseUrl) {
    const found = new Set();
    const pattern = /[^"'`<>\s]{1,180}\.html?(?:#[\w-]+)?/gi;
    let match;
    while ((match = pattern.exec(source))) {
      const candidate = match[0].replace(/[),;]+$/, "");
      const url = sameOriginUrl(candidate, baseUrl);
      if (url) found.add(url);
    }
    return Array.from(found);
  }

  function indexResource(resource, entries, seen) {
    const fileName = resourceFileName(resource.url);
    if (!resource.text) return;
    if (/\.html?$/i.test(new URL(resource.url).pathname)) {
      const parsed = new DOMParser().parseFromString(resource.text, "text/html");
      const title = cleanText(parsed.querySelector("title")?.textContent) || fileName;
      extractDomEntries(parsed, `${title} — ${fileName}`, resource.url, entries, seen);
    } else {
      extractScriptStrings(resource.text, fileName, entries, seen);
    }
  }

  async function indexPlatformContent() {
    const entries = [];
    const seen = new Set();
    extractDomEntries(document, "", document.baseURI, entries, seen);
    extractWindowData(entries, seen);

    const initialUrls = collectResourceUrls();
    const firstPass = await Promise.all(initialUrls.map(loadResource));
    const discoveredHtml = new Set();
    firstPass.forEach((resource) => {
      indexResource(resource, entries, seen);
      if (/\.js$/i.test(new URL(resource.url).pathname) && resource.text) {
        referencedHtmlUrls(resource.text, resource.url).forEach((url) => discoveredHtml.add(url));
      }
    });

    const extraUrls = Array.from(discoveredHtml)
      .filter((url) => !initialUrls.includes(url))
      .slice(0, 30);
    const secondPass = await Promise.all(extraUrls.map(loadResource));
    secondPass.forEach((resource) => {
      indexResource(resource, entries, seen);
    });
    return entries;
  }

  function queryTerms(query) {
    const normalized = normalizeText(query);
    const terms = normalized.split(" ").filter((word) =>
      word.length >= 2 && !STOP_WORDS.has(word)
    );
    const translated = terms.map((word) => {
      const root = word.replace(/^(?:وال|بال|كال|فال|لل|ال)/, "");
      const synonyms = QUERY_SYNONYMS[word] || QUERY_SYNONYMS[root];
      return synonyms ? synonyms[0] : root;
    });
    if (/التكبير الكلي|التكبير الاجمالي/.test(normalized)) translated.push("grossissement", "total");
    return Array.from(new Set(translated.filter(Boolean)));
  }

  function inferIntent(query) {
    const text = normalizeText(query);
    if (/definition|definir|qu est|designe|تعريف|ما هو|ماهي/.test(text)) return "Définition";
    if (/formule|calcul|methode|equation|regle|صيغه|صيغة|قانون|معادله|معادلة|احسب/.test(text)) return "Formule ou méthode";
    if (/compar|difference|versus|vs|قارن|الفرق/.test(text)) return "Comparaison";
    if (/ou trouver|cherche|recherche|cours|td|quiz|examen|annale|simulation|وين|اين/.test(text)) return "Recherche de contenu";
    return "Explication";
  }

  function scoreEntry(entry, terms, normalizedQuery, intent) {
    const body = normalizeText(entry.text);
    const title = normalizeText(entry.title);
    const source = normalizeText(entry.source);
    let score = 0;
    let hits = 0;
    terms.forEach((term) => {
      const inTitle = title.includes(term);
      const inSource = source.includes(term);
      const inBody = body.includes(term);
      if (inTitle) score += 5;
      if (inSource) score += 4;
      if (inBody) score += 1.5;
      if (inTitle || inSource || inBody) hits += 1;
    });
    if (
      intent === "Formule ou méthode" &&
      /[=≈]/.test(entry.text) &&
      /[×·*/]/.test(entry.text)
    ) {
      score += 18;
      if (
        terms.some((term) => /grossissement|resolution|diametre/.test(term)) &&
        /gtotal|grossissement|resolution|diametre/.test(body)
      ) hits += 1;
    }
    if (normalizedQuery.length > 3 && (title.includes(normalizedQuery) || body.includes(normalizedQuery))) {
      score += 7;
    }
    score += entry.priority || 0;
    return { ...entry, score, coverage: terms.length ? hits / terms.length : 0 };
  }

  function rankSentences(entry, terms, intent) {
    const sentences = entry.text
      .split(/(?<=[.!?؟؛])\s+|\s*[•|]\s+|\s{2,}/)
      .map(cleanText)
      .filter((sentence) => sentence.length >= 24);
    const candidates = sentences.length ? sentences : [entry.text];
    return candidates
      .map((sentence) => {
        const normalized = normalizeText(sentence);
        let score = terms.reduce((total, term) => total + (normalized.includes(term) ? 2 : 0), 0);
        if (intent === "Formule ou méthode" && /[=≈×÷±µ%]|formule|calcul|etape|etapes|methode/.test(sentence)) score += 2;
        if (intent === "Comparaison" && /contrairement|alors que|tandis|difference|commun|compare|vs| versus/i.test(sentence)) score += 2;
        if (intent === "Définition" && /\best\b|\bdesigne\b|\bcorrespond\b|يعرف|هو عبارة/.test(normalized)) score += 2;
        return { sentence, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((item) => item.sentence);
  }

  function shortExcerpt(text) {
    const clean = cleanText(text);
    return clean.length > 420 ? `${clean.slice(0, 417).trim()}…` : clean;
  }

  function answerText(text) {
    const clean = cleanText(text);
    if (
      !clean ||
      /\b(?:sources?|lien)\b|information non trouvée|https?:\/\/|http\s*404|(?:^|\s)[^\s]+\.(?:html?|js|pdf)\b/i.test(clean) ||
      /^(?:cours|td|tp|quiz|examens?|section|branche)\b/i.test(clean)
    ) return "";
    return shortExcerpt(clean);
  }

  function noInformationReply(prompt) {
    return /[\u0600-\u06ff]/.test(prompt)
      ? "لا توجد معلومة دقيقة حول هذا الموضوع في المحتوى المتاح على الموقع."
      : "Je ne trouve pas d’information précise à ce sujet dans le contenu disponible du site.";
  }

  function userFacingReply(reply, prompt) {
    if (/information non trouvée|sources proches|المعلومة غير موجودة/i.test(reply.heading || "")) {
      return noInformationReply(prompt);
    }
    const text = String(reply.text || "")
      .replace(/^Réponse directe\s*:\s*/i, "")
      .replace(/^الجواب المباشر من المصدر[:：]\s*/i, "");
    return answerText(text) || noInformationReply(prompt);
  }

  async function buildSiteReply(prompt) {
    const entries = await indexPlatformContent();
    const terms = queryTerms(prompt);
    const normalizedQuery = normalizeText(prompt);
    const intent = inferIntent(prompt);
    const matches = entries
      .map((entry) => scoreEntry(entry, terms, normalizedQuery, intent))
      .filter((entry) => entry.score > 0 && !["heading", "link", "control", "iframe"].includes(entry.kind))
      .sort((a, b) => b.score - a.score || b.coverage - a.coverage);
    const exactMatch = matches.find((entry) =>
      entry.coverage >= (terms.length > 2 ? 0.34 : 0.5) &&
      entry.score >= 3.5 &&
      answerText(rankSentences(entry, terms, intent)[0] || entry.text)
    );
    if (!exactMatch || !terms.length) return { text: noInformationReply(prompt) };
    const excerpt = answerText(rankSentences(exactMatch, terms, intent)[0] || exactMatch.text);
    return { text: excerpt || noInformationReply(prompt) };
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .bai-hero-btn {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 13px 22px;
        border-radius: 14px;
        border: 1px solid rgba(56, 189, 248, 0.55);
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.28), rgba(56, 189, 248, 0.28));
        color: #ffffff;
        font-family: inherit;
        font-size: 0.95rem;
        font-weight: 800;
        cursor: pointer;
        text-decoration: none;
        backdrop-filter: blur(12px);
        box-shadow: 0 10px 28px rgba(16, 185, 129, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        vertical-align: middle;
      }
      .bai-hero-btn:hover {
        transform: translateY(-2px) scale(1.01);
        border-color: rgba(110, 231, 183, 0.95);
        box-shadow: 0 14px 34px rgba(56, 189, 248, 0.34);
      }
      .bai-pulse-ring {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #34d399;
        box-shadow: 0 0 12px #34d399;
        animation: baiRingPulse 1.7s infinite;
      }
      @keyframes baiRingPulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.4); opacity: 0.6; }
      }

      .bai-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(2, 6, 23, 0.82);
        backdrop-filter: blur(14px);
      }
      .bai-backdrop.open {
        display: flex;
      }
      .bai-window {
        width: 100%;
        max-width: 1080px;
        height: min(90vh, 840px);
        display: flex;
        flex-direction: column;
        border-radius: 24px;
        overflow: hidden;
        background: linear-gradient(155deg, #071020 0%, #0d1930 52%, #071324 100%);
        border: 1px solid rgba(148, 163, 184, 0.24);
        box-shadow: 0 30px 90px rgba(0, 0, 0, 0.72);
        color: #f8fafc;
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      }
      .bai-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 22px;
        background: linear-gradient(90deg, rgba(16, 185, 129, 0.16), rgba(56, 189, 248, 0.16));
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }
      .bai-identity {
        display: flex;
        align-items: center;
        gap: 13px;
      }
      .bai-logo {
        width: 44px;
        height: 44px;
        border-radius: 15px;
        display: grid;
        place-items: center;
        font-weight: 900;
        font-size: 1.02rem;
        color: #032018;
        background: linear-gradient(135deg, #34d399, #38bdf8);
        box-shadow: 0 8px 24px rgba(52, 211, 153, 0.35);
      }
      .bai-name {
        font-size: 1.08rem;
        font-weight: 800;
        color: #ffffff;
      }
      .bai-creator {
        font-size: 0.78rem;
        color: #94a3b8;
      }
      .bai-top-controls {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .bai-status {
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 0.74rem;
        font-weight: 700;
        color: #6ee7b7;
        background: rgba(16, 185, 129, 0.15);
        border: 1px solid rgba(16, 185, 129, 0.38);
      }
      .bai-btn-close {
        width: 36px;
        height: 36px;
        border-radius: 11px;
        border: 1px solid rgba(148, 163, 184, 0.25);
        background: rgba(15, 23, 42, 0.8);
        color: #f1f5f9;
        font-size: 1.05rem;
        cursor: pointer;
      }
      .bai-btn-close:hover {
        background: rgba(239, 68, 68, 0.25);
        border-color: rgba(239, 68, 68, 0.55);
      }

      .bai-main {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: 280px 1fr;
      }
      @media (max-width: 840px) {
        .bai-main {
          grid-template-columns: 1fr;
        }
        .bai-aside {
          display: none;
        }
      }
      .bai-aside {
        padding: 16px;
        border-right: 1px solid rgba(148, 163, 184, 0.15);
        background: rgba(4, 10, 20, 0.52);
        display: flex;
        flex-direction: column;
        gap: 14px;
        overflow-y: auto;
      }
      .bai-section-label {
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-weight: 800;
        color: #94a3b8;
      }
      .bai-topic-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .bai-topic-btn {
        text-align: left;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(30, 41, 59, 0.55);
        color: #e2e8f0;
        font-size: 0.8rem;
        line-height: 1.35;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease;
      }
      .bai-topic-btn:hover {
        border-color: rgba(56, 189, 248, 0.6);
        background: rgba(30, 41, 59, 0.92);
      }
      .bai-sim-box {
        margin-top: auto;
        padding: 12px;
        border-radius: 14px;
        background: rgba(56, 189, 248, 0.08);
        border: 1px solid rgba(56, 189, 248, 0.25);
        font-size: 0.78rem;
        line-height: 1.45;
        color: #cbd5e1;
      }

      .bai-conversation {
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      .bai-stream {
        flex: 1;
        overflow-y: auto;
        padding: 20px 22px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .bai-row {
        display: flex;
        gap: 12px;
        max-width: 88%;
      }
      .bai-row.user {
        align-self: flex-end;
        flex-direction: row-reverse;
      }
      .bai-bubble {
        padding: 13px 16px;
        border-radius: 17px;
        background: rgba(30, 41, 59, 0.86);
        border: 1px solid rgba(148, 163, 184, 0.18);
        color: #f8fafc;
        font-size: 0.89rem;
        line-height: 1.6;
      }
      .bai-row.user .bai-bubble {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(56, 189, 248, 0.3));
        border-color: rgba(52, 211, 153, 0.48);
      }
      .bai-sender {
        font-size: 0.72rem;
        font-weight: 700;
        color: #94a3b8;
        margin-bottom: 5px;
      }
      .bai-card-points {
        margin-top: 10px;
        padding: 10px 13px;
        border-radius: 12px;
        background: rgba(2, 6, 23, 0.58);
        border-left: 3px solid #38bdf8;
        font-size: 0.82rem;
        color: #cbd5e1;
      }
      .bai-card-points ul {
        margin: 6px 0 0 18px;
      }
      .bai-card-points li {
        margin-bottom: 4px;
      }
      .bai-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }
      .bai-tag {
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 600;
        background: rgba(56, 189, 248, 0.15);
        border: 1px solid rgba(56, 189, 248, 0.35);
        color: #bae6fd;
      }

      .bai-footer {
        padding: 14px 20px 18px;
        border-top: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(4, 10, 20, 0.78);
      }
      .bai-staged {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 10px;
      }
      .bai-staged-item {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 11px;
        border-radius: 10px;
        background: rgba(30, 41, 59, 0.92);
        border: 1px solid rgba(52, 211, 153, 0.42);
        font-size: 0.78rem;
        color: #f1f5f9;
      }
      .bai-staged-item button {
        border: none;
        background: transparent;
        color: #fca5a5;
        font-weight: 800;
        cursor: pointer;
      }
      .bai-bar {
        display: flex;
        align-items: flex-end;
        gap: 10px;
      }
      .bai-icon-btn {
        width: 42px;
        height: 42px;
        flex-shrink: 0;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.25);
        background: rgba(30, 41, 59, 0.85);
        color: #f1f5f9;
        font-size: 1rem;
        cursor: pointer;
      }
      .bai-icon-btn:hover {
        border-color: #34d399;
      }
      .bai-input {
        flex: 1;
        min-height: 44px;
        max-height: 130px;
        resize: vertical;
        border-radius: 13px;
        border: 1px solid rgba(148, 163, 184, 0.26);
        background: rgba(15, 23, 42, 0.96);
        color: #ffffff;
        padding: 11px 14px;
        font-family: inherit;
        font-size: 0.88rem;
        outline: none;
      }
      .bai-input:focus {
        border-color: #38bdf8;
      }
      .bai-send {
        height: 44px;
        padding: 0 18px;
        border-radius: 13px;
        border: none;
        background: linear-gradient(135deg, #10b981, #38bdf8);
        color: #03151e;
        font-weight: 800;
        font-size: 0.86rem;
        cursor: pointer;
        flex-shrink: 0;
      }
      .bai-hint {
        margin-top: 8px;
        font-size: 0.74rem;
        color: #94a3b8;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
      }

      @media (max-width: 768px) {
        .bai-backdrop {
          padding: 2px;
        }
        .bai-window {
          width: 100%;
          max-width: 100%;
          height: 96vh;
          height: 96dvh;
          max-height: 96dvh;
          min-height: 0;
          border-radius: 14px;
        }
        .bai-topbar {
          flex: 0 0 auto;
          gap: 6px;
          padding: 9px 10px;
        }
        .bai-identity {
          min-width: 0;
          gap: 8px;
        }
        .bai-logo {
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          border-radius: 11px;
        }
        .bai-name {
          font-size: 0.92rem;
          overflow-wrap: anywhere;
        }
        .bai-creator {
          font-size: 0.68rem;
        }
        .bai-status {
          padding: 4px 7px;
          font-size: 0.65rem;
          white-space: nowrap;
        }
        .bai-btn-close {
          flex: 0 0 34px;
          width: 34px;
          height: 34px;
        }
        .bai-main {
          display: flex;
          flex: 1 1 auto;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
        }
        .bai-aside {
          display: flex;
          flex: 0 0 auto;
          flex-direction: row;
          align-items: center;
          gap: 8px;
          width: 100%;
          max-width: 100%;
          max-height: 70px;
          min-width: 0;
          padding: 7px 9px;
          overflow-x: auto;
          overflow-y: hidden;
          border-right: 0;
          border-bottom: 1px solid rgba(148, 163, 184, 0.15);
          -webkit-overflow-scrolling: touch;
        }
        .bai-section-label {
          flex: 0 0 auto;
          white-space: nowrap;
          font-size: 0.62rem;
        }
        .bai-topic-list {
          display: flex;
          flex: 0 0 auto;
          flex-direction: row;
          width: max-content;
          gap: 6px;
        }
        .bai-topic-btn {
          flex: 0 0 auto;
          max-width: 170px;
          padding: 7px 9px;
          white-space: nowrap;
          font-size: 0.72rem;
        }
        .bai-sim-box {
          display: none;
        }
        .bai-conversation {
          flex: 1 1 auto;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
        }
        .bai-stream {
          min-width: 0;
          padding: 10px;
          gap: 10px;
        }
        .bai-row {
          max-width: 100%;
          min-width: 0;
          gap: 7px;
        }
        .bai-bubble {
          max-width: 100%;
          min-width: 0;
          padding: 10px 12px;
          overflow-wrap: anywhere;
        }
        .bai-footer {
          flex: 0 0 auto;
          padding: 9px 10px calc(9px + env(safe-area-inset-bottom));
        }
        .bai-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 7px;
        }
        .bai-input {
          order: 0;
          flex: 0 0 100%;
          width: 100%;
          min-width: 0;
          min-height: 42px;
          max-height: 96px;
          padding: 9px 11px;
          resize: vertical;
        }
        .bai-icon-btn {
          order: 1;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
        }
        .bai-send {
          order: 2;
          height: 38px;
          margin-left: auto;
          padding: 0 16px;
        }
        .bai-hint {
          font-size: 0.67rem;
        }
      }

      @media (max-width: 420px) {
        .bai-status,
        .bai-creator {
          display: none;
        }
        .bai-topbar {
          padding: 7px 8px;
        }
        .bai-name {
          font-size: 0.84rem;
        }
        .bai-aside {
          max-height: 62px;
          padding: 5px 7px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function createModal() {
    if (document.getElementById(MODAL_ID)) return;
    const backdrop = document.createElement("div");
    backdrop.id = MODAL_ID;
    backdrop.className = "bai-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "baiModalTitle");

    backdrop.innerHTML = `
      <div class="bai-window" onclick="event.stopPropagation()">
        <div class="bai-topbar">
          <div class="bai-identity">
            <div class="bai-logo">BA</div>
            <div>
              <div class="bai-name" id="baiModalTitle">Benahmed AI — Assistant de la plateforme</div>
              <div class="bai-creator">Conçu par Biologiste Omar Benahmed • Réponses basées sur le contenu du site</div>
            </div>
          </div>
          <div class="bai-top-controls">
            <span class="bai-status" id="baiStatusBadge">Benahmed AI • En ligne</span>
            <button type="button" class="bai-btn-close" id="baiCloseBtn" aria-label="Fermer">✕</button>
          </div>
        </div>

        <div class="bai-main">
          <aside class="bai-aside">
            <div class="bai-section-label">Contenus de la plateforme</div>
            <div class="bai-topic-list">
              <button type="button" class="bai-topic-btn" data-prompt="Quelles sont toutes les branches disponibles sur la plateforme ?">
                🌿 Toutes les branches
              </button>
              <button type="button" class="bai-topic-btn" data-prompt="Quels cours et TD de biologie cellulaire sont disponibles ?">
                🧬 Cours & TD
              </button>
              <button type="button" class="bai-topic-btn" data-prompt="Quels examens, annales et quiz sont disponibles ?">
                📝 Examens & quiz
              </button>
              <button type="button" class="bai-topic-btn" data-prompt="Quelles simulations sont disponibles sur le site ?">
                ⚙️ Simulations
              </button>
            </div>

            <div class="bai-sim-box">
              <strong>Recherche dans le contenu du site :</strong><br>
              Posez une question sur les cours, exercices, examens, quiz ou simulations.
            </div>
          </aside>

          <div class="bai-conversation">
            <div class="bai-stream" id="baiStream"></div>

            <div class="bai-footer">
              <div class="bai-staged" id="baiStaged"></div>
              <input type="file" id="baiImgInput" accept="image/*" multiple hidden>
              <input type="file" id="baiFileInput" accept=".pdf,.doc,.docx,.txt,.csv,.xlsx,.ppt,.pptx" multiple hidden>

              <div class="bai-bar">
                <button type="button" class="bai-icon-btn" id="baiImgBtn" title="Joindre une image">📷</button>
                <button type="button" class="bai-icon-btn" id="baiFileBtn" title="Joindre un fichier">📎</button>
                <button type="button" class="bai-icon-btn" id="baiMicBtn" title="Question rapide">🎙️</button>
                <textarea
                  id="baiInput"
                  class="bai-input"
                  rows="1"
                  placeholder="Posez une question sur les cours, TD, examens, quiz, simulations ou branches..."
                ></textarea>
                <button type="button" class="bai-send" id="baiSendBtn">Envoyer ➤</button>
              </div>

              <div class="bai-hint">
                <span>Assistant : <strong>Benahmed AI</strong> (par Biologiste Omar Benahmed)</span>
                <span>Entrée pour envoyer • Maj + Entrée pour nouvelle ligne</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    let staged = [];

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function renderStaged() {
      const box = document.getElementById("baiStaged");
      box.innerHTML = "";
      staged.forEach((item, idx) => {
        const el = document.createElement("span");
        el.className = "bai-staged-item";
        el.innerHTML = `${item.kind === "image" ? "🖼️" : "📄"} ${escapeHtml(item.name)} <button type="button" aria-label="Supprimer">×</button>`;
        el.querySelector("button").addEventListener("click", () => {
          staged.splice(idx, 1);
          renderStaged();
        });
        box.appendChild(el);
      });
    }

    function addMessage(role, text, extra = {}) {
      const stream = document.getElementById("baiStream");
      const row = document.createElement("div");
      row.className = `bai-row ${role}`;

      const badge = document.createElement("div");
      badge.className = "bai-logo";
      badge.style.width = "34px";
      badge.style.height = "34px";
      badge.style.borderRadius = "11px";
      badge.style.fontSize = "0.78rem";
      badge.style.flexShrink = "0";
      badge.textContent = role === "user" ? "ÉT" : "BA";

      const wrap = document.createElement("div");
      const sender = document.createElement("div");
      sender.className = "bai-sender";
      sender.textContent = role === "user" ? "Étudiant" : "Benahmed AI";

      const bubble = document.createElement("div");
      bubble.className = "bai-bubble";
      bubble.innerHTML = `<div>${escapeHtml(text).replace(/\n/g, "<br>")}</div>`;

      if (extra.attachments && extra.attachments.length > 0) {
        const tags = document.createElement("div");
        tags.className = "bai-tags";
        extra.attachments.forEach((att) => {
          const tag = document.createElement("span");
          tag.className = "bai-tag";
          tag.textContent = `${att.kind === "image" ? "🖼️ Image :" : "📎 Fichier :"} ${att.name}`;
          tags.appendChild(tag);
        });
        bubble.appendChild(tags);
      }

      if (extra.points && extra.points.length > 0) {
        const card = document.createElement("div");
        card.className = "bai-card-points";
        const lis = extra.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
        card.innerHTML = `<strong>${escapeHtml(extra.heading || "Détails des branches")}</strong><ul>${lis}</ul>`;
        bubble.appendChild(card);
      }

      wrap.appendChild(sender);
      wrap.appendChild(bubble);
      row.appendChild(badge);
      row.appendChild(wrap);
      stream.appendChild(row);
      if (role === "ai" && typeof window.typesetMathContent === "function") {
        window.typesetMathContent(row);
      }
      stream.scrollTop = stream.scrollHeight;
      return row;
    }

    async function handleSend() {
      const input = document.getElementById("baiInput");
      const text = input.value.trim();
      if (!text && staged.length === 0) return;

      const attachedNow = [...staged];
      const shownText = text || "Recherche dans les contenus de la plateforme.";
      addMessage("user", shownText, { attachments: attachedNow });

      input.value = "";
      input.style.height = "44px";
      staged = [];
      renderStaged();

      const pendingMessage = addMessage(
        "ai",
        "Je consulte le contenu disponible…"
      );
      try {
        const reply = await buildSiteReply(text);
        pendingMessage.remove();
        addMessage("ai", userFacingReply(reply, text));
      } catch (error) {
        pendingMessage.remove();
        addMessage("ai", noInformationReply(text));
      }
    }

    addMessage(
      "ai",
      "Bonjour ! Je suis Benahmed AI, conçu par Biologiste Omar Benahmed. Posez une question sur les contenus du site."
    );

    backdrop.addEventListener("click", () => backdrop.classList.remove("open"));
    document.getElementById("baiCloseBtn").addEventListener("click", () => backdrop.classList.remove("open"));
    document.getElementById("baiSendBtn").addEventListener("click", handleSend);

    const inputEl = document.getElementById("baiInput");
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });
    inputEl.addEventListener("input", () => {
      inputEl.style.height = "44px";
      inputEl.style.height = Math.min(inputEl.scrollHeight, 130) + "px";
    });

    document.querySelectorAll(".bai-topic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        inputEl.value = btn.getAttribute("data-prompt") || "";
        handleSend();
      });
    });

    const imgInput = document.getElementById("baiImgInput");
    const fileInput = document.getElementById("baiFileInput");

    document.getElementById("baiImgBtn").addEventListener("click", () => imgInput.click());
    document.getElementById("baiFileBtn").addEventListener("click", () => fileInput.click());

    imgInput.addEventListener("change", () => {
      Array.from(imgInput.files || []).forEach((file) => {
        staged.push({ name: file.name, kind: "image" });
      });
      imgInput.value = "";
      renderStaged();
    });

    fileInput.addEventListener("change", () => {
      Array.from(fileInput.files || []).forEach((file) => {
        staged.push({ name: file.name, kind: "file" });
      });
      fileInput.value = "";
      renderStaged();
    });

    document.getElementById("baiMicBtn").addEventListener("click", () => {
      inputEl.value = "Quels contenus sont disponibles sur la plateforme ?";
      inputEl.focus();
    });
  }

  function createAiButton() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bai-hero-btn";
    btn.innerHTML = `<span class="bai-pulse-ring"></span><span>Benahmed AI</span>`;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      createModal();
      const modal = document.getElementById(MODAL_ID);
      if (modal) modal.classList.add("open");
    });
    return btn;
  }

  function placeNextToDecouvrirLesTp() {
    const elements = Array.from(document.querySelectorAll("a, button"));
    elements.forEach((el) => {
      if (el.dataset.baiPlaced === "true") return;
      const text = (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (text.includes("découvrir les tp")) {
        el.dataset.baiPlaced = "true";
        const aiBtn = createAiButton();
        el.insertAdjacentElement("afterend", aiBtn);

        const visualisationsBtn = document.createElement("a");
        visualisationsBtn.className = "bai-hero-btn bai-visualisations-btn";
        visualisationsBtn.href = "visualisations-branches.html";
        visualisationsBtn.setAttribute("aria-label", "Ouvrir les visualisations scientifiques de toutes les branches");
        visualisationsBtn.innerHTML = `<span aria-hidden="true">✦</span><span>Visualisations</span>`;
        aiBtn.insertAdjacentElement("afterend", visualisationsBtn);
      }
    });
  }

  function init() {
    injectStyles();
    createModal();
    placeNextToDecouvrirLesTp();

    const observer = new MutationObserver(() => {
      placeNextToDecouvrirLesTp();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.openBenahmedAi = function () {
    init();
    const modal = document.getElementById(MODAL_ID);
    if (modal) modal.classList.add("open");
  };
})();