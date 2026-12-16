export const BRANCHES = [
  {
    id: "biochimie",
    name: "Biochimie",
    source: "biochimie-glucides.js · script.js · TD glucides",
    simulations: [
      {
        id: "bio-stereochimie",
        title: "Oses : stéréoisomérie, Fischer et Haworth",
        scene: "sugar",
        summary: "Comparez la chiralité des oses et le passage de la forme linéaire à la forme cyclique.",
        definition: "Les oses sont des polyhydroxy-aldéhydes ou cétones. Leurs carbones asymétriques déterminent les séries D/L, les épimères et les anomères α/β. En solution, la forme ouverte du glucose peut se cycliser par hémiacétalisation.",
        protocol: ["Repérer les carbones asymétriques sur la projection de Fischer.", "Former l'hémiacétal entre le carbonyle et un hydroxyle intramoléculaire.", "Identifier le carbone anomérique puis comparer les orientations α et β en projection de Haworth."],
        legend: [["#22d3ee", "Carbone"], ["#f97316", "Oxygène"], ["#a78bfa", "Hydrogène / substituant"], ["#fbbf24", "Carbone anomérique"]],
        attention: "Une projection de Haworth ne conserve pas les angles de Fischer sur le papier : appliquez la règle de conversion et distinguez série D/L de configuration α/β.",
        parameter: { key: "form", label: "Forme du glucose", min: 0, max: 1, value: 1, step: 1, unit: "", options: ["ouverte", "cyclique"], rebuild: true }
      },
      {
        id: "bio-osides",
        title: "Osides : liaison glycosidique et polysaccharides",
        scene: "glycoside",
        summary: "Suivez la condensation des oses, la liaison osidique et les ramifications du glycogène.",
        definition: "Une liaison osidique résulte de la condensation d'un hydroxyle anomérique avec un autre groupement hydroxyle. Les liaisons α(1→4), β(1→4) et α(1→6) déterminent la structure et les propriétés des osides.",
        protocol: ["Repérer le carbone anomérique engagé.", "Former le pont glycosidique en éliminant une molécule d'eau.", "Lire la position et la configuration de la liaison; vérifier si un carbone anomérique reste libre."],
        legend: [["#22d3ee", "Résidu glucose"], ["#f97316", "Résidu fructose / oxygène"], ["#fbbf24", "Liaison α(1→4)"], ["#a78bfa", "Branchement α(1→6)"]],
        attention: "Ne confondez pas liaison α/β et pouvoir réducteur : le caractère réducteur dépend de la disponibilité d'un carbone anomérique.",
        parameter: { key: "branching", label: "Ramifications", min: 0, max: 5, value: 3, step: 1, unit: "", rebuild: true }
      },
      {
        id: "bio-oses-redox",
        title: "Propriétés chimiques des oses : oxydo-réduction",
        scene: "reaction",
        summary: "Visualisez l'oxydation de la fonction carbonyle et les transformations des oses.",
        definition: "Les oses réducteurs peuvent céder des électrons via leur fonction carbonyle libre. L'oxydation d'un aldose peut conduire à un acide aldonique; les réactions dépendent de la forme ouverte en équilibre avec les formes cycliques.",
        protocol: ["Établir l'état initial et identifier le groupement réactif.", "Mettre l'ose en présence du réactif oxydant dans les conditions indiquées.", "Suivre la transformation et interpréter le produit sans oublier l'équilibre cyclique."],
        legend: [["#22d3ee", "Squelette carboné"], ["#f97316", "Oxygène du carbonyle"], ["#fbbf24", "Électrons transférés"], ["#4ade80", "Produit oxydé"]],
        attention: "Un ose cyclique peut s'ouvrir; une fonction anomérique engagée dans une liaison osidique ne se comporte pas comme une extrémité réductrice libre.",
        parameter: { key: "oxidation", label: "Avancement de la réaction", min: 0, max: 100, value: 45, step: 1, unit: "%" }
      },
      {
        id: "bio-lipides",
        title: "Lipides amphiphiles et auto-assemblage membranaire",
        scene: "membrane",
        summary: "Observez l'orientation des têtes hydrophiles et des queues hydrophobes dans une bicouche.",
        definition: "Les phospholipides sont amphiphiles : leur tête polaire interagit avec l'eau tandis que leurs chaînes apolaires s'associent à l'abri de l'eau. Cette propriété favorise l'auto-assemblage en bicouche.",
        protocol: ["Disperser les molécules amphiphiles dans un milieu aqueux.", "Orienter les têtes vers les phases aqueuses et les chaînes vers l'intérieur.", "Comparer l'effet de la température et de l'insaturation sur l'ordre des chaînes."],
        legend: [["#38bdf8", "Têtes hydrophiles"], ["#fbbf24", "Queues hydrophobes"], ["#a78bfa", "Cholestérol"], ["#22d3ee", "Milieu aqueux"]],
        attention: "Le cholestérol module la fluidité selon la température; il ne constitue pas un canal et ne transforme pas la bicouche en paroi rigide.",
        parameter: { key: "temperature", label: "Température", min: 5, max: 45, value: 25, step: 1, unit: "°C" }
      },
      {
        id: "bio-proteines",
        title: "Protéines : repliement et niveaux structuraux",
        scene: "protein",
        summary: "Suivez une chaîne polypeptidique de la séquence primaire au repliement tridimensionnel.",
        definition: "Une protéine est une chaîne d'acides aminés reliés par des liaisons peptidiques. Les interactions entre résidus stabilisent des structures secondaires, tertiaires et parfois quaternaires, liées à la fonction.",
        protocol: ["Lire la séquence primaire de l'extrémité N vers l'extrémité C.", "Former hélices α et feuillets β par liaisons hydrogène du squelette.", "Laisser les chaînes latérales interagir et assembler les sous-unités éventuelles."],
        legend: [["#22d3ee", "Chaîne polypeptidique"], ["#a78bfa", "Hélice α"], ["#fbbf24", "Feuillet β"], ["#f97316", "Interactions entre chaînes latérales"]],
        attention: "Le repliement représenté est schématique : la conformation dépend de la séquence, du milieu et des conditions; une protéine n'est pas une simple hélice uniforme.",
        parameter: { key: "fold", label: "Degré de repliement", min: 0, max: 100, value: 65, step: 1, unit: "%" }
      },
      {
        id: "bio-enzymologie",
        title: "Enzymologie : complexe ES et cinétique de Michaelis-Menten",
        scene: "enzyme",
        summary: "Explorez la reconnaissance du substrat, la saturation du site actif et la vitesse initiale.",
        definition: "Une enzyme accélère une réaction en abaissant l'énergie d'activation. Dans le modèle de Michaelis-Menten, v₀ = Vmax[S]/(Km + [S]); Km correspond à [S] lorsque v₀ = Vmax/2.",
        protocol: ["Approcher le substrat du site actif complémentaire.", "Former transitoirement le complexe enzyme-substrat puis libérer le produit.", "Augmenter [S] et observer la saturation de la vitesse vers Vmax."],
        legend: [["#2dd4bf", "Enzyme / site actif"], ["#fbbf24", "Substrat"], ["#4ade80", "Produit"], ["#f472b6", "Inhibiteur"]],
        attention: "Km n'est pas toujours une constante directe d'affinité; comparez les conditions et le mécanisme avant d'interpréter une variation de Km ou de Vmax.",
        parameter: { key: "substrate", label: "Concentration [S]", min: 0, max: 100, value: 35, step: 1, unit: "%" }
      },
      {
        id: "bio-acides-nucleiques",
        title: "Acides nucléiques : ADN, ARN et complémentarité",
        scene: "gene",
        summary: "Comparez les deux brins antiparallèles de l'ADN, les appariements et la transcription en ARN.",
        definition: "Les acides nucléiques sont des polymères de nucléotides. L'ADN forme généralement une double hélice antiparallèle avec complémentarité A-T et G-C; l'ARN contient l'uracile et est souvent simple brin.",
        protocol: ["Repérer le squelette sucre-phosphate et le sens 5′→3′ des deux brins.", "Apparier les bases complémentaires par liaisons hydrogène.", "Séparer localement les brins et synthétiser un ARN complémentaire au brin matrice."],
        legend: [["#38bdf8", "Brin d'ADN 1"], ["#f472b6", "Brin complémentaire"], ["#fbbf24", "Paires de bases"], ["#4ade80", "ARN avec uracile"]],
        attention: "Les deux brins d'ADN sont antiparallèles; la complémentarité des bases ne signifie pas que les séquences écrites ont la même orientation."
      },
      {
        id: "bio-metabolisme",
        title: "Métabolisme énergétique : glycolyse, Krebs et phosphorylation oxydative",
        scene: "pathway",
        summary: "Situez les étapes de l'oxydation du glucose et le couplage gradient de protons–ATP.",
        definition: "La respiration cellulaire transfère l'énergie du glucose vers des coenzymes réduits puis vers l'ATP. La glycolyse a lieu dans le cytosol, le cycle de Krebs dans la matrice mitochondriale et la phosphorylation oxydative sur la membrane interne.",
        protocol: ["Convertir le glucose en pyruvate par glycolyse et produire ATP/NADH.", "Oxyder l'acétyl-CoA dans le cycle de Krebs et réduire NAD⁺/FAD.", "Transférer les électrons, établir un gradient de H⁺ puis synthétiser l'ATP."],
        legend: [["#fbbf24", "Glucose / pyruvate"], ["#a78bfa", "Cycle de Krebs"], ["#f472b6", "Gradient H⁺"], ["#38bdf8", "Chaîne respiratoire"], ["#4ade80", "ATP"]],
        attention: "Ne confondez pas la phosphorylation au niveau du substrat avec la phosphorylation oxydative; les bilans d'ATP dépendent de la convention pédagogique retenue."
      }
    ],
    theory: [
      "Définition générale et classification des glucides (glucides-p1-s1).",
      "Catalogue complet des oses de série D et exercices de loi de Biot (glucides-p1-s4bis, glucides-p1-s5).",
      "Détails de nomenclature, dénombrement d'isomères et pièges d'examen sans processus spatial à simuler (glucides-p1-s2, glucides-p2-s4).",
      "Les axes lipides, protéines, acides nucléiques et métabolisme sont décrits dans script.js; le cours détaillé actuellement disponible ici porte surtout sur les glucides."
    ]
  },
  {
    id: "techniques",
    name: "Technique d'analyse",
    source: "techniques-analyse-cours.js · techniques-analyse.js · tp-section.js",
    simulations: [
      {
        id: "ta-dilution",
        title: "Préparation d'une dilution et conservation de matière",
        scene: "dilution",
        summary: "Manipulez un prélèvement et une fiole jaugée en suivant CiVi = CfVf.",
        definition: "Une dilution diminue la concentration en ajoutant du solvant, sans changer la quantité de soluté transférée. La relation de base est CiVi = CfVf.",
        protocol: ["Calculer le volume à prélever à partir de CiVi = CfVf.", "Prélever avec une pipette adaptée et transférer dans la fiole jaugée.", "Compléter au trait, homogénéiser et étiqueter la solution."],
        legend: [["#38bdf8", "Solution mère"], ["#fbbf24", "Aliquote prélevée"], ["#22d3ee", "Solvant"], ["#4ade80", "Solution fille homogénéisée"]],
        attention: "Le facteur F = Ci/Cf = Vf/Vi; il faut homogénéiser après ajustement au trait et éviter toute confusion entre volume prélevé et volume final.",
        parameter: { key: "dilution", label: "Facteur de dilution", min: 1, max: 20, value: 5, step: 1, unit: "×" }
      },
      {
        id: "ta-extraction",
        title: "Extraction liquide-liquide",
        scene: "extraction",
        summary: "Suivez le partage d'un soluté entre deux phases non miscibles dans une ampoule à décanter.",
        definition: "L'extraction liquide-liquide répartit un soluté entre deux solvants non miscibles selon son coefficient de partage et les conditions du milieu.",
        protocol: ["Introduire les deux phases et l'échantillon dans l'ampoule.", "Agiter en dégazant régulièrement, puis laisser décanter.", "Identifier les phases par leur densité et récupérer séparément la phase contenant le soluté."],
        legend: [["#38bdf8", "Phase aqueuse"], ["#fbbf24", "Phase organique"], ["#f472b6", "Soluté extrait"], ["#94a3b8", "Interface"]],
        attention: "La phase organique n'est pas toujours au-dessus : cela dépend de la densité du solvant. Une émulsion ou une séparation incomplète fausse le rendement.",
        parameter: { key: "partition", label: "Affinité organique", min: 0, max: 100, value: 60, step: 1, unit: "%" }
      },
      {
        id: "ta-ccm",
        title: "Chromatographie sur couche mince (CCM)",
        scene: "ccm",
        summary: "Visualisez la migration différentielle des constituants et mesurez leur rapport frontal Rf.",
        definition: "En CCM, les solutés se répartissent entre une phase stationnaire polaire et un éluant mobile. Leur migration dépend de leurs affinités relatives.",
        protocol: ["Tracer la ligne de dépôt au crayon et déposer l'échantillon.", "Placer la plaque dans la cuve sans immerger les dépôts.", "Laisser monter l'éluant, marquer le front puis calculer Rf = distance soluté / distance front."],
        legend: [["#fbbf24", "Phase stationnaire / silice"], ["#38bdf8", "Front de l'éluant"], ["#f472b6", "Composé fortement retenu"], ["#4ade80", "Composé migrant"]],
        attention: "Le dépôt doit rester au-dessus du niveau du solvant; Rf est sans unité et dépend du couple phase stationnaire-éluant ainsi que des conditions expérimentales.",
        parameter: { key: "eluent", label: "Force éluante", min: 20, max: 100, value: 65, step: 1, unit: "%" }
      },
      {
        id: "ta-hplc",
        title: "HPLC : colonne, séparation et chromatogramme",
        scene: "hplc",
        summary: "Suivez l'injection, la rétention dans la colonne et la détection des pics.",
        definition: "La chromatographie liquide haute performance entraîne l'échantillon par une phase mobile sous pression à travers une colonne contenant la phase stationnaire. Les temps de rétention diffèrent selon les interactions.",
        protocol: ["Injecter un volume défini dans le flux de phase mobile.", "Faire migrer les analytes dans la colonne et séparer selon leurs interactions.", "Détecter les composés à la sortie et associer les pics aux temps de rétention."],
        legend: [["#93c5fd", "Phase mobile"], ["#facc15", "Phase stationnaire C18"], ["#38bdf8", "Analyte polaire"], ["#fb923c", "Analyte hydrophobe"]],
        attention: "En phase inverse C18, un composé hydrophobe est généralement retenu plus longtemps; le temps de rétention seul ne suffit pas à identifier un composé.",
        parameter: { key: "pressure", label: "Pression", min: 80, max: 320, value: 180, step: 5, unit: "bar" }
      },
      {
        id: "ta-spectrophotometrie",
        title: "Spectrophotométrie UV-visible et loi de Beer-Lambert",
        scene: "spectro",
        summary: "Reliez longueur d'onde, absorbance, concentration et intensité transmise.",
        definition: "La spectrophotométrie mesure l'atténuation d'un faisceau par un échantillon. Dans le domaine de validité, A = ε·l·C et T = I/I₀.",
        protocol: ["Choisir une longueur d'onde adaptée au maximum d'absorption.", "Faire le blanc avec le solvant et régler le zéro instrumental.", "Mesurer l'absorbance de l'échantillon dans une cuve de trajet optique connu."],
        legend: [["#fbbf24", "Faisceau incident I₀"], ["#7dd3fc", "Faisceau transmis I"], ["#a78bfa", "Échantillon absorbant"], ["#f472b6", "Photodétecteur"]],
        attention: "La relation linéaire suppose des conditions adaptées, une cuve propre et un blanc correct; absorbance et transmittance ne sont pas interchangeables.",
        parameter: { key: "concentration", label: "Concentration C", min: 0, max: 10, value: 5, step: 0.1, unit: "mg/L" }
      },
      {
        id: "ta-folin",
        title: "Dosage Folin-Ciocalteu et gamme d'étalonnage",
        scene: "folin",
        summary: "Reconstituez la coloration bleue, la mesure à 765 nm et l'estimation en équivalents acide gallique.",
        definition: "Le réactif de Folin-Ciocalteu est réduit en milieu alcalin par des composés réducteurs. L'absorbance mesurée vers 765 nm est comparée à une gamme d'acide gallique.",
        protocol: ["Préparer les étalons et l'extrait avec des volumes connus.", "Ajouter le réactif de Folin puis le carbonate de sodium; respecter le temps de réaction.", "Mesurer à 765 nm, ajuster la droite d'étalonnage et exprimer le résultat en équivalents acide gallique."],
        legend: [["#dbeafe", "Réactifs avant réaction"], ["#2563eb", "Complexe bleu réduit"], ["#fbbf24", "Faisceau à 765 nm"], ["#4ade80", "Gamme étalon"]],
        attention: "La méthode n'est pas spécifique des polyphénols : vitamine C et autres réducteurs peuvent contribuer au signal; exprimez une estimation globale en EAG.",
        parameter: { key: "absorbance", label: "Absorbance", min: 0, max: 2, value: 0.83, step: 0.01, unit: "A" }
      }
    ],
    theory: [
      "Précision, exactitude, répétabilité et sources d'incertitude : notions d'analyse à interpréter avec des données, non par une scène 3D.",
      "Choix du protocole et validation analytique (blanc, témoins, gamme, spécificité) : étapes de raisonnement à vérifier expérimentalement."
    ]
  },
  {
    id: "cellulaire",
    name: "Biologie cellulaire",
    source: "bio-cellulaire-cours.js · script.js · tp-section.js",
    simulations: [
      {
        id: "bc-microscopie",
        title: "Microscopie : trajet lumineux et résolution",
        scene: "microscope",
        summary: "Explorez les éléments optiques et comparez la limite de résolution des microscopes.",
        definition: "Le microscope optique forme une image agrandie par l'objectif puis l'oculaire. La résolution, et non le grossissement seul, détermine si deux points proches sont distinguables.",
        protocol: ["Éclairer et condenser la lumière sur la préparation.", "Former une image intermédiaire avec l'objectif.", "Observer par l'oculaire et comparer les détails accessibles à la résolution de l'instrument."],
        legend: [["#fbbf24", "Rayon lumineux"], ["#38bdf8", "Objectif"], ["#a78bfa", "Oculaire"], ["#4ade80", "Échantillon"]],
        attention: "Le microscope optique a une résolution de l'ordre de 0,2 µm; augmenter le grossissement au-delà de la résolution utile n'ajoute pas de détail.",
        parameter: { key: "magnification", label: "Grossissement", min: 40, max: 1000, value: 400, step: 40, unit: "×" }
      },
      {
        id: "bc-pro-euc",
        title: "Organisation cellulaire : procaryote et eucaryote",
        scene: "cell",
        summary: "Comparez nucléoïde, noyau, ribosomes et compartiments membranaires.",
        definition: "Les procaryotes n'ont pas de noyau délimité ni d'organites membranaires; les eucaryotes possèdent un noyau et des compartiments spécialisés. Les tailles et structures varient selon les organismes.",
        protocol: ["Repérer membrane, cytoplasme et matériel génétique.", "Comparer ADN libre dans le nucléoïde et ADN contenu dans un noyau.", "Identifier les organites eucaryotes et les ribosomes de chaque organisation."],
        legend: [["#38bdf8", "Membrane plasmique"], ["#a78bfa", "Noyau eucaryote"], ["#fbbf24", "Nucléoïde procaryote"], ["#4ade80", "Organites"]],
        attention: "Le schéma compare des plans d'organisation, pas une échelle absolue; les procaryotes ont aussi une organisation interne, même sans organites membraneux.",
        parameter: { key: "cellType", label: "Organisation", min: 0, max: 1, value: 1, step: 1, unit: "", options: ["procaryote", "eucaryote"] }
      },
      {
        id: "bc-membrane",
        title: "Membrane plasmique : fluidité et transports",
        scene: "membrane",
        summary: "Visualisez la bicouche, les gradients, l'osmose, les canaux et la pompe Na⁺/K⁺.",
        definition: "La membrane est une bicouche à perméabilité sélective. Les transports passifs suivent un gradient; les transports actifs consomment directement ou indirectement de l'énergie pour déplacer des solutés contre leur gradient.",
        protocol: ["Repérer les têtes hydrophiles et les queues hydrophobes.", "Suivre diffusion et osmose selon les gradients de concentration.", "Comparer un canal passif à la pompe Na⁺/K⁺-ATPase (3 Na⁺ sortent, 2 K⁺ entrent par cycle)."],
        legend: [["#38bdf8", "Têtes phospholipidiques"], ["#fbbf24", "Cœur hydrophobe"], ["#f472b6", "Na⁺"], ["#4ade80", "K⁺"], ["#a78bfa", "ATP / transporteur"]],
        attention: "Le transport passif ne consomme pas directement d'ATP; l'osmose concerne l'eau et le sens net dépend de la tonicité de part et d'autre.",
        parameter: { key: "gradient", label: "Gradient ionique", min: 0, max: 100, value: 55, step: 1, unit: "%" }
      },
      {
        id: "bc-cytosquelette",
        title: "Cytosol et cytosquelette : rails et transport intracellulaire",
        scene: "cytoskeleton",
        summary: "Distinguez microfilaments, filaments intermédiaires et microtubules dans une cellule.",
        definition: "Le cytosquelette est un réseau dynamique de filaments qui contribue à la forme cellulaire, à la résistance mécanique, aux mouvements et au transport intracellulaire.",
        protocol: ["Identifier actine, filaments intermédiaires et microtubules par leur diamètre relatif.", "Suivre un cargo le long d'un microtubule avec une protéine motrice.", "Comparer le rôle structural des filaments au transport orienté des organites."],
        legend: [["#f472b6", "Actine (~7 nm)"], ["#fbbf24", "Filaments intermédiaires (~10 nm)"], ["#38bdf8", "Microtubules (~25 nm)"], ["#4ade80", "Cargo / vésicule"]],
        attention: "Les diamètres sont nanométriques et non à l'échelle de la cellule; les trois familles ont des propriétés et fonctions distinctes."
      },
      {
        id: "bc-genetique",
        title: "Noyau, chromatine et expression génétique",
        scene: "gene",
        summary: "Suivez compaction de l'ADN, transcription en ARN et traduction par le ribosome.",
        definition: "L'ADN est compacté avec des histones en chromatine. L'expression d'un gène comprend la transcription de l'ADN en ARN puis, pour un ARNm, sa traduction en chaîne polypeptidique.",
        protocol: ["Décompacter localement la chromatine au niveau d'un gène.", "Transcrire le brin matrice en ARN dans le sens 5′→3′ (U remplace T).", "Lire les codons de l'ARNm au ribosome à partir d'AUG jusqu'à un codon STOP."],
        legend: [["#38bdf8", "ADN"], ["#f472b6", "ARNm"], ["#fbbf24", "Nucléosome / histones"], ["#4ade80", "Ribosome et polypeptide"]],
        attention: "La séquence ARN est complémentaire du brin matrice et proche du brin codant (avec U à la place de T); transcription et traduction sont séparées chez les eucaryotes."
      },
      {
        id: "bc-mitochondrie",
        title: "Mitochondrie : gradient de protons et synthèse d'ATP",
        scene: "mitochondria",
        summary: "Observez les compartiments, la chaîne respiratoire et le retour des H⁺ par l'ATP synthase.",
        definition: "La chaîne respiratoire de la membrane interne transfère les électrons et pompe des protons vers l'espace intermembranaire. Le gradient électrochimique entraîne l'ATP synthase.",
        protocol: ["Produire des coenzymes réduits lors de l'oxydation des nutriments.", "Transférer leurs électrons le long des complexes respiratoires et pomper H⁺.", "Laisser les protons revenir par l'ATP synthase, qui phosphoryle ADP en ATP."],
        legend: [["#a78bfa", "Matrice"], ["#38bdf8", "Membrane interne / crêtes"], ["#f472b6", "H⁺ accumulés"], ["#fbbf24", "Électrons"], ["#4ade80", "ATP synthase / ATP"]],
        attention: "Le gradient est transmembranaire et la membrane interne est la barrière; le rendement en ATP dépend des conventions et des conditions, pas d'un nombre universel unique."
      },
      {
        id: "bc-endomembranaire",
        title: "RER, appareil de Golgi et voie de sécrétion",
        scene: "secretion",
        summary: "Suivez une protéine du réticulum endoplasmique vers le Golgi, les vésicules et la membrane.",
        definition: "Les protéines sécrétées ou membranaires sont dirigées vers le RER, maturées dans le système endomembranaire puis triées dans le Golgi avant leur destination.",
        protocol: ["Reconnaître le peptide signal et adresser le ribosome au translocon du RER.", "Faire entrer la protéine dans la lumière et initier sa maturation.", "Transporter, modifier et trier la cargaison dans les faces cis, médiane et trans du Golgi."],
        legend: [["#38bdf8", "RER / translocon"], ["#a78bfa", "Golgi cis → trans"], ["#fbbf24", "Vésicules de transport"], ["#4ade80", "Protéine cargo"], ["#f472b6", "Lysosome / destination"]],
        attention: "Toutes les protéines ne passent pas par le RER-Golgi; les protéines cytosoliques sont synthétisées sur des ribosomes libres."
      },
      {
        id: "bc-cycle",
        title: "Cycle cellulaire, mitose et méiose",
        scene: "mitosis",
        summary: "Repérez les étapes de division et comparez la conservation ou la réduction du nombre chromosomique.",
        definition: "Le cycle cellulaire comprend l'interphase (G1, S, G2) et la phase M. La mitose sépare les chromatides sœurs; la méiose comporte deux divisions et réduit la ploïdie.",
        protocol: ["Dupliquer l'ADN pendant la phase S.", "En mitose, aligner puis séparer les chromatides sœurs vers deux pôles.", "En méiose I, séparer les homologues; en méiose II, séparer les chromatides."],
        legend: [["#38bdf8", "Fuseau / microtubules"], ["#fbbf24", "Chromosomes homologues"], ["#f472b6", "Chromatides sœurs"], ["#4ade80", "Pôles cellulaires"]],
        attention: "La réplication a lieu une fois avant les deux divisions méiotiques; la mitose conserve généralement la ploïdie alors que la méiose la divise par deux."
      }
    ],
    theory: [
      "Historique et postulats de la théorie cellulaire (chapitre I, bio-cellulaire-cours.js).",
      "Composition détaillée des compartiments, classification des organites et description du cytosol (chapitres III à IV) : connaissances descriptives à réviser avec les schémas du cours.",
      "Les détails de résolution, les valeurs numériques et les définitions de chaque structure restent des repères théoriques à associer aux simulations."
    ]
  },
  {
    id: "microbiologie",
    name: "Microbiologie",
    source: "microbiologie-cours-complet.js · tp-section.js · TD microbiologie",
    simulations: [
      {
        id: "micro-procaryote",
        title: "Cellule procaryote : enveloppe, structures et motilité",
        scene: "bacteria",
        summary: "Repérez nucléoïde, ribosomes, paroi, membrane, appendices et moteur flagellaire.",
        definition: "La cellule procaryote possède un nucléoïde non entouré d'une membrane nucléaire, des ribosomes 70S et une enveloppe dont les couches varient selon le groupe bactérien.",
        protocol: ["Identifier membrane plasmique, paroi et matériel génétique.", "Comparer les structures externes : capsule, pili et flagelle.", "Suivre la rotation du moteur flagellaire alimenté par la force proton-motrice."],
        legend: [["#38bdf8", "Membrane plasmique"], ["#a78bfa", "Paroi / peptidoglycane"], ["#fbbf24", "Nucléoïde"], ["#4ade80", "Ribosomes"], ["#f472b6", "Flagelle"]],
        attention: "Les bactéries ne possèdent pas de noyau ni d'organites délimités par une membrane; les structures de surface varient selon l'espèce."
      },
      {
        id: "micro-gram",
        title: "Enveloppe bactérienne et coloration de Gram",
        scene: "gram",
        summary: "Comparez les couches d'enveloppe Gram positive et négative et le devenir du colorant.",
        definition: "La coloration de Gram différencie principalement l'architecture de l'enveloppe : peptidoglycane épais chez les Gram+, membrane externe et peptidoglycane fin chez les Gram−.",
        protocol: ["Fixer le frottis et appliquer le violet de cristal puis le mordant iodé.", "Décolorer brièvement à l'alcool ou à l'acétone.", "Contre-colorer à la safranine et observer au microscope."],
        legend: [["#8b5cf6", "Peptidoglycane épais Gram+"], ["#38bdf8", "Membrane externe Gram−"], ["#f472b6", "Violet de cristal retenu"], ["#f97316", "Contre-coloration rose"]],
        attention: "La décoloration est l'étape critique; un frottis trop épais ou une décoloration excessive/incomplète peut inverser l'interprétation.",
        parameter: { key: "decoloration", label: "Décoloration", min: 0, max: 100, value: 45, step: 1, unit: "%" }
      },
      {
        id: "micro-nutrition",
        title: "Nutrition bactérienne et types trophiques",
        scene: "nutrition",
        summary: "Combinez source de carbone, source d'énergie et donneur d'électrons.",
        definition: "Le type trophique se définit par trois axes indépendants : source de carbone, source d'énergie et source d'électrons. Leur combinaison distingue notamment photolithoautotrophes et chimioorganohétérotrophes.",
        protocol: ["Identifier la source de carbone (CO₂ ou composé organique).", "Identifier la source d'énergie (lumière ou réaction chimique).", "Identifier le donneur d'électrons (minéral ou organique) puis nommer le type trophique."],
        legend: [["#fbbf24", "Lumière / énergie"], ["#22d3ee", "Carbone inorganique CO₂"], ["#f472b6", "Substrat organique"], ["#4ade80", "Cellule en croissance"]],
        attention: "Autotrophie décrit la source de carbone; phototrophie décrit la source d'énergie. Ne confondez pas ces axes ni l'auxotrophie."
      },
      {
        id: "micro-croissance",
        title: "Croissance bactérienne en batch et temps de génération",
        scene: "growth",
        summary: "Reliez les phases de croissance à l'évolution de la population dans un milieu fermé.",
        definition: "En culture batch, la population passe par des phases de latence, accélération, croissance exponentielle, ralentissement, stationnaire et déclin. En phase exponentielle, N(t)=N₀·2ⁿ.",
        protocol: ["Inoculer un milieu et laisser la population s'adapter.", "Suivre le nombre de cellules ou la turbidité à intervalles réguliers.", "Tracer ln N en fonction du temps puis calculer μ et le temps de génération g = 1/μ."],
        legend: [["#38bdf8", "Population viable"], ["#fbbf24", "Nutriments"], ["#f472b6", "Déchets métaboliques"], ["#4ade80", "Phase exponentielle"]],
        attention: "La turbidité mesure la biomasse et ne distingue pas cellules vivantes et mortes; le dénombrement en UFC ne compte que les unités cultivables.",
        parameter: { key: "nutrient", label: "Nutriments disponibles", min: 0, max: 100, value: 80, step: 1, unit: "%" }
      },
      {
        id: "micro-metabolisme",
        title: "Respiration bactérienne et fermentation",
        scene: "respiration",
        summary: "Comparez chaîne respiratoire, accepteur final d'électrons et bilan énergétique.",
        definition: "La respiration utilise une chaîne de transport d'électrons et un accepteur final exogène. La fermentation réoxyde le NADH avec un accepteur organique endogène, sans chaîne respiratoire.",
        protocol: ["Dégrader le glucose en pyruvate et produire ATP/NADH.", "En respiration, transférer les électrons à un accepteur final et établir une force proton-motrice.", "En fermentation, réduire le pyruvate ou un dérivé afin de régénérer le NAD⁺."],
        legend: [["#fbbf24", "Glucose / substrat"], ["#38bdf8", "Chaîne respiratoire"], ["#f472b6", "Accepteur final"], ["#4ade80", "ATP"], ["#a78bfa", "NADH / NAD⁺"]],
        attention: "Respiration anaérobie et fermentation ne sont pas synonymes : seule la respiration anaérobie emploie une chaîne et un accepteur exogène."
      },
      {
        id: "micro-transfert",
        title: "Génétique bactérienne et transferts horizontaux",
        scene: "transfer",
        summary: "Comparez conjugaison, transformation et transduction de matériel génétique.",
        definition: "Les bactéries acquièrent des gènes par transfert horizontal : contact via pilus en conjugaison, capture d'ADN nu en transformation ou transport par bactériophage en transduction.",
        protocol: ["Choisir le mécanisme de transfert et identifier son vecteur.", "Suivre l'ADN transféré vers la cellule receveuse.", "Distinguer recombinaison, plasmide transféré et ADN protégé dans une capside."],
        legend: [["#38bdf8", "Cellule donneuse"], ["#4ade80", "Cellule receveuse"], ["#fbbf24", "Plasmide / ADN transféré"], ["#f472b6", "Pilus ou phage"]],
        attention: "La transformation implique de l'ADN nu sensible à la DNase; en conjugaison et transduction, le matériel est protégé pendant son transfert."
      },
      {
        id: "micro-virus",
        title: "Bactériophage : cycles lytique et lysogénique",
        scene: "virus",
        summary: "Suivez adsorption, injection du génome, production virale ou intégration en prophage.",
        definition: "Un bactériophage infecte une bactérie. Le cycle lytique produit des virions puis lyse la cellule; le cycle lysogénique maintient le génome viral intégré comme prophage avant une éventuelle induction.",
        protocol: ["Adsorber le phage sur un récepteur bactérien spécifique.", "Injecter le génome puis choisir réplication immédiate ou intégration lysogénique.", "Assembler les virions et libérer les particules lors de la lyse, ou induire ultérieurement le prophage."],
        legend: [["#a78bfa", "Capside"], ["#f472b6", "Génome viral"], ["#38bdf8", "Bactérie hôte"], ["#fbbf24", "Prophage intégré"], ["#ef4444", "Lyse"]],
        attention: "La lysogénie n'est pas la production immédiate de virions; distinguez intégration silencieuse et induction du cycle lytique."
      },
      {
        id: "micro-tp",
        title: "TP : asepsie, ensemencement et isolement en stries",
        scene: "culture",
        summary: "Simulez les étapes de transfert aseptique et la diminution de densité sur une gélose.",
        definition: "L'asepsie limite les contaminations pendant la manipulation. L'isolement par stries dilue mécaniquement l'inoculum à la surface d'une gélose afin d'obtenir des colonies séparées.",
        protocol: ["Préparer un poste désinfecté et le matériel stérile.", "Prélever puis transférer l'inoculum sans toucher les surfaces non stériles.", "Réaliser des secteurs successifs en stérilisant/refroidissant l'anse entre les zones selon le protocole."],
        legend: [["#38bdf8", "Gélose"], ["#fbbf24", "Inoculum initial"], ["#4ade80", "Colonies isolées"], ["#ef4444", "Contamination simulée"]],
        attention: "Une colonie visible peut provenir d'une unité formant colonie; le travail réel doit suivre les consignes de biosécurité et le protocole du laboratoire."
      },
      {
        id: "micro-pasteur",
        title: "Expérience de Pasteur : flacon à col de cygne",
        scene: "pasteur",
        summary: "Observez l'entrée de l'air et le piégeage des poussières porteuses de germes dans le col.",
        definition: "Le flacon à col de cygne réfute la génération spontanée : l'air atteint le bouillon stérilisé, tandis que les particules et microorganismes restent piégés dans la courbure du col.",
        protocol: ["Faire bouillir le bouillon nutritif afin de le stériliser.", "Laisser l'air entrer par le col courbé qui retient les poussières.", "Casser le col ou incliner le flacon pour mettre le bouillon en contact avec les particules et observer la croissance."],
        legend: [["#38bdf8", "Bouillon stérile"], ["#fbbf24", "Poussières piégées"], ["#f472b6", "Microorganismes"], ["#94a3b8", "Verre du flacon"]],
        attention: "L'air entre librement dans le flacon intact; l'absence de croissance s'explique par le piégeage des germes, non par l'absence d'air.",
        parameter: { key: "neck", label: "État du col", min: 0, max: 1, value: 0, step: 1, unit: "", options: ["intact", "cassé"], rebuild: true }
      }
    ],
    theory: [
      "Monde microbien, histoire, génération spontanée/biogenèse, postulats de Koch et domaines du vivant (chapitre 1).",
      "Nutrition : nomenclature complète des types trophiques, facteurs de croissance, auxotrophie et stress oxydatif (chapitre 3).",
      "Dénombrement, calculs de dilution, milieux sélectifs et interprétation des tests (chapitres 3–4, TD).",
      "Détails de réplication, opérons lac/trp, mutations et test d'Ames (chapitre 6) : mécanismes à apprendre, non réduits à une animation."
    ]
  },
  {
    id: "atomistique",
    name: "Atomistique et liaison chimique",
    source: "td-atomistique.html · quiz-atomistique.html",
    simulations: [
      {
        id: "at-noyau-bohr",
        title: "Atome, isotopes et transitions de Bohr",
        scene: "atom",
        summary: "Distinguez protons, neutrons et électrons puis visualisez une transition quantifiée.",
        definition: "Le numéro atomique Z fixe le nombre de protons; le nombre de masse A correspond aux nucléons. Dans le modèle de Bohr hydrogénoïde, une transition entre niveaux s'accompagne de l'absorption ou de l'émission d'un photon.",
        protocol: ["Construire le noyau avec Z protons et A−Z neutrons.", "Placer l'électron sur un niveau énergétique autorisé.", "Absorber ou émettre un photon d'énergie égale à la différence entre les niveaux."],
        legend: [["#f472b6", "Protons p⁺"], ["#94a3b8", "Neutrons n⁰"], ["#38bdf8", "Électron e⁻"], ["#fbbf24", "Photon / transition"]],
        attention: "Les trajectoires circulaires sont une représentation de Bohr, pas une orbite classique exacte; les isotopes ont le même Z mais un nombre de neutrons différent.",
        parameter: { key: "level", label: "Niveau électronique n", min: 1, max: 5, value: 2, step: 1, unit: "" }
      },
      {
        id: "at-orbitales",
        title: "Nombres quantiques, orbitales et configuration électronique",
        scene: "orbital",
        summary: "Comparez les formes s et p et visualisez le remplissage des sous-couches.",
        definition: "Les orbitales sont des fonctions d'onde décrivant une distribution de probabilité électronique. Les nombres n, ℓ et mℓ déterminent énergie, type de sous-couche et orientation; ms distingue les spins.",
        protocol: ["Vérifier les valeurs permises de n, ℓ, mℓ et ms.", "Choisir la sous-couche et son orientation.", "Répartir les électrons selon Aufbau, Pauli et Hund, en tenant compte des exceptions connues."],
        legend: [["#38bdf8", "Densité de probabilité"], ["#f472b6", "Lobe de phase opposée"], ["#fbbf24", "Noyau"], ["#4ade80", "Électron représentatif"]],
        attention: "Les lobes indiquent une amplitude ou phase, pas des trajectoires; appliquez Pauli et Hund, et vérifiez les configurations particulières comme Cr et Cu.",
        parameter: { key: "orbital", label: "Orbitale", min: 0, max: 1, value: 1, step: 1, unit: "", options: ["s", "p"], rebuild: true }
      },
      {
        id: "at-ionique",
        title: "Liaison ionique et transfert électronique",
        scene: "ionic",
        summary: "Suivez le transfert d'électron et l'attraction électrostatique entre ions.",
        definition: "Une liaison ionique résulte de l'attraction électrostatique entre ions de charges opposées, souvent après transfert électronique d'un métal vers un non-métal.",
        protocol: ["Comparer les électrons de valence et la tendance à les perdre ou les gagner.", "Transférer un ou plusieurs électrons pour former des ions.", "Assembler les ions dans une structure électriquement neutre."],
        legend: [["#38bdf8", "Cation"], ["#f472b6", "Anion"], ["#fbbf24", "Électron transféré"], ["#4ade80", "Attraction électrostatique"]],
        attention: "Les solides ioniques forment un réseau, pas des molécules isolées; les charges doivent s'équilibrer dans la formule."
      },
      {
        id: "at-vsepr",
        title: "Liaisons covalentes, Lewis et géométrie VSEPR",
        scene: "molecule",
        summary: "Reliez doublets liants et non liants à la géométrie moléculaire et à la polarité.",
        definition: "Les atomes partagent des doublets électroniques. Selon VSEPR, les domaines électroniques autour de l'atome central se répartissent pour minimiser leurs répulsions; la symétrie détermine la polarité globale.",
        protocol: ["Compter les électrons de valence et établir une structure de Lewis cohérente.", "Déterminer les domaines liants et non liants autour de l'atome central.", "Attribuer la géométrie AXₘEₙ puis sommer les moments dipolaires des liaisons."],
        legend: [["#38bdf8", "Atome central"], ["#4ade80", "Atomes périphériques"], ["#fbbf24", "Doublets liants"], ["#f472b6", "Doublets non liants / dipôle"]],
        attention: "La géométrie électronique et la géométrie moléculaire ne sont pas toujours identiques; les doublets non liants modifient les angles et la symétrie.",
        parameter: { key: "lonePairs", label: "Doublets non liants", min: 0, max: 3, value: 2, step: 1, unit: "", rebuild: true }
      },
      {
        id: "at-orbitales-moleculaires",
        title: "Orbitales moléculaires : liaison et antiliaison",
        scene: "molecularOrbital",
        summary: "Visualisez combinaison constructive/destructive et occupation des orbitales moléculaires.",
        definition: "La combinaison linéaire d'orbitales atomiques forme des orbitales moléculaires liantes et antiliantes. Leur occupation contribue à l'ordre de liaison et aux propriétés magnétiques.",
        protocol: ["Combiner des orbitales atomiques de symétrie et d'énergie compatibles.", "Former une orbitale liante et une orbitale antiliante.", "Remplir les niveaux selon Aufbau, Pauli et Hund puis calculer l'indice de liaison."],
        legend: [["#38bdf8", "Orbitale liante"], ["#f472b6", "Orbitale antiliante"], ["#fbbf24", "Électrons"], ["#4ade80", "Densité entre noyaux"]],
        attention: "Le schéma de Lewis seul n'explique pas le paramagnétisme de O₂; respectez l'ordre énergétique des orbitales moléculaires."
      }
    ],
    theory: [
      "Périodicité, rayon atomique, énergie d'ionisation et électronégativité : tendances à raisonner sur le tableau périodique.",
      "Calculs de défaut de masse, énergie de liaison et abondances isotopiques (TD atomistique).",
      "Charges formelles, hypervalence et règles de stabilité de Lewis : exercices à résoudre avec un bilan électronique."
    ]
  },
  {
    id: "thermodynamique",
    name: "Thermodynamique",
    source: "thermodynamique-mecanique-v2_3.js · tp-section.js · TD thermodynamique",
    simulations: [
      {
        id: "th-calorimetrie",
        title: "Calorimétrie : mélange et équilibre thermique",
        scene: "calorimetry",
        summary: "Mélangez deux échantillons et suivez le bilan thermique jusqu'à l'équilibre.",
        definition: "En calorimétrie, la chaleur perdue par le corps chaud est gagnée par le corps froid et le calorimètre, en l'absence de pertes : ΣQ = 0.",
        protocol: ["Mesurer les masses et températures initiales.", "Introduire rapidement les échantillons dans le calorimètre et agiter.", "Relever la température d'équilibre puis établir le bilan pour déterminer la capacité calorifique."],
        legend: [["#f97316", "Eau chaude"], ["#38bdf8", "Eau froide"], ["#fbbf24", "Calorimètre"], ["#4ade80", "Équilibre thermique"]],
        attention: "Inclure la capacité thermique du calorimètre et utiliser des unités cohérentes; l'hypothèse d'absence de pertes doit être explicitée.",
        parameter: { key: "hotTemperature", label: "Température chaude", min: 35, max: 90, value: 65, step: 1, unit: "°C" }
      },
      {
        id: "th-gaz",
        title: "Gaz parfait : agitation moléculaire et transformations",
        scene: "gas",
        summary: "Reliez collisions moléculaires à la pression et faites varier volume ou température.",
        definition: "Le modèle du gaz parfait décrit des particules en mouvement désordonné dont les collisions avec les parois contribuent à la pression. L'équation d'état est PV = nRT.",
        protocol: ["Placer une quantité de matière dans un récipient fermé.", "Modifier le volume, la température ou la pression en contrôlant les autres variables.", "Comparer les états avec PV/T constant pour n fixé."],
        legend: [["#38bdf8", "Particules du gaz"], ["#f472b6", "Parois / piston"], ["#fbbf24", "Collisions et pression"], ["#ef4444", "Agitation thermique"]],
        attention: "La relation PV = nRT suppose le modèle de gaz parfait; préciser la transformation (isotherme, isobare, isochore ou adiabatique).",
        parameter: { key: "temperature", label: "Température", min: 200, max: 600, value: 300, step: 10, unit: "K" }
      },
      {
        id: "th-adiabatique",
        title: "Compression adiabatique et diagramme de Clapeyron",
        scene: "adiabatic",
        summary: "Compressez le gaz sans échange thermique et observez l'évolution de P, V et T.",
        definition: "Pour une transformation adiabatique réversible d'un gaz parfait, Q = 0 et PVᵞ = constante. Une compression augmente la température et la pression.",
        protocol: ["Isoler thermiquement le cylindre.", "Déplacer le piston lentement pour approcher une suite d'états d'équilibre.", "Tracer le chemin P(V) et comparer à une isotherme PV = constante."],
        legend: [["#38bdf8", "Gaz"], ["#f472b6", "Piston"], ["#fbbf24", "Travail reçu"], ["#a78bfa", "Trajectoire adiabatique"]],
        attention: "Ne confondez pas adiabatique et isotherme : Q = 0 n'implique pas ΔT = 0; la loi de Laplace requiert une transformation réversible.",
        parameter: { key: "compression", label: "Compression", min: 0, max: 80, value: 35, step: 1, unit: "%" }
      },
      {
        id: "th-premier-principe",
        title: "Premier principe et détentes de Joule",
        scene: "joule",
        summary: "Comparez les transferts de chaleur et travail, puis les détentes de Joule-Gay-Lussac et Joule-Thomson.",
        definition: "Le premier principe exprime la conservation de l'énergie : ΔU = Q + W si W est le travail reçu par le système. Les expériences de Joule distinguent détente libre et détente à travers un tampon poreux.",
        protocol: ["Définir le système et la convention de signe du travail.", "Identifier les échanges Q et W puis appliquer le premier principe.", "Comparer ΔU = 0 en détente libre d'un gaz parfait et ΔH = 0 en détente de Joule-Thomson."],
        legend: [["#38bdf8", "Système gazeux"], ["#f97316", "Chaleur Q"], ["#fbbf24", "Travail W"], ["#a78bfa", "Énergie interne U"]],
        attention: "Énoncer la convention de signe avant le calcul; pour un gaz parfait en détente libre, ΔT = 0 découle de ΔU = 0 et U = U(T)."
      },
      {
        id: "th-carnot",
        title: "Cycle de Carnot, entropie et rendement",
        scene: "carnot",
        summary: "Parcourez deux isothermes et deux adiabatiques entre une source chaude et une source froide.",
        definition: "Le cycle moteur idéal comprend deux transformations isothermes et deux adiabatiques réversibles. Son rendement maximal vaut η = 1 − TF/TC, avec les températures exprimées en kelvins.",
        protocol: ["Recevoir la chaleur QC de la source chaude pendant une détente isotherme.", "Se détendre adiabatiquement puis rejeter de la chaleur à la source froide.", "Comprimer adiabatiquement et fermer le cycle; lire le travail comme l'aire du cycle P-V."],
        legend: [["#ef4444", "Source chaude TC"], ["#38bdf8", "Source froide TF"], ["#fbbf24", "Chaleur échangée"], ["#a78bfa", "Étapes adiabatiques"], ["#4ade80", "Travail net"]],
        attention: "Les températures du rendement doivent être en kelvins; le cycle réversible définit une limite idéale, pas le rendement réel d'une machine."
      }
    ],
    theory: [
      "Systèmes isolé, fermé et ouvert; variables d'état et équilibre thermodynamique (partie 1).",
      "Thermométrie, échelles et coefficients thermoélastiques α, β, χT : définitions et relations à établir.",
      "Démonstrations mathématiques et exercices de calcul des quatre parties : conserver conventions, hypothèses et unités."
    ]
  },
  {
    id: "mecanique",
    name: "Mécanique",
    source: "thermodynamique-mecanique-v2_3.js · TD mécanique",
    simulations: [
      {
        id: "me-coordonnees",
        title: "Repères cartésien, polaire et cylindrique",
        scene: "coordinates",
        summary: "Comparez les axes fixes au repère mobile et décomposez position, vitesse et accélération.",
        definition: "Un vecteur peut être décrit dans différentes bases. En coordonnées polaires, la base (uᵣ,uθ) tourne avec le point et ses dérivées temporelles interviennent dans vitesse et accélération.",
        protocol: ["Choisir un repère adapté à la trajectoire.", "Décomposer le vecteur position sur la base considérée.", "Projeter vitesse et accélération en tenant compte de la variation de la base mobile."],
        legend: [["#38bdf8", "Axe x / radial uᵣ"], ["#f472b6", "Axe y / tangentiel uθ"], ["#fbbf24", "Vecteur position"], ["#4ade80", "Vitesse"]],
        attention: "En base polaire, uᵣ et uθ dépendent du temps; oublier leurs dérivées conduit à une accélération incorrecte."
      },
      {
        id: "me-cinematique",
        title: "Cinématique du mouvement circulaire",
        scene: "motion",
        summary: "Suivez la position, la vitesse tangentielle et l'accélération centripète.",
        definition: "Dans un mouvement circulaire, la vitesse est tangente à la trajectoire et l'accélération comporte une composante centripète v²/r, dirigée vers le centre.",
        protocol: ["Fixer le rayon et la loi angulaire θ(t).", "Calculer ω = dθ/dt puis v = rω.", "Décomposer l'accélération en composantes tangentielle et normale."],
        legend: [["#38bdf8", "Trajectoire"], ["#fbbf24", "Position"], ["#4ade80", "Vitesse tangentielle"], ["#f472b6", "Accélération centripète"]],
        attention: "La vitesse peut être constante en norme alors que le vecteur vitesse change de direction; en MCU, l'accélération n'est donc pas nulle."
      },
      {
        id: "me-newton",
        title: "Lois de Newton et principe fondamental de la dynamique",
        scene: "forces",
        summary: "Modifiez les forces appliquées et observez l'accélération résultante.",
        definition: "Dans un référentiel galiléen, la résultante des forces extérieures vérifie ΣF = ma. L'accélération est colinéaire à la force résultante et inversement proportionnelle à la masse.",
        protocol: ["Isoler le système étudié et représenter les forces extérieures.", "Projeter ΣF sur des axes adaptés.", "Appliquer ΣF = ma et interpréter direction et sens de l'accélération."],
        legend: [["#f472b6", "Poids"], ["#38bdf8", "Réaction normale"], ["#fbbf24", "Force appliquée"], ["#4ade80", "Résultante / accélération"]],
        attention: "Ne dessinez que les forces exercées sur le système; une paire action-réaction agit sur deux systèmes différents."
      },
      {
        id: "me-energie",
        title: "Travail, puissance et conservation de l'énergie mécanique",
        scene: "energy",
        summary: "Suivez les conversions entre énergie cinétique et potentielle le long d'une trajectoire.",
        definition: "Le travail d'une force traduit le transfert d'énergie. Pour les seules forces conservatives, Em = Ec + Ep reste constante; les forces non conservatives dissipent ou apportent de l'énergie.",
        protocol: ["Définir le système, le niveau de référence et les forces.", "Calculer les travaux et les variations d'énergie cinétique/potentielle.", "Vérifier la conservation de Em ou inclure le travail des forces dissipatives."],
        legend: [["#38bdf8", "Énergie cinétique Ec"], ["#fbbf24", "Énergie potentielle Ep"], ["#4ade80", "Énergie mécanique Em"], ["#f472b6", "Travail dissipatif"]],
        attention: "L'énergie potentielle dépend d'un niveau de référence; sa valeur peut changer avec ce choix, contrairement à la variation entre deux états."
      },
      {
        id: "me-pendule-conique",
        title: "Pendule conique : tension et mouvement circulaire",
        scene: "pendulum",
        summary: "Faites varier l'angle du fil et distinguez tension, poids et accélération centripète.",
        definition: "Le pendule conique décrit un cercle horizontal avec un fil incliné. La composante verticale de la tension équilibre le poids et sa composante horizontale fournit l'accélération centripète.",
        protocol: ["Identifier la masse, la longueur du fil et l'angle avec la verticale.", "Projeter la tension et le poids sur les axes vertical et radial.", "Déduire la vitesse angulaire à partir de T cos α = mg et T sin α = mω²r."],
        legend: [["#cbd5e1", "Fil"], ["#fbbf24", "Masse"], ["#f472b6", "Tension T"], ["#38bdf8", "Poids mg"], ["#4ade80", "Accélération centripète"]],
        attention: "L'angle α est mesuré depuis la verticale dans la relation ω = √(g/(l cos α)); indiquez clairement la convention retenue."
      }
    ],
    theory: [
      "Démonstrations de dérivées de bases mobiles et exercices de changement de coordonnées.",
      "Énoncés, démonstrations et annales de mécanique : le schéma de forces ne remplace pas le choix du système et du référentiel."
    ]
  }
];
