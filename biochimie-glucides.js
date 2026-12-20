(function () {
  "use strict";

  const COLORS = {
    bond: "#e2e8f0",
    heavyBond: "#f8fafc",
    carbonNum: "#2dd4bf",
    oh: "#f87171",
    ringO: "#38bdf8",
    text: "#f1f5f9"
  };

  function renderFischerSVG(cfg) {
    const isCetose = cfg.type === "cetose";
    const cList = cfg.carbons || [];
    const stepY = 34;
    const startY = isCetose ? 76 : 46;
    const cx = 95;
    const arm = 34;
    const totalH = startY + cList.length * stepY + 26;

    let svg = `<svg viewBox="0 0 190 ${totalH}" width="180" height="${totalH}" class="bio-chem-svg fischer-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Projection de Fischer">`;

    if (!isCetose) {
      svg += `<text x="${cx}" y="22" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="13" font-family="Inter, sans-serif">CHO</text>`;
      svg += `<line x1="${cx}" y1="27" x2="${cx}" y2="${startY}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    } else {
      svg += `<text x="${cx}" y="20" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="12.5" font-family="Inter, sans-serif">CH<tspan dy="3" font-size="9.5">2</tspan><tspan dy="-3">OH</tspan></text>`;
      svg += `<line x1="${cx}" y1="25" x2="${cx}" y2="48" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      svg += `<text x="${cx - 11}" y="52" text-anchor="end" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">2</text>`;
      svg += `<text x="${cx}" y="54" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="13">C</text>`;
      svg += `<line x1="${cx + 8}" y1="47" x2="${cx + 28}" y2="47" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<line x1="${cx + 8}" y1="51" x2="${cx + 28}" y2="51" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="${cx + 32}" y="53" text-anchor="start" fill="${COLORS.ringO}" font-weight="700" font-size="13">O</text>`;
      svg += `<line x1="${cx}" y1="58" x2="${cx}" y2="${startY}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    }

    cList.forEach((c, i) => {
      const y = startY + i * stepY;
      svg += `<line x1="${cx - arm}" y1="${y}" x2="${cx + arm}" y2="${y}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      svg += `<text x="${cx - 6}" y="${y - 4}" text-anchor="end" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${c.num}</text>`;

      if (c.dir === "R") {
        svg += `<text x="${cx - arm - 5}" y="${y + 4}" text-anchor="end" fill="${COLORS.text}" font-weight="600" font-size="12.5">H</text>`;
        svg += `<text x="${cx + arm + 5}" y="${y + 4}" text-anchor="start" fill="${COLORS.oh}" font-weight="700" font-size="12.5">OH</text>`;
      } else {
        svg += `<text x="${cx - arm - 5}" y="${y + 4}" text-anchor="end" fill="${COLORS.oh}" font-weight="700" font-size="12.5">OH</text>`;
        svg += `<text x="${cx + arm + 5}" y="${y + 4}" text-anchor="start" fill="${COLORS.text}" font-weight="600" font-size="12.5">H</text>`;
      }

      const nextY = i < cList.length - 1 ? y + stepY : y + 24;
      svg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${nextY}" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    });

    const endY = startY + (cList.length > 0 ? (cList.length - 1) * stepY + 38 : 10);
    svg += `<text x="${cx}" y="${endY}" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="12.5" font-family="Inter, sans-serif">CH<tspan dy="3" font-size="9.5">2</tspan><tspan dy="-3">OH</tspan></text>`;
    svg += `</svg>`;
    return svg;
  }

  function renderHaworthSVG(cfg) {
    const formatGroup = (txt, x, y) => {
      if (!txt) return "";
      const isOH = txt.includes("OH") && !txt.includes("CH2OH");
      const color = isOH ? COLORS.oh : COLORS.text;
      const weight = isOH ? "700" : "600";
      if (txt === "CH2OH") {
        return `<text x="${x}" y="${y}" text-anchor="middle" fill="${COLORS.text}" font-weight="700" font-size="11.5">CH<tspan dy="2.5" font-size="8.5">2</tspan><tspan dy="-2.5">OH</tspan></text>`;
      }
      return `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-weight="${weight}" font-size="12">${txt}</text>`;
    };

    if (cfg.ring === "pyranose") {
      const s = cfg.substituents;
      let svg = `<svg viewBox="0 0 225 155" width="215" height="148" class="bio-chem-svg haworth-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cycle Pyranose de Haworth">`;
      svg += `<line x1="84" y1="46" x2="128" y2="46" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      svg += `<line x1="147" y1="53" x2="172" y2="76" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      svg += `<line x1="84" y1="46" x2="52" y2="76" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
      svg += `<polygon points="52,76 78,112 78,116 52,78" fill="${COLORS.heavyBond}"/>`;
      svg += `<line x1="52" y1="76" x2="78" y2="114" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`;
      svg += `<line x1="78" y1="114" x2="146" y2="114" stroke="${COLORS.heavyBond}" stroke-width="3.4"/>`;
      svg += `<line x1="146" y1="114" x2="172" y2="76" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`;
      svg += `<text x="138" y="51" text-anchor="middle" fill="${COLORS.ringO}" font-weight="800" font-size="13.5">O</text>`;

      svg += `<line x1="172" y1="54" x2="172" y2="98" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="180" y="80" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c1.num || "1"}</text>`;
      svg += formatGroup(s.c1.top, 172, 48);
      svg += formatGroup(s.c1.bot, 172, 111);

      svg += `<line x1="146" y1="92" x2="146" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="153" y="109" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c2.num || "2"}</text>`;
      svg += formatGroup(s.c2.top, 146, 87);
      svg += formatGroup(s.c2.bot, 146, 149);

      svg += `<line x1="78" y1="92" x2="78" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="66" y="109" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c3.num || "3"}</text>`;
      svg += formatGroup(s.c3.top, 78, 87);
      svg += formatGroup(s.c3.bot, 78, 149);

      svg += `<line x1="52" y1="54" x2="52" y2="98" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="39" y="80" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c4.num || "4"}</text>`;
      svg += formatGroup(s.c4.top, 52, 48);
      svg += formatGroup(s.c4.bot, 52, 111);

      svg += `<line x1="84" y1="24" x2="84" y2="66" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
      svg += `<text x="73" y="43" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.c5.num || "5"}</text>`;
      svg += formatGroup(s.c5.top, 84, 18);
      svg += formatGroup(s.c5.bot, 84, 79);

      svg += `</svg>`;
      return svg;
    }

    const s = cfg.substituents;
    let svg = `<svg viewBox="0 0 225 155" width="215" height="148" class="bio-chem-svg haworth-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cycle Furanose de Haworth">`;
    svg += `<line x1="56" y1="72" x2="103" y2="41" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    svg += `<line x1="121" y1="41" x2="168" y2="72" stroke="${COLORS.bond}" stroke-width="1.8"/>`;
    svg += `<line x1="56" y1="72" x2="80" y2="114" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`;
    svg += `<line x1="80" y1="114" x2="144" y2="114" stroke="${COLORS.heavyBond}" stroke-width="3.4"/>`;
    svg += `<line x1="144" y1="114" x2="168" y2="72" stroke="${COLORS.heavyBond}" stroke-width="2.8"/>`;
    svg += `<text x="112" y="42" text-anchor="middle" fill="${COLORS.ringO}" font-weight="800" font-size="13.5">O</text>`;

    svg += `<line x1="168" y1="50" x2="168" y2="94" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
    svg += `<text x="176" y="76" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.right.num}</text>`;
    svg += formatGroup(s.right.top, 168, 44);
    svg += formatGroup(s.right.bot, 168, 107);

    svg += `<line x1="144" y1="92" x2="144" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
    svg += `<text x="152" y="110" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.botRight.num}</text>`;
    svg += formatGroup(s.botRight.top, 144, 87);
    svg += formatGroup(s.botRight.bot, 144, 149);

    svg += `<line x1="80" y1="92" x2="80" y2="136" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
    svg += `<text x="67" y="110" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.botLeft.num}</text>`;
    svg += formatGroup(s.botLeft.top, 80, 87);
    svg += formatGroup(s.botLeft.bot, 80, 149);

    svg += `<line x1="56" y1="50" x2="56" y2="94" stroke="${COLORS.bond}" stroke-width="1.6"/>`;
    svg += `<text x="43" y="76" fill="${COLORS.carbonNum}" font-weight="700" font-size="10.5">${s.left.num}</text>`;
    svg += formatGroup(s.left.top, 56, 44);
    svg += formatGroup(s.left.bot, 56, 107);

    svg += `</svg>`;
    return svg;
  }

  const SUGARS_KEY = [
    {
      name: "D-Glucose",
      subtitle: "(Aldohexose)",
      notes: ["Formule : C₆H₁₂O₆", "OH en C5 à droite (Série D)"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH droite | C5: OH droite",
      haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } },
      haworthCaption: "α-D-Glucopyranose (6 sommets) — C1: OH bas, C2: OH bas, C3: OH haut, C4: OH bas, C5: CH₂OH haut"
    },
    {
      name: "D-Galactose",
      subtitle: "(Aldohexose, Épimère C4 du Glc)",
      notes: ["Épimère en C4 du D-Glucose"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] },
      fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH gauche | C5: OH droite",
      haworth: { ring: "pyranose", substituents: { c1: { top: "OH", bot: "H", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "OH", bot: "H", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } },
      haworthCaption: "β-D-Galactopyranose (6 sommets) — C1: OH haut, C2: OH bas, C3: OH haut, C4: OH haut"
    },
    {
      name: "D-Fructose",
      subtitle: "(Cétohexose)",
      notes: ["Fonction cétone C=O en C2", "Pont C2→C5 (Furanose)"],
      fischer: { type: "cetose", carbons: [{ num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] },
      fischerCaption: "C1: CH₂OH | C2: C=O | C3: OH gauche | C4: OH droite | C5: OH droite",
      haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "CH2OH", num: "2" }, botRight: { top: "OH", bot: "H", num: "3" }, botLeft: { top: "H", bot: "OH", num: "4" }, left: { top: "CH2OH", bot: "H", num: "5" } } },
      haworthCaption: "β-D-Fructofuranose (5 sommets) — Cycle C2-C5 avec CH₂OH en C1 (bas) et C6 (haut)"
    },
    {
      name: "D-Ribose",
      subtitle: "(Aldopentose)",
      notes: ["Tous les OH sont à droite", "Constituant de l'ARN"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: OH droite | C3: OH droite | C4: OH droite",
      haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "H", num: "1" }, botRight: { top: "H", bot: "OH", num: "2" }, botLeft: { top: "H", bot: "OH", num: "3" }, left: { top: "CH2OH", bot: "H", num: "4" } } },
      haworthCaption: "β-D-Ribofuranose (5 sommets) ou D-Ribopyranose (6 sommets)"
    },
    {
      name: "D-Xylose",
      subtitle: "(Aldopentose)",
      notes: ["Sucre de bois (Épimère C3 du Ribose)"],
      fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }] },
      fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH droite",
      haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "H", bot: "H", num: "5" } } },
      haworthCaption: "α/β-D-Xylopyranose (Cycle à 6 sommets C1-C5 + O)"
    }
  ];

  const ALL_D_ALDOSES = [
    { name: "D-Glycéraldéhyde", subtitle: "(Aldotriose, C₃H₆O₃)", notes: ["Précurseur de toute la série D (1 seul C*)"], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }] }, fischerCaption: "C2: OH droite", haworth: null, haworthCaption: "Pas de cyclisation stable (3 carbones uniquement)." },
    { name: "D-Érythrose", subtitle: "(Aldotétrose, C₄H₈O₄)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }] }, fischerCaption: "C2: OH droite | C3: OH droite", haworth: { ring: "furanose", substituents: { right: { top: "H", bot: "OH", num: "1" }, botRight: { top: "H", bot: "OH", num: "2" }, botLeft: { top: "H", bot: "OH", num: "3" }, left: { top: "H", bot: "H", num: "4" } } }, haworthCaption: "α-D-Érythrofuranose (5 sommets, pont C1-C4)" },
    { name: "D-Thréose", subtitle: "(Aldotétrose, C₄H₈O₄)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }] }, fischerCaption: "C2: OH gauche | C3: OH droite", haworth: { ring: "furanose", substituents: { right: { top: "H", bot: "OH", num: "1" }, botRight: { top: "OH", bot: "H", num: "2" }, botLeft: { top: "H", bot: "OH", num: "3" }, left: { top: "H", bot: "H", num: "4" } } }, haworthCaption: "α-D-Thréofuranose (5 sommets, pont C1-C4)" },
    { name: "D-Ribose", subtitle: "(Aldopentose, C₅H₁₀O₅)", notes: ["Illustré également au §4"], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }] }, fischerCaption: "C2: OH droite | C3: OH droite | C4: OH droite", haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "H", num: "1" }, botRight: { top: "H", bot: "OH", num: "2" }, botLeft: { top: "H", bot: "OH", num: "3" }, left: { top: "CH2OH", bot: "H", num: "4" } } }, haworthCaption: "β-D-Ribofuranose (5 sommets) / D-Ribopyranose (6 sommets)" },
    { name: "D-Arabinose", subtitle: "(Aldopentose, C₅H₁₀O₅)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }] }, fischerCaption: "C2: OH gauche | C3: OH droite | C4: OH droite", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "OH", bot: "H", num: "2" }, c3: { top: "H", bot: "OH", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "H", bot: "H", num: "5" } } }, haworthCaption: "α-D-Arabinopyranose (6 sommets, pont C1-C5)" },
    { name: "D-Xylose", subtitle: "(Aldopentose, C₅H₁₀O₅)", notes: ["Illustré également au §4"], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }] }, fischerCaption: "C2: OH droite | C3: OH gauche | C4: OH droite", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "H", bot: "H", num: "5" } } }, haworthCaption: "α/β-D-Xylopyranose (6 sommets, pont C1-C5)" },
    { name: "D-Lyxose", subtitle: "(Aldopentose, C₅H₁₀O₅)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }] }, fischerCaption: "C2: OH gauche | C3: OH gauche | C4: OH droite", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "OH", bot: "H", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "H", bot: "H", num: "5" } } }, haworthCaption: "α-D-Lyxopyranose (6 sommets, pont C1-C5)" },
    { name: "D-Allose", subtitle: "(Aldohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: D | C3: D | C4: D | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "H", bot: "OH", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "α-D-Allopyranose (C1, C2, C3, C4 : OH bas)" },
    { name: "D-Altrose", subtitle: "(Aldohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: G | C3: D | C4: D | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "OH", bot: "H", num: "2" }, c3: { top: "H", bot: "OH", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "α-D-Altropyranose (C1 bas, C2 haut, C3 bas, C4 bas)" },
    { name: "D-Glucose", subtitle: "(Aldohexose, C₆H₁₂O₆)", notes: ["Illustré également au §4"], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: D | C3: G | C4: D | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "α-D-Glucopyranose (C1 bas, C2 bas, C3 haut, C4 bas)" },
    { name: "D-Mannose", subtitle: "(Aldohexose, Épimère C2 du Glc)", notes: ["Épimère en C2 du D-Glucose"], fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: G | C3: G | C4: D | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "OH", bot: "H", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "H", bot: "OH", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "α-D-Mannopyranose (C1 bas, C2 haut, C3 haut, C4 bas)" },
    { name: "D-Gulose", subtitle: "(Aldohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "R" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: D | C3: D | C4: G | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "H", bot: "OH", num: "3" }, c4: { top: "OH", bot: "H", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "α-D-Gulopyranose (C1 bas, C2 bas, C3 bas, C4 haut)" },
    { name: "D-Idose", subtitle: "(Aldohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "R" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: G | C3: D | C4: G | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "OH", bot: "H", num: "2" }, c3: { top: "H", bot: "OH", num: "3" }, c4: { top: "OH", bot: "H", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "α-D-Idopyranose (C1 bas, C2 haut, C3 bas, C4 haut)" },
    { name: "D-Galactose", subtitle: "(Aldohexose, C₆H₁₂O₆)", notes: ["Illustré également au §4"], fischer: { type: "aldose", carbons: [{ num: 2, dir: "R" }, { num: 3, dir: "L" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: D | C3: G | C4: G | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "OH", bot: "H", num: "1" }, c2: { top: "H", bot: "OH", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "OH", bot: "H", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "β-D-Galactopyranose (C1 haut, C2 bas, C3 haut, C4 haut)" },
    { name: "D-Talose", subtitle: "(Aldohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "aldose", carbons: [{ num: 2, dir: "L" }, { num: 3, dir: "L" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: G | C3: G | C4: G | C5: D", haworth: { ring: "pyranose", substituents: { c1: { top: "H", bot: "OH", num: "1" }, c2: { top: "OH", bot: "H", num: "2" }, c3: { top: "OH", bot: "H", num: "3" }, c4: { top: "OH", bot: "H", num: "4" }, c5: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "α-D-Talopyranose (C1 bas, C2 haut, C3 haut, C4 haut)" }
  ];

  const ALL_D_CETOSES = [
    { name: "Dihydroxyacétone", subtitle: "(Cétotriose, C₃H₆O₃)", notes: ["Seul ose achiral (0 C*)"], fischer: { type: "cetose", carbons: [] }, fischerCaption: "C1: CH₂OH | C2: C=O | C3: CH₂OH", haworth: null, haworthCaption: "Pas de cyclisation (3 carbones uniquement)." },
    { name: "D-Érythrulose", subtitle: "(Cétotétrose, C₄H₈O₄)", notes: ["1 seul C* en C3 (Série D)"], fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }] }, fischerCaption: "C2: C=O | C3: OH droite", haworth: null, haworthCaption: "Reste majoritairement sous forme linéaire." },
    { name: "D-Ribulose", subtitle: "(Cétopentose, C₅H₁₀O₅)", notes: [], fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }, { num: 4, dir: "R" }] }, fischerCaption: "C2: C=O | C3: OH droite | C4: OH droite", haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "CH2OH", num: "2" }, botRight: { top: "H", bot: "OH", num: "3" }, botLeft: { top: "H", bot: "OH", num: "4" }, left: { top: "H", bot: "H", num: "5" } } }, haworthCaption: "β-D-Ribulofuranose (5 sommets, pont C2-C5)" },
    { name: "D-Xylulose", subtitle: "(Cétopentose, C₅H₁₀O₅)", notes: [], fischer: { type: "cetose", carbons: [{ num: 3, dir: "L" }, { num: 4, dir: "R" }] }, fischerCaption: "C2: C=O | C3: OH gauche | C4: OH droite", haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "CH2OH", num: "2" }, botRight: { top: "OH", bot: "H", num: "3" }, botLeft: { top: "H", bot: "OH", num: "4" }, left: { top: "H", bot: "H", num: "5" } } }, haworthCaption: "β-D-Xylulofuranose (5 sommets, pont C2-C5)" },
    { name: "D-Psicose (Allulose)", subtitle: "(Cétohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: C=O | C3: D | C4: D | C5: D", haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "CH2OH", num: "2" }, botRight: { top: "H", bot: "OH", num: "3" }, botLeft: { top: "H", bot: "OH", num: "4" }, left: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "β-D-Psicofuranose (C2 OH haut, C3 bas, C4 bas)" },
    { name: "D-Fructose", subtitle: "(Cétohexose, C₆H₁₂O₆)", notes: ["Illustré également au §4"], fischer: { type: "cetose", carbons: [{ num: 3, dir: "L" }, { num: 4, dir: "R" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: C=O | C3: G | C4: D | C5: D", haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "CH2OH", num: "2" }, botRight: { top: "OH", bot: "H", num: "3" }, botLeft: { top: "H", bot: "OH", num: "4" }, left: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "β-D-Fructofuranose (C2 OH haut, C3 haut, C4 bas)" },
    { name: "D-Sorbose", subtitle: "(Cétohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "cetose", carbons: [{ num: 3, dir: "R" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: C=O | C3: D | C4: G | C5: D", haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "CH2OH", num: "2" }, botRight: { top: "H", bot: "OH", num: "3" }, botLeft: { top: "OH", bot: "H", num: "4" }, left: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "β-D-Sorbofuranose (C2 OH haut, C3 bas, C4 haut)" },
    { name: "D-Tagatose", subtitle: "(Cétohexose, C₆H₁₂O₆)", notes: [], fischer: { type: "cetose", carbons: [{ num: 3, dir: "L" }, { num: 4, dir: "L" }, { num: 5, dir: "R" }] }, fischerCaption: "C2: C=O | C3: G | C4: G | C5: D", haworth: { ring: "furanose", substituents: { right: { top: "OH", bot: "CH2OH", num: "2" }, botRight: { top: "OH", bot: "H", num: "3" }, botLeft: { top: "OH", bot: "H", num: "4" }, left: { top: "CH2OH", bot: "H", num: "5" } } }, haworthCaption: "β-D-Tagatofuranose (C2 OH haut, C3 haut, C4 haut)" }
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
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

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

  function buildTOCBlock() {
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
        <div class="bio-toc-list">${links}</div>
      </div>
    `;
  }

  function buildFullCourseHTML() {
    return `
      <div class="bio-course-container" id="bio-glucides-course">
        ${buildTOCBlock()}

        <div class="bio-doc-hero">
          <div class="bio-doc-author">OMAR BENAHMED BIOLOGISTE</div>
          <h2 class="bio-doc-title">Biochimie Structurale : Les Glucides</h2>
          <p class="bio-doc-subtitle">
            Structures Linéaires (Fischer) &amp; Cycliques (Haworth), Stéréoisomérie, Propriétés Chimiques, Osides &amp; Exercices Corrigés
          </p>
        </div>

        <div class="bio-part-banner">
          <span>PARTIE 1 : Structure, Formes Linéaires &amp; Cycliques et Stéréoisomérie des Oses</span>
        </div>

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

        <section class="bio-lesson-section" id="glucides-p1-s2">
          <h3>2. Représentation Linéaire de Fischer et Stéréoisomérie</h3>
          <h4>A. Convention de Fischer</h4>
          <p>La chaîne carbonée est présentée verticalement avec le carbone le plus oxydé en haut (<strong>C1</strong> pour les aldoses).</p>
          <p><strong>Série D ou L :</strong> Déterminée par la position du groupement <code>-OH</code> porté par le dernier carbone asymétrique (<code>Cₙ₋₁</code>) :</p>
          <ul>
            <li><strong>Série D :</strong> Le <code>-OH</code> en <code>Cₙ₋₁</code> est situé à <strong>droite</strong>.</li>
            <li><strong>Série L :</strong> Le <code>-OH</code> en <code>Cₙ₋₁</code> est situé à <strong>gauche</strong>.</li>
          </ul>

          <h4>B. Dénombrement des Stéréoisomères</h4>
          <p>Pour une molécule linéaire possédant <strong>N</strong> carbones asymétriques (<code>C*</code>), le nombre d'isomères optiques est donné par <code>2ᴺ</code> :</p>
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
            <li><strong>Énantiomères :</strong> Deux oses images l'un de l'autre dans un miroir plan (ex : <strong>D-Glucose</strong> et <strong>L-Glucose</strong>).</li>
            <li>
              <strong>Épimères :</strong> Deux oses qui ne diffèrent que par la configuration spatiale d'un seul carbone asymétrique :
              <ul>
                <li><strong>D-Glucose</strong> et <strong>D-Mannose</strong> sont épimères en <strong>C2</strong>.</li>
                <li><strong>D-Glucose</strong> et <strong>D-Galactose</strong> sont épimères en <strong>C4</strong>.</li>
              </ul>
            </li>
          </ul>
        </section>

        <section class="bio-lesson-section" id="glucides-p1-s3">
          <h3>3. Insuffisance de la Formule Linéaire et Cyclisation (Haworth)</h3>
          <h4>A. Pourquoi la structure linéaire de Fischer est insuffisante ?</h4>
          <p>Elle n'explique pas la <strong>mutarotation</strong>, l'absence de réaction avec certains réactifs des aldéhydes, ni l'existence des anomères <strong>α</strong> et <strong>β</strong>.</p>

          <h4>B. Formation du cycle (Liaison hémiacétalique)</h4>
          <ul>
            <li><strong>Forme Pyranique (Pyranose) :</strong> Hétérocycle à 6 sommets (5 C et 1 O), pont entre <strong>C1 et C5</strong> pour un aldohexose.</li>
            <li><strong>Forme Furanique (Furanose) :</strong> Hétérocycle à 5 sommets (4 C et 1 O), pont entre <strong>C1 et C4</strong> (aldopentose) ou <strong>C2 et C5</strong> (cétohexose).</li>
          </ul>

          <h4>C. Règles de passage de Fischer à Haworth</h4>
          <ul>
            <li>Groupements à <strong>droite</strong> sur Fischer ⇒ en <strong>bas</strong> sur Haworth.</li>
            <li>Groupements à <strong>gauche</strong> sur Fischer ⇒ en <strong>haut</strong> sur Haworth.</li>
            <li>Série <strong>D</strong> ⇒ <code>-CH₂OH</code> orienté vers le <strong>haut</strong>.</li>
            <li>
              <strong>Anomères α et β :</strong>
              <ul>
                <li><strong>Anomère α :</strong> <code>-OH</code> anomérique vers le <strong>bas</strong> (<em>trans</em> par rapport au <code>-CH₂OH</code> en série D).</li>
                <li><strong>Anomère β :</strong> <code>-OH</code> anomérique vers le <strong>haut</strong> (<em>cis</em> par rapport au <code>-CH₂OH</code> en série D).</li>
              </ul>
            </li>
          </ul>
        </section>

        <section class="bio-lesson-section" id="glucides-p1-s4">
          <h3>4. Structures Comparées des Sucres Clés du Cours (Fischer &amp; Haworth)</h3>
          ${renderSugarTable("Ose / Sucre", SUGARS_KEY)}
        </section>

        <section class="bio-lesson-section" id="glucides-p1-s4bis">
          <h3>4 bis. Catalogue Complet des Oses de la Série D (Aldoses &amp; Cétoses — Fischer &amp; Haworth)</h3>
          <p>Filiation complète des D-aldoses (C3 à C6) et D-cétoses (C3 à C6) avec projections de Fischer et cycles de Haworth.</p>
          <h4>A. Filiation Complète des D-Aldoses</h4>
          ${renderSugarTable("D-Aldose (Classe)", ALL_D_ALDOSES)}
          <h4>B. Filiation Complète des D-Cétoses</h4>
          ${renderSugarTable("D-Cétose (Classe)", ALL_D_CETOSES)}
        </section>

        <section class="bio-lesson-section" id="glucides-p1-s5">
          <h3>5. Exercice Corrigé Détaillé : Loi de Biot &amp; Stéréoisomérie (Type Examen)</h3>
          <div class="bio-exo-box">
            <h4>Énoncé :</h4>
            <p>Le pouvoir rotatoire d'une solution de <strong>D-Xylose</strong> mesuré dans un polarimètre à 20°C (<code>L = 20 cm</code>) est <code>α = +2,85°</code>.</p>
            <ol>
              <li>Écrire la structure du D-Xylose selon Fischer et selon Haworth (forme pyranose).</li>
              <li>Avec <code>[α]ᴰ²⁰ = +19° · ml · g⁻¹ · dm⁻¹</code> : calculer <code>Cₘ</code> (en <code>g/l</code>) puis <code>C</code> (en <code>mol/l</code>) pour <code>C₅H₁₀O₅</code>.</li>
            </ol>
          </div>
          <div class="bio-solution-box">
            <h4>Correction Détaillée</h4>
            <p><strong>1. Structures :</strong> Aldopentose série D ; forme pyranose à 6 sommets (<code>C1-C5 + O</code>).</p>
            <p><strong>2. Loi de Biot :</strong> <code>α = [α]ᴰ²⁰ · Cₘ · L</code> avec <code>L = 20 cm = 2 dm</code>.</p>
            <div class="bio-formula-highlight">Cₘ(g/ml) = 2,85 / (19 × 2) = 0,075 g/ml ⇒ Cₘ = 75 g/l</div>
            <div class="bio-formula-highlight">M(C₅H₁₀O₅) = 150 g/mol ⇒ C = 75 / 150 = 0,5 mol/l</div>
          </div>
        </section>

        <div class="bio-part-banner">
          <span>PARTIE 2 : Propriétés Chimiques des Oses, Diholosides &amp; Polyholosides</span>
        </div>

        <section class="bio-lesson-section" id="glucides-p2-s1">
          <h3>1. Propriétés Chimiques Principales des Oses</h3>
          <h4>A. Réactions d'Oxydo-Réduction</h4>
          <ul>
            <li><strong>Réduction en polyols :</strong> Aldose ⇒ 1 polyol (D-Glucose ⇒ D-Sorbitol) ; Cétose ⇒ 2 polyols épimères en C2 (D-Fructose ⇒ D-Sorbitol + D-Mannitol).</li>
            <li><strong>Oxydation douce (<code>I₂/OH⁻</code> ou <code>Br₂</code>) :</strong> Aldose ⇒ acide aldonique.</li>
            <li><strong>Oxydation forte (<code>HNO₃</code>) :</strong> Oxyde C1 et le groupement terminal ⇒ diacide (acide aldarique).</li>
            <li><strong>Pouvoir réducteur :</strong> Réduit la liqueur de Fehling (<code>Cu²⁺ → Cu₂O</code> rouge brique) si l'OH anomérique est libre.</li>
          </ul>
          <h4>B. Kiliani-Fischer &amp; Osazones</h4>
          <ul>
            <li><strong>Kiliani-Fischer :</strong> Allonge la chaîne d'un carbone (2 épimères en C2).</li>
            <li><strong>Osazones :</strong> D-Glucose, D-Mannose et D-Fructose donnent la <strong>même osazone</strong>.</li>
          </ul>
          <div class="bio-alert-box">
            <strong>Règle d'examen :</strong> D-Glucose, D-Mannose et D-Fructose forment la même osazone car ils partagent la même configuration en C3, C4, C5 et C6.
          </div>
          <h4>C. Perméthylation &amp; Oxydation Périodique (HIO₄)</h4>
          <ul>
            <li><strong>Perméthylation :</strong> Identifie les positions libres et celles engagées dans la liaison osidique.</li>
            <li><strong>Oxydation périodique :</strong> <code>-CH₂OH</code> terminal libre ⇒ <code>HCHO</code> ; <code>-CHOH-</code> ou <code>-CHO</code> ⇒ <code>HCOOH</code>.</li>
          </ul>
        </section>

        <section class="bio-lesson-section" id="glucides-p2-s2">
          <h3>2. Structure et Propriétés des Osides (Diholosides et Polyholosides)</h3>
          <ul>
            <li><strong>Diholosides réducteurs :</strong> Maltose <code>α-D-Glc(1→4)D-Glc</code>, Cellobiose <code>β-D-Glc(1→4)D-Glc</code>, Lactose <code>β-D-Gal(1→4)D-Glc</code>.</li>
            <li><strong>Diholoside non réducteur :</strong> Saccharose <code>α-D-Glucopyranosyl-(1→2)-β-D-Fructofuranoside</code> (pas de réduction de Fehling ni de mutarotation).</li>
            <li><strong>Polyholosides :</strong> Amidon (amylose <code>α1→4</code> + amylopectine <code>α1→4, α1→6</code>), Glycogène (très ramifié <code>α1→4, α1→6</code>), Cellulose (<code>β1→4</code>), Inuline (fructosane <code>β1→2</code>).</li>
          </ul>
        </section>

        <section class="bio-lesson-section" id="glucides-p2-s3">
          <h3>3. Exercice Corrigé Type Examen (Sujet Récurrent - Faculté Nador)</h3>
          <div class="bio-exo-box">
            <p>Un tétraholoside (Gal, Glc, Man, Fru) réduit Fehling mais est inactif à <code>I₂</code> alcalin. L'hydrolysat donne acide galactonique, mannonique, gluconique et un 4<sup>ème</sup> composé donnant une glucosazone. La β-glucosidase libère le Lactose. Perméthylation : 2,3,4,6-tétra-Me-Gal ; 2,3,6-tri-Me-Glc ; 2,3,5-tri-Me-Man ; 1,3,4-tri-Me-Fru.</p>
          </div>
          <div class="bio-solution-box">
            <p>Le 4<sup>ème</sup> ose est le D-Fructose (cétose). L'extrémité réductrice est le Fructose libre en C2, et l'enchaînement est :</p>
            <div class="bio-formula-highlight">β-D-Galactopyranosyl-(1→4)-β-D-Glucopyranosyl-(1→6)-β-D-Mannofuranosyl-(1→6)-β-D-Fructofuranose</div>
          </div>
        </section>

        <section class="bio-lesson-section" id="glucides-p2-s4">
          <h3>4. Astuces, Pièges d'Examen et Questions Récurrentes</h3>
          <ul>
            <li><strong>D/L ≠ (+)/(-) :</strong> La série D/L dépend de <code>Cₙ₋₁</code> en Fischer, jamais du signe du pouvoir rotatoire.</li>
            <li><strong>Saccharose :</strong> Liaison entre les deux carbones anomériques ⇒ non réducteur.</li>
            <li><strong>Nombre de stéréoisomères :</strong> <code>2ⁿ⁻²</code> pour un aldose linéaire, <code>2ⁿ⁻³</code> pour un cétose linéaire.</li>
          </ul>
        </section>
      </div>
    `;
  }

  function injectStyles() {
    if (document.getElementById("bio-glucides-styles")) return;
    const style = document.createElement("style");
    style.id = "bio-glucides-styles";
    style.textContent = `
      .bio-toc-box {
        margin: 16px 0 20px;
        background: rgba(15, 29, 44, 0.92);
        border: 1px solid rgba(45, 212, 191, 0.3);
        border-radius: 14px;
        padding: 16px;
      }
      .bio-toc-header { margin-bottom: 12px; border-bottom: 1px solid rgba(148, 163, 184, 0.16); padding-bottom: 8px; }
      .bio-toc-kicker { display: block; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; color: #2dd4bf; text-transform: uppercase; }
      .bio-toc-header h4 { margin: 4px 0 0; font-size: 1rem; color: #f8fafc; font-weight: 700; }
      .bio-toc-list { display: flex; flex-direction: column; gap: 6px; max-height: 320px; overflow-y: auto; }
      .bio-toc-item {
        display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
        background: rgba(30, 41, 59, 0.6); border: 1px solid rgba(148, 163, 184, 0.16);
        border-radius: 9px; padding: 9px 12px; color: #e2e8f0; font-size: 0.84rem; cursor: pointer;
      }
      .bio-toc-item:hover, .bio-toc-item.active { background: rgba(20, 184, 166, 0.2); border-color: #2dd4bf; color: #fff; }
      .bio-toc-badge { font-size: 0.7rem; font-weight: 800; padding: 2px 6px; border-radius: 5px; background: rgba(45, 212, 191, 0.22); color: #5eead4; }
      .bio-toc-text { flex: 1; line-height: 1.3; }
      .bio-toc-arrow { color: #2dd4bf; font-weight: 700; }

      .bio-course-container { color: #e2e8f0; line-height: 1.7; font-size: 0.96rem; margin-top: 16px; width: 100%; }
      .bio-doc-hero { background: linear-gradient(135deg, rgba(13, 148, 136, 0.22), rgba(15, 23, 42, 0.92)); border: 1px solid rgba(45, 212, 191, 0.35); border-radius: 14px; padding: 22px 24px; margin-bottom: 20px; }
      .bio-doc-author { font-size: 0.76rem; font-weight: 800; letter-spacing: 0.1em; color: #2dd4bf; margin-bottom: 4px; }
      .bio-doc-title { margin: 0 0 8px; font-size: 1.55rem; color: #fff; font-weight: 800; }
      .bio-doc-subtitle { margin: 0; color: #cbd5e1; font-size: 0.92rem; }
      .bio-part-banner { background: linear-gradient(90deg, #0f766e, #115e59); color: #fff; font-weight: 800; font-size: 1.05rem; padding: 13px 18px; border-radius: 10px; margin: 24px 0 16px; border-left: 5px solid #2dd4bf; }
      .bio-lesson-section { background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.16); border-radius: 14px; padding: 20px 22px; margin-bottom: 18px; scroll-margin-top: 80px; }
      .bio-lesson-section h3 { margin: 0 0 12px; color: #5eead4; font-size: 1.2rem; border-bottom: 1px solid rgba(45, 212, 191, 0.22); padding-bottom: 8px; }
      .bio-lesson-section h4 { margin: 14px 0 8px; color: #f8fafc; font-size: 1.02rem; }
      .bio-lesson-section ul, .bio-lesson-section ol { padding-left: 20px; margin: 8px 0 12px; }
      .bio-lesson-section li { margin-bottom: 6px; }
      .bio-lesson-section code { background: rgba(45, 212, 191, 0.14); color: #5eead4; padding: 2px 6px; border-radius: 5px; font-size: 0.9em; }
      .bio-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin: 12px 0; }
      .bio-card-block { background: rgba(30, 41, 59, 0.58); border: 1px solid rgba(148, 163, 184, 0.14); border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; }

      .bio-table-responsive { width: 100%; overflow-x: auto; margin: 14px 0; border-radius: 12px; border: 1px solid rgba(45, 212, 191, 0.25); }
      .bio-sugar-table { width: 100%; border-collapse: collapse; min-width: 660px; background: rgba(15, 23, 42, 0.88); }
      .bio-sugar-table thead th { background: #0f766e; color: #fff; font-weight: 700; text-align: center; padding: 11px 14px; font-size: 0.9rem; border-bottom: 2px solid #2dd4bf; }
      .bio-sugar-table thead th:first-child { text-align: left; width: 24%; }
      .bio-sugar-table tbody tr { border-bottom: 1px solid rgba(148, 163, 184, 0.16); }
      .sugar-name-cell { padding: 12px 14px; vertical-align: middle; }
      .sugar-title { font-size: 1.02rem; font-weight: 800; color: #fff; }
      .sugar-sub { font-size: 0.84rem; font-style: italic; color: #5eead4; margin-bottom: 4px; }
      .sugar-note { font-size: 0.8rem; color: #cbd5e1; margin-top: 2px; }
      .sugar-struct-cell { padding: 10px 12px; text-align: center; vertical-align: middle; border-left: 1px solid rgba(148, 163, 184, 0.14); }
      .svg-wrapper { display: flex; justify-content: center; align-items: center; min-height: 105px; }
      .struct-caption { margin-top: 6px; font-size: 0.78rem; color: #cbd5e1; line-height: 1.35; }
      .no-cycle-badge { display: inline-block; padding: 8px 12px; border-radius: 8px; background: rgba(148, 163, 184, 0.12); color: #94a3b8; font-size: 0.8rem; font-style: italic; }

      .bio-exo-box { background: rgba(30, 58, 138, 0.24); border-left: 4px solid #38bdf8; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; }
      .bio-solution-box { background: rgba(6, 78, 59, 0.26); border-left: 4px solid #2dd4bf; border-radius: 10px; padding: 14px 16px; }
      .bio-formula-highlight { background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(45, 212, 191, 0.35); border-radius: 8px; padding: 10px 14px; margin: 10px 0; color: #5eead4; font-weight: 700; text-align: center; }
      .bio-alert-box { background: rgba(185, 28, 28, 0.24); border-left: 4px solid #f87171; border-radius: 8px; padding: 12px 16px; margin: 12px 0; color: #fecaca; }
    `;
    document.head.appendChild(style);
  }

  let isCourseOpen = false;

  function findExplorerContainer() {
    return (
      document.querySelector("#explorateur .explorer-container") ||
      document.querySelector(".explorer-container") ||
      document.querySelector("#explorateur .explorer-workspace") ||
      document.querySelector("#explorateur")
    );
  }

  function bindTOCClicks() {
    document.querySelectorAll(".bio-toc-item").forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "true";
      btn.addEventListener("click", () => {
        document.querySelectorAll(".bio-toc-item").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const targetEl = document.getElementById(btn.getAttribute("data-target"));
        if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function mountCourseIntoContainer(target) {
    injectStyles();
    const container = target || findExplorerContainer();
    if (!container) return null;

    let courseEl = document.getElementById("bio-glucides-course");
    if (!courseEl) {
      container.insertAdjacentHTML("beforeend", buildFullCourseHTML());
      courseEl = document.getElementById("bio-glucides-course");
    } else if (!container.contains(courseEl)) {
      container.appendChild(courseEl);
    }

    bindTOCClicks();
    return courseEl;
  }

  function isBiochimieActive() {
    const explorer = document.querySelector("#explorateur");
    if (!explorer) return false;
    const text = (explorer.textContent || "").toLowerCase();
    return text.includes("biochimie");
  }

  function isOnCourseSubscreen() {
    const explorer = document.querySelector("#explorateur");
    if (!explorer) return false;
    const text = (explorer.textContent || "").toLowerCase();
    return text.includes("retour aux sections") && isBiochimieActive();
  }

  function syncCourseVisibility(shouldScroll = false) {
    const courseEl = document.getElementById("bio-glucides-course");
    if (isCourseOpen && isOnCourseSubscreen()) {
      const mounted = mountCourseIntoContainer();
      if (mounted) {
        mounted.style.display = "block";
        mounted.style.visibility = "visible";
        if (shouldScroll) {
          mounted.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } else if (courseEl) {
      courseEl.style.display = "none";
    }
  }

  document.addEventListener(
    "click",
    (e) => {
      const clicked = e.target.closest("button, a, [role='button'], div, section");
      if (!clicked) return;
      const txt = (clicked.textContent || "").trim().toLowerCase();

      if (
        txt.includes("retour aux sections") ||
        txt.includes("retour aux branches") ||
        txt.includes("travaux dirigés") ||
        txt.includes("examens") ||
        txt.includes("quiz")
      ) {
        isCourseOpen = false;
        syncCourseVisibility(false);
        return;
      }

      if (
        isBiochimieActive() &&
        (txt.includes("ouvrir le cours") ||
          txt === "cours" ||
          txt.includes("cours complets"))
      ) {
        isCourseOpen = true;
        setTimeout(() => syncCourseVisibility(true), 120);
      }
    },
    true
  );

  const observer = new MutationObserver(() => {
    if (isCourseOpen && isOnCourseSubscreen()) {
      const el = document.getElementById("bio-glucides-course");
      if (!el || el.style.display === "none") {
        syncCourseVisibility(false);
      }
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.renderBiochimieGlucides = (target) => {
    isCourseOpen = true;
    if (target) {
      const mounted = mountCourseIntoContainer(target);
      if (mounted) {
        mounted.style.display = "block";
        mounted.style.visibility = "visible";
      }
      return mounted;
    }
    syncCourseVisibility(true);
  };
  window.hideBiochimieGlucides = () => {
    isCourseOpen = false;
    syncCourseVisibility(false);
  };
})();