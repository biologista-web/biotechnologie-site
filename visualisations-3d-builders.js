export function buildScene(THREE, topic, state) {
  const root = new THREE.Group();
  const animated = [];
  const palette = {
    cyan: 0x38bdf8,
    teal: 0x2dd4bf,
    amber: 0xfbbf24,
    pink: 0xf472b6,
    green: 0x4ade80,
    purple: 0xa78bfa,
    red: 0xef4444,
    slate: 0x94a3b8,
    white: 0xe2e8f0
  };

  function material(color, opacity, extra) {
    return new THREE.MeshStandardMaterial(Object.assign({
      color,
      roughness: 0.48,
      metalness: 0.08,
      transparent: opacity !== undefined && opacity < 1,
      opacity: opacity === undefined ? 1 : opacity
    }, extra || {}));
  }

  function sphere(name, position, radius, color, opacity) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 24, 16),
      material(color, opacity)
    );
    mesh.name = name;
    mesh.position.set(position[0], position[1], position[2] || 0);
    root.add(mesh);
    return mesh;
  }

  function box(name, position, size, color, opacity) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(size[0], size[1], size[2]),
      material(color, opacity)
    );
    mesh.name = name;
    mesh.position.set(position[0], position[1], position[2] || 0);
    root.add(mesh);
    return mesh;
  }

  function cylinder(name, start, end, radius, color, opacity, radialSegments) {
    const from = new THREE.Vector3(start[0], start[1], start[2] || 0);
    const to = new THREE.Vector3(end[0], end[1], end[2] || 0);
    const direction = new THREE.Vector3().subVectors(to, from);
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, direction.length(), radialSegments || 12),
      material(color, opacity)
    );
    mesh.name = name;
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    root.add(mesh);
    return mesh;
  }

  function line(name, points, color, width) {
    const geometry = new THREE.BufferGeometry().setFromPoints(
      points.map((point) => new THREE.Vector3(point[0], point[1], point[2] || 0))
    );
    const mesh = new THREE.Line(
      geometry,
      new THREE.LineBasicMaterial({ color, linewidth: width || 2 })
    );
    mesh.name = name;
    root.add(mesh);
    return mesh;
  }

  function label(text, position, color) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "rgba(3, 10, 24, 0.86)";
    context.roundRect(4, 12, 504, 104, 24);
    context.fill();
    context.strokeStyle = `#${color.toString(16).padStart(6, "0")}`;
    context.lineWidth = 4;
    context.stroke();
    context.fillStyle = "#f8fafc";
    context.font = "bold 38px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, 256, 64, 470);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
    sprite.position.set(position[0], position[1], position[2] || 0);
    sprite.scale.set(2.55, 0.64, 1);
    root.add(sprite);
    return sprite;
  }

  function arrow(name, from, to, color) {
    const origin = new THREE.Vector3(from[0], from[1], from[2] || 0);
    const target = new THREE.Vector3(to[0], to[1], to[2] || 0);
    const direction = target.clone().sub(origin);
    const helper = new THREE.ArrowHelper(direction.clone().normalize(), origin, direction.length(), color, 0.22, 0.14);
    helper.name = name;
    root.add(helper);
    return helper;
  }

  function addBase(text) {
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.2, 0.12, 64),
      material(0x0f1b30, 0.95, { metalness: 0.28 })
    );
    base.position.y = -2.35;
    root.add(base);
    if (text) label(text, [0, -2.05, 0], palette.cyan);
  }

  function setVectorPosition(mesh, position) {
    mesh.position.set(position[0], position[1], position[2] || 0);
  }

  function buildMolecule() {
    const scene = topic.scene;
    let atoms;
    if (scene === "sugar" && state.form === 0) {
      atoms = [
        [-2.4, 0, 0, palette.cyan, "C"], [-1.6, 0.1, 0, palette.cyan, "C"],
        [-0.8, -0.05, 0, palette.cyan, "C"], [0, 0.1, 0, palette.cyan, "C"],
        [0.8, -0.05, 0, palette.cyan, "C"], [1.6, 0.1, 0, palette.cyan, "C"],
        [-2.95, 0.7, 0, palette.red, "O"], [-1.6, 0.85, 0, palette.red, "O"],
        [-0.8, -0.8, 0, palette.red, "O"], [0, 0.9, 0, palette.red, "O"],
        [0.8, -0.8, 0, palette.red, "O"], [1.6, 0.9, 0, palette.red, "O"]
      ];
    } else if (scene === "sugar" || scene === "glycoside") {
      atoms = [
        [-1.25, 0.25, 0, palette.cyan, "C"], [-0.62, 0.85, 0, palette.cyan, "C"],
        [0.18, 0.60, 0, palette.cyan, "C"], [0.82, 0.02, 0, palette.cyan, "C"],
        [0.25, -0.75, 0, palette.cyan, "C"], [-0.72, -0.72, 0, palette.red, "O"],
        [-1.92, 0.8, 0, palette.red, "O"], [-0.55, 1.65, 0, palette.red, "O"],
        [0.62, 1.28, 0, palette.red, "O"], [1.55, 0.00, 0, palette.red, "O"],
        [0.78, -1.55, 0, palette.red, "O"]
      ];
    } else if (scene === "ionic") {
      atoms = [[-1.15, 0, 0, palette.cyan, "Na⁺"], [1.15, 0, 0, palette.pink, "Cl⁻"]];
    } else if (scene === "molecule") {
      atoms = [
        [0, 0, 0, palette.red, "O"],
        [-0.78, -0.35, 0, palette.white, "H"],
        [0.78, -0.35, 0, palette.white, "H"]
      ];
    } else {
      atoms = [
        [-1.2, 0, 0, palette.cyan, "A"], [0, 0, 0, palette.amber, "X"],
        [1.2, 0, 0, palette.green, "B"], [0, 1.12, 0, palette.pink, "E"]
      ];
    }

    atoms.forEach((atom) => sphere(`atom-${atom[4]}`, [atom[0], atom[1], atom[2]], atom[4] === "O" ? 0.25 : 0.31, atom[3]));
    const bonds = scene === "sugar" && state.form === 0
      ? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]]
      : scene === "sugar" || scene === "glycoside"
        ? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [1, 7], [2, 8], [3, 9], [4, 10]]
        : scene === "molecule"
          ? [[0, 1], [0, 2]]
          : [];
    bonds.forEach(([a, b]) => cylinder("liaison covalente", atoms[a], atoms[b], 0.075, palette.slate));

    if (scene === "ionic") {
      label("Transfert d'un électron", [0, 1.75, 0], palette.amber);
      const electron = sphere("électron transféré", [-0.8, 0.45, 0.5], 0.12, palette.amber);
      animated.push((time) => setVectorPosition(electron, [-0.8 + (Math.sin(time * 1.2) + 1) * 0.9, 0.45, 0.5]));
      label("Na⁺", [-1.15, -0.75, 0], palette.cyan);
      label("Cl⁻", [1.15, -0.75, 0], palette.pink);
    }
    if (scene === "molecularOrbital") {
      sphere("recouvrement liant", [0, 0, 0], 0.65, palette.green, 0.36);
      sphere("orbitale atomique gauche", [-0.9, 0.15, 0], 0.7, palette.cyan, 0.25);
      sphere("orbitale atomique droite", [0.9, 0.15, 0], 0.7, palette.pink, 0.25);
    }
    if (scene === "sugar") {
      label("Carbone anomérique", [0.8, 1.8, 0], palette.amber);
      if (state.form !== 0) root.rotation.z = Math.PI / 3;
    }
    if (scene === "glycoside") {
      for (let i = 0; i < state.branching; i++) {
        const x = -1.6 + i * 0.62;
        cylinder("liaison α(1→4)", [x, -1.25, 0], [x + 0.45, -1.55, 0], 0.08, palette.amber);
        sphere("branche glycogène", [x + 0.56, -1.18, 0], 0.2, palette.purple);
      }
    }
    if (scene === "reaction") {
      arrow("transfert électronique", [-1.3, -1.2, 0], [0.9, -1.2, 0], palette.amber);
      label("Ose → produit oxydé", [0, 1.8, 0], palette.green);
    }
    if (scene === "molecule") {
      for (let i = 0; i < state.lonePairs; i++) {
        sphere("doublet non liant", [-0.12 + i * 0.24, 0.9 + (i % 2) * 0.35, 0.25], 0.15, palette.pink);
      }
      label("H₂O • géométrie coudée", [0, 1.95, 0], palette.green);
    }
    addBase(scene === "sugar" ? (state.form === 0 ? "Forme ouverte (Fischer)" : "Forme cyclique (Haworth)") : "Liaisons et géométrie moléculaire");
  }

  function buildMembrane() {
    const headsA = [];
    const headsB = [];
    const tails = [];
    for (let i = 0; i < 13; i++) {
      const x = -3.1 + i * 0.52;
      headsA.push(sphere("tête hydrophile externe", [x, 0.72, 0], 0.17, palette.cyan));
      headsB.push(sphere("tête hydrophile interne", [x, -0.72, 0], 0.17, palette.cyan));
      tails.push(cylinder("queues hydrophobes", [x, 0.56, 0], [x, -0.56, 0], 0.055, palette.amber));
    }
    const channel = box("canal transmembranaire", [0, 0, 0.25], [0.42, 1.75, 0.45], palette.purple, 0.72);
    const particles = [];
    for (let i = 0; i < 9; i++) {
      particles.push(sphere(i % 2 ? "Na+" : "K+", [-2.7 + i * 0.68, 1.5, 0.45], 0.12, i % 2 ? palette.pink : palette.green));
    }
    label(topic.id === "bio-lipides" ? "Auto-assemblage amphiphile" : "Gradient • transport sélectif", [0, 1.9, 0], palette.cyan);
    animated.push((time) => {
      const parameterKey = topic.parameter && topic.parameter.key;
      const parameter = parameterKey ? state[parameterKey] : 50;
      const motionFactor = parameterKey === "temperature"
        ? 0.45 + Number(parameter) / 45
        : 0.25 + Number(parameter) / 100;
      particles.forEach((particle, i) => {
        const y = 1.55 - ((time * motionFactor * (0.25 + i * 0.015) + i * 0.37) % 3.1);
        setVectorPosition(particle, [-2.7 + i * 0.68, y, 0.45]);
      });
      channel.scale.x = 0.85 + Math.sin(time) * 0.08;
      tails.forEach((tail, i) => { tail.rotation.z = Math.sin(time * motionFactor + i) * 0.025; });
    });
    addBase("Bicouche phospholipidique");
  }

  function buildProtein() {
    const points = [];
    for (let i = 0; i <= 50; i++) {
      const t = i / 50;
      points.push(new THREE.Vector3(-2.8 + t * 5.6, Math.sin(t * Math.PI * 8) * (0.45 + 0.28 * Math.sin(t * Math.PI)), Math.cos(t * Math.PI * 8) * 0.55));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const chain = new THREE.Mesh(new THREE.TubeGeometry(curve, 100, 0.11, 8, false), material(palette.pink));
    root.add(chain);
    for (let i = 0; i < 14; i++) {
      const p = curve.getPoint(i / 13);
      const residue = sphere("résidu d'acide aminé", [p.x, p.y, p.z], 0.16, [palette.cyan, palette.amber, palette.green][i % 3]);
      residue.userData.phase = i;
    }
    label("Séquence → conformation 3D", [0, 1.85, 0], palette.pink);
    animated.push((time) => { chain.rotation.y = Math.sin(time * 0.3) * 0.12; });
    addBase("Repliement protéique schématique");
  }

  function buildPathway() {
    const stages = [
      [-2.7, "Glucose", palette.amber],
      [-1.25, "Pyruvate", palette.cyan],
      [0.2, "Krebs", palette.purple],
      [1.65, "Chaîne e⁻", palette.pink],
      [3.0, "ATP", palette.green]
    ];
    stages.forEach(([x, name, color], index) => {
      const node = sphere(name, [x, index % 2 ? -0.15 : 0.25, 0], 0.48, color, 0.72);
      node.scale.set(1.25, 0.8, 0.65);
      label(name, [x, 0.98, 0.15], color);
      if (index < stages.length - 1) {
        arrow("flux métabolique", [x + 0.55, index % 2 ? -0.15 : 0.25, 0.2], [stages[index + 1][0] - 0.55, index % 2 ? 0.25 : -0.15, 0.2], palette.white);
      }
    });
    const proton = sphere("proton H+", [-1.1, 1.6, 0.35], 0.09, palette.pink);
    animated.push((time) => { proton.position.x = -1.2 + ((time * 0.4) % 2.7); });
    label("Cytosol → matrice → membrane interne", [0, 2.0, 0], palette.cyan);
    addBase("Oxydation du glucose • synthèse d'ATP");
  }

  function buildEnzyme() {
    const enzyme = sphere("enzyme", [-0.6, 0, 0], 1.18, palette.teal);
    enzyme.scale.set(1.35, 0.92, 0.62);
    const pocket = sphere("site actif", [0.25, 0.32, 0.52], 0.43, palette.purple, 0.75);
    const substrate = sphere("substrat", [2.4, 0.2, 0.3], 0.32, palette.amber);
    const productA = sphere("produit A", [2.5, -0.75, 0.4], 0.22, palette.green);
    const productB = sphere("produit B", [3.0, -0.55, 0.4], 0.2, palette.pink);
    label("Complexe enzyme-substrat", [-0.1, 1.7, 0], palette.teal);
    animated.push((time) => {
      const concentration = Math.max(0, Math.min(1, Number(state.substrate || 0) / 100));
      const progress = (Math.sin(time * (0.25 + concentration) + concentration) + 1) / 2;
      setVectorPosition(substrate, [2.3 - progress * 1.9, 0.2, 0.3]);
      setVectorPosition(productA, [0.25 + progress * 2.2, -0.8, 0.4]);
      setVectorPosition(productB, [0.7 + progress * 2.2, -0.55, 0.4]);
      pocket.scale.setScalar(0.9 + progress * 0.2);
    });
    addBase("Substrat ⇌ site actif → produits");
  }

  function buildInstrument() {
    const scene = topic.scene;
    if (scene === "microscope") {
      box("socle du microscope", [0, -1.7, 0], [2.8, 0.25, 1.4], palette.slate);
      cylinder("potence", [-0.95, -0.15, 0], [-0.75, 1.55, 0], 0.16, palette.slate);
      cylinder("tube optique", [-0.65, 1.35, 0], [0.8, 1.25, 0], 0.19, palette.white);
      cylinder("oculaire", [0.8, 1.25, 0], [1.35, 1.25, 0], 0.22, palette.purple);
      const objective = cylinder("objectif", [-0.35, 0.8, 0], [-0.35, 0.18, 0], 0.19, palette.cyan);
      box("platine", [0.2, -0.05, 0], [1.6, 0.12, 0.9], palette.slate);
      sphere("échantillon", [0.2, 0.1, 0], 0.15, palette.green);
      cylinder("rayon lumineux", [0.2, -1.4, 0], [0.2, 0.2, 0], 0.025, palette.amber, 0.9);
      animated.push(() => {
        const magnification = Math.max(40, Number(state.magnification || 40));
        objective.scale.set(0.75 + magnification / 1000, 0.8, 0.75 + magnification / 1000);
      });
      label("Source → condenseur → objectif → oculaire", [0, 2.05, 0], palette.amber);
    } else if (scene === "dilution") {
      cylinder("fiole jaugée", [-0.6, -1.5, 0], [-0.6, 1.2, 0], 0.72, palette.cyan, 0.25, 32);
      cylinder("pipette", [1.5, 1.65, 0], [0.7, 0.1, 0], 0.08, palette.amber);
      const solutes = [];
      for (let i = 0; i < 20; i++) solutes.push(sphere("soluté", [-0.6 + Math.sin(i * 5) * 0.5, -0.9 + (i % 6) * 0.32, Math.cos(i * 4) * 0.28], 0.065, palette.pink));
      animated.push(() => {
        const factor = Math.max(1, Number(state.dilution || 1));
        solutes.forEach((solute, i) => { solute.visible = i < Math.ceil(20 / factor); });
      });
      label("CiVi = CfVf", [-0.2, 1.9, 0], palette.green);
    } else if (scene === "extraction") {
      cylinder("ampoule à décanter", [0, 1.4, 0], [0, -1.25, 0], 0.9, palette.slate, 0.28, 32);
      sphere("ampoule sphérique", [0, 0, 0], 1.0, palette.slate, 0.16);
      cylinder("phase aqueuse", [0, 0.8, 0], [0, 0.05, 0], 0.78, palette.cyan, 0.54, 32);
      cylinder("phase organique", [0, -0.08, 0], [0, -0.8, 0], 0.78, palette.amber, 0.54, 32);
      cylinder("robinet", [0, -1.1, 0], [0, -1.7, 0], 0.12, palette.slate);
      const solutes = [];
      for (let i = 0; i < 12; i++) solutes.push(sphere("soluté en partage", [-0.65 + (i % 4) * 0.4, -0.55 + Math.floor(i / 4) * 0.34, 0.4], 0.075, palette.pink));
      animated.push(() => {
        const organicCount = Math.round(12 * Number(state.partition || 0) / 100);
        solutes.forEach((solute, i) => {
          const organic = i < organicCount;
          solute.position.y = organic ? -0.58 + (i % 3) * 0.17 : 0.22 + (i % 3) * 0.17;
        });
      });
      label("Décantation • coefficient de partage", [0, 1.9, 0], palette.amber);
    } else if (scene === "ccm") {
      box("plaque de silice", [0, 0, 0], [2.5, 3.7, 0.12], palette.slate, 0.38);
      box("cuve d'élution", [0, -0.35, -0.4], [3.1, 3.4, 0.1], palette.cyan, 0.15);
      line("front de l'éluant", [[-1.15, 1.2, 0.1], [1.15, 1.2, 0.1]], palette.cyan);
      line("ligne de dépôt", [[-1.15, -1.25, 0.1], [1.15, -1.25, 0.1]], palette.white);
      const spots = [];
      for (let i = 0; i < 9; i++) spots.push(sphere("analyte sur plaque", [-0.75 + (i % 3) * 0.75, -1.1, 0.2], 0.11, [palette.pink, palette.green, palette.amber][i % 3]));
      animated.push((time) => {
        const solventFactor = 0.05 + Number(state.eluent || 0) / 100 * 0.22;
        spots.forEach((spot, i) => setVectorPosition(spot, [-0.75 + (i % 3) * 0.75, -1.1 + ((time * (solventFactor + i * 0.012)) % 2.15), 0.2]));
      });
      label("Rf = distance soluté / distance front", [0, 2.15, 0], palette.green);
    } else if (scene === "hplc") {
      cylinder("colonne HPLC", [0, 1.8, 0], [0, -1.7, 0], 0.52, palette.cyan, 0.2, 32);
      for (let i = 0; i < 44; i++) sphere("phase stationnaire C18", [-0.38 + (i % 4) * 0.25, -1.45 + Math.floor(i / 4) * 0.29, 0.26], 0.09, palette.amber);
      cylinder("tubulure haute pression", [-2.3, 1.5, 0], [-0.1, 1.5, 0], 0.08, palette.slate);
      cylinder("détecteur", [0, -1.8, 0], [1.2, -1.8, 0], 0.1, palette.purple);
      for (let i = 0; i < 12; i++) {
        const particle = sphere("analyte", [-0.12 + (i % 3) * 0.1, 1.5 - i * 0.22, 0.43], 0.1, [palette.cyan, palette.green, palette.pink][i % 3]);
        animated.push((time) => {
          const pressureFactor = Number(state.pressure || 80) / 180;
          particle.position.y = 1.5 - ((time * (0.3 * pressureFactor + i * 0.025) + i * 0.31) % 3);
        });
      }
      label("Colonne → détecteur UV", [0, 2.25, 0], palette.purple);
    } else {
      const cuvette = box("cuve spectrophotométrique", [0, 0, 0], [1.25, 2.4, 1], palette.purple, 0.32);
      cylinder("faisceau incident", [-3.1, 0.1, 0], [-0.7, 0.1, 0], 0.08, palette.amber);
      const transmittedBeam = cylinder("faisceau transmis", [0.7, 0.1, 0], [2.65, 0.1, 0], 0.04, palette.cyan, 0.9);
      animated.push(() => {
        const level = scene === "folin"
          ? Math.max(0, Math.min(1, Number(state.absorbance || 0) / 2))
          : Math.max(0, Math.min(1, Number(state.concentration || 0) / 10));
        transmittedBeam.material.opacity = 0.95 - level * 0.78;
        transmittedBeam.material.transparent = true;
        if (scene === "folin") cuvette.material.color.setRGB(0.06, 0.16 + level * 0.12, 0.46 + level * 0.3);
      });
      box("source lumineuse", [-3.35, 0.1, 0], [0.4, 0.8, 0.65], palette.amber);
      box("photodétecteur", [3, 0.1, 0], [0.5, 1, 0.8], palette.pink);
      label(scene === "folin" ? "Folin-Ciocalteu • 765 nm" : "A = ε·l·C", [0, 1.95, 0], palette.green);
      for (let i = 0; i < 16; i++) {
        const particle = sphere("chromophore", [-0.42 + (i % 4) * 0.27, -0.8 + Math.floor(i / 4) * 0.45, 0.55], 0.055, scene === "folin" ? palette.cyan : palette.purple);
        animated.push((time) => { particle.position.x = -0.42 + (i % 4) * 0.27 + Math.sin(time + i) * 0.025; });
      }
    }
    addBase("Appareillage • observation du trajet / séparation");
  }

  function buildCell() {
    if (topic.scene === "cell") {
      const pro = sphere("cellule procaryote", [-1.75, 0, 0], 1.2, palette.cyan, 0.18);
      pro.scale.set(1.7, 0.72, 0.72);
      sphere("nucléoïde", [-1.8, 0.05, 0.35], 0.43, palette.amber, 0.86);
      for (let i = 0; i < 13; i++) sphere("ribosome 70S", [-3 + (i % 5) * 0.53, -0.45 + Math.floor(i / 5) * 0.38, 0.5], 0.07, palette.green);
      const eu = sphere("cellule eucaryote", [1.55, 0, 0], 1.32, palette.purple, 0.16);
      eu.scale.set(1.1, 0.9, 0.8);
      sphere("noyau eucaryote", [1.25, 0.12, 0.45], 0.55, palette.purple, 0.85);
      for (let i = 0; i < 4; i++) sphere("organite", [1.1 + Math.cos(i * 1.57) * 0.88, Math.sin(i * 1.57) * 0.75, 0.3], 0.2, [palette.green, palette.amber, palette.pink, palette.cyan][i]);
      label("Procaryote", [-1.8, 1.65, 0], palette.cyan);
      label("Eucaryote", [1.55, 1.65, 0], palette.purple);
    } else if (topic.scene === "cytoskeleton") {
      for (let strand = 0; strand < 3; strand++) {
        const pts = [];
        for (let i = 0; i <= 24; i++) {
          const x = -3 + i * 0.25;
          pts.push([x, Math.sin(i * 0.2 + strand) * (0.3 + strand * 0.2) + strand - 1, strand * 0.3]);
        }
        line("filament cytosquelettique", pts, [palette.pink, palette.amber, palette.cyan][strand], 3);
      }
      const cargo = sphere("vésicule transportée", [-2, 0, 0.8], 0.25, palette.green);
      animated.push((time) => setVectorPosition(cargo, [-2.4 + (time * 0.55 % 4.8), 0.3, 0.8]));
      label("Actine • FI • microtubules", [0, 1.8, 0], palette.cyan);
    } else if (topic.scene === "gene") {
      const left = [];
      const right = [];
      for (let i = 0; i <= 80; i++) {
        const y = -1.65 + i * 0.041;
        const angle = i * 0.28;
        left.push([Math.cos(angle) * 0.55, y, Math.sin(angle) * 0.55]);
        right.push([-Math.cos(angle) * 0.55, y, -Math.sin(angle) * 0.55]);
        if (i % 8 === 0) cylinder("liaison entre bases", left[i], right[i], 0.025, palette.amber);
      }
      line("brin ADN 1", left, palette.cyan, 3);
      line("brin ADN 2", right, palette.pink, 3);
      const rna = sphere("ARNm en synthèse", [1.6, -1.5, 0.3], 0.16, palette.green);
      animated.push((time) => { rna.position.y = -1.5 + (time * 0.55 % 3); });
      label("ADN → ARN → protéine", [0, 2.0, 0], palette.green);
    } else if (topic.scene === "mitochondria") {
      const outer = sphere("membrane externe", [0, 0, 0], 1.35, palette.purple, 0.15);
      outer.scale.set(2.15, 0.9, 0.82);
      const inner = sphere("membrane interne", [0, 0, 0.1], 1.15, palette.cyan, 0.2);
      inner.scale.set(1.9, 0.68, 0.67);
      for (let i = 0; i < 8; i++) {
        const x = -1.55 + i * 0.44;
        cylinder("crête mitochondriale", [x, -0.35, 0.42], [x + 0.13, 0.38, 0.42], 0.09, palette.cyan);
      }
      for (let i = 0; i < 18; i++) {
        const proton = sphere("proton H+", [-1.4 + (i % 9) * 0.34, 1.0 + Math.floor(i / 9) * 0.25, 0.5], 0.08, palette.pink);
        animated.push((time) => { proton.position.x = -1.45 + ((time * 0.22 + i * 0.3) % 2.9); });
      }
      for (let i = 0; i < 4; i++) {
        const atpase = sphere("ATP synthase", [-1.1 + i * 0.73, -0.55, 0.65], 0.18, palette.green);
        atpase.scale.y = 1.6;
        animated.push((time) => { atpase.rotation.z = Math.sin(time + i) * 0.4; });
      }
      label("Gradient H⁺ → ATP synthase", [0, 1.85, 0], palette.pink);
    } else if (topic.scene === "secretion") {
      for (let i = 0; i < 5; i++) {
        const cisterna = box(`sac du Golgi ${i + 1}`, [0.6, 0.55 - i * 0.38, 0], [2.3 - Math.abs(2 - i) * 0.15, 0.16, 0.55], palette.purple, 0.75);
        cisterna.rotation.z = Math.sin(i) * 0.04;
      }
      for (let i = 0; i < 3; i++) {
        const vesicle = sphere("vésicule de transport", [-2.2 + i * 0.25, -0.35 + i * 0.28, 0.2], 0.23, palette.amber);
        animated.push((time) => setVectorPosition(vesicle, [-2 + (time * 0.3 % 4), -0.2 + Math.sin(time + i) * 0.3, 0.2]));
      }
      label("RER → cis → trans → destination", [0, 1.85, 0], palette.green);
    } else if (topic.scene === "mitosis") {
      const cell = sphere("cellule en division", [0, 0, 0], 1.6, palette.cyan, 0.12);
      cell.scale.set(1.8, 1.0, 0.85);
      for (let i = 0; i < 6; i++) {
        const chromosome = cylinder("chromosome", [-0.8 + i * 0.32, -0.75, 0.5], [-0.8 + i * 0.32, 0.75, 0.5], 0.08, i % 2 ? palette.pink : palette.amber);
        animated.push((time) => { chromosome.position.x = -0.8 + i * 0.32 + Math.sin(time * 0.4) * (i % 2 ? 0.65 : -0.65); });
      }
      line("fuseau mitotique", [[-2.8, 0, 0], [2.8, 0, 0]], palette.cyan);
      label("Séparation des chromosomes", [0, 1.85, 0], palette.amber);
    }
    addBase("Organisation et dynamique cellulaire");
  }

  function buildMicrobiology() {
    if (topic.scene === "bacteria") {
      const membrane = sphere("membrane plasmique", [0, 0, 0], 0.95, palette.cyan, 0.28);
      membrane.scale.set(2.0, 0.72, 0.72);
      const wall = sphere("paroi bactérienne", [0, 0, 0.05], 1.08, palette.purple, 0.16);
      wall.scale.set(2.15, 0.84, 0.82);
      sphere("nucléoïde circulaire", [-0.15, 0.05, 0.45], 0.42, palette.amber, 0.75);
      for (let i = 0; i < 18; i++) sphere("ribosome 70S", [-1.55 + (i % 6) * 0.55, -0.35 + Math.floor(i / 6) * 0.33, 0.55], 0.06, palette.green);
      const flagellumPoints = [];
      for (let i = 0; i <= 25; i++) flagellumPoints.push([1.85 + i * 0.1, Math.sin(i * 0.33) * 0.35, 0.25]);
      line("flagelle bactérien", flagellumPoints, palette.pink, 3);
      sphere("moteur flagellaire", [1.8, 0, 0.25], 0.19, palette.amber);
      animated.push((time) => { root.rotation.y = Math.sin(time * 0.5) * 0.12; });
      label("Nucléoïde • paroi • flagelle", [0, 1.75, 0], palette.green);
    } else if (topic.scene === "pasteur") {
      const flask = sphere("ballon de culture", [0, -0.85, 0], 1.12, palette.slate, 0.2);
      flask.scale.set(1.12, 1.28, 0.92);
      cylinder("bouillon nutritif", [0, -1.55, 0], [0, -0.9, 0], 0.78, palette.cyan, 0.55, 32);
      const neckPoints = [
        [0, 0.05, 0], [0, 0.58, 0], [0.4, 0.95, 0], [0.92, 0.78, 0],
        [1.08, 0.25, 0], [0.78, -0.02, 0], [0.52, 0.15, 0], [0.58, 0.62, 0],
        [1.08, 0.82, 0], [1.58, 0.58, 0]
      ].map((point) => new THREE.Vector3(point[0], point[1], point[2]));
      const neckCurve = new THREE.CatmullRomCurve3(neckPoints);
      const neck = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 80, 0.085, 10, false), material(palette.slate));
      root.add(neck);
      for (let i = 0; i < 12; i++) {
        const dust = sphere("poussière porteuse de germes", [0.7 + (i % 4) * 0.16, 0.15 + Math.floor(i / 4) * 0.15, 0.2], 0.055, palette.amber);
        if (state.neck === 1) {
          setVectorPosition(dust, [1.0 + (i % 4) * 0.18, 0.35 - Math.floor(i / 4) * 0.16, 0.2]);
          sphere("germe dans le bouillon", [-0.65 + (i % 4) * 0.38, -1.15 + Math.floor(i / 4) * 0.18, 0.5], 0.06, palette.pink);
        }
      }
      label(state.neck === 0 ? "Col intact : germes piégés" : "Col rompu : contamination du bouillon", [0, 1.85, 0], state.neck === 0 ? palette.green : palette.pink);
    } else if (topic.scene === "gram") {
      const positive = sphere("bactérie Gram positive", [-1.6, 0, 0], 0.95, palette.purple, 0.28);
      positive.scale.set(1.55, 0.65, 0.7);
      const pgP = sphere("peptidoglycane épais", [-1.6, 0, 0.1], 0.79, palette.purple, 0.42);
      pgP.scale.set(1.55, 0.65, 0.65);
      const negative = sphere("bactérie Gram négative", [1.7, 0, 0], 0.95, palette.cyan, 0.18);
      negative.scale.set(1.55, 0.65, 0.7);
      const stain = [];
      for (let i = 0; i < 5; i++) line("couches Gram négatif", [[0.35, -0.58 + i * 0.28, 0.45], [3.0, -0.58 + i * 0.28, 0.45]], i === 2 ? palette.green : palette.cyan);
      label("Gram +", [-1.6, 1.55, 0], palette.purple);
      label("Gram −", [1.7, 1.55, 0], palette.cyan);
      for (let i = 0; i < 8; i++) stain.push(sphere("colorant violet", [-2.6 + i * 0.72, 1.9, 0.5], 0.07, palette.pink));
      animated.push(() => {
        const decoloration = Math.max(0, Math.min(1, Number(state.decoloration || 0) / 100));
        stain.forEach((particle) => { particle.material.opacity = 1 - decoloration * 0.9; particle.material.transparent = true; });
        pgP.material.opacity = 0.42 - decoloration * 0.04;
        positive.material.opacity = 0.28;
        negative.material.opacity = 0.18 + decoloration * 0.08;
      });
    } else if (topic.scene === "nutrition") {
      const cell = sphere("bactérie", [0, 0, 0], 0.78, palette.teal);
      cell.scale.set(1.4, 0.65, 0.72);
      for (let i = 0; i < 7; i++) {
        sphere("CO2", [-3 + i * 0.28, 1.3, 0], 0.09, palette.cyan);
        sphere("substrat organique", [1.1 + (i % 4) * 0.45, -1.1 + Math.floor(i / 4) * 0.5, 0], 0.11, palette.pink);
      }
      for (let i = 0; i < 4; i++) line("rayon lumineux", [[-2.4 + i * 0.3, 2.2, 0], [-0.5 + i * 0.3, 0.6, 0]], palette.amber);
      label("Carbone • énergie • électrons", [0, -1.9, 0], palette.green);
    } else if (topic.scene === "growth") {
      cylinder("boîte de culture", [0, -1, 0], [0, 1, 0], 1.7, palette.cyan, 0.15, 48);
      const colonies = [];
      for (let i = 0; i < 65; i++) {
        const a = i * 2.399;
        const r = 0.16 + (i % 10) * 0.12;
        colonies.push(sphere("cellule bactérienne", [Math.cos(a) * r * 2, -0.72 + (i % 12) * 0.13, Math.sin(a) * r], 0.06, i % 5 === 0 ? palette.pink : palette.green));
      }
      animated.push(() => {
        const nutrientLimit = 12 + Math.round(Number(state.nutrient || 0) * 0.52);
        colonies.forEach((colony, i) => { colony.visible = i < nutrientLimit; });
      });
      label("Latence → exponentielle → stationnaire", [0, 1.8, 0], palette.green);
    } else if (topic.scene === "respiration") {
      const sections = [
        [-2.2, "Glycolyse", palette.amber],
        [0, "Chaîne", palette.cyan],
        [2.2, "ATP", palette.green]
      ];
      sections.forEach(([x, text, color]) => {
        const node = sphere(text, [x, 0, 0], 0.68, color, 0.6);
        node.scale.set(1.2, 0.75, 0.55);
      });
      arrow("flux métabolique", [-1.45, 0, 0], [-0.8, 0, 0], palette.amber);
      arrow("flux métabolique", [0.8, 0, 0], [1.45, 0, 0], palette.green);
      for (let i = 0; i < 8; i++) sphere("proton moteur", [-0.25 + i * 0.08, 1.0, 0.3], 0.08, palette.pink);
      label("Respiration / fermentation", [0, 1.85, 0], palette.cyan);
    } else if (topic.scene === "transfer") {
      const donor = sphere("bactérie donneuse", [-1.6, 0, 0], 0.85, palette.cyan, 0.26);
      donor.scale.set(1.55, 0.7, 0.65);
      const recipient = sphere("bactérie receveuse", [1.6, 0, 0], 0.85, palette.green, 0.26);
      recipient.scale.set(1.55, 0.7, 0.65);
      cylinder("pilus de conjugaison", [-0.5, 0, 0], [0.5, 0, 0], 0.065, palette.pink);
      const dna = sphere("plasmide transféré", [-0.4, 0.22, 0.3], 0.13, palette.amber);
      animated.push((time) => setVectorPosition(dna, [-0.45 + (time * 0.4 % 0.9), 0.22, 0.3]));
      label("Donneur → receveur", [0, 1.75, 0], palette.amber);
    } else if (topic.scene === "virus") {
      const capsid = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), material(palette.purple));
      capsid.position.set(-1.5, 0, 0);
      root.add(capsid);
      cylinder("queue du phage", [-0.8, 0, 0], [-0.12, 0, 0], 0.13, palette.slate);
      for (let i = 0; i < 5; i++) cylinder("fibre caudale", [-0.2, 0, 0], [0.2 + (i - 2) * 0.17, -0.65, (i - 2) * 0.14], 0.035, palette.amber);
      const host = sphere("bactérie hôte", [1.75, 0, 0], 0.82, palette.cyan, 0.2);
      host.scale.set(1.7, 0.75, 0.7);
      label("Adsorption → réplication → lyse / lysogénie", [0, 1.8, 0], palette.pink);
    } else {
      cylinder("boîte de Pétri", [0, -0.65, 0], [0, -0.45, 0], 2.0, palette.cyan, 0.22, 48);
      for (let i = 0; i < 4; i++) {
        const points = [];
        for (let j = 0; j < 11; j++) points.push([-1.45 + j * 0.27, 0.25 - i * 0.36 + Math.sin(j * 0.6) * 0.08, 0.25]);
        line("strie d'ensemencement", points, i === 0 ? palette.amber : palette.green, 3);
      }
      for (let i = 0; i < 22; i++) sphere("colonie isolée", [-1.45 + (i % 8) * 0.42, -1.2 + Math.floor(i / 8) * 0.36, 0.4], 0.07 + (i % 3) * 0.025, palette.green);
      label("Densité décroissante par secteurs", [0, 1.6, 0], palette.cyan);
    }
    addBase("Micro-organismes • mécanismes et cultures");
  }

  function buildAtom() {
    const nucleus = sphere("noyau", [0, 0, 0], 0.45, palette.amber);
    for (let i = 0; i < 7; i++) {
      const angle = i * 2.399;
      sphere(i % 2 ? "neutron" : "proton", [Math.cos(angle) * 0.24, Math.sin(angle) * 0.24, Math.sin(i) * 0.2], 0.14, i % 2 ? palette.slate : palette.pink);
    }
    const electron = sphere("électron", [2.0, 0, 0], 0.12, palette.cyan);
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2 + i * 0.47, 0.014, 8, 96), new THREE.MeshBasicMaterial({ color: [palette.cyan, palette.purple, palette.green][i], transparent: true, opacity: 0.65 }));
      ring.rotation.x = i * 0.7;
      ring.rotation.y = i * 0.5;
      root.add(ring);
    }
    const photon = sphere("photon", [-2.7, 1.1, 0], 0.11, palette.amber);
    animated.push((time) => {
      const angle = time * 0.55;
      electron.position.set(Math.cos(angle) * (1.2 + state.level * 0.3), Math.sin(angle) * (1.2 + state.level * 0.3), Math.sin(angle * 2) * 0.25);
      photon.position.x = -2.7 + ((time * 0.8) % 5.4);
    });
    label("Niveaux quantifiés • modèle pédagogique", [0, 2.15, 0], palette.amber);
    addBase("Noyau : Z protons • A−Z neutrons");
  }

  function buildOrbital() {
    const nucleus = sphere("noyau atomique", [0, 0, 0], 0.22, palette.amber);
    if (topic.id === "at-orbitales" && state.orbital === 0) {
      const cloud = sphere("orbitale s", [0, 0, 0], 1.25, palette.cyan, 0.24);
      cloud.scale.set(1.05, 1.05, 1.05);
    } else {
      const lobeA = sphere("lobe p positif", [-0.75, 0, 0], 0.78, palette.cyan, 0.38);
      const lobeB = sphere("lobe p négatif", [0.75, 0, 0], 0.78, palette.pink, 0.38);
      lobeA.scale.set(0.8, 1.3, 0.9);
      lobeB.scale.set(0.8, 1.3, 0.9);
    }
    for (let i = 0; i < 5; i++) {
      const electron = sphere("électron probabiliste", [Math.sin(i * 1.3) * 1.1, Math.cos(i * 2) * 0.8, Math.sin(i) * 0.5], 0.09, palette.green);
      animated.push((time) => { electron.position.y += Math.sin(time + i) * 0.0008; });
    }
    label("Densité de probabilité |ψ|²", [0, 1.8, 0], palette.cyan);
    addBase("Orbitale ≠ trajectoire électronique");
  }

  function buildThermo() {
    const scene = topic.scene;
    if (scene === "calorimetry") {
      cylinder("calorimètre", [0, -1.55, 0], [0, 1.4, 0], 1.1, palette.slate, 0.18, 36);
      cylinder("eau froide", [0, -0.7, 0], [0, 0, 0], 0.9, palette.cyan, 0.5, 36);
      cylinder("eau chaude", [0, 0.03, 0], [0, 0.72, 0], 0.9, palette.red, 0.55, 36);
      cylinder("thermomètre", [0.65, 1.8, 0.45], [0.65, -0.45, 0.45], 0.055, palette.white);
      const bead = sphere("indicateur thermique", [0.65, 0.85, 0.45], 0.11, palette.amber);
      const hotMaterial = root.children.find((child) => child.name === "eau chaude").material;
      animated.push((time) => {
        const temperature = Number(state.hotTemperature || 35);
        bead.position.y = 0.85 - (time * (0.03 + temperature / 800) % 1.2);
        hotMaterial.color.setHSL(0.08 - (temperature / 90) * 0.04, 0.88, 0.55);
      });
      label("ΣQ = 0 • équilibre thermique", [0, 1.9, 0], palette.green);
    } else if (scene === "carnot") {
      const hot = box("source chaude", [-2.3, 0.8, 0], [1.2, 1.35, 1], palette.red);
      const cold = box("source froide", [2.3, -0.8, 0], [1.2, 1.35, 1], palette.cyan);
      const path = [];
      for (let i = 0; i <= 64; i++) {
        const a = i / 64 * Math.PI * 2;
        path.push([Math.cos(a) * 1.25, Math.sin(a) * 0.85, 0.5]);
      }
      line("cycle réversible", path, palette.green, 3);
      const point = sphere("état thermodynamique", [1.25, 0, 0.6], 0.14, palette.amber);
      animated.push((time) => { const a = time * 0.45; point.position.set(Math.cos(a) * 1.25, Math.sin(a) * 0.85, 0.6); });
      arrow("chaleur reçue", [-1.55, 0.6, 0], [-0.85, 0.35, 0], palette.red);
      arrow("chaleur cédée", [0.85, -0.3, 0], [1.65, -0.55, 0], palette.cyan);
      label("2 isothermes + 2 adiabatiques", [0, 1.85, 0], palette.green);
    } else if (scene === "joule") {
      box("enceinte initiale", [-1.25, 0, 0], [1.8, 2.2, 1.2], palette.cyan, 0.22);
      box("enceinte vide", [1.25, 0, 0], [1.8, 2.2, 1.2], palette.slate, 0.16);
      box("cloison amovible", [0, 0, 0], [0.14, 2, 0.9], palette.amber);
      for (let i = 0; i < 16; i++) {
        const particle = sphere("molécule de gaz", [-1.75 + (i % 4) * 0.32, -0.75 + Math.floor(i / 4) * 0.48, 0.3], 0.07, palette.cyan);
        animated.push((time) => { particle.position.x = -1.8 + ((time * 0.26 + i * 0.31) % 3.6); });
      }
      label("ΔU = 0 (gaz parfait, détente libre)", [0, 1.85, 0], palette.amber);
    } else {
      const cylinderBody = cylinder("cylindre fermé", [0, -1.8, 0], [0, 1.8, 0], 1.05, palette.cyan, 0.18, 36);
      cylinderBody.material.side = THREE.DoubleSide;
      const piston = box("piston mobile", [0, 1.05, 0], [1.85, 0.2, 1.2], palette.pink);
      const particles = [];
      for (let i = 0; i < 28; i++) particles.push(sphere("molécule de gaz", [-0.8 + (i % 7) * 0.25, -1.4 + Math.floor(i / 7) * 0.5, Math.sin(i) * 0.45], 0.06, i % 3 ? palette.cyan : palette.red));
      animated.push((time) => {
        const fraction = Math.max(0, Math.min(1, state.compression / 100));
        piston.position.y = 1.05 - fraction * 1.15;
        const temperatureFactor = Math.max(0.5, Number(state.temperature || 300) / 300);
        particles.forEach((particle, i) => {
          const ceiling = piston.position.y - 0.25;
          const low = -1.4;
          const span = Math.max(0.15, ceiling - low);
          particle.position.y = low + ((Math.sin(time * (1 + fraction) * temperatureFactor + i * 2) + 1) / 2) * span;
        });
      });
      label(scene === "adiabatic" ? "PVᵞ = constante • Q = 0" : "PV = nRT", [0, 2.05, 0], palette.cyan);
    }
    addBase("Système thermodynamique");
  }

  function buildMechanics() {
    const scene = topic.scene;
    if (scene === "coordinates" || scene === "motion") {
      const points = [];
      for (let i = 0; i <= 80; i++) {
        const a = i / 80 * Math.PI * 2;
        points.push([Math.cos(a) * 2.15, Math.sin(a) * 1.25, 0]);
      }
      line("trajectoire circulaire", points, palette.cyan, 3);
      const object = sphere("point matériel", [2.15, 0, 0], 0.22, palette.amber);
      const velocity = arrow("vitesse tangentielle", [2.15, 0, 0], [2.15, 0.8, 0], palette.green);
      const acceleration = arrow("accélération centripète", [2.15, 0, 0], [1.55, 0, 0], palette.pink);
      animated.push((time) => {
        const a = time * 0.5;
        const x = Math.cos(a) * 2.15;
        const y = Math.sin(a) * 1.25;
        object.position.set(x, y, 0.15);
        velocity.position.set(x, y, 0.15);
        velocity.setDirection(new THREE.Vector3(-Math.sin(a), Math.cos(a), 0).normalize());
        acceleration.position.set(x, y, 0.15);
        acceleration.setDirection(new THREE.Vector3(-Math.cos(a), -Math.sin(a), 0).normalize());
      });
      arrow("axe x", [-3.2, -1.7, 0], [-2.2, -1.7, 0], palette.cyan);
      arrow("axe y", [-3.2, -1.7, 0], [-3.2, -0.7, 0], palette.pink);
      label(scene === "motion" ? "v tangentielle • a centripète" : "Base mobile (uᵣ, uθ)", [0, 1.9, 0], palette.green);
    } else if (scene === "forces") {
      box("bloc", [0, -0.65, 0], [1.2, 0.9, 1], palette.cyan);
      box("plan", [0, -1.2, 0], [4.4, 0.15, 1.2], palette.slate);
      arrow("poids", [0, -0.2, 0.6], [0, -1.85, 0.6], palette.pink);
      arrow("réaction normale", [0.5, -0.4, 0.65], [0.5, 1.0, 0.65], palette.cyan);
      arrow("force appliquée", [0.6, -0.55, 0.65], [1.8, 0.25, 0.65], palette.amber);
      const result = arrow("résultante", [-0.2, 0.1, 0.7], [0.7, 0.6, 0.7], palette.green);
      animated.push((time) => { result.setLength(1 + (Math.sin(time) + 1) * 0.25); });
      label("ΣF = m·a", [0, 1.9, 0], palette.green);
    } else if (scene === "energy") {
      const ramp = box("plan incliné", [0, -0.45, 0], [4.8, 0.18, 1.0], palette.slate);
      ramp.rotation.z = -0.35;
      const ball = sphere("masse", [-1.7, 0.75, 0.3], 0.3, palette.amber);
      const track = [];
      for (let i = 0; i <= 20; i++) track.push([-2.2 + i * 0.22, 0.7 - i * 0.16, 0.2]);
      line("trajectoire", track, palette.cyan);
      animated.push((time) => { const t = (time * 0.12) % 1; ball.position.set(-2.2 + t * 4.4, 0.7 - t * 3.2, 0.3); });
      label("Ec + Ep = constante (sans dissipation)", [0, 1.9, 0], palette.green);
    } else {
      const pivot = new THREE.Vector3(0, 1.6, 0);
      const mass = sphere("masse du pendule", [1.5, -0.8, 0], 0.28, palette.amber);
      const cordGeometry = new THREE.BufferGeometry().setFromPoints([pivot, mass.position]);
      const cord = new THREE.Line(cordGeometry, new THREE.LineBasicMaterial({ color: palette.white }));
      root.add(cord);
      const forceT = arrow("tension", [1.5, -0.8, 0.2], [0.9, 0.6, 0.2], palette.pink);
      const weight = arrow("poids", [1.5, -0.8, 0.2], [1.5, -1.8, 0.2], palette.cyan);
      const centripetal = arrow("accélération centripète", [1.5, -0.8, 0.3], [0.9, -0.4, 0.3], palette.green);
      animated.push((time) => {
        const a = 0.65 + Math.sin(time * 0.45) * 0.12;
        mass.position.set(Math.sin(a) * 2.5, 1.6 - Math.cos(a) * 2.5, 0);
        cord.geometry.setFromPoints([pivot, mass.position]);
        forceT.position.copy(mass.position);
        forceT.setDirection(new THREE.Vector3(-Math.sin(a), Math.cos(a), 0).normalize());
        weight.position.copy(mass.position);
        centripetal.position.copy(mass.position);
        centripetal.setDirection(new THREE.Vector3(-Math.sin(a), -Math.cos(a), 0).normalize());
      });
      label("T cos α = mg • mouvement circulaire", [0, 2.1, 0], palette.green);
    }
    addBase("Mécanique • vecteurs et trajectoires");
  }

  const builders = {
    sugar: buildMolecule,
    glycoside: buildMolecule,
    reaction: buildMolecule,
    ionic: buildMolecule,
    molecule: buildMolecule,
    molecularOrbital: buildMolecule,
    membrane: buildMembrane,
    protein: buildProtein,
    pathway: buildPathway,
    enzyme: buildEnzyme,
    microscope: buildInstrument,
    dilution: buildInstrument,
    extraction: buildInstrument,
    ccm: buildInstrument,
    hplc: buildInstrument,
    spectro: buildInstrument,
    folin: buildInstrument,
    cell: buildCell,
    cytoskeleton: buildCell,
    gene: buildCell,
    mitochondria: buildCell,
    secretion: buildCell,
    mitosis: buildCell,
    bacteria: buildMicrobiology,
    pasteur: buildMicrobiology,
    gram: buildMicrobiology,
    nutrition: buildMicrobiology,
    growth: buildMicrobiology,
    respiration: buildMicrobiology,
    transfer: buildMicrobiology,
    virus: buildMicrobiology,
    culture: buildMicrobiology,
    atom: buildAtom,
    orbital: buildOrbital,
    calorimetry: buildThermo,
    gas: buildThermo,
    adiabatic: buildThermo,
    joule: buildThermo,
    carnot: buildThermo,
    coordinates: buildMechanics,
    motion: buildMechanics,
    forces: buildMechanics,
    energy: buildMechanics,
    pendulum: buildMechanics
  };

  const builder = builders[topic.scene];
  if (!builder) throw new Error(`Aucun constructeur 3D pour la simulation "${topic.scene}".`);
  builder();

  return {
    object: root,
    update(time) {
      animated.forEach((updateScene) => updateScene(time));
    },
    dispose() {
      root.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((item) => {
            if (item.map) item.map.dispose();
            item.dispose();
          });
        }
      });
    }
  };
}
