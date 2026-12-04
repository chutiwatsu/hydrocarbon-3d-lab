import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { MoleculeRenderer } from './molecules.js';
import { REACTIONS, BROMINE_TESTS, QUIZ_QUESTIONS } from './reactions.js';

// State
let currentReaction = REACTIONS[0];
let progress = 0; // 0..1
let isPlaying = false;
let speed = 1.0;
let showLabels = true;
let showPi = true;
let lastTime = performance.now();

// DOM Elements
const canvas = document.getElementById('threeCanvas');
const viewportWrap = document.getElementById('viewportWrap');
const labelsLayer = document.getElementById('labelsLayer');
const reactionListEl = document.getElementById('reactionList');
const equationBadge = document.getElementById('equationBadge');
const geometryBadge = document.getElementById('geometryBadge');
const timelineSlider = document.getElementById('timelineSlider');
const stagePillsEl = document.getElementById('stagePills');
const playPauseBtn = document.getElementById('playPauseBtn');
const replayBtn = document.getElementById('replayBtn');
const speedSelect = document.getElementById('speedSelect');
const toggleLabelsBtn = document.getElementById('toggleLabelsBtn');
const togglePiBtn = document.getElementById('togglePiBtn');
const resetCamBtn = document.getElementById('resetCamBtn');
const autoRotateBtn = document.getElementById('autoRotateBtn');

// Inspector Elements
const classChip = document.getElementById('classChip');
const reactionTitle = document.getElementById('reactionTitle');
const reactionType = document.getElementById('reactionType');
const currentStageBadge = document.getElementById('currentStageBadge');
const stageHeading = document.getElementById('stageHeading');
const stageDescription = document.getElementById('stageDescription');
const hybridInfo = document.getElementById('hybridInfo');
const keyPointsList = document.getElementById('keyPointsList');

// Three.js Scene Setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0.6, 2.3, 6.4);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.enableRotate = true;
controls.enableZoom = true;
controls.enablePan = true;
controls.rotateSpeed = 0.85;
controls.zoomSpeed = 0.9;
controls.autoRotate = false;
controls.autoRotateSpeed = 1.8;
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN
};
controls.minDistance = 3;
controls.maxDistance = 14;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
scene.add(ambientLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
keyLight.position.set(5, 8, 6);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
rimLight.position.set(-5, -3, -4);
scene.add(rimLight);

// Subtle lab reference grid
const grid = new THREE.GridHelper(12, 16, 0x334155, 0x1e293b);
grid.position.y = -2.35;
scene.add(grid);

const moleculeGroup = new THREE.Group();
scene.add(moleculeGroup);
const molRenderer = new MoleculeRenderer(moleculeGroup);

function resizeRenderer() {
  const w = viewportWrap.clientWidth;
  const h = viewportWrap.clientHeight;
  if (w === 0 || h === 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

new ResizeObserver(resizeRenderer).observe(viewportWrap);
resizeRenderer();

// Build Left Sidebar
function renderReactionList() {
  reactionListEl.innerHTML = '';
  for (const rxn of REACTIONS) {
    const btn = document.createElement('button');
    btn.className = `reaction-item ${rxn.id === currentReaction.id ? 'active' : ''}`;
    btn.innerHTML = `
      <div class="ri-top">
        <span class="ri-tag" style="color:${rxn.tagColor}">${rxn.classLabel}</span>
      </div>
      <div class="ri-title">${rxn.title}</div>
      <div class="ri-sub">${rxn.shortEq}</div>
    `;
    btn.addEventListener('click', () => selectReaction(rxn.id));
    reactionListEl.appendChild(btn);
  }
}

function selectReaction(id) {
  const found = REACTIONS.find((r) => r.id === id);
  if (!found) return;
  currentReaction = found;
  progress = 0;
  isPlaying = true;
  updatePlayButton();
  molRenderer.clear();
  renderReactionList();
  renderStagePills();
  updateInspectorStatic();
  resetCameraForReaction();
  syncUI();
}

function resetCameraForReaction() {
  if (currentReaction.id === 'aromatic') {
    camera.position.set(1.0, 4.4, 7.0);
    controls.target.set(0.7, 0, 0);
  } else {
    camera.position.set(0.6, 2.1, 6.2);
    controls.target.set(0.3, 0, 0);
  }
  controls.update();
}

function renderStagePills() {
  stagePillsEl.innerHTML = '';
  currentReaction.stages.forEach((st, idx) => {
    const btn = document.createElement('button');
    btn.className = 'stage-pill';
    btn.textContent = st.short;
    btn.addEventListener('click', () => {
      progress = st.t;
      isPlaying = false;
      updatePlayButton();
      syncUI();
    });
    stagePillsEl.appendChild(btn);
  });
}

function updateInspectorStatic() {
  classChip.textContent = currentReaction.classLabel;
  classChip.style.color = currentReaction.tagColor;
  reactionTitle.textContent = currentReaction.title;
  reactionType.textContent = currentReaction.reactionType;
  equationBadge.textContent = currentReaction.equation;
  geometryBadge.textContent = currentReaction.geometrySummary;
  hybridInfo.textContent = currentReaction.hybridInfo;

  keyPointsList.innerHTML = '';
  for (const pt of currentReaction.keyPoints) {
    const li = document.createElement('li');
    li.textContent = pt;
    keyPointsList.appendChild(li);
  }
}

function updatePlayButton() {
  playPauseBtn.textContent = isPlaying ? '⏸ หยุด' : '▶ เล่น';
}

function syncUI() {
  timelineSlider.value = String(progress * 100);

  // Determine active stage
  const stages = currentReaction.stages;
  let activeIdx = 0;
  for (let i = 0; i < stages.length; i++) {
    if (progress >= stages[i].t - 0.08) activeIdx = i;
  }

  const st = stages[activeIdx];
  currentStageBadge.textContent = `ขั้นที่ ${activeIdx + 1}/${stages.length}`;
  stageHeading.textContent = st.heading;
  stageDescription.textContent = st.desc;

  const pills = stagePillsEl.querySelectorAll('.stage-pill');
  pills.forEach((p, idx) => p.classList.toggle('active', idx === activeIdx));

  molRenderer.update(currentReaction, progress, showPi);
}

// Playback Events
playPauseBtn.addEventListener('click', () => {
  if (progress >= 0.999) progress = 0;
  isPlaying = !isPlaying;
  updatePlayButton();
});

replayBtn.addEventListener('click', () => {
  progress = 0;
  isPlaying = true;
  updatePlayButton();
  syncUI();
});

speedSelect.addEventListener('change', (e) => {
  speed = parseFloat(e.target.value) || 1.0;
});

timelineSlider.addEventListener('input', (e) => {
  progress = parseFloat(e.target.value) / 100;
  isPlaying = false;
  updatePlayButton();
  syncUI();
});

toggleLabelsBtn.addEventListener('click', () => {
  showLabels = !showLabels;
  toggleLabelsBtn.classList.toggle('active', showLabels);
});

togglePiBtn.addEventListener('click', () => {
  showPi = !showPi;
  togglePiBtn.classList.toggle('active', showPi);
  molRenderer.update(currentReaction, progress, showPi);
});

resetCamBtn.addEventListener('click', resetCameraForReaction);

autoRotateBtn.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  autoRotateBtn.classList.toggle('active', controls.autoRotate);
});

// Mode Tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.view-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `pane-${mode}`);
    });
    if (mode === 'sim') resizeRenderer();
  });
});

// Mode 2: Bromine Test Lab
const tubesGrid = document.getElementById('tubesGrid');
const dropBromineBtn = document.getElementById('dropBromineBtn');
const resetBromineBtn = document.getElementById('resetBromineBtn');

function renderTubes(dropped = false) {
  const cond = document.querySelector('input[name="lightCond"]:checked')?.value || 'dark';
  tubesGrid.innerHTML = '';
  for (const item of BROMINE_TESTS) {
    const outcome = item[cond];
    const card = document.createElement('div');
    card.className = 'tube-card';
    card.innerHTML = `
      <strong>${item.name}</strong>
      <span class="ri-sub">${item.formula}</span>
      <div class="test-tube">
        <div class="tube-liquid" style="background:${dropped ? outcome.color : 'rgba(226, 232, 240, 0.25)'}"></div>
      </div>
      <div class="tube-result">${dropped ? outcome.text : 'สารละลายใสไม่มีสี (รอหยด Br₂)'}</div>
    `;
    tubesGrid.appendChild(card);
  }
}

dropBromineBtn.addEventListener('click', () => renderTubes(true));
resetBromineBtn.addEventListener('click', () => renderTubes(false));
document.querySelectorAll('input[name="lightCond"]').forEach((r) => {
  r.addEventListener('change', () => renderTubes(false));
});

// Mode 3: Quiz
const quizContainer = document.getElementById('quizContainer');

function renderQuiz() {
  quizContainer.innerHTML = '<h2>📝 แบบทดสอบความเข้าใจปฏิกิริยาไฮโดรคาร์บอน</h2><p class="lab-desc">เลือกคำตอบที่ถูกต้องที่สุดเพื่อตรวจสอบความเข้าใจ</p>';
  QUIZ_QUESTIONS.forEach((item, qIdx) => {
    const block = document.createElement('div');
    block.className = 'quiz-question';
    const optsHtml = item.options
      .map((opt, oIdx) => `<button class="quiz-opt" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>`)
      .join('');
    block.innerHTML = `
      <h3>${item.q}</h3>
      <div class="quiz-options">${optsHtml}</div>
      <div class="quiz-feedback" id="qfb-${qIdx}"></div>
    `;
    quizContainer.appendChild(block);
  });

  quizContainer.querySelectorAll('.quiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.dataset.q);
      const oIdx = Number(btn.dataset.o);
      const qData = QUIZ_QUESTIONS[qIdx];
      const parent = btn.parentElement;
      parent.querySelectorAll('.quiz-opt').forEach((b, idx) => {
        b.classList.remove('correct', 'wrong');
        if (idx === qData.answer) b.classList.add('correct');
        else if (idx === oIdx) b.classList.add('wrong');
      });
      const fb = document.getElementById(`qfb-${qIdx}`);
      fb.textContent = (oIdx === qData.answer ? '✅ ถูกต้อง! ' : '❌ ยังไม่ถูก — ') + qData.explain;
    });
  });
}

// Animation Loop
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (isPlaying) {
    progress += dt * 0.14 * speed;
    if (progress >= 1) {
      progress = 1;
      isPlaying = false;
      updatePlayButton();
    }
    syncUI();
  }

  controls.update();
  renderer.render(scene, camera);
  molRenderer.updateLabels(
    camera,
    viewportWrap.clientWidth,
    viewportWrap.clientHeight,
    labelsLayer,
    showLabels
  );
}

// Init
renderReactionList();
renderStagePills();
updateInspectorStatic();
resetCameraForReaction();
syncUI();
renderTubes(false);
renderQuiz();
requestAnimationFrame(animate);
