// =========================================
// THE LEGEND OF PUTERI SARIPU
// INDIVIDUAL 3D SCENE VIEWER
// =========================================

// =========================================
// HTML ELEMENTS
// =========================================

const modelViewer = document.getElementById("sceneModel");
const modelMessage = document.getElementById("modelMessage");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");

const sceneTitle = document.getElementById("sceneTitle");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const sceneBadge = document.getElementById("sceneBadge");

const languageSelect = document.getElementById("languageSelect");

const rotateButton = document.getElementById("rotateButton");
const animationButton = document.getElementById("animationButton");
const resetButton = document.getElementById("resetButton");
const fullscreenButton = document.getElementById("fullscreenButton");

const previousScene = document.getElementById("previousScene");
const nextScene = document.getElementById("nextScene");

// Narration controls
const narrationLanguage = document.getElementById("narrationLanguage");
const playNarrationButton = document.getElementById("playNarration");
const pauseNarrationButton = document.getElementById("pauseNarration");
const stopNarrationButton = document.getElementById("stopNarration");


// =========================================
// SCENE SETTINGS
// =========================================

const params = new URLSearchParams(window.location.search);

const sceneNumber = Math.min(
  12,
  Math.max(1, parseInt(params.get("scene"), 10) || 1)
);

const language = params.get("lang") || "en";
const sceneLabel = String(sceneNumber).padStart(2, "0");

const R2_BASE = "https://pub-ea13e51270344d87b05bf26bb2ff6b83.r2.dev";

const SCENE_MODELS = {
  1: `${R2_BASE}/models/scene1.glb`,
  2: `${R2_BASE}/models/scene2.glb`,
  3: `${R2_BASE}/models/scene3.glb`,
  4: `${R2_BASE}/models/scene4.glb`,
  5: `${R2_BASE}/models/scene5.glb`,
  6: `${R2_BASE}/models/scene6.glb`,
  7: `${R2_BASE}/models/scene7.glb`,
  8: `${R2_BASE}/models/scene8.glb`,
  9: `${R2_BASE}/models/scene9.glb`,
  10: `${R2_BASE}/models/scene10.glb`,
  11: `${R2_BASE}/models/scene11.glb`,
  12: `${R2_BASE}/models/scene12.glb`
};


// =========================================
// LANGUAGE CONTENT
// =========================================

const languageLabels = {
  en: {
    subtitle: "Explore the scene from every angle.",
    placeholder: "This viewer is ready. Once the scene model link is added, it will appear here for you to rotate and explore.",
    loading: "Loading 3D scene model..."
  },
  ms: {
    subtitle: "Terokai babak ini dari setiap sudut.",
    placeholder: "Paparan ini sudah sedia. Model 3D akan muncul di sini apabila pautannya ditambah.",
    loading: "Memuatkan model 3D babak..."
  },
  kd: {
    subtitle: "Explore the scene from every angle.",
    placeholder: "Model 3D akan dipaparkan di sini apabila pautannya ditambah.",
    loading: "Loading 3D scene model..."
  }
};


// =========================================
// SCENE TITLE AND LABELS
// =========================================

document.title = `Scene ${sceneNumber} | The Legend of Puteri Saripu`;

if (pageTitle) pageTitle.textContent = `Scene ${sceneLabel}`;
if (sceneTitle) sceneTitle.textContent = `Scene ${sceneNumber}`;
if (sceneBadge) sceneBadge.textContent = `SCENE ${sceneLabel} / 12`;

const activeLang = ["en", "ms", "kd"].includes(language) ? language : "en";

function updateLanguage(selectedLanguage) {
  const copy = languageLabels[selectedLanguage] || languageLabels.en;

  if (pageSubtitle) pageSubtitle.textContent = copy.subtitle;

  if (messageText && (!modelViewer || !modelViewer.getAttribute("src"))) {
    messageText.textContent = copy.placeholder;
  }
}


// =========================================
// LANGUAGE SELECTION
// =========================================

if (languageSelect) {
  languageSelect.value = activeLang;

  languageSelect.addEventListener("change", () => {
    params.set("lang", languageSelect.value);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", newUrl);

    updateLanguage(languageSelect.value);
    updateNavigationLinks();
  });
}

function updateNavigationLinks() {
  const selectedLanguage = languageSelect ? languageSelect.value : activeLang;

  if (previousScene) {
    previousScene.href = `viewer.html?scene=${Math.max(1, sceneNumber - 1)}&lang=${selectedLanguage}`;
    previousScene.style.visibility = sceneNumber === 1 ? "hidden" : "visible";
  }

  if (nextScene) {
    nextScene.href = `viewer.html?scene=${Math.min(12, sceneNumber + 1)}&lang=${selectedLanguage}`;
    nextScene.style.visibility = sceneNumber === 12 ? "hidden" : "visible";
  }
}

updateLanguage(activeLang);
updateNavigationLinks();


// =========================================
// LOAD 3D MODEL (AFTER CUSTOM ELEMENT UPGRADES)
// =========================================

const modelUrl = params.get("model") || SCENE_MODELS[sceneNumber];
const currentCopy = languageLabels[activeLang] || languageLabels.en;

function initModelSource() {
  if (!modelViewer) return;

  if (modelUrl) {
    if (modelMessage) modelMessage.classList.remove("hidden");
    if (messageTitle) messageTitle.textContent = `Scene ${sceneNumber}`;
    if (messageText) messageText.textContent = currentCopy.loading;
    modelViewer.src = modelUrl;
  } else if (modelMessage) {
    modelMessage.classList.remove("hidden");
    if (messageTitle) messageTitle.textContent = "Scene model not connected yet";
    if (messageText) {
      messageText.textContent = "Upload the GLB to Cloudflare R2, then paste its public URL into js/viewer.js.";
    }
  }
}

if (modelViewer && window.customElements) {
  customElements.whenDefined("model-viewer").then(() => {
    initModelSource();
  });
} else {
  initModelSource();
}


// =========================================
// MODEL ANIMATION SYSTEM
// =========================================

let animationPlaying = false;

if (animationButton) {
  animationButton.hidden = true;
  animationButton.disabled = true;
}

function setupAnimations() {
  if (!modelViewer || !animationButton) return;

  const animations = modelViewer.availableAnimations || [];
  console.log("Available GLB animations:", animations);

  if (animations.length === 0) {
    animationButton.hidden = false;
    animationButton.disabled = true;
    animationButton.textContent = "No animation available";
    console.warn(`Scene ${sceneNumber} has no embedded animations.`);
    return;
  }

  animationButton.hidden = false;
  animationButton.disabled = false;
  modelViewer.animationName = animations[0];
  modelViewer.play();
  animationPlaying = true;
  animationButton.textContent = "Ⅱ Pause animation";
}

if (modelViewer) {
  modelViewer.addEventListener("load", () => {
    console.log("Model loaded:", modelViewer.src);
    if (modelMessage) modelMessage.classList.add("hidden");
    setupAnimations();
  });

  modelViewer.addEventListener("error", (event) => {
    console.error("Model loading error:", event);
    if (modelMessage) modelMessage.classList.remove("hidden");
    if (messageTitle) messageTitle.textContent = "Unable to load this model";
    if (messageText) {
      messageText.textContent = "Check the GLB URL, Draco decoder files, or R2 CORS settings.";
    }
    if (animationButton) {
      animationButton.hidden = false;
      animationButton.disabled = true;
      animationButton.textContent = "Animation unavailable";
    }
  });
}

if (animationButton) {
  animationButton.addEventListener("click", () => {
    if (!modelViewer?.availableAnimations?.length) return;

    if (animationPlaying) {
      modelViewer.pause();
      animationPlaying = false;
      animationButton.textContent = "▶ Play animation";
    } else {
      modelViewer.play();
      animationPlaying = true;
      animationButton.textContent = "Ⅱ Pause animation";
    }
  });
}


// =========================================
// AUTO ROTATION
// =========================================

if (rotateButton && modelViewer) {
  rotateButton.addEventListener("click", () => {
    modelViewer.autoRotate = !modelViewer.autoRotate;
    rotateButton.classList.toggle("active", modelViewer.autoRotate);
    rotateButton.textContent = modelViewer.autoRotate
      ? "⟳ Auto rotate"
      : "⟳ Rotation off";
  });
}


// =========================================
// RESET CAMERA
// =========================================

if (resetButton && modelViewer) {
  resetButton.addEventListener("click", () => {
    modelViewer.cameraOrbit = "auto auto auto";
    modelViewer.cameraTarget = "auto auto auto";
    modelViewer.fieldOfView = "auto";
  });
}


// =========================================
// FULLSCREEN
// =========================================

if (fullscreenButton) {
  fullscreenButton.addEventListener("click", async () => {
    const stage = document.querySelector(".model-stage") || modelViewer;
    if (!stage) return;

    try {
      if (!document.fullscreenElement) {
        await stage.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
      fullscreenButton.textContent = "Fullscreen unavailable";
    }
  });
}


// =========================================
// NARRATION SYSTEM
// =========================================

const AUDIO_BASE = `${R2_BASE}/audio/`;
const narrationAudio = new Audio();
narrationAudio.preload = "auto";

const NARRATION_VOLUME = {
  bm: 0.8,
  bi: 0.8,
  dusun: 1.0
};

function getAudioUrlForLang(langCode) {
  const audioSceneNumber = String(sceneNumber).padStart(2, "0");
  return `${AUDIO_BASE}scene${audioSceneNumber}-${langCode}.mp3`;
}

function playNarration({ preservePosition = false } = {}) {
  const langCode = narrationLanguage ? narrationLanguage.value : "bm";
  const audioURL = getAudioUrlForLang(langCode);
  const resumeTime = preservePosition ? narrationAudio.currentTime : 0;

  narrationAudio.pause();
  narrationAudio.src = audioURL;
  narrationAudio.volume = NARRATION_VOLUME[langCode] ?? 0.8;
  narrationAudio.load();

  if (preservePosition && resumeTime > 0) {
    narrationAudio.addEventListener(
      "loadedmetadata",
      () => {
        narrationAudio.currentTime = Math.min(resumeTime, narrationAudio.duration || resumeTime);
        narrationAudio.play().catch((error) => console.error("Narration playback failed:", error));
      },
      { once: true }
    );
    return;
  }

  narrationAudio.currentTime = 0;
  narrationAudio.play().catch((error) => console.error("Narration playback failed:", error));
}

if (narrationLanguage) {
  narrationLanguage.addEventListener("change", () => {
    const langCode = narrationLanguage.value;
    narrationAudio.volume = NARRATION_VOLUME[langCode] ?? 0.8;

    if (!narrationAudio.paused) {
      playNarration({ preservePosition: true });
    }
  });
}

if (playNarrationButton) {
  playNarrationButton.addEventListener("click", () => playNarration({ preservePosition: false }));
}

if (pauseNarrationButton) {
  pauseNarrationButton.addEventListener("click", () => narrationAudio.pause());
}

if (stopNarrationButton) {
  stopNarrationButton.addEventListener("click", () => {
    narrationAudio.pause();
    narrationAudio.currentTime = 0;
  });
}

narrationAudio.addEventListener("playing", () => {
  console.log("Narration started successfully.");
});

narrationAudio.addEventListener("ended", () => {
  console.log("Narration completed.");
});

narrationAudio.addEventListener("error", () => {
  console.error("Unable to load narration:", narrationAudio.src);
  console.error("Audio error code:", narrationAudio.error?.code);
});