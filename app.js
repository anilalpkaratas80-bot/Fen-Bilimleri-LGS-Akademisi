const topics = window.FenQuestionData.topics;

const state = JSON.parse(localStorage.getItem("fenLgsState") || "null") || {
  solved: 0, correct: 0, streak: 0, lastDate: null,
  topicSolved: {}, topicCorrect: {}, completedSessions: []
};
state.questionHistory ||= {};
state.questionCycles ||= {};
state.questionExtraBatches ||= {};

let questionBank = [];
let session = [];
let sessionIndex = 0;
let sessionCorrect = 0;
let selectedTopicId = null;
let selectedMode = null;

const questionLearners = ["Ada", "Mert", "Ece", "Deniz", "Can", "Elif", "Arda", "Zeynep", "Eren", "Defne", "Lara", "Kerem"];
const questionSettings = [
  "bir deney föyündeki", "okul bahçesindeki", "bir model üzerindeki", "gözlem çizelgesindeki",
  "bilim şenliğindeki", "doğa gezisindeki", "bir araştırma raporundaki", "sınıf deneyindeki",
  "bilim günlüğündeki", "uzay gözlemindeki", "atölye çalışmasındaki", "ölçüm tablosundaki"
];

function buildBank() {
  const grade7Topics = topics.filter(topic => topic.grade === "7");
  const grade8Topics = topics.filter(topic => topic.grade === "8");
  questionBank = [
    ...buildModeBank("7", 500, grade7Topics),
    ...buildModeBank("8", 500, grade8Topics),
    ...buildModeBank("lgs", 1000, grade8Topics)
  ];
  validateQuestionBank(questionBank);
}

function restoreAdditionalQuestions() {
  Object.entries(state.questionExtraBatches).forEach(([mode, batches]) => {
    batches.forEach(batch => {
      const topicIds = new Set(batch.topicIds);
      const pool = questionBank.filter(question => question.mode === mode && topicIds.has(question.topicId));
      const additions = buildAdditionalQuestions(mode, pool, batch.cycle);
      const existingIds = new Set(questionBank.map(question => question.id));
      if (additions.some(question => existingIds.has(question.id))) {
        throw new Error(`Saved question IDs for "${mode}" are not unique.`);
      }
      questionBank.push(...additions);
      state.questionCycles[mode] = Math.max(state.questionCycles[mode] || 0, batch.cycle);
    });
  });
}

function buildModeBank(mode, total, selectedTopics) {
  const baseCount = Math.floor(total / selectedTopics.length);
  const remainder = total % selectedTopics.length;
  const bank = [];

  selectedTopics.forEach((topic, topicIndex) => {
    const count = baseCount + (topicIndex < remainder ? 1 : 0);
    for (let index = 0; index < count; index++) {
      const factIndex = index % topic.facts.length;
      const fact = topic.facts[factIndex];
      const variant = Math.floor(index / topic.facts.length);
      const learner = questionLearners[variant % questionLearners.length];
      const setting = questionSettings[Math.floor(variant / questionLearners.length) % questionSettings.length];
      const frame = variant % 3;
      let question;

      if (mode === "lgs") {
        const frames = [
          `LGS tarzı bir senaryoda ${learner}, ${setting} bilgileri değerlendiriyor.`,
          `Bir fen araştırmasında ${learner}, ${setting} verileri yorumluyor.`,
          `${learner}, ${setting} gözlemleri kullanarak bilimsel bir çıkarım yapıyor.`
        ];
        question = `${frames[frame]} ${fact.question}`;
      } else {
        const frames = [
          `${learner}, ${setting} bilgileri inceliyor. ${fact.question}`,
          `Fen çalışma kâğıdının ${setting} bölümünde ${learner} şu soruyu çözüyor: ${fact.question}`,
          `${setting} gözlem yapan ${learner}, aşağıdaki soruyu yanıtlıyor: ${fact.question}`
        ];
        question = frames[frame];
      }

      const shift = (index + topicIndex + (mode === "lgs" ? 2 : 0)) % fact.choices.length;
      const choices = [...fact.choices.slice(shift), ...fact.choices.slice(0, shift)];
      const difficulty = mode === "lgs"
        ? 2 + Math.min(2, Math.floor(index / count * 3))
        : 2 + Math.min(1, Math.floor(index / count * 2));

      bank.push({
        id: `${mode}-${topic.id}-${index + 1}`,
        mode,
        grade: topic.grade,
        topicId: topic.id,
        topic: topic.name,
        question,
        choices,
        answer: (fact.answer - shift + fact.choices.length) % fact.choices.length,
        explanation: fact.explanation,
        visual: fact.visual || "",
        difficulty
      });
    }
  });
  return bank;
}

function buildAdditionalQuestions(mode, pool, cycle) {
  const topicIds = [...new Set(pool.map(question => question.topicId))];
  const topicsInPool = topicIds.map(id => topics.find(topic => topic.id === id));
  const questions = [];
  const topicOffsets = new Map(topicsInPool.map(topic => [topic.id, 0]));

  for (let index = 0; index < 10; index++) {
    const topic = topicsInPool[index % topicsInPool.length];
    const topicIndex = topics.findIndex(item => item.id === topic.id);
    const offset = topicOffsets.get(topic.id);
    const factIndex = (cycle + offset) % topic.facts.length;
    const fact = topic.facts[factIndex];
    const originalCount = questionBank.filter(question =>
      question.mode === mode && question.topicId === topic.id && !question.id.includes("-extra-")
    ).length;
    const variant = Math.ceil(originalCount / topic.facts.length) + cycle + Math.floor(offset / topic.facts.length);
    const learner = questionLearners[variant % questionLearners.length];
    const setting = questionSettings[Math.floor(variant / questionLearners.length) % questionSettings.length];
    const frame = variant % 3;
    const frames = mode === "lgs"
      ? [
          `LGS tarzı ek bir senaryoda ${learner}, ${setting} bilgileri değerlendiriyor.`,
          `Bir yeni nesil fen çalışmasında ${learner}, ${setting} verileri yorumluyor.`,
          `${learner}, ${setting} gözlemleri karşılaştırarak bilimsel çıkarım yapıyor.`
        ]
      : [
          `${learner}, ${setting} bilgileri inceliyor. ${fact.question}`,
          `Fen çalışma kâğıdının ${setting} bölümünde ${learner} şu soruyu çözüyor: ${fact.question}`,
          `${setting} gözlem yapan ${learner}, aşağıdaki soruyu yanıtlıyor: ${fact.question}`
        ];
    const question = mode === "lgs"
      ? `${frames[frame]} ${fact.question}`
      : frames[frame];
    const shift = (cycle + offset + topicIndex) % fact.choices.length;
    const choices = [...fact.choices.slice(shift), ...fact.choices.slice(0, shift)];
    const id = `${mode}-${topic.id}-extra-${cycle}-${offset + 1}`;

    questions.push({
      id,
      mode,
      grade: topic.grade,
      topicId: topic.id,
      topic: topic.name,
      question,
      choices,
      answer: (fact.answer - shift + fact.choices.length) % fact.choices.length,
      explanation: fact.explanation,
      visual: fact.visual || "",
      difficulty: mode === "lgs" ? 4 : 3
    });
    topicOffsets.set(topic.id, offset + 1);
  }
  return questions;
}

function validateQuestionBank(bank) {
  const expectedCounts = { "7": 500, "8": 500, lgs: 1000 };
  const topicIds = new Set();
  topics.forEach(topic => {
    topicIds.add(topic.id);
    const factStems = new Set(topic.facts.map(fact => fact.question));
    if (topic.facts.length < 10 || factStems.size !== topic.facts.length) {
      throw new Error(`Topic "${topic.id}" must have at least 10 distinct question facts.`);
    }
  });
  if (topicIds.size !== topics.length) throw new Error("Question topics must have unique IDs.");
  if (new Set(bank.map(question => question.id)).size !== bank.length) {
    throw new Error("Question bank contains duplicate question IDs.");
  }

  Object.entries(expectedCounts).forEach(([mode, expected]) => {
    const modeQuestions = bank.filter(question => question.mode === mode);
    const uniqueStems = new Set(modeQuestions.map(question => question.question));
    if (modeQuestions.length !== expected || uniqueStems.size !== expected) {
      throw new Error(`Question bank "${mode}" must contain ${expected} unique questions; got ${modeQuestions.length} questions and ${uniqueStems.size} unique stems.`);
    }
    if (modeQuestions.some(question =>
      question.choices.length !== 4 || new Set(question.choices).size !== 4 || question.answer < 0 || question.answer > 3
    )) {
      throw new Error(`Question bank "${mode}" contains an invalid answer or choice set.`);
    }
    if (new Set(modeQuestions.map(question => question.choices[question.answer])).size < 5) {
      throw new Error(`Question bank "${mode}" has too little answer variety.`);
    }
    const answerPositions = [0, 0, 0, 0];
    modeQuestions.forEach(question => answerPositions[question.answer]++);
    if (Math.min(...answerPositions) < expected * 0.15) {
      throw new Error(`Question bank "${mode}" does not distribute correct answer positions evenly.`);
    }
  });
}

function save() { localStorage.setItem("fenLgsState", JSON.stringify(state)); }
function questionCountFor(mode, topicId) {
  return questionBank.filter(question =>
    question.mode === mode && (!topicId || question.topicId === topicId)
  ).length;
}
function totalTopicSolved(id) { return state.topicSolved[id] || 0; }
function topicAccuracy(id) {
  const solved = state.topicSolved[id] || 0;
  if (!solved) return 0;
  return Math.round(((state.topicCorrect[id] || 0) / solved) * 100);
}

function navigate(view) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`${view}View`).classList.add("active");
  const practiceViews = ["practiceMode", "practiceTopics", "practice"];
  document.querySelectorAll(".nav-item").forEach(n => {
    n.classList.toggle("active", n.dataset.view === view || (n.dataset.view === "practice" && practiceViews.includes(view)));
  });
  const titles = {
    dashboard:"Merhaba!", practiceMode:"Soru Çöz", practiceTopics:"Konu Seçimi", practice:"Soru Çöz",
    topics:"Konular", lessons:"Ders Videoları", stats:"İstatistikler"
  };
  document.getElementById("pageTitle").textContent = titles[view];
  if (view === "dashboard") renderDashboard();
  if (view === "topics") renderTopics();
  if (view === "practiceTopics") renderPracticeTopics();
  if (view === "lessons") renderLessons();
  if (view === "stats") renderStats();
}

function renderDashboard() {
  const container = document.getElementById("dashboardTopics");
  container.innerHTML = "";
  topics.slice(0, 6).forEach(topic => {
    const solved = totalTopicSolved(topic.id);
    const total = questionCountFor(topic.grade, topic.id);
    const percent = Math.min(100, Math.round(solved / Math.max(total, 1) * 100));
    container.insertAdjacentHTML("beforeend", `
      <article class="topic-card" data-topic="${topic.id}" data-grade="${topic.grade}">
        <div class="topic-card-top"><div class="topic-icon" style="background:${topic.color}18;color:${topic.color}">${topic.icon}</div>
          <div><h3>${topic.name}</h3><small>${topic.grade}. sınıf · ${solved}/${total} soru</small></div></div>
        <div class="bar"><div style="width:${percent}%"></div></div>
      </article>`);
  });
  container.querySelectorAll(".topic-card").forEach(card => card.addEventListener("click", () => startSession(card.dataset.topic, card.dataset.grade)));
  updateSummary();
}

function renderTopics(filter = "all") {
  const container = document.getElementById("topicList");
  container.innerHTML = "";
  topics.filter(t => filter === "all" || t.grade === filter).forEach(topic => {
    const solved = totalTopicSolved(topic.id);
    const total = questionCountFor(topic.grade, topic.id);
    const percent = Math.min(100, Math.round(solved / Math.max(total, 1) * 100));
    container.insertAdjacentHTML("beforeend", `
      <article class="topic-row">
        <div class="topic-icon" style="background:${topic.color}18;color:${topic.color}">${topic.icon}</div>
        <div><h3>${topic.name}</h3><small>${topic.grade}. Sınıf · ${solved}/${total} soru · ${topicAccuracy(topic.id)}% başarı</small></div>
        <div><div class="progress-line"><div style="width:${percent}%"></div></div></div>
        <button data-topic="${topic.id}" data-grade="${topic.grade}" title="Bu konuya başla">→</button>
      </article>`);
  });
  container.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => startSession(btn.dataset.topic, btn.dataset.grade)));
}

function renderPracticeTopics() {
  const isLgs = selectedMode === "lgs";
  const label = isLgs ? "LGS" : `${selectedMode}. Sınıf`;
  const modeTopics = topics.filter(topic => topic.grade === (isLgs ? "8" : selectedMode));
  const total = questionCountFor(selectedMode);
  document.getElementById("practiceTopicsTitle").textContent = `${label} Konuları`;
  document.getElementById("practiceModeDescription").textContent =
    `${label} havuzundaki ${total} sorudan farklı konularla 10 soruluk test çöz.`;

  const container = document.getElementById("practiceTopicList");
  container.innerHTML = modeTopics.map(topic => {
    const count = questionCountFor(selectedMode, topic.id);
    return `
      <article class="topic-row">
        <div class="topic-icon" style="background:${topic.color}18;color:${topic.color}">${topic.icon}</div>
        <div><h3>${topic.name}</h3><small>${topic.grade}. Sınıf · ${count} soru</small></div>
        <div></div>
        <button data-topic="${topic.id}" title="${topic.name} konusunu çöz">→</button>
      </article>`;
  }).join("");

  container.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => startSession(button.dataset.topic, selectedMode));
  });
}

function renderStats() {
  document.getElementById("statSolved").textContent = state.solved;
  document.getElementById("statAccuracy").textContent = state.solved ? `${Math.round(state.correct / state.solved * 100)}%` : "0%";
  document.getElementById("statStreak").textContent = `${state.streak} gün`;
  const ranked = topics.map(t => ({ ...t, accuracy: topicAccuracy(t.id), solved: totalTopicSolved(t.id) }))
    .filter(t => t.solved > 0).sort((a,b) => a.accuracy - b.accuracy).slice(0,5);
  const container = document.getElementById("weakTopics");
  container.innerHTML = ranked.length ? ranked.map(t => `
    <div class="weak-row"><strong>${t.name}</strong><div class="weak-bar"><div style="width:${t.accuracy}%"></div></div><span>%${t.accuracy}</span></div>
  `).join("") : `<div class="weak-row"><strong>Henüz yeterli veri yok</strong><div class="weak-bar"><div style="width:0"></div></div><span>%0</span></div>`;
  updateSummary();
}

function renderLessons() {
  const container = document.getElementById("lessonGrid");
  container.innerHTML = topics.slice(0, 9).map(topic => `
    <article class="lesson-card">
      <div class="lesson-thumb" style="background:linear-gradient(135deg, ${topic.color}, #263f78)">
        <span>▶</span>
      </div>
      <div class="lesson-card-body">
        <h3>${topic.name}</h3>
        <p>${topic.grade}. sınıf • Konu anlatımı ve soru çözümü</p>
        <button data-topic="${topic.id}">Videoyu Aç</button>
      </div>
    </article>
  `).join("");
  container.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      const topic = topics.find(item => item.id === button.dataset.topic);
      const query = encodeURIComponent(`${topic.grade}. sınıf fen bilimleri ${topic.name} konu anlatımı LGS`);
      window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank", "noopener");
    });
  });
}

function updateSummary() {
  const uniqueSolved = new Set((state.allAnsweredIds || []).filter(id => !id.includes("-extra-"))).size;
  const pct = Math.min(100, Math.round(uniqueSolved / 2000 * 100));
  document.getElementById("sidePercent").textContent = `${pct}%`;
  document.getElementById("sideRing").style.setProperty("--p", `${pct * 3.6}deg`);
  document.getElementById("sideCount").textContent = `${uniqueSolved} / 2000 farklı soru`;
  document.getElementById("streakCount").textContent = state.streak;
}

function shuffle(items) {
  const shuffled = items.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function chooseSessionQuestions(pool, mode) {
  let history = state.questionHistory[mode] || [];
  const answered = new Set(history);
  const poolIds = new Set(pool.map(question => question.id));
  let available = pool.filter(question => !answered.has(question.id));

  if (available.length < 10) {
    const cycle = (state.questionCycles[mode] || 0) + 1;
    const additions = buildAdditionalQuestions(mode, pool, cycle);
    if (!additions.length) throw new Error(`Could not generate more questions for "${mode}".`);
    const existingIds = new Set(questionBank.map(question => question.id));
    if (additions.some(question => existingIds.has(question.id))) {
      throw new Error(`Generated question IDs for "${mode}" are not unique.`);
    }
    state.questionCycles[mode] = cycle;
    state.questionExtraBatches[mode] ||= [];
    state.questionExtraBatches[mode].push({
      cycle,
      topicIds: [...new Set(pool.map(question => question.topicId))]
    });
    questionBank.push(...additions);
    pool.push(...additions);
    save();
    available = pool.filter(question => !answered.has(question.id));
    const toast = document.getElementById("toast");
    toast.textContent = "Bu soru turu tamamlandı; temel bilgilerden yeni soru varyantları oluşturuldu.";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
  }

  const answeredFromPool = history.filter(id => poolIds.has(id)).length;
  const progress = answeredFromPool / Math.max(pool.length, 1);
  const targetDifficulty = mode === "lgs"
    ? (progress < 0.4 ? 2 : progress < 0.75 ? 3 : 4)
    : (progress < 0.45 ? 2 : 3);
  const eligible = available.filter(question => question.difficulty <= targetDifficulty);
  const candidates = eligible.length >= Math.min(10, available.length) ? eligible : available;
  const byTopic = new Map();
  shuffle(candidates).forEach(question => {
    if (!byTopic.has(question.topicId)) byTopic.set(question.topicId, []);
    byTopic.get(question.topicId).push(question);
  });

  const selected = [];
  while (selected.length < 10 && Array.from(byTopic.values()).some(group => group.length)) {
    for (const group of byTopic.values()) {
      if (group.length && selected.length < 10) selected.push(group.pop());
    }
  }
  return shuffle(selected);
}

function startSession(topicId = null, mode = selectedMode) {
  if (!mode) {
    navigate("practiceMode");
    return;
  }
  selectedMode = mode;
  selectedTopicId = topicId;
  const pool = questionBank.filter(question =>
    question.mode === mode && (!topicId || question.topicId === topicId)
  );
  if (!pool.length) {
    throw new Error(`No questions available for mode "${mode}"${topicId ? ` and topic "${topicId}"` : ""}.`);
  }
  if (!state.questionHistory[mode]) state.questionHistory[mode] = [];
  session = chooseSessionQuestions(pool, mode);
  sessionIndex = 0;
  sessionCorrect = 0;
  navigate("practice");
  renderQuestion();
  document.getElementById("feedback").hidden = true;
  document.getElementById("sessionSolved").textContent = "0";
  document.getElementById("sessionLeft").textContent = String(session.length);
  document.getElementById("sessionCorrect").textContent = "0";
}

function renderQuestion() {
  const q = session[sessionIndex];
  const difficultyLabel = ["", "Başlangıç", "Orta", "Zor", "LGS İleri"][q.difficulty] || "Orta";
  document.getElementById("quizTopic").textContent = q.topic;
  document.getElementById("quizMeta").textContent = `${difficultyLabel} · Soru ${sessionIndex + 1} / ${session.length}`;
  document.getElementById("quizProgress").style.width = `${((sessionIndex + 1) / session.length) * 100}%`;
  const visual = document.getElementById("questionVisual");
  visual.hidden = !q.visual;
  visual.textContent = q.visual;
  document.getElementById("questionText").textContent = q.question;
  document.getElementById("feedback").hidden = true;
  const next = document.getElementById("nextButton");
  next.disabled = true;
  next.innerHTML = sessionIndex === session.length - 1 ? `Sonucu Gör <span>→</span>` : `Sonraki Soru <span>→</span>`;
  const letters = ["A","B","C","D"];
  document.getElementById("choices").innerHTML = q.choices.map((choice,i) => `
    <button class="choice" data-choice="${i}"><span class="choice-letter">${letters[i]}</span><span>${choice}</span></button>
  `).join("");
  document.querySelectorAll(".choice").forEach(btn => btn.addEventListener("click", () => answer(parseInt(btn.dataset.choice))));
}

function answer(choiceIndex) {
  const q = session[sessionIndex];
  const correct = choiceIndex === q.answer;
  document.querySelectorAll(".choice").forEach((btn,i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    if (i === choiceIndex && !correct) btn.classList.add("wrong");
  });
  const feedback = document.getElementById("feedback");
  feedback.hidden = false;
  document.getElementById("feedbackIcon").textContent = correct ? "✓" : "×";
  document.getElementById("feedbackIcon").style.background = correct ? "#d8efe4" : "#f4d8d6";
  document.getElementById("feedbackIcon").style.color = correct ? "#267858" : "#a84c49";
  document.getElementById("feedbackTitle").textContent = correct ? "Doğru!" : "Bir daha gözden geçirelim";
  document.getElementById("feedbackText").textContent = q.explanation;
  document.getElementById("nextButton").disabled = false;

  if (correct) sessionCorrect++;
  state.solved++;
  if (correct) state.correct++;
  state.topicSolved[q.topicId] = (state.topicSolved[q.topicId] || 0) + 1;
  if (correct) state.topicCorrect[q.topicId] = (state.topicCorrect[q.topicId] || 0) + 1;
  state.questionHistory[q.mode] ||= [];
  if (!state.questionHistory[q.mode].includes(q.id)) state.questionHistory[q.mode].push(q.id);
  state.allAnsweredIds ||= [];
  if (!state.allAnsweredIds.includes(q.id)) state.allAnsweredIds.push(q.id);
  save();
  document.getElementById("sessionCorrect").textContent = sessionCorrect;
  document.getElementById("sessionSolved").textContent = sessionIndex + 1;
  document.getElementById("sessionLeft").textContent = String(session.length - sessionIndex - 1);
  updateSummary();
}

function nextQuestion() {
  if (document.getElementById("nextButton").disabled) return;
  if (sessionIndex < session.length - 1) {
    sessionIndex++;
    renderQuestion();
  } else {
    state.completedSessions.push({ date: new Date().toISOString(), correct: sessionCorrect, mode: selectedMode, topicId: selectedTopicId });
    const today = new Date().toISOString().slice(0,10);
    if (state.lastDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
      state.streak = state.lastDate === yesterday ? state.streak + 1 : 1;
      state.lastDate = today;
    }
    save();
    document.getElementById("sessionCorrect").textContent = sessionCorrect;
    document.getElementById("toast").textContent = `Oturum tamamlandı: ${sessionCorrect}/10 doğru`;
    document.getElementById("toast").classList.add("show");
    setTimeout(() => document.getElementById("toast").classList.remove("show"), 2800);
    navigate("dashboard");
  }
}

document.querySelectorAll(".nav-item").forEach(btn => btn.addEventListener("click", () => {
  if (btn.dataset.view === "practice") navigate("practiceMode");
  else navigate(btn.dataset.view);
}));
document.querySelectorAll("[data-view-target]").forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.viewTarget)));
document.getElementById("brandButton").addEventListener("click", () => navigate("dashboard"));
document.getElementById("startDaily").addEventListener("click", () => navigate("practiceMode"));
document.getElementById("closePractice").addEventListener("click", () => navigate("dashboard"));
document.getElementById("nextButton").addEventListener("click", nextQuestion);
document.querySelectorAll("[data-practice-mode]").forEach(button => button.addEventListener("click", () => {
  selectedMode = button.dataset.practiceMode;
  navigate("practiceTopics");
}));
document.getElementById("backToPracticeModes").addEventListener("click", () => navigate("practiceMode"));
document.getElementById("startMixedPractice").addEventListener("click", () => startSession(null, selectedMode));
document.querySelectorAll("#gradeFilter button").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("#gradeFilter button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderTopics(btn.dataset.grade);
}));

let deferredInstallPrompt = null;
const installButton = document.getElementById("installButton");
const appIsInstalled = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

installButton.hidden = appIsInstalled;

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    const toast = document.getElementById("toast");
    toast.textContent = "Chrome: ⋮ > Yayınla, kaydet ve paylaş > Sayfayı uygulama olarak yükle. Edge: ⋯ > Uygulamalar > Bu siteyi uygulama olarak yükle.";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 6000);
    return;
  }

  deferredInstallPrompt.prompt();
  const { outcome } = await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
  if (outcome === "accepted") {
    const toast = document.getElementById("toast");
    toast.textContent = "Uygulama masaüstünüze ekleniyor.";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
  }
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  deferredInstallPrompt = null;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./sw.js");
    } catch (error) {
      console.error("Service worker registration failed:", error);
      const toast = document.getElementById("toast");
      toast.textContent = "Çevrimdışı kullanım hazırlanamadı. Sayfayı yenileyin.";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 4000);
    }
  });
}

const today = new Date();
document.getElementById("todayLabel").textContent = today.toLocaleDateString("tr-TR", { weekday:"long", day:"numeric", month:"long" });
localStorage.removeItem("fenNavOrder");
buildBank();
restoreAdditionalQuestions();
renderDashboard();


