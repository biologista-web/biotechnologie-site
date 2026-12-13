(function () {
  "use strict";

  const SUPERSCRIPTS = {
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
    "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
    "⁺": "+", "⁻": "-", "⁼": "=", "⁽": "(", "⁾": ")"
  };
  const SUBSCRIPTS = {
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
    "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "ₐ": "a", "ₑ": "e", "ₕ": "h", "ᵢ": "i", "ⱼ": "j",
    "ₖ": "k", "ₗ": "l", "ₘ": "m", "ₙ": "n", "ₒ": "o",
    "ₚ": "p", "ᵣ": "r", "ₛ": "s", "ₜ": "t", "ᵤ": "u",
    "ᵥ": "v", "ₓ": "x"
  };
  const GREEK = {
    "α": "\\alpha{}", "β": "\\beta{}", "γ": "\\gamma{}",
    "δ": "\\delta{}", "ε": "\\varepsilon{}", "θ": "\\theta{}",
    "λ": "\\lambda{}", "μ": "\\mu{}", "ν": "\\nu{}",
    "ξ": "\\xi{}", "π": "\\pi{}", "ρ": "\\rho{}",
    "σ": "\\sigma{}", "τ": "\\tau{}", "φ": "\\varphi{}",
    "χ": "\\chi{}", "ψ": "\\psi{}", "ω": "\\omega{}", "µ": "\\mu{}",
    "Α": "\\mathrm{A}", "Β": "\\mathrm{B}", "Γ": "\\Gamma{}",
    "Δ": "\\Delta{}", "Θ": "\\Theta{}", "Λ": "\\Lambda{}",
    "Ξ": "\\Xi{}", "Π": "\\Pi{}", "Σ": "\\Sigma{}",
    "Φ": "\\Phi{}", "Ψ": "\\Psi{}", "Ω": "\\Omega{}",
    "ϕ": "\\phi{}", "ϑ": "\\vartheta{}"
  };
  const GREEK_PATTERN = new RegExp(`[${Object.keys(GREEK).join("")}]`, "g");
  const FRACTION_ATOM = String.raw`(?:\\[A-Za-z]+(?:\{\}|\{(?:[^{}]|\{[^{}]*\})*\})*(?:_\{[^{}]*\}|\^\{[^{}]*\})*[A-Za-z0-9]*(?:\([^()]*\))?|[A-Za-z0-9]+(?:[.,][0-9]+)?(?:_\{[^{}]*\}|\^\{[^{}]*\})*(?:\\[A-Za-z]+\{\})*|\b[A-Za-z]+\([^()]*\)|\([^()]*\)|\|[^|]+\|)`;
  const DISPLAY_MATH_SELECTOR = ".formula-box, .bio-formula-highlight, .formula-card, .math-line, .om-tp-formula, .step-formula, .formula-hint";
  const MARKED_FORMULA_SELECTOR = ".bio-formula-highlight, .math-line, .om-tp-formula, .step-formula, .formula-hint";
  const MATH_WORDS = new Set(["const", "constant", "monoatomique", "diatomique"]);

  function isMathLike(text) {
    return /[=<>≤≥≈≠→⇒∑√πΔΣαβγδεθλμνξρστφχψωΩµ∞∈∝⟨⟩²³⁻₀₁₂₃₄₅₆₇₈₉ᵢⱼ^_+−]/.test(text) ||
      /[A-Za-z0-9)]\s*\/\s*[A-Za-z0-9(]/.test(text);
  }

  function toTex(text) {
    let result = String(text || "")
      .replace(/([A-Za-z])̄/g, "\\bar{$1}")
      .replace(/([A-Za-z])̂/g, "\\hat{$1}")
      .replace(/([A-Za-zΑ-ωΩ])̇/g, "\\dot{$1}")
      .replace(/([A-Za-z])⃗/g, "\\vec{$1}")
      .replace(/\|\|([^|]+)\|\|/g, "\\lVert $1 \\rVert")
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾]+/g, (group) =>
        `^{${Array.from(group, (char) => SUPERSCRIPTS[char] || char).join("")}}`)
      .replace(/[₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ]+/g, (group) =>
        `_{${Array.from(group, (char) => SUBSCRIPTS[char] || char).join("")}}`)
      .replace(GREEK_PATTERN, (char) => GREEK[char])
      .replace(/∞|à l['’]infini|infini/gi, "\\infty{}")
      .replace(/ℕ/g, "\\mathbb{N}")
      .replace(/ℤ/g, "\\mathbb{Z}")
      .replace(/ℚ/g, "\\mathbb{Q}")
      .replace(/ℝ/g, "\\mathbb{R}")
      .replace(/ℂ/g, "\\mathbb{C}")
      .replace(/∅/g, "\\varnothing ")
      .replace(/∪/g, "\\cup ")
      .replace(/∩/g, "\\cap ")
      .replace(/∂/g, "\\partial ")
      .replace(/∇/g, "\\nabla ")
      .replace(/∫/g, "\\int ")
      .replace(/∏/g, "\\prod ")
      .replace(/⟨/g, "\\langle ")
      .replace(/⟩/g, "\\rangle ")
      .replace(/±/g, "\\pm ")
      .replace(/∓/g, "\\mp ")
      .replace(/>=/g, "\\geq ")
      .replace(/<=/g, "\\leq ")
      .replace(/!=/g, "\\neq ")
      .replace(/->/g, "\\to ")
      .replace(/=>/g, "\\Rightarrow ")
      .replace(/[×]/g, "\\times ")
      .replace(/[·⋅•]/g, "\\cdot ")
      .replace(/[−–]/g, "-")
      .replace(/&/g, "\\&")
      .replace(/≤/g, "\\leq ")
      .replace(/≥/g, "\\geq ")
      .replace(/≠/g, "\\neq ")
      .replace(/≈/g, "\\approx ")
      .replace(/∝/g, "\\propto ")
      .replace(/∈/g, "\\in ")
      .replace(/∉/g, "\\notin ")
      .replace(/∑/g, "\\sum ")
      .replace(/√\(((?:[^()]|\([^()]*\))*)\)/g, "\\sqrt{$1}")
      .replace(/√([A-Za-z0-9]+)/g, "\\sqrt{$1}")
      .replace(/°/g, "^{\\circ}")
      .replace(/\b(arcsin|arccos|arctan|sinh|cosh|tanh|sin|cos|tan|cot|sec|csc|ln|log|lim|max|min|det|arg|exp)\b/g, (word) => `\\${word} `)
      .replace(/\bconst\b/gi, "\\mathrm{const}")
      .replace(/\^([0-9]+)([+-])/g, "^{$1$2}")
      .replace(/\b([A-Za-z])_([A-Za-z0-9]+)\b/g, "$1_{$2}")
      .replace(/\b([A-Za-z])\^([A-Za-z0-9]+)\b/g, "$1^{$2}");

    const fraction = new RegExp(`(${FRACTION_ATOM})\\s*\\/\\s*(${FRACTION_ATOM})`);
    let previous;
    do {
      previous = result;
      result = result.replace(fraction, "\\frac{$1}{$2}");
    } while (result !== previous && /\s*\/\s*/.test(result));

    return result;
  }

  function trimEquationToMath(text) {
    const relation = text.search(/(?:=|≤|≥|≈|≠|→|⇒|∈|∝)/);
    if (relation < 0) return text;
    const relationLength = text.slice(relation).match(/^(?:=|≤|≥|≈|≠|→|⇒|∈|∝)/)[0].length;
    const left = text.slice(0, relation + relationLength);
    const right = text.slice(relation + relationLength);
    const words = /[A-Za-zÀ-ÿ]{4,}/g;
    let word;
    while ((word = words.exec(right))) {
      if (MATH_WORDS.has(word[0].toLowerCase())) continue;
      const mathRight = right.slice(0, word.index).replace(/\s*[·×+\-]\s*$/, "").trimEnd();
      return `${left}${mathRight}`;
    }
    return text;
  }

  function toPlainText(html) {
    const holder = document.createElement("span");
    holder.innerHTML = html;
    return holder.textContent || "";
  }

  function convertCode(element) {
    if (element.dataset.mathjaxNormalized === "true") return;
    element.dataset.mathjaxNormalized = "true";
    if (element.closest("pre, svg") || element.textContent.length > 240) return;

    const source = element.innerHTML
      .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, "^$1")
      .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, "_$1");
    const text = toPlainText(source).trim();
    if (
      !text ||
      text.includes("$") ||
      /(?:^|\/)[^/]+\.(?:mp4|html?|js|pdf|png|jpe?g|svg)\b/i.test(text) ||
      !isMathLike(text) ||
      /(?:=>|==|[{};])/.test(text)
    ) return;
    const delimiters = element.closest(DISPLAY_MATH_SELECTOR) ? "$$" : "$";
    element.textContent = `${delimiters}${toTex(text)}${delimiters}`;
  }

  function convertChemFormula(element) {
    if (element.dataset.mathjaxNormalized === "true") return;
    element.dataset.mathjaxNormalized = "true";
    if (element.closest("svg")) return;

    const isotope = element.innerHTML.match(/^<sup\b[^>]*>([\s\S]*?)<\/sup>\s*<sub\b[^>]*>([\s\S]*?)<\/sub>\s*([\s\S]*)$/i);
    if (isotope) {
      const mass = toTex(toPlainText(isotope[1]).trim());
      const atomicNumber = toTex(toPlainText(isotope[2]).trim());
      const rest = isotope[3]
        .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, "^$1")
        .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, "_$1");
      const formula = toTex(toPlainText(rest).trim());
      const isotopeTex = `{}^{${mass}}_{${atomicNumber}}\\mathrm{${formula}}`;
      element.textContent = `$${isotopeTex}$`;
      return;
    }

    const source = element.innerHTML
      .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, "^$1")
      .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, "_$1");
    const text = toPlainText(source).trim();
    if (!text || text.includes("$")) return;
    element.textContent = `$\\mathrm{${toTex(text)}}$`;
  }

  function convertFormulaElement(element) {
    if (element.dataset.mathjaxNormalized === "true") return;
    element.dataset.mathjaxNormalized = "true";
    if (element.closest("pre, svg")) return;
    const source = element.innerHTML
      .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, "^$1")
      .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, "_$1");
    const text = toPlainText(source).trim();
    if (!text || text.includes("$")) return;
    element.textContent = `$$${toTex(text)}$$`;
  }

  function convertTextNode(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest("script, style, textarea, pre, svg, mjx-container, .tex2jax_ignore")) return;
    const text = node.nodeValue || "";
    if (!text.trim() || text.includes("$")) return;

    const fragments = [];
    let cursor = 0;
    const equationPattern = /(?:[A-Za-zΑ-ωΩ][A-Za-z0-9Α-ωΩ_{}₀-₉⁰-⁹⁺⁻]*|[0-9]+(?:[.,][0-9]+)?)\s*(?:=|≤|≥|≈|≠|→|⇒|∈|∝)\s*[^.!?;\n]+/g;
    let match;
    while ((match = equationPattern.exec(text))) {
      const expression = trimEquationToMath(match[0].trim());
      if (!isMathLike(expression) || expression.length > 260) continue;
      fragments.push(document.createTextNode(text.slice(cursor, match.index)));
      const delimiters = parent.closest(DISPLAY_MATH_SELECTOR) ? "$$" : "$";
      fragments.push(document.createTextNode(`${delimiters}${toTex(expression)}${delimiters}`));
      cursor = match.index + expression.length;
      if (expression.length < match[0].trim().length) equationPattern.lastIndex = cursor;
    }

    if (cursor === 0) return;
    fragments.push(document.createTextNode(text.slice(cursor)));
    const replacement = document.createDocumentFragment();
    fragments.forEach((fragment) => replacement.appendChild(fragment));
    node.parentNode.replaceChild(replacement, node);
  }

  function formatMathContent(root) {
    if (!root) return;
    const elementRoot = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (!elementRoot) return;

    if (elementRoot.matches("code")) convertCode(elementRoot);
    if (elementRoot.matches(".chem-formula")) convertChemFormula(elementRoot);
    if (elementRoot.matches(MARKED_FORMULA_SELECTOR)) convertFormulaElement(elementRoot);
    elementRoot.querySelectorAll("code").forEach(convertCode);
    elementRoot.querySelectorAll(".chem-formula").forEach(convertChemFormula);
    elementRoot.querySelectorAll(MARKED_FORMULA_SELECTOR).forEach(convertFormulaElement);

    const walker = document.createTreeWalker(
      elementRoot,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || parent.closest(`code, .chem-formula, ${MARKED_FORMULA_SELECTOR}, script, style, textarea, pre, svg, mjx-container, .tex2jax_ignore`)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) textNodes.push(node);
    textNodes.forEach(convertTextNode);
  }

  let typesetQueue = Promise.resolve();
  const typesettingRoots = new WeakSet();
  function typesetMathContent(root) {
    if (!root) return Promise.resolve();
    const mathJax = window.MathJax;
    if (!mathJax || typeof mathJax.typesetPromise !== "function") return Promise.resolve();
    const elementRoot = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (!elementRoot || !elementRoot.isConnected || elementRoot.closest("mjx-container")) return Promise.resolve();
    formatMathContent(elementRoot);
    if (typesettingRoots.has(elementRoot)) return typesetQueue;
    typesettingRoots.add(elementRoot);

    typesetQueue = typesetQueue.then(async () => {
      if (mathJax.startup && mathJax.startup.promise) await mathJax.startup.promise;
      if (typeof mathJax.typesetPromise === "function") {
        await mathJax.typesetPromise([elementRoot]);
      }
    }).catch((error) => {
      console.error("MathJax could not typeset the updated content.", error);
    }).finally(() => {
      typesettingRoots.delete(elementRoot);
    });
    return typesetQueue;
  }

  window.typesetMathContent = typesetMathContent;

  function start() {
    typesetMathContent(document.body);
    const observer = new MutationObserver((records) => {
      const added = [];
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE && !node.closest("mjx-container")) {
            added.push(node);
          } else if (node.nodeType === Node.TEXT_NODE && node.parentElement && !node.parentElement.closest("mjx-container")) {
            added.push(node);
          }
        });
      });
      added.forEach(typesetMathContent);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
