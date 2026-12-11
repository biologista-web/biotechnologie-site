/**
 * ============================================================================
 * BIOCHIMIE — AXE 1 : GLUCIDES ET LIPIDES (COURS COMPLET : LES GLUCIDES)
 * Auteur : Omar Benahmed Biologiste
 * Intégration : Page Biochimie (Navigation des titres à droite + Cours complet)
 * ============================================================================
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. GÉNÉRATEUR SVG HAUTE PRÉCISION : PROJECTIONS DE FISCHER & HAWORTH
   * -------------------------------------------------------------------------- */

  // Palette adaptée au thème sombre du site (avec contraste élevé et couleurs fidèles au PDF)
  const COLORS = {
    bond: "#e2e8f0",        // Traits de liaison C-C et C-H/OH
    heavyBond: "#f8fafc",   // Liaisons avant épaissies (Haworth)
    carbonNum: "#2dd4bf",   // Numéros des carbones (vert d'eau / teal)
    oh: "#f87171",          // Groupements OH (rouge corail lisible sur fond sombre)
    ringO: "#38bdf8",       // Oxygène du cycle O (bleu ciel)
    text: "#f1f5f9",        // Groupements CHO, CH2OH, H, C=O
    muted: "#94a3b8"
  };

  /**
   * Génère le SVG d'une projection linéaire de Fischer
   * @param {Object} cfg
   *   - type: 'aldose' | 'cetose'
   *   - carbons: Array de { num: number, dir: 'R' | 'L' }
   *   - topLabel?: string (ex: 'CHO' ou 'CH2OH')
   *   - bottomLabel?: string (ex: 'CH2OH')
   */
  function renderFischerSVG(cfg) {
    const isCetose = cfg.type === "cetose";
    const cList = cfg.carbons || [];
    const stepY = 34;
    const startY = isCetose ? 76 : 46;
    const cx = 95;
    const arm = 34;
    const totalH = startY + cList.length * stepY + 26;

    let svg = `<svg viewBox="0 0 190 ${totalH}" width="180" height="${totalH}" class="bio-chem-svg fischer-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Projection de Fischer">`;

    // Sommet (C1)
    if (!isCetose) {
      svg += `<text x="${cx}" y="22" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="13" font-family="Inter, sans-serif">CHO</text>`;
      svg += `<line x1="${cx}" y1="27" x2="${cx}" y2="${startY}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    } else {
      // C1 = CH2OH, C2 = C=O
      svg += `<text x="${cx}" y="20" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="12.5" font-family="Inter, sans-serif">CH<tspan dy="3" font-size="9.5">2</tspan><tspan dy="-3">OH</tspan></text>`;
      svg += `<line x1="${cx}" y1="25" x2="${cx}" y2="48" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      svg += `<text x="${cx - 11}" y="52" text-anchor="end" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">2</text>`;
      svg += `<text x="${cx}" y="54" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="13">C</text>`;
      svg += `<line x1="${cx + 8}" y1="47" x2="${cx + 28}" y2="47" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<line x1="${cx + 8}" y1="51" x2="${cx + 28}" y2="51" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="${cx + 32}" y="53" text-anchor="start" fill="${COLORS.ringO}" font-weight="700" font-size="13">O</text>`;
      svg += `<line x1="${cx}" y1="58" x2="${cx}" y2="${startY}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    }

    // Carbones asymétriques horizontaux
    cList.forEach((c, i) => {
      const y = startY + i * stepY;
      // Trait horizontal
      svg += `<line x1="${cx - arm}" y1="${y}" x2="${cx + arm}" y2="${y}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      // Numéro du carbone
      svg += `<text x="${cx - 6}" y="${y - 4}" text-anchor="end" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${c.num}</text>`;

      if (c.dir === "R") {
        // H à gauche, OH à droite
        svg += `<text x="${cx - arm - 5}" y="${y + 4}" text-anchor="end" fill="${COLORS.text}" font-weight="600" font-size="12.5">H</text>`;
        svg += `<text x="${cx + arm + 5}" y="${y + 4}" text-anchor="start" fill="${COLORS.oh}" font-weight="700" font-size="12.5">OH</text>`;
      } else {
        // OH à gauche, H à droite
        svg += `<text x="${cx - arm - 5}" y="${y + 4}" text-anchor="end" fill="${COLORS.oh}" font-weight="700" font-size="12.5">OH</text>`;
        svg += `<text x="${cx + arm + 5}" y="${y + 4}" text-anchor="start" fill="${COLORS.text}" font-weight="600" font-size="12.5">H</text>`;
      }

      // Segment vertical vers le carbone suivant
      const nextY = i < cList.length - 1 ? y + stepY : y + 24;
      svg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${nextY}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    });

    // Bas de chaîne : CH2OH
    const endY = startY + (cList.length > 0 ? (cList.length - 1) * stepY + 38 : 10);
    svg += `<text x="${cx}" y="${endY}" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="12.5" font-family="Inter, sans-serif">CH<tspan dy="3" font-size="9.5">2</tspan><tspan dy="-3">OH</tspan></text>`;

    svg += `</svg>`;
    return svg;
  }

  /**
   * Génère le SVG d'une projection cyclique de Haworth (Pyranose 6 sommets ou Furanose 5 sommets)
   * @param {Object} cfg
   *   - ring: 'pyranose' | 'furanose'
   *   - substituents: {
   *       // Pyranose (C1, C2, C3, C4, C5) ou Furanose-aldose (C1, C2, C3, C4) ou Furanose-cetose (C2, C3, C4, C5)
   *       pos1: { top: string, bot: string, num: string },
   *       pos2: { top: string, bot: string, num: string },
   *       pos3: { top: string, bot: string, num: string },
   *       pos4: { top: string, bot: string, num: string },
   *       pos5?: { top: string, bot: string, num: string }
   *     }
   */
  function renderHaworthSVG(cfg) {
    const formatGroup = (txt, x, y, anchor = "middle") => {
      if (!txt) return "";
      const isOH = txt.includes("OH") && !txt.includes("CH2OH");
      const color = isOH ? COLORS.oh : COLORS.text;
      const weight = isOH ? "700" : "600";
      if (txt === "CH2OH") {
        return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${COLORS.text}" font-weight="700" font-size="11.5">CH<tspan dy="2.5" font-size="8.5">2</tspan><tspan dy="-2.5">OH</tspan></text>`;
      }
      return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-weight="${weight}" font-size="12">${txt}</text>`;
    };

    if (cfg.ring === "pyranose") {
      // Hexagone de Haworth : O en haut à droite (138, 46), C1 à droite (172, 76), C2 bas-droite (146, 114),
      // C3 bas-gauche (78, 114), C4 gauche (52, 76), C5 haut-gauche (84, 46)
      const s = cfg.substituents;
      let svg = `<svg viewBox="0 0 225 155" width="215" height="148" class="bio-chem-svg haworth-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cycle Pyranose de Haworth">`;

      // Liaisons arrière & latérales du cycle
      svg += `<line x1="84" y1="46" x2="128" y2="46" stroke="${COLORS.bond}" stroke-width="1.8"/>`; // C5 - O
      svg += `<line x1="147" y1="53" x2="172" y2="76" stroke="${COLORS.bond}" stroke-width="1.8"/>`; // O - C1
      svg += `<line x1="84" y1="46" x2="52" y2="76" stroke="${COLORS.bond}" stroke-width="1.8"/>`;  // C5 - C4

      // Liaisons avant épaissies (perspective de Haworth)
      svg += `<polygon points="52,76 78,112 78,116 52,78" fill="${COLORS.heavyBond}"/>`;
      svg += `<line x1="52" y1="76" x2="78" y2="114" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`; // C4 - C3
      svg += `<line x1="78" y1="114" x2="146" y2="114" stroke="${COLORS.heavyBond}" stroke-width="3.4"/>`; // C3 - C2 (avant)
      svg += `<line x1="146" y1="114" x2="172" y2="76" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`; // C2 - C1

      // Atome O du cycle
      svg += `<text x="138" y="51" text-anchor="middle" fill="${COLORS.ringO}" font-weight="800" font-size="13.5">O</text>`;

      // C1 (172, 76)
      svg += `<line x1="172" y1="54" x2="172" y2="98" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="180" y="80" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c1.num || "1"}</text>`;
      svg += formatGroup(s.c1.top, 172, 48);
      svg += formatGroup(s.c1.bot, 172, 111);

      // C2 (146, 114)
      svg += `<line x1="146" y1="92" x2="146" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="153" y="109" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c2.num || "2"}</text>`;
      svg += formatGroup(s.c2.top, 146, 87);
      svg += formatGroup(s.c2.bot, 146, 149);

      // C3 (78, 114)
      svg += `<line x1="78" y1="92" x2="78" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="66" y="109" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c3.num || "3"}</text>`;
      svg += formatGroup(s.c3.top, 78, 87);
      svg += formatGroup(s.c3.bot, 78, 149);

      // C4 (52, 76)
      svg += `<line x1="52" y1="54" x2="52" y2="98" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="39" y="80" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c4.num || "4"}</text>`;
      svg += formatGroup(s.c4.top, 52, 48);
      svg += formatGroup(s.c4.bot, 52, 111);

      // C5 (84, 46)
      svg += `<line x1="84" y1="24" x2="84" y2="66" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="73" y="43" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c5.num || "5"}</text>`;
      svg += formatGroup(s.c5.top, 84, 18);
      svg += formatGroup(s.c5.bot, 84, 79);

      svg += `</svg>`;
      return svg;
    } else {
      // Pentagone Furanose : O en haut au centre (112, 36), sommet droit (168, 72),
      // bas-droit (144, 114), bas-gauche (80, 114), sommet gauche (56, 72)
      const s = cfg.substituents;
      let svg = `<svg viewBox="0 0 225 155" width="215" height="148" class="bio-chem-svg haworth-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cycle Furanose de Haworth">`;

      // Liaisons arrière vers O
      svg += `<line x1="56" y1="72" x2="103" y2="41" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      svg += `<line x1="121" y1="41" x2="168" y2="72" stroke="${COLORS.bond}" stroke-width="1.8"/>`;

      // Liaisons avant épaissies
      svg += `<line x1="56" y1="72" x2="80" y2="114" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`;
      svg += `<line x1="80" y1="114" x2="144" y2="114" stroke="${COLORS.heavyBond}" stroke-width="3.4"/>`;
      svg += `<line x1="144" y1="114" x2="168" y2="72" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`;

      // Atome O
      svg += `<text x="112" y="42" text-anchor="middle" fill="${COLORS.ringO}" font-weight="800" font-size="13.5">O</text>`;

      // Sommet Droit (C1 pour aldopentose/aldotétrose, C2 pour cétose)
      svg += `<line x1="168" y1="50" x2="168" y2="94" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="176" y="76" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.right.num}</text>`;
      svg += formatGroup(s.right.top, 168, 44);
      svg += formatGroup(s.right.bot, 168, 107);

      // Sommet Bas-Droit
      svg += `<line x1="144" y1="92" x2="144" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="152" y="110" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.botRight.num}</text>`;
      svg += formatGroup(s.botRight.top, 144, 87);
      svg += formatGroup(s.botRight.bot, 144, 149);

      // Sommet Bas-Gauche
      svg += `<line x1="80" y1="92" x2="80" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="67" y="110" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.botLeft.num}</text>`;
      svg += formatGroup(s.botLeft.top, 80, 87);
      svg += formatGroup(s.botLeft.bot, 80, 149);

      // Sommet Gauche (C4 pour pentose/tétrose, C5 pour cétose)
      svg += `<line x1="56" y1="50" x2="56" y2="94" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="43" y="76" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.left.num}</text>`;
      svg += formatGroup(s.left.top, 56, 44);
      svg += formatGroup(s.left.bot, 56, 107);

      svg += `</svg>`;
      return svg;
    }
  }

  /* --------------------------------------------------------------------------
   * 2. BASE DE DONNÉES COMPLÈTE DES SCHÉMAS DU COURS (FISCHER + HAWORTH)
   * -------------------------------------------------------------------------- */

  const SUGARS_KEY = [
    {
      name: "D-Glucose",
      subtitle: "(Aldohexose)",
      notes: ["Formule : C₆H₁₂O₆", "OH en C5 à droite (Série D)"],
      fischer: {
        type: "aldose",
        carbons: [
          { num: 2, dir: "R" },
          { num: 3, dir: "L" },
          { num: 4, dir: "R" },
          { num: 5, dir: "R" }
        ]
      },
      fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH droite | C5: OH droite",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Glucopyranose (6 sommets) — C1: OH bas, C2: OH bas, C3: OH haut, C4: OH bas, C5: CH₂OH haut"
    },
    {
      name: "D-Galactose",
      subtitle: "(Aldohexose, Épimère C4 du Glc)",
      notes: ["Épimère en C4 du D-Glucose"],
      fischer: {
        type: "aldose",
        carbons: [
          { num: 2, dir: "R" },
          { num: 3, dir: "L" },
          { num: 4, dir: "L" },
          { num: 5, dir: "R" }
        ]
      },
      fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH gauche | C5: OH droite",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "OH", bot: "H", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "OH", bot: "H", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Galactopyranose (6 sommets) — C1: OH haut, C2: OH bas, C3: OH haut, C4: OH haut"
    },
    {
      name: "D-Fructose",
      subtitle: "(Cétohexose)",
      notes: ["Fonction cétone C=O en C2", "Pont C2→C5 (Furanose)"],
      fischer: {
        type: "cetose",
        carbons: [
          { num: 3, dir: "L" },
          { num: 4, dir: "R" },
          { num: 5, dir: "R" }
        ]
      },
      fischerCaption: "C1: CH₂OH | C2: C=O | C3: OH gauche | C4: OH droite | C5: OH droite",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "CH2OH", num: "2" },
          botRight: { top: "OH", bot: "H", num: "3" },
          botLeft: { top: "H", bot: "OH", num: "4" },
          left: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Fructofuranose (5 sommets) — Cycle C2-C5 avec CH₂OH en C1 (bas) et C6 (haut)"
    },
    {
      name: "D-Ribose",
      subtitle: "(Aldopentose)",
      notes: ["Tous les OH sont à droite", "Constituant de l'ARN"],
      fischer: {
        type: "aldose",
        carbons: [
          { num: 2, dir: "R" },
          { num: 3, dir: "R" },
          { num: 4, dir: "R" }
        ]
      },
      fischerCaption: "C2: OH droite | C3: OH droite | C4: OH droite",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "H", num: "1" },
          botRight: { top: "H", bot: "OH", num: "2" },
          botLeft: { top: "H", bot: "OH", num: "3" },
          left: { top: "CH2OH", bot: "H", num: "4" }
        }
      },
      haworthCaption: "β-D-Ribofuranose (5 sommets) ou D-Ribopyranose (6 sommets)"
    },
    {
      name: "D-Xylose",
      subtitle: "(Aldopentose)",
      notes: ["Sucre de bois (Épimère C3 du Ribose)"],
      fischer: {
        type: "aldose",
        carbons: [
          { num: 2, dir: "R" },
          { num: 3, dir: "L" },
          { num: 4, dir: "R" }
        ]
      },
      fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH droite",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "H", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α/β-D-Xylopyranose (Cycle à 6 sommets C1-C5 + O)"
    }
  ];

  // Catalogue complet A : Les 15 D-Aldoses (de C3 à C6)
  const ALL_D_ALDOSES = [
    {
      name: "D-Glycéraldéhyde",
      subtitle: "(Aldotriose, C₃H₆O₃)",
      notes: ["Précurseur de toute la série D (1 seul C*)"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }] },
      fischerCaption: "C2: OH droite",
      haworth: null,
      haworthCaption: "Pas de cyclisation stable (chaîne trop courte, 3 carbones uniquement ; existe sous forme linéaire hydratée)."
    },
    {
      name: "D-Érythrose",
      subtitle: "(Aldotétrose, C₄H₈O₄)",
      notes: [],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }] },
      fischerCaption: "C2: OH droite | C3: OH droite",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "H", bot: "OH", num: "1" },
          botRight: { top: "H", bot: "OH", num: "2" },
          botLeft: { top: "H", bot: "OH", num: "3" },
          left: { top: "H", bot: "H", num: "4" }
        }
      },
      haworthCaption: "α-D-Érythrofuranose (5 sommets, pont C1-C4)"
    },
    {
      name: "D-Thréose",
      subtitle: "(Aldotétrose, C₄H₈O₄)",
      notes: [],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }] },
      fischerCaption: "C2: OH gauche | C3: OH droite",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "H", bot: "OH", num: "1" },
          botRight: { top: "OH", bot: "H", num: "2" },
          botLeft: { top: "H", bot: "OH", num: "3" },
          left: { top: "H", bot: "H", num: "4" }
        }
      },
      haworthCaption: "α-D-Thréofuranose (5 sommets, pont C1-C4)"
    },
    {
      name: "D-Ribose",
      subtitle: "(Aldopentose, C₅H₁₀O₅)",
      notes: ["Illustré également au §4"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: OH droite | C3: OH droite | C4: OH droite",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "H", num: "1" },
          botRight: { top: "H", bot: "OH", num: "2" },
          botLeft: { top: "H", bot: "OH", num: "3" },
          left: { top: "CH2OH", bot: "H", num: "4" }
        }
      },
      haworthCaption: "β-D-Ribofuranose (5 sommets) / D-Ribopyranose (6 sommets)"
    },
    {
      name: "D-Arabinose",
      subtitle: "(Aldopentose, C₅H₁₀O₅)",
      notes: ["(D-Ribose & D-Xylose sont illustrés au §4)"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: OH gauche | C3: OH droite | C4: OH droite",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "OH", bot: "H", num: "2" },
          c3: { top: "H", bot: "OH", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "H", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Arabinopyranose (6 sommets, pont C1-C5)"
    },
    {
      name: "D-Xylose",
      subtitle: "(Aldopentose, C₅H₁₀O₅)",
      notes: ["Illustré également au §4"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH droite",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "H", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α/β-D-Xylopyranose (6 sommets, pont C1-C5)"
    },
    {
      name: "D-Lyxose",
      subtitle: "(Aldopentose, C₅H₁₀O₅)",
      notes: [],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: OH gauche | C3: OH gauche | C4: OH droite",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "OH", bot: "H", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "H", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Lyxopyranose (6 sommets, pont C1-C5)"
    },
    {
      name: "D-Allose",
      subtitle: "(Aldohexose, C₆H₁₂O₆)",
      notes: ["(D-Glucose & D-Galactose sont illustrés au §4)"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: D | C3: D | C4: D | C5: D (tous OH à droite)",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "H", bot: "OH", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Allopyranose (C1, C2, C3, C4 : OH bas)"
    },
    {
      name: "D-Altrose",
      subtitle: "(Aldohexose, C₆H₁₂O₆)",
      notes: [],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: G | C3: D | C4: D | C5: D",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "OH", bot: "H", num: "2" },
          c3: { top: "H", bot: "OH", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Altropyranose (C1 bas, C2 haut, C3 bas, C4 bas)"
    },
    {
      name: "D-Glucose",
      subtitle: "(Aldohexose, C₆H₁₂O₆)",
      notes: ["Illustré également au §4"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: D | C3: G | C4: D | C5: D",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Glucopyranose (C1 bas, C2 bas, C3 haut, C4 bas)"
    },
    {
      name: "D-Mannose",
      subtitle: "(Aldohexose, Épimère C2 du Glc)",
      notes: ["Épimère en C2 du D-Glucose"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: G | C3: G | C4: D | C5: D",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "OH", bot: "H", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "H", bot: "OH", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Mannopyranose (C1 bas, C2 haut, C3 haut, C4 bas)"
    },
    {
      name: "D-Gulose",
      subtitle: "(Aldohexose, C₆H₁₂O₆)",
      notes: [],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: D | C3: D | C4: G | C5: D",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "H", bot: "OH", num: "3" },
          c4: { top: "OH", bot: "H", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Gulopyranose (C1 bas, C2 bas, C3 bas, C4 haut)"
    },
    {
      name: "D-Idose",
      subtitle: "(Aldohexose, C₆H₁₂O₆)",
      notes: [],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: G | C3: D | C4: G | C5: D (alternés)",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "OH", bot: "H", num: "2" },
          c3: { top: "H", bot: "OH", num: "3" },
          c4: { top: "OH", bot: "H", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Idopyranose (C1 bas, C2 haut, C3 bas, C4 haut)"
    },
    {
      name: "D-Galactose",
      subtitle: "(Aldohexose, C₆H₁₂O₆)",
      notes: ["Illustré également au §4"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: D | C3: G | C4: G | C5: D",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "OH", bot: "H", num: "1" },
          c2: { top: "H", bot: "OH", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "OH", bot: "H", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Galactopyranose (C1 haut, C2 bas, C3 haut, C4 haut)"
    },
    {
      name: "D-Talose",
      subtitle: "(Aldohexose, C₆H₁₂O₆)",
      notes: [],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "L" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: G | C3: G | C4: G | C5: D",
      haworth: {
        ring: "pyranose",
        substituents: {
          c1: { top: "H", bot: "OH", num: "1" },
          c2: { top: "OH", bot: "H", num: "2" },
          c3: { top: "OH", bot: "H", num: "3" },
          c4: { top: "OH", bot: "H", num: "4" },
          c5: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "α-D-Talopyranose (C1 bas, C2 haut, C3 haut, C4 haut)"
    }
  ];

  // Catalogue complet B : Les 8 D-Cétoses (de C3 à C6)
  const ALL_D_CETOSES = [
    {
      name: "Dihydroxyacétone",
      subtitle: "(Cétotriose, C₃H₆O₃)",
      notes: ["Seul ose achiral (0 C*, ni D ni L)"],
      fischer: { type: "cetose", carbons: [] },
      fischerCaption: "C1: CH₂OH | C2: C=O | C3: CH₂OH",
      haworth: null,
      haworthCaption: "Pas de cyclisation (3 carbones uniquement, aucun carbone asymétrique)."
    },
    {
      name: "D-Érythrulose",
      subtitle: "(Cétotétrose, C₄H₈O₄)",
      notes: ["1 seul C* en C3 (Série D)"],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }] },
      fischerCaption: "C2: C=O | C3: OH droite",
      haworth: null,
      haworthCaption: "Reste majoritairement sous forme linéaire (un cycle nécessiterait un anneau tendu à 4 sommets)."
    },
    {
      name: "D-Ribulose",
      subtitle: "(Cétopentose, C₅H₁₀O₅)",
      notes: [],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: C=O | C3: OH droite | C4: OH droite",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "CH2OH", num: "2" },
          botRight: { top: "H", bot: "OH", num: "3" },
          botLeft: { top: "H", bot: "OH", num: "4" },
          left: { top: "H", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Ribulofuranose (5 sommets, pont C2-C5)"
    },
    {
      name: "D-Xylulose",
      subtitle: "(Cétopentose, C₅H₁₀O₅)",
      notes: [],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "L" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: C=O | C3: OH gauche | C4: OH droite",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "CH2OH", num: "2" },
          botRight: { top: "OH", bot: "H", num: "3" },
          botLeft: { top: "H", bot: "OH", num: "4" },
          left: { top: "H", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Xylulofuranose (5 sommets, pont C2-C5)"
    },
    {
      name: "D-Psicose (Allulose)",
      subtitle: "(Cétohexose, C₆H₁₂O₆)",
      notes: ["(D-Fructose est illustré au §4)"],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: C=O | C3: D | C4: D | C5: D",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "CH2OH", num: "2" },
          botRight: { top: "H", bot: "OH", num: "3" },
          botLeft: { top: "H", bot: "OH", num: "4" },
          left: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Psicofuranose (C2 OH haut, C3 bas, C4 bas)"
    },
    {
      name: "D-Fructose",
      subtitle: "(Cétohexose, C₆H₁₂O₆)",
      notes: ["Illustré également au §4"],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: C=O | C3: G | C4: D | C5: D",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "CH2OH", num: "2" },
          botRight: { top: "OH", bot: "H", num: "3" },
          botLeft: { top: "H", bot: "OH", num: "4" },
          left: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Fructofuranose (C2 OH haut, C3 haut, C4 bas)"
    },
    {
      name: "D-Sorbose",
      subtitle: "(Cétohexose, C₆H₁₂O₆)",
      notes: [],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: C=O | C3: D | C4: G | C5: D",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "CH2OH", num: "2" },
          botRight: { top: "H", bot: "OH", num: "3" },
          botLeft: { top: "OH", bot: "H", num: "4" },
          left: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Sorbofuranose (C2 OH haut, C3 bas, C4 haut)"
    },
    {
      name: "D-Tagatose",
      subtitle: "(Cétohexose, C₆H₁₂O₆)",
      notes: [],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "L" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: C=O | C3: G | C4: G | C5: D",
      haworth: {
        ring: "furanose",
        substituents: {
          right: { top: "OH", bot: "CH2OH", num: "2" },
          botRight: { top: "OH", bot: "H", num: "3" },
          botLeft: { top: "OH", bot: "H", num: "4" },
          left: { top: "CH2OH", bot: "H", num: "5" }
        }
      },
      haworthCaption: "β-D-Tagatofuranose (C2 OH haut, C3 haut, C4 haut)"
    }
  ];

  function renderSugarTable(titleCol1, items) {
    const rows = items.map(item => {
      const fischerSVG = renderFischerSVG(item.fischer);
      const haworthSVG = item.haworth ? renderHaworthSVG(item.haworth) : `<div class="no-cycle-badge">Forme linéaire uniquement</div>`;
      const notesHTML = item.notes && item.notes.length
        ? item.notes.map(n => `<div class="sugar-note">${n}</div>`).join("")
        : "";

      return `
        <tr>
          <td class="sugar-name-cell">
            <div class="sugar-title">${item.name}</div>
            <div class="sugar-sub">${item.subtitle}</div>
            ${notesHTML}
          </td>
          <td class="sugar-struct-cell">
            <div class="svg-wrapper">${fischerSVG}</div>
            <div class="struct-caption">${item.fischerCaption}</div>
          </td>
          <td class="sugar-struct-cell">
            <div class="svg-wrapper">${haworthSVG}</div>
            <div class="struct-caption">${item.haworthCaption}</div>
          </td>
        </tr>
      `;
    }).join("");

    return `
      <div class="bio-table-responsive">
        <table class="bio-sugar-table">
          <thead>
            <tr>
              <th>${titleCol1}</th>
              <th>Structure de Fischer (Linéaire)</th>
              <th>Structure de Haworth (Cyclique)</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 3. SOMMAIRE INTERACTIF (TITRES À DROITE) & CONTENU COMPLET DU COURS
   * -------------------------------------------------------------------------- */

  const TOC_SECTIONS = [
    { id: "glucides-p1-s1", part: "PARTIE 1", label: "1. Définition Générale et Classification des Glucides" },
    { id: "glucides-p1-s2", part: "PARTIE 1", label: "2. Représentation Linéaire de Fischer et Stéréoisomérie" },
    { id: "glucides-p1-s3", part: "PARTIE 1", label: "3. Insuffisance de la Formule Linéaire et Cyclisation (Haworth)" },
    { id: "glucides-p1-s4", part: "PARTIE 1", label: "4. Structures Comparées des Sucres Clés (Fischer & Haworth)" },
    { id: "glucides-p1-s4bis", part: "PARTIE 1", label: "4 bis. Catalogue Complet des Oses de la Série D (Aldoses & Cétoses)" },
    { id: "glucides-p1-s5", part: "PARTIE 1", label: "5. Exercice Corrigé : Loi de Biot & Stéréoisomérie (Type Examen)" },
    { id: "glucides-p2-s1", part: "PARTIE 2", label: "1. Propriétés Chimiques Principales des Oses" },
    { id: "glucides-p2-s2", part: "PARTIE 2", label: "2. Structure et Propriétés des Osides (Diholosides & Polyholosides)" },
    { id: "glucides-p2-s3", part: "PARTIE 2", label: "3. Exercice Corrigé Type Examen (Sujet Récurrent 2025/2026 - Faculté Nador)" },
    { id: "glucides-p2-s4", part: "PARTIE 2", label: "4. Astuces, Pièges d'Examen et Questions Récurrentes" }
  ];

  // Génère le panneau des titres à droite (sous "Les axes de Biochimie")
  function buildRightSidebarTOC() {
    const links = TOC_SECTIONS.map((sec, idx) => `
      <button type="button" class="bio-toc-item ${idx === 0 ? "active" : ""}" data-target="${sec.id}">
        <span class="bio-toc-badge">${sec.part === "PARTIE 1" ? "P1" : "P2"}</span>
        <span class="bio-toc-text">${sec.label}</span>
        <span class="bio-toc-arrow">↓</span>
      </button>
    `).join("");

    return `
      <div class="bio-toc-box" id="bio-glucides-toc">
        <div class="bio-toc-header">
          <span class="bio-toc-kicker">SOMMAIRE DU COURS — LES GLUCIDES</span>
          <h4>Accès rapide aux chapitres</h4>
        </div>
        <div class="bio-toc-list">
          ${links}
        </div>
      </div>
    `;
  }

  // Génère l'intégralité du cours ("Résumé complet : Axe 1 : Glucides et lipides")
  function buildFullCourseHTML() {
    return `
      <div class="bio-course-container" id="bio-glucides-course">
        <!-- En-tête officiel du document -->
        <div class="bio-doc-hero">
          <div class="bio-doc-author">OMAR BENAHMED BIOLOGISTE</div>
          <h2 class="bio-doc-title">Biochimie Structurale : Les Glucides</h2>
          <p class="bio-doc-subtitle">
            Structures Linéaires (Fischer) &amp; Cycliques (Haworth), Stéréoisomérie, Propriétés Chimiques, Osides &amp; Exercices Corrigés
          </p>
        </div>

        <!-- ================================================================
             PARTIE 1 : Structure, Formes Linéaires & Cycliques et Stéréoisomérie des Oses
             ================================================================ -->
        <div class="bio-part-banner">
          <span>PARTIE 1 : Structure, Formes Linéaires &amp; Cycliques et Stéréoisomérie des Oses</span>
        </div>

        <!-- SECTION 1 -->
        <section class="bio-lesson-section" id="glucides-p1-s1">
          <h3>1. Définition Générale et Classification des Glucides</h3>
          <p>
            <strong>Définition :</strong> Les glucides (ou hydrates de carbone) sont des molécules organiques constituées de carbone (<strong>C</strong>), d'hydrogène (<strong>H</strong>) et d'oxygène (<strong>O</strong>) de formule générale <code>(CH₂O)ₙ</code> (avec <code>n ≥ 3</code>). Ils comportent une fonction carbonyle (aldéhyde ou cétone) et au moins deux fonctions alcool (polyalcools).
          </p>

          <div class="bio-card-block">
            <h4>Classification générale :</h4>
            <ul>
              <li><strong>Oses (Monosaccharides) :</strong> Unités simples, non hydrolysables.</li>
              <li>
                <strong>Osides :</strong> Sucres hydrolysables en un ou plusieurs oses :
                <ul>
                  <li><strong>Oligosides :</strong> 2 à 10 oses.</li>
                  <li><strong>Polyosides :</strong> &gt; 10 oses.</li>
                </ul>
              </li>
            </ul>
          </div>

          <div class="bio-card-block">
            <h4>Nomenclature des oses :</h4>
            <p>Se fait selon la fonction carbonyle et le nombre de carbones :</p>
            <ul>
              <li><strong>Aldose :</strong> comporte une fonction aldéhyde (<code>-CHO</code>) en <strong>C1</strong>.</li>
              <li><strong>Cétose :</strong> comporte une fonction cétone (<code>C=O</code>) en <strong>C2</strong>.</li>
              <li><strong>Nombre de carbones :</strong> Triose (<code>n = 3</code>), Tétrose (<code>n = 4</code>), Pentose (<code>n = 5</code>), Hexose (<code>n = 6</code>).</li>
            </ul>
          </div>
        </section>

        <!-- SECTION 2 -->
        <section class="bio-lesson-section" id="glucides-p1-s2">
          <h3>2. Représentation Linéaire de Fischer et Stéréoisomérie</h3>

          <h4>A. Convention de Fischer</h4>
          <p>
            La chaîne carbonée est présentée verticalement avec le carbone le plus oxydé en haut (<strong>C1</strong> pour les aldoses).
          </p>
          <p>
            <strong>Série D ou L :</strong> Déterminée par la position du groupement <code>-OH</code> porté par le dernier carbone asymétrique (<code>Cₙ₋₁</code>, l'avant-dernier carbone de la chaîne) :
          </p>
          <ul>
            <li><strong>Série D :</strong> Le <code>-OH</code> en <code>Cₙ₋₁</code> est situé à <strong>droite</strong>.</li>
            <li><strong>Série L :</strong> Le <code>-OH</code> en <code>Cₙ₋₁</code> est situé à <strong>gauche</strong>.</li>
          </ul>

          <h4>B. Dénombrement des Stéréoisomères</h4>
          <p>
            Pour une molécule linéaire possédant <strong>N</strong> carbones asymétriques (<code>C*</code>), le nombre d'isomères optiques (stéréoisomères) est donné par la formule <code>2ᴺ</code> :
          </p>
          <div class="bio-grid-2">
            <div class="bio-card-block">
              <strong>Pour un Aldose linéaire à n carbones :</strong>
              <ul>
                <li>Nombre de <code>C* = n - 2</code>.</li>
                <li>Nombre de stéréoisomères = <code>2ⁿ⁻²</code> (<code>2ⁿ⁻³</code> en série D et <code>2ⁿ⁻³</code> en série L).</li>
                <li><strong>Exemple (Glucose, n = 6) :</strong> <code>N = 6 - 2 = 4 C* ⇒ 2⁴ = 16</code> stéréoisomères (8 D et 8 L).</li>
              </ul>
            </div>
            <div class="bio-card-block">
              <strong>Pour un Cétose linéaire à n carbones :</strong>
              <ul>
                <li>Nombre de <code>C* = n - 3</code>.</li>
                <li>Nombre de stéréoisomères = <code>2ⁿ⁻³</code>.</li>
                <li><strong>Exemple (Fructose, n = 6) :</strong> <code>N = 6 - 3 = 3 C* ⇒ 2³ = 8</code> stéréoisomères (4 D et 4 L).</li>
              </ul>
            </div>
          </div>

          <h4>C. Épimérie et Énantiomérie</h4>
          <ul>
            <li><strong>Énantiomères :</strong> Deux oses images l'un de l'autre dans un miroir plane (tous les <code>C*</code> ont leurs configurations inversées, ex : <strong>D-Glucose</strong> et <strong>L-Glucose</strong>).</li>
            <li>
              <strong>Épimères :</strong> Deux oses qui ne diffèrent que par la configuration spatiale d'un seul carbone asymétrique :
              <ul>
                <li><strong>D-Glucose</strong> et <strong>D-Mannose</strong> sont épimères en <strong>C2</strong>.</li>
                <li><strong>D-Glucose</strong> et <strong>D-Galactose</strong> sont épimères en <strong>C4</strong>.</li>
              </ul>
            </li>
          </ul>
        </section>

        <!-- SECTION 3 -->
        <section class="bio-lesson-section" id="glucides-p1-s3">
          <h3>3. Insuffisance de la Formule Linéaire et Cyclisation (Haworth)</h3>

          <h4>A. Pourquoi la structure linéaire de Fischer est insuffisante ?</h4>
          <p>
            Elle n'explique pas certaines propriétés en solution aqueuse : le phénomène de <strong>mutarotation</strong>, l'absence de réaction de certains réactifs des aldéhydes, et l'existence de deux formes anomériques <strong>α</strong> et <strong>β</strong>.
          </p>

          <h4>B. Formation du cycle (Liaison hémiacétalique)</h4>
          <p>
            La cyclisation résulte d'une réaction intramoléculaire entre la fonction carbonyle (<code>-CHO</code> ou <code>C=O</code>) et un groupement hydroxyle (<code>-OH</code>) alcoolique :
          </p>
          <ul>
            <li><strong>Forme Pyranique (Pyranose) :</strong> Hétérocycle à 6 sommets (5 C et 1 O), formé par pont hémiacétalique entre <strong>C1 et C5</strong> pour un aldohexose.</li>
            <li><strong>Forme Furanique (Furanose) :</strong> Hétérocycle à 5 sommets (4 C et 1 O), formé par pont entre <strong>C1 et C4</strong> (aldopentose) ou <strong>C2 et C5</strong> (cétohexose).</li>
          </ul>

          <h4>C. Règles de passage de Fischer à Haworth</h4>
          <ul>
            <li>Les groupements situés à <strong>droite</strong> sur la projection de Fischer se retrouvent en <strong>bas</strong> sur le cycle de Haworth.</li>
            <li>Les groupements situés à <strong>gauche</strong> sur la projection de Fischer se retrouvent en <strong>haut</strong> sur le cycle de Haworth.</li>
            <li>Pour les oses de la <strong>série D</strong>, le groupement terminal (<code>-CH₂OH</code>) est orienté vers le <strong>haut</strong>.</li>
            <li>
              <strong>Anomères α et β :</strong> La cyclisation crée un nouveau carbone asymétrique (<strong>C1</strong> pour un aldose, <strong>C2</strong> pour un cétose) appelé <em>carbone anomérique</em> :
              <ul>
                <li><strong>Anomère α :</strong> Le <code>-OH</code> anomérique est orienté vers le <strong>bas</strong> (<em>trans</em> par rapport au <code>-CH₂OH</code> C5 en série D).</li>
                <li><strong>Anomère β :</strong> Le <code>-OH</code> anomérique est orienté vers le <strong>haut</strong> (<em>cis</em> par rapport au <code>-CH₂OH</code> C5 en série D).</li>
              </ul>
            </li>
          </ul>
        </section>

        <!-- SECTION 4 -->
        <section class="bio-lesson-section" id="glucides-p1-s4">
          <h3>4. Structures Comparées des Sucres Clés du Cours (Fischer &amp; Haworth)</h3>
          ${renderSugarTable("Ose / Sucre", SUGARS_KEY)}
        </section>

        <!-- SECTION 4 BIS -->
        <section class="bio-lesson-section" id="glucides-p1-s4bis">
          <h3>4 bis. Catalogue Complet des Oses de la Série D (Aldoses &amp; Cétoses — Fischer &amp; Haworth)</h3>
          <p>
            Voici la filiation complète de tous les aldoses (de C3 à C6, 15 oses) et de tous les cétoses (de C3 à C6, 8 oses) de la série D, avec leurs représentations linéaires de Fischer et leurs formes cycliques de Haworth les plus stables (pyranoses ou furanoses).
          </p>

          <h4>A. Filiation Complète des D-Aldoses (Triose, Tétroses, Pentoses et Hexoses)</h4>
          ${renderSugarTable("D-Aldose (Classe)", ALL_D_ALDOSES)}

          <h4>B. Filiation Complète des D-Cétoses (Cétotriose, Cétotétrose, Cétopentoses et Cétohexoses)</h4>
          ${renderSugarTable("D-Cétose (Classe)", ALL_D_CETOSES)}
        </section>

        <!-- SECTION 5 -->
        <section class="bio-lesson-section" id="glucides-p1-s5">
          <h3>5. Exercice Corrigé Détaillé : Application Directe de la Loi de Biot &amp; Stéréoisomérie (Type Examen)</h3>

          <div class="bio-exo-box">
            <h4>Énoncé de l'exercice :</h4>
            <p>
              Le pouvoir rotatoire d'une solution de <strong>D-Xylose</strong> mesuré dans un polarimètre à 20°C dont la longueur du tube est <code>L = 20 cm</code> est <code>α = +2,85°</code>.
            </p>
            <ol>
              <li>Écrire la structure du D-Xylose selon Fischer et selon Haworth (forme pyranose).</li>
              <li>
                Sachant que le Pouvoir Rotatoire Spécifique (PRS) du D-Xylose à 20°C pour la raie D du sodium est <code>[α]ᴰ²⁰ = +19° · ml · g⁻¹ · dm⁻¹</code> :
                <ul>
                  <li><strong>a)</strong> Établir la démonstration de la relation de la Loi de Biot et calculer la concentration massique <code>Cₘ</code> en <code>g/l</code>.</li>
                  <li><strong>b)</strong> Calculer la concentration molaire <code>C</code> en <code>mol/l</code> (Données : Formule brute du D-Xylose <code>C₅H₁₀O₅</code>).</li>
                </ul>
              </li>
            </ol>
          </div>

          <div class="bio-solution-box">
            <h4>Solution et Démonstration Détaillée</h4>
            <p><strong>1. Structures du D-Xylose :</strong></p>
            <ul>
              <li><strong>Formule de Fischer :</strong> C'est un aldopentose de série D : <code>CHO - C2(OH à droite) - C3(OH à gauche) - C4(OH à droite) - CH₂OH</code> (voir schéma dans le tableau ci-dessus).</li>
              <li><strong>Formule de Haworth (α-D-Xylopyranose) :</strong> Cycle hexagonal à 6 sommets (<code>C₁ à C₅ + O</code>). Les positions des <code>-OH</code> sur le cycle sont : <code>C1(OH bas), C2(OH bas), C3(OH haut), C4(OH bas)</code> (voir schéma dans le tableau ci-dessus).</li>
            </ul>

            <p><strong>2. Démonstration de la Loi de Biot &amp; Calculs :</strong></p>
            <p><strong>a) Démonstration de la formule de la concentration massique Cₘ :</strong> La Loi de Biot régit la rotation du plan de polarisation de la lumière polarisée par une substance chirale en solution :</p>
            <div class="bio-formula-highlight">α = [α]ᴰ²⁰ · Cₘ(g/ml) · L(dm)</div>
            <ul>
              <li><code>α</code> = Angle de rotation mesuré (<code>+2,85°</code>).</li>
              <li><code>[α]ᴰ²⁰</code> = Pouvoir Rotatoire Spécifique (<code>+19° · ml · g⁻¹ · dm⁻¹</code>).</li>
              <li><code>L</code> = Longueur du tube en décimètres (dm) ⇒ <code>20 cm = 2 dm</code>.</li>
              <li><code>Cₘ</code> = Concentration de la solution en <code>g/ml</code>.</li>
            </ul>
            <p>En isolant <code>Cₘ</code> on obtient la relation :</p>
            <div class="bio-formula-highlight">Cₘ(g/ml) = α / ([α]ᴰ²⁰ · L) = +2,85 / (19 × 2) = 2,85 / 38 = 0,075 g/ml</div>
            <p>Pour convertir en <code>g/l</code> (<code>1 l = 1000 ml</code>) :</p>
            <div class="bio-formula-highlight">Cₘ(g/l) = 0,075 × 1000 = 75 g/l</div>

            <p><strong>b) Calcul de la concentration molaire C (mol/l) :</strong></p>
            <ul>
              <li>Masse molaire du D-Xylose (<code>C₅H₁₀O₅</code>) : <code>M = (5 × 12) + (10 × 1) + (5 × 16) = 60 + 10 + 80 = 150 g/mol</code>.</li>
              <li>Concentration molaire <code>C</code> : <code>C = Cₘ(g/l) / M = 75 g/l / 150 g/mol = 0,5 mol/l</code>.</li>
            </ul>
          </div>
        </section>

        <!-- ================================================================
             PARTIE 2 : Propriétés Chimiques des Oses, Diholosides & Polyholosides
             ================================================================ -->
        <div class="bio-part-banner">
          <span>PARTIE 2 : Propriétés Chimiques des Oses, Diholosides &amp; Polyholosides</span>
        </div>

        <!-- SECTION 1 PARTIE 2 -->
        <section class="bio-lesson-section" id="glucides-p2-s1">
          <h3>1. Propriétés Chimiques Principales des Oses</h3>

          <h4>A. Réactions d'Oxydo-Réduction</h4>
          <ul>
            <li>
              <strong>Réduction en polyalcools (polyols) :</strong> Par les borohydrures (<code>NaBH₄</code> ou <code>LiBH₄</code>) ou par hydrogénation catalytique :
              <ul>
                <li>Un aldose donne <strong>1 seul polyalcool</strong> (ex : D-Glucose → D-Sorbitol / Glucitol).</li>
                <li>Un cétose donne <strong>2 polyalcools épimères au niveau du C2</strong> (ex : D-Fructose → D-Sorbitol + D-Mannitol).</li>
              </ul>
            </li>
            <li>
              <strong>Oxydation Douce (Milieu Alcalin ou Halogènes) :</strong> Les réactifs doux comme l'iode en milieu alcalin (<code>I₂/OH⁻</code>) ou l'eau de brome (<code>Br₂</code>) oxydent uniquement la fonction aldéhyde (C1) sans toucher aux alcools. On obtient un <strong>acide aldonique</strong> (ex : D-Glucose → Acide D-Gluconique). <em>Remarque :</em> Les cétoses ne réagissent pas directement à l'iode en milieu alcalin.
            </li>
            <li>
              <strong>Oxydation Forte (Acide Nitrique HNO₃) :</strong> Oxyde simultanément la fonction carbonyle C1 et la fonction alcool primaire terminale (C6 pour un hexose). On obtient un <strong>acide aldarique (diacide)</strong>.
            </li>
            <li>
              <strong>Réduction des Sels Métalliques (Pouvoir Réducteur) :</strong> Les oses possédant une fonction <code>OH</code> anomérique libre réduisent à chaud la <strong>liqueur de Fehling</strong> (<code>Cu²⁺ → Cu₂O</code> rouge brique), le <strong>réactif de Tollens</strong> (<code>Ag⁺</code>) ou le <strong>3,5-DNS</strong>.
            </li>
          </ul>

          <h4>B. Extension et Raccourcissement de Chaîne Carbonée</h4>
          <ul>
            <li>
              <strong>Synthèse de Kiliani-Fischer (Allongement d'un carbone) :</strong> Permet de passer d'un aldose à <code>n</code> carbones à deux aldoses épimères en C2 à <code>n + 1</code> carbones. Étapes : Addition de cyanure d'hydrogène (<code>HCN</code>) → formation de deux cyanhydrines diastéréoisomères → hydrolyse aqueuse (<code>H₂O</code>) → réduction. <em>Exemple :</em> D-Arabinose (5C) → D-Glucose + D-Mannose (6C).
            </li>
            <li>
              <strong>Dégradation de Wohl / Ruff (Raccourcissement d'un carbone) :</strong> Réaction inverse de Kiliani-Fischer, transformant un aldose à <code>n</code> carbones en un aldose à <code>n - 1</code> carbones.
            </li>
          </ul>

          <h4>C. Formation d'Osazones (Action de la Phénylhydrazine)</h4>
          <p>
            À chaud, 1 mole d'ose réagit avec 3 moles de phénylhydrazine (<code>C₆H₅-NH-NH₂</code>) pour former une osazone cristallisée. La réaction affecte le <strong>C1</strong> et le <strong>C2</strong>.
          </p>
          <div class="bio-alert-box">
            <strong>Règle fondamentale d'examen :</strong> Le <strong>D-Glucose</strong>, le <strong>D-Mannose</strong> (son épimère en C2) et le <strong>D-Fructose</strong> donnent la <strong>MÊME osazone</strong> car ils possèdent la même configuration sur les carbones C3, C4, C5 et C6.
          </div>

          <h4>D. Réactions d'Éthérification et d'Oxydation Périodique (Détermination de Structure)</h4>
          <ul>
            <li>
              <strong>Perméthylation de Haworth (Sulfate de méthyle Me₂SO₄ ou CH₃I + Ag₂O) :</strong> Méthyle tous les groupements <code>-OH</code> libres (alcools et OH anomérique) en formant des liaisons éther (<code>-O-CH₃</code>). L'hydrolyse acide douce ultérieure coupe uniquement la liaison osidique/hémiacétalique (OH anomérique), laissant le <code>-OH</code> anomérique libre tout en conservant les méthyles sur les autres alcools.
            </li>
            <li>
              <strong>Oxydation Périodique de Malaprade (Acide Périodique HIO₄) :</strong> Coupe spécifiquement les liaisons entre carbones porteurs de fonctions hydroxyles ou carbonyliques vicinales (qui se suivent). Produits formés :
              <ul>
                <li>Un carbone alcool secondaire (<code>-CHOH-</code>) donne de l'<strong>acide formique (HCOOH)</strong>.</li>
                <li>Un carbone alcool primaire (<code>-CH₂OH</code>) ou la fonction aldéhyde libre donne du <strong>formaldéhyde / formol (HCHO)</strong>.</li>
              </ul>
            </li>
          </ul>
        </section>

        <!-- SECTION 2 PARTIE 2 -->
        <section class="bio-lesson-section" id="glucides-p2-s2">
          <h3>2. Structure et Propriétés des Osides (Diholosides et Polyholosides)</h3>

          <h4>A. Les Diholosides (Oligosides à 2 oses)</h4>
          <p>
            Une liaison osidique (ou glycosidique) se forme par condensation entre l'OH anomérique du 1<sup>er</sup> ose et un OH quelconque du 2<sup>ème</sup> ose.
          </p>
          <ul>
            <li>
              <strong>Diholosides Réducteurs (Liaison Osido-Ose) :</strong> Conservent au moins un OH anomérique libre sur le second ose ⇒ réagissent à la liqueur de Fehling et présentent le phénomène de mutarotation :
              <ul>
                <li><strong>Maltose :</strong> α-D-Glucopyranosyl-(1→4)-D-Glucopyranose.</li>
                <li><strong>Cellobiose :</strong> β-D-Glucopyranosyl-(1→4)-D-Glucopyranose.</li>
                <li><strong>Lactose :</strong> β-D-Galactopyranosyl-(1→4)-D-Glucopyranose.</li>
              </ul>
            </li>
            <li>
              <strong>Diholoside Non-Réducteur (Liaison Osido-Oside) :</strong> Les deux carbones anomériques sont engagés dans la liaison osidique ⇒ absence d'OH anomérique libre, pas de réduction de la liqueur de Fehling, pas d'osazone, pas de mutarotation :
              <ul>
                <li><strong>Saccharose (Sucrose) :</strong> α-D-Glucopyranosyl-(1→2)-β-D-Fructofuranoside.</li>
              </ul>
            </li>
          </ul>

          <h4>B. Les Polyholosides Homogènes (Polysaccharides)</h4>
          <p>Polymères constitués d'un seul type d'ose (homopolyosides) :</p>
          <ul>
            <li>
              <strong>Amidon (Réserve végétale) :</strong>
              <ul>
                <li><strong>Amylose :</strong> Chaîne linéaire de α-D-Glucose liés en <code>α(1→4)</code>.</li>
                <li><strong>Amylopectine :</strong> Chaîne ramifiée avec liaisons squelettiques <code>α(1→4)</code> et points de ramification en <code>α(1→6)</code> tous les 20 à 30 résidus.</li>
              </ul>
            </li>
            <li><strong>Glycogène (Réserve animale) :</strong> Structure similaire à l'amylopectine (liaisons <code>α(1→4)</code> et <code>α(1→6)</code>), mais très fortement ramifié (ramifications tous les 8 à 12 résidus).</li>
            <li><strong>Cellulose (Structure végétale) :</strong> Chaîne linéaire rigide de β-D-Glucose liés en <code>β(1→4)</code> (non digestible par l'Homme).</li>
            <li><strong>Inuline :</strong> Polyholoside de réserve végétale constitué de motifs β-D-Fructose liés en <code>β(1→2)</code>.</li>
          </ul>
        </section>

        <!-- SECTION 3 PARTIE 2 -->
        <section class="bio-lesson-section" id="glucides-p2-s3">
          <h3>3. Exercice Corrigé Type Examen (Sujet Récurrent 2025/2026 - Faculté Nador)</h3>

          <div class="bio-exo-box">
            <h4>Énoncé :</h4>
            <p>L'hydrolyse acide d'un oligoside naturel tétraholoside (4 oses) révèle la présence de <strong>Galactose, Glucose, Mannose et Fructose</strong>.</p>
            <p>L'hydrolysat soumis à l'action de <code>I₂</code> en milieu alcalin donne l'<strong>acide galactonique</strong>, l'<strong>acide mannonique</strong>, l'<strong>acide gluconique</strong> et un 4<sup>ème</sup> composé insensible à <code>I₂</code>.</p>
            <p>L'action de la phénylhydrazine sur ce 4<sup>ème</sup> composé donne une <strong>glucosazone</strong>.</p>
            <p>L'action de la β-glucosidase libère le <strong>Lactose</strong> (<code>β-D-Gal(1→4)D-Glc</code>).</p>
            <p>La perméthylation du tétraholoside suivie d'une hydrolyse acide donne : <strong>2,3,4,6-tétraméthylgalactose</strong> ; <strong>2,3,6-triméthylglucose</strong> ; <strong>2,3,5-triméthylmannose</strong> ; <strong>1,3,4-triméthylfructose</strong>.</p>
            <p>L'oligoside initial réduit la liqueur de Fehling mais est inactif vis-à-vis de <code>I₂</code> en milieu alcalin.</p>
            <p><strong>Questions :</strong> Déterminer la structure exacte et le nom systématique de cet oligoside.</p>
          </div>

          <div class="bio-solution-box">
            <h4>Correction Détaillée &amp; Raisonnement Logique</h4>
            <p><strong>1. Identification du 4<sup>ème</sup> ose :</strong></p>
            <ul>
              <li>Inactif vis-à-vis de <code>I₂</code> en milieu alcalin ⇒ Il ne s'agit pas d'un aldose, mais d'un cétose.</li>
              <li>Il donne une glucosazone avec la phénylhydrazine ⇒ C'est le <strong>D-Fructose</strong> (car Glc, Man et Fru forment la même osazone).</li>
            </ul>

            <p><strong>2. Positions des unités et nature des cycles d'après la perméthylation :</strong></p>
            <ul>
              <li><strong>2,3,4,6-tétraméthylgalactose :</strong> Tous ses alcools sont méthylés y compris le C6. Son OH anomérique C1 était engagé dans la liaison, mais le Galactose n'est lié par aucun de ses alcools secondaires. C'est l'<strong>extrémité non réductrice (1<sup>er</sup> ose)</strong>.</li>
              <li><strong>2,3,6-triméthylglucose :</strong> Le C4 n'est pas méthylé ⇒ le C4 est engagé dans la liaison avec le Galactose (confirme le motif Lactose : <code>Gal(1→4)Glc</code>).</li>
              <li><strong>2,3,5-triméthylmannose :</strong> Le C6 n'est pas méthylé et le C4 l'est ⇒ le pont osidique se fait en <code>1→6</code> et le Mannose est sous forme <strong>furanique</strong> (cycle C1-C4).</li>
              <li><strong>1,3,4-triméthylfructose :</strong> Le C2 (anomérique) et le C6 ne sont pas méthylés ⇒ le C6 reçoit la liaison du Mannose et le C2 anomérique est libre (donne la réduction de Fehling).</li>
            </ul>

            <p><strong>3. Inactivité à l'iode alcalin de l'oligoside complet :</strong> L'extrémité réductrice libre est le Fructose (cétose), donc il réduit Fehling mais ne réagit pas à l'iode.</p>

            <div class="bio-formula-highlight">
              <strong>Structure Finale et Nom Systématique :</strong><br/>
              Ordre de la chaîne : Galactose → Glucose → Mannose → Fructose<br/>
              <code>β-D-Galactopyranosyl-(1→4)-β-D-Glucopyranosyl-(1→6)-β-D-Mannofuranosyl-(1→6)-β-D-Fructofuranose</code>
            </div>
          </div>
        </section>

        <!-- SECTION 4 PARTIE 2 -->
        <section class="bio-lesson-section" id="glucides-p2-s4">
          <h3>4. Astuces, Pièges d'Examen et Questions Récurrentes</h3>

          <h4>A. Les Pièges Classiques à Éviter ABSOLUMENT</h4>
          <ul>
            <li><strong>Confondre D/L et (+)/(-) :</strong> La série D ou L dépend uniquement de la position du OH du dernier <code>C*</code> en projection de Fischer. Le pouvoir rotatoire dextrogyre <code>(+)</code> ou lévogyre <code>(-)</code> est une propriété physique expérimentale qui n'a AUCUN rapport direct avec la série D ou L.</li>
            <li><strong>Saccharose = Non Réducteur :</strong> N'oubliez jamais que le Saccharose a une liaison <code>α1→β2</code> (les 2 carbones anomériques C1 du Glucose et C2 du Fructose sont bloqués) ⇒ Pas de réduction de Fehling, pas de mutarotation, pas d'osazone.</li>
            <li>
              <strong>Formule des Stéréoisomères :</strong>
              <ul>
                <li>Aldose à <code>n</code> carbones : <code>2ⁿ⁻²</code> stéréoisomères.</li>
                <li>Cétose à <code>n</code> carbones : <code>2ⁿ⁻³</code> stéréoisomères (attention, 1 C* de moins qu'un aldose !).</li>
                <li>Pour les désoxy-oses comme le L-Rhamnose (6-désoxy-L-mannose) ou le L-Fucose (6-désoxy-L-galactose), le C6 n'est plus un alcool primaire <code>CH₂OH</code> mais un <code>CH₃</code> ; cela ne change pas le nombre de carbones asymétriques (<code>2⁶⁻² = 16</code> isomères).</li>
              </ul>
            </li>
            <li><strong>Comprendre la Perméthylation + Hydrolyse :</strong> L'ose dont le groupement <code>CH₂OH</code> (C6) n'est PAS méthylé dans le résultat (ex : 2,3,4-triméthylglucose) signifie que sa liaison se faisait sur le C6 (ou qu'il est en forme pyranose/furanose spécifique). L'ose possédant TOUS ses hydroxyles méthylés (ex : 2,3,4,6-tétraméthylgalactose) représente toujours l'extrémité non réductrice du sucre.</li>
          </ul>

          <h4>B. Les Questions Qui Se Répètent dans Presque Tous les Examens</h4>
          <div class="bio-qa-card">
            <p class="bio-q">« Pourquoi la structure linéaire de Fischer est-elle insuffisante ? »</p>
            <p class="bio-a"><strong>Réponse type :</strong> Car elle n'explique pas le phénomène de mutarotation, l'existence des anomères α et β, ni l'absence de réaction avec certains réactifs caractéristiques des aldéhydes libres en solution aqueuse.</p>
          </div>
          <div class="bio-qa-card">
            <p class="bio-q">« Quels oses donnent la même osazone ? »</p>
            <p class="bio-a"><strong>Réponse type :</strong> Le D-Glucose, le D-Mannose (épimères en C2) et le D-Fructose.</p>
          </div>
          <div class="bio-qa-card">
            <p class="bio-q">« Calcul du nombre de moles de HIO₄ consommées et de produits formés (HCOOH/HCHO) »</p>
            <p class="bio-a">
              <strong>Règle d'or :</strong>
              <ul>
                <li>Chaque coupure entre 2 carbones vicinaux consomme <strong>1 mole de HIO₄</strong>.</li>
                <li><code>CH₂OH</code> terminal (libre) → <strong>1 Formol (HCHO)</strong>.</li>
                <li><code>CHO</code> libre → <strong>1 Acide formique (HCOOH)</strong>.</li>
                <li><code>CHOH</code> intermédiaire → <strong>1 Acide formique (HCOOH)</strong>.</li>
              </ul>
            </p>
          </div>
        </section>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 4. STYLES CSS INTÉGRÉS (HARMONISÉS AVEC LE DESIGN SOMBRE BLEU-TEAL DU SITE)
   * -------------------------------------------------------------------------- */

  function injectStyles() {
    if (document.getElementById("bio-glucides-styles")) return;
    const style = document.createElement("style");
    style.id = "bio-glucides-styles";
    style.textContent = `
      /* Panneau Sommaire des Titres à droite */
      .bio-toc-box {
        margin-top: 16px;
        background: rgba(15, 29, 44, 0.88);
        border: 1px solid rgba(45, 212, 191, 0.28);
        border-radius: 14px;
        padding: 16px;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
      }
      .bio-toc-header {
        margin-bottom: 12px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
        padding-bottom: 8px;
      }
      .bio-toc-kicker {
        display: block;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #2dd4bf;
        text-transform: uppercase;
      }
      .bio-toc-header h4 {
        margin: 4px 0 0;
        font-size: 1rem;
        color: #f8fafc;
        font-weight: 700;
      }
      .bio-toc-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 360px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .bio-toc-list::-webkit-scrollbar { width: 5px; }
      .bio-toc-list::-webkit-scrollbar-thumb { background: rgba(45, 212, 191, 0.35); border-radius: 4px; }
      .bio-toc-item {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        text-align: left;
        background: rgba(30, 41, 59, 0.55);
        border: 1px solid rgba(148, 163, 184, 0.15);
        border-radius: 9px;
        padding: 9px 12px;
        color: #e2e8f0;
        font-size: 0.84rem;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .bio-toc-item:hover,
      .bio-toc-item.active {
        background: rgba(20, 184, 166, 0.18);
        border-color: #2dd4bf;
        color: #ffffff;
        transform: translateX(3px);
      }
      .bio-toc-badge {
        flex-shrink: 0;
        font-size: 0.7rem;
        font-weight: 800;
        padding: 2px 6px;
        border-radius: 5px;
        background: rgba(45, 212, 191, 0.2);
        color: #5eead4;
      }
      .bio-toc-text {
        flex: 1;
        line-height: 1.3;
      }
      .bio-toc-arrow {
        color: #2dd4bf;
        font-weight: 700;
        opacity: 0.8;
      }

      /* Conteneur principal du cours complet en dessous */
      .bio-course-container {
        color: #e2e8f0;
        line-height: 1.7;
        font-size: 0.96rem;
        margin-top: 14px;
      }
      .bio-doc-hero {
        background: linear-gradient(135deg, rgba(13, 148, 136, 0.22), rgba(15, 23, 42, 0.92));
        border: 1px solid rgba(45, 212, 191, 0.35);
        border-radius: 14px;
        padding: 22px 24px;
        margin-bottom: 22px;
      }
      .bio-doc-author {
        font-size: 0.76rem;
        font-weight: 800;
        letter-spacing: 0.1em;
        color: #2dd4bf;
        margin-bottom: 4px;
      }
      .bio-doc-title {
        margin: 0 0 8px;
        font-size: 1.55rem;
        color: #ffffff;
        font-weight: 800;
      }
      .bio-doc-subtitle {
        margin: 0;
        color: #cbd5e1;
        font-size: 0.92rem;
      }
      .bio-part-banner {
        background: linear-gradient(90deg, #0f766e, #115e59);
        color: #ffffff;
        font-weight: 800;
        font-size: 1.05rem;
        padding: 13px 18px;
        border-radius: 10px;
        margin: 28px 0 18px;
        border-left: 5px solid #2dd4bf;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
      }
      .bio-lesson-section {
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.16);
        border-radius: 14px;
        padding: 22px 24px;
        margin-bottom: 20px;
        scroll-margin-top: 90px;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
      }
      .bio-lesson-section.highlight-flash {
        border-color: #2dd4bf;
        box-shadow: 0 0 0 2px rgba(45, 212, 191, 0.35);
      }
      .bio-lesson-section h3 {
        margin: 0 0 14px;
        color: #5eead4;
        font-size: 1.22rem;
        border-bottom: 1px solid rgba(45, 212, 191, 0.22);
        padding-bottom: 8px;
      }
      .bio-lesson-section h4 {
        margin: 16px 0 8px;
        color: #f8fafc;
        font-size: 1.02rem;
      }
      .bio-lesson-section ul, .bio-lesson-section ol {
        padding-left: 20px;
        margin: 8px 0 12px;
      }
      .bio-lesson-section li {
        margin-bottom: 6px;
      }
      .bio-lesson-section code {
        background: rgba(45, 212, 191, 0.14);
        color: #5eead4;
        padding: 2px 6px;
        border-radius: 5px;
        font-family: "Fira Code", monospace;
        font-size: 0.9em;
      }
      .bio-grid-2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
        gap: 14px;
        margin: 12px 0;
      }
      .bio-card-block {
        background: rgba(30, 41, 59, 0.55);
        border: 1px solid rgba(148, 163, 184, 0.14);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 12px;
      }

      /* Tableaux des Projections de Fischer & Haworth */
      .bio-table-responsive {
        width: 100%;
        overflow-x: auto;
        margin: 14px 0;
        border-radius: 12px;
        border: 1px solid rgba(45, 212, 191, 0.25);
      }
      .bio-sugar-table {
        width: 100%;
        border-collapse: collapse;
        min-width: 680px;
        background: rgba(15, 23, 42, 0.85);
      }
      .bio-sugar-table thead th {
        background: #0f766e;
        color: #ffffff;
        font-weight: 700;
        text-align: center;
        padding: 12px 14px;
        font-size: 0.92rem;
        border-bottom: 2px solid #2dd4bf;
      }
      .bio-sugar-table thead th:first-child {
        text-align: left;
        width: 24%;
      }
      .bio-sugar-table tbody tr {
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }
      .bio-sugar-table tbody tr:nth-child(even) {
        background: rgba(30, 41, 59, 0.42);
      }
      .sugar-name-cell {
        padding: 14px 16px;
        vertical-align: middle;
      }
      .sugar-title {
        font-size: 1.05rem;
        font-weight: 800;
        color: #ffffff;
      }
      .sugar-sub {
        font-size: 0.86rem;
        font-style: italic;
        color: #5eead4;
        margin-bottom: 6px;
      }
      .sugar-note {
        font-size: 0.82rem;
        color: #cbd5e1;
        margin-top: 3px;
      }
      .sugar-struct-cell {
        padding: 12px 14px;
        text-align: center;
        vertical-align: middle;
        border-left: 1px solid rgba(148, 163, 184, 0.14);
      }
      .svg-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 110px;
      }
      .bio-chem-svg {
        max-width: 100%;
        height: auto;
      }
      .struct-caption {
        margin-top: 6px;
        font-size: 0.8rem;
        color: #cbd5e1;
        line-height: 1.4;
      }
      .no-cycle-badge {
        display: inline-block;
        padding: 8px 14px;
        border-radius: 8px;
        background: rgba(148, 163, 184, 0.12);
        color: #94a3b8;
        font-size: 0.82rem;
        font-style: italic;
      }

      /* Blocs Exercices, Solutions & Pièges */
      .bio-exo-box {
        background: rgba(30, 58, 138, 0.22);
        border-left: 4px solid #38bdf8;
        border-radius: 10px;
        padding: 16px 18px;
        margin-bottom: 14px;
      }
      .bio-solution-box {
        background: rgba(6, 78, 59, 0.24);
        border-left: 4px solid #2dd4bf;
        border-radius: 10px;
        padding: 16px 18px;
      }
      .bio-formula-highlight {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(45, 212, 191, 0.35);
        border-radius: 8px;
        padding: 10px 14px;
        margin: 10px 0;
        color: #5eead4;
        font-weight: 700;
        text-align: center;
      }
      .bio-alert-box {
        background: rgba(185, 28, 28, 0.22);
        border-left: 4px solid #f87171;
        border-radius: 8px;
        padding: 12px 16px;
        margin: 12px 0;
        color: #fecaca;
      }
      .bio-qa-card {
        background: rgba(30, 41, 59, 0.6);
        border: 1px solid rgba(45, 212, 191, 0.2);
        border-radius: 10px;
        padding: 12px 16px;
        margin-bottom: 10px;
      }
      .bio-q {
        margin: 0 0 6px;
        font-weight: 700;
        color: #5eead4;
      }
      .bio-a {
        margin: 0;
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 5. MONTAGE AUTOMATIQUE DANS TA PAGE BIOCHIMIE (TITRES À DROITE + COURS EN BAS)
   * -------------------------------------------------------------------------- */

  function mountBiochimieGlucides() {
    injectStyles();

    // 1. Repérer le panneau de droite ("Les axes de Biochimie") et le panneau du bas ("Résumé complet : Axe 1 : Glucides et lipides")
    const allElements = Array.from(document.querySelectorAll("h1, h2, h3, h4, div, section, aside"));

    const axesHeading = allElements.find(
      el => el.children.length === 0 && el.textContent.trim().includes("Les axes de Biochimie")
    );
    const resumeHeading = allElements.find(
      el => el.children.length === 0 && el.textContent.trim().includes("Résumé complet") && el.textContent.includes("Glucides")
    );

    // Injection des titres cliquables dans le panneau de droite (à côté de la vidéo)
    if (axesHeading && !document.getElementById("bio-glucides-toc")) {
      const rightCard = axesHeading.closest("div[class*='card'], div[class*='panel'], div[class*='axes'], aside") || axesHeading.parentElement;
      if (rightCard) {
        rightCard.insertAdjacentHTML("beforeend", buildRightSidebarTOC());
      }
    }

    // Injection du cours complet dans la zone "Résumé complet : Axe 1 : Glucides et lipides" en dessous
    if (resumeHeading && !document.getElementById("bio-glucides-course")) {
      const bottomBox = resumeHeading.closest("div[class*='resume'], div[class*='summary'], div[class*='content'], section") || resumeHeading.parentElement;
      if (bottomBox) {
        bottomBox.insertAdjacentHTML("beforeend", buildFullCourseHTML());
      }
    }

    // Gestion du clic sur chaque titre à droite -> défilement fluide + surbrillance vers la section du cours
    document.querySelectorAll(".bio-toc-item").forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "true";
      btn.addEventListener("click", () => {
        document.querySelectorAll(".bio-toc-item").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const targetId = btn.getAttribute("data-target");
        const sectionEl = document.getElementById(targetId);
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
          sectionEl.classList.remove("highlight-flash");
          void sectionEl.offsetWidth; // reset animation
          sectionEl.classList.add("highlight-flash");
          setTimeout(() => sectionEl.classList.remove("highlight-flash"), 1800);
        }
      });
    });
  }

  // Exécution au chargement et observation des changements de vue SPA (#disciplines -> Biochimie -> Axe 1)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBiochimieGlucides);
  } else {
    mountBiochimieGlucides();
  }

  const observer = new MutationObserver(() => {
    mountBiochimieGlucides();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Expose aussi une fonction globale au cas où tu veux l'appeler manuellement depuis app.js / script.js
  window.renderBiochimieGlucides = mountBiochimieGlucides;
})();
