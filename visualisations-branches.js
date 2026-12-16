import { BRANCHES } from "./visualisations-catalog.js";
import { loadThree, SimulationStage } from "./visualisations-3d-stage.js";

const elements = {
  branchCount: document.getElementById("viz-branch-count"),
  conceptCount: document.getElementById("viz-concept-count"),
  filters: document.getElementById("viz-filters"),
  grid: document.getElementById("viz-grid"),
  search: document.getElementById("viz-search-input"),
  typeFilter: document.getElementById("viz-type-filter"),
  results: document.getElementById("viz-results-status"),
  empty: document.getElementById("viz-empty"),
  prompt: document.getElementById("viz-selection-prompt"),
  active: document.getElementById("viz-active"),
  activeBranch: document.getElementById("viz-active-branch"),
  activeTitle: document.getElementById("viz-active-title"),
  activeSummary: document.getElementById("viz-active-summary"),
  activeSource: document.getElementById("viz-active-source"),
  stage: document.getElementById("viz-stage"),
  legend: document.getElementById("viz-legend"),
  definition: document.getElementById("viz-definition"),
  protocol: document.getElementById("viz-protocol"),
  attention: document.getElementById("viz-attention"),
  launch: document.getElementById("viz-launch"),
  pause: document.getElementById("viz-pause"),
  reset: document.getElementById("viz-reset"),
  speed: document.getElementById("viz-speed"),
  speedValue: document.getElementById("viz-speed-value"),
  parameterWrap: document.getElementById("viz-parameter-wrap"),
  parameterLabel: document.getElementById("viz-parameter-label"),
  parameter: document.getElementById("viz-parameter"),
  engineStatus: document.getElementById("viz-engine-status"),
  close: document.getElementById("viz-close")
};

let selectedBranch = "all";
let selectedType = "all";
let searchTerm = "";
let selectedTopic = null;
let activeStage = null;
let threePromise = null;
let currentParameter = 0;
let currentSpeed = Number(elements.speed.value);
let launchSequence = 0;

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function allTopics() {
  return BRANCHES.flatMap((branch) => branch.simulations.map((topic) => ({
    ...topic,
    branchId: branch.id,
    branchName: branch.name,
    source: branch.source,
    type: "simulation"
  })));
}

const topics = allTopics();
const simulationCount = topics.length;
const theoryCount = BRANCHES.reduce((total, branch) => total + branch.theory.length, 0);

function makeFilters() {
  const choices = [{ id: "all", label: "Toutes" }, ...BRANCHES.map((branch) => ({ id: branch.id, label: branch.name }))];
  elements.filters.innerHTML = choices.map((choice) => `
    <button class="viz-filter" type="button" data-branch="${escapeHtml(choice.id)}"
      aria-pressed="${choice.id === "all" ? "true" : "false"}">${escapeHtml(choice.label)}</button>
  `).join("");
}

function matchesSearch(text) {
  return !searchTerm || normalize(text).includes(searchTerm);
}

function branchMarkup(branch) {
  const branchAllowed = selectedBranch === "all" || selectedBranch === branch.id;
  if (!branchAllowed) return "";

  const matchingSimulations = branch.simulations.filter((topic) =>
    selectedType !== "theory" && matchesSearch(`${branch.name} ${topic.title} ${topic.summary} ${branch.source}`)
  );
  const matchingTheory = branch.theory.filter((item) =>
    selectedType !== "simulation" && matchesSearch(`${branch.name} ${item} ${branch.source}`)
  );
  if (!matchingSimulations.length && !matchingTheory.length) return "";

  const simulationRows = matchingSimulations.map((topic) => `
    <article class="viz-topic-card ${selectedTopic && selectedTopic.id === topic.id ? "is-selected" : ""}">
      <div>
        <span class="viz-topic-type">Simulation 3D</span>
        <h4 class="viz-topic-title">${escapeHtml(topic.title)}</h4>
        <p class="viz-topic-summary">${escapeHtml(topic.summary)}</p>
      </div>
      <button class="viz-open-topic" type="button" data-topic="${escapeHtml(topic.id)}"
        aria-label="Ouvrir la simulation ${escapeHtml(topic.title)}">Explorer</button>
    </article>
  `).join("");

  const theoryRows = matchingTheory.length ? `
    <details class="viz-theory">
      <summary>À étudier en théorie (${matchingTheory.length})</summary>
      <ul class="viz-theory-list">${matchingTheory.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </details>
  ` : "";

  return `
    <section class="viz-branch-group" data-branch-group="${escapeHtml(branch.id)}">
      <header class="viz-branch-heading">
        <h3>${escapeHtml(branch.name)}</h3>
        <span>${matchingSimulations.length} simulation${matchingSimulations.length === 1 ? "" : "s"}</span>
      </header>
      ${simulationRows ? `<div class="viz-topic-list">${simulationRows}</div>` : ""}
      ${theoryRows}
    </section>
  `;
}

function renderCatalog() {
  const visibleBranches = BRANCHES.map(branchMarkup).filter(Boolean);
  elements.grid.innerHTML = visibleBranches.join("");

  const visibleSimulations = BRANCHES.reduce((count, branch) => {
    if (selectedBranch !== "all" && selectedBranch !== branch.id) return count;
    return count + branch.simulations.filter((topic) =>
      selectedType !== "theory" && matchesSearch(`${branch.name} ${topic.title} ${topic.summary} ${branch.source}`)
    ).length;
  }, 0);
  const visibleTheory = BRANCHES.reduce((count, branch) => {
    if (selectedBranch !== "all" && selectedBranch !== branch.id) return count;
    return count + branch.theory.filter((item) =>
      selectedType !== "simulation" && matchesSearch(`${branch.name} ${item} ${branch.source}`)
    ).length;
  }, 0);

  elements.results.textContent = `${visibleSimulations} simulation${visibleSimulations === 1 ? "" : "s"} 3D · ${visibleTheory} notion${visibleTheory === 1 ? "" : "s"} théorique${visibleTheory === 1 ? "" : "s"}.`;
  elements.empty.hidden = visibleBranches.length > 0;
  elements.grid.hidden = visibleBranches.length === 0;
}

function stopAndDisposeStage() {
  if (!activeStage) return;
  activeStage.dispose();
  activeStage = null;
}

function displayParameter(topic) {
  const parameter = topic.parameter;
  elements.parameterWrap.hidden = !parameter;
  if (!parameter) return;

  elements.parameterLabel.textContent = parameter.label;
  elements.parameter.min = String(parameter.min);
  elements.parameter.max = String(parameter.max);
  elements.parameter.step = String(parameter.step || 1);
  elements.parameter.value = String(parameter.value);
  elements.parameter.disabled = false;
  elements.parameter.setAttribute("aria-label", parameter.label);
  currentParameter = Number(parameter.value);
  updateParameterValue(parameter);
}

function updateParameterValue(parameter) {
  const display = parameter.options
    ? parameter.options[Number(elements.parameter.value)]
    : `${elements.parameter.value}${parameter.unit || ""}`;
  elements.parameterLabel.textContent = `${parameter.label} : ${display}`;
}

function setEngineStatus(message, kind) {
  elements.engineStatus.textContent = message;
  elements.engineStatus.classList.toggle("error", kind === "error");
  elements.engineStatus.classList.toggle("success", kind === "success");
}

function renderLegend(topic) {
  elements.legend.innerHTML = topic.legend.map(([color, text]) => `
    <li><span class="viz-legend-swatch" style="background:${escapeHtml(color)}"></span><span>${escapeHtml(text)}</span></li>
  `).join("");
}

function selectTopic(topic) {
  launchSequence += 1;
  stopAndDisposeStage();
  selectedTopic = topic;
  elements.prompt.hidden = true;
  elements.active.hidden = false;
  elements.activeBranch.textContent = topic.branchName;
  elements.activeTitle.textContent = topic.title;
  elements.activeSummary.textContent = topic.summary;
  elements.activeSource.textContent = `Sources du cours : ${topic.source}`;
  elements.definition.textContent = topic.definition;
  elements.protocol.innerHTML = topic.protocol.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  elements.attention.textContent = topic.attention;
  renderLegend(topic);
  displayParameter(topic);
  elements.stage.innerHTML = '<p class="viz-stage-placeholder">Appuyez sur « Lancer » pour charger et démarrer cette scène 3D.</p>';
  elements.pause.disabled = true;
  elements.reset.disabled = true;
  elements.speed.disabled = false;
  elements.launch.disabled = false;
  elements.launch.textContent = "▶ Lancer";
  setEngineStatus("Simulation prête — elle démarre uniquement à votre demande.", "");
  renderCatalog();
  if (window.matchMedia("(max-width: 780px)").matches) {
    document.getElementById("viz-active").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

async function ensureThree() {
  if (!threePromise) threePromise = loadThree();
  return threePromise;
}

async function launchSimulation() {
  if (!selectedTopic || elements.launch.disabled) return;
  const requestedTopic = selectedTopic;
  const requestSequence = ++launchSequence;
  elements.launch.disabled = true;
  elements.launch.textContent = "Chargement…";
  setEngineStatus("Chargement de Three.js et préparation de la scène…", "");
  try {
    const THREE = await ensureThree();
    if (requestSequence !== launchSequence || selectedTopic !== requestedTopic) return;
    stopAndDisposeStage();
    activeStage = new SimulationStage(elements.stage, THREE, requestedTopic, currentParameter);
    activeStage.setSpeed(currentSpeed);
    activeStage.play();
    elements.pause.disabled = false;
    elements.reset.disabled = false;
    elements.speed.disabled = false;
    elements.launch.textContent = "▶ Relancer";
    elements.launch.disabled = false;
    setEngineStatus("Simulation active — faites glisser la scène pour l'explorer.", "success");
  } catch (error) {
    elements.launch.disabled = false;
    elements.launch.textContent = "↻ Réessayer";
    elements.stage.innerHTML = `
      <div class="viz-load-fallback" role="alert">
        <h3>Scène 3D indisponible</h3>
        <p>Three.js n'a pas pu être chargé ou WebGL n'est pas disponible. Vérifiez la connexion, l'accélération graphique et ouvrez cette page depuis un serveur web local, puis réessayez.</p>
      </div>
    `;
    setEngineStatus(error.message || "Impossible de préparer la simulation 3D.", "error");
  }
}

function closeSimulation() {
  launchSequence += 1;
  stopAndDisposeStage();
  selectedTopic = null;
  elements.active.hidden = true;
  elements.prompt.hidden = false;
  elements.stage.replaceChildren();
  renderCatalog();
}

elements.filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-branch]");
  if (!button) return;
  selectedBranch = button.dataset.branch;
  elements.filters.querySelectorAll(".viz-filter").forEach((filter) => {
    filter.setAttribute("aria-pressed", String(filter === button));
  });
  renderCatalog();
});

elements.grid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-topic]");
  if (!button) return;
  const topic = topics.find((item) => item.id === button.dataset.topic);
  if (topic) selectTopic(topic);
});

elements.search.addEventListener("input", () => {
  searchTerm = normalize(elements.search.value);
  renderCatalog();
});

elements.typeFilter.addEventListener("change", () => {
  selectedType = elements.typeFilter.value;
  renderCatalog();
});

elements.launch.addEventListener("click", launchSimulation);
elements.pause.addEventListener("click", () => {
  if (!activeStage) return;
  activeStage.pause();
  setEngineStatus("Simulation en pause.", "");
});
elements.reset.addEventListener("click", () => {
  if (!activeStage) return;
  activeStage.reset();
  setEngineStatus("Scène réinitialisée et mise en pause.", "");
});
elements.speed.addEventListener("input", () => {
  currentSpeed = Number(elements.speed.value);
  elements.speedValue.textContent = `${currentSpeed}×`;
  if (activeStage) activeStage.setSpeed(currentSpeed);
});
elements.parameter.addEventListener("input", () => {
  if (!selectedTopic || !selectedTopic.parameter) return;
  currentParameter = Number(elements.parameter.value);
  updateParameterValue(selectedTopic.parameter);
  if (activeStage) activeStage.setParameter(currentParameter);
});
elements.close.addEventListener("click", closeSimulation);

window.addEventListener("pagehide", stopAndDisposeStage, { once: true });

elements.branchCount.textContent = `${BRANCHES.length} branches scientifiques`;
elements.conceptCount.textContent = `${simulationCount} simulations 3D · ${theoryCount} notions théoriques`;
makeFilters();
renderCatalog();
