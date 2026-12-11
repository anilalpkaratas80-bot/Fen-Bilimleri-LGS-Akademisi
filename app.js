const topics = [
  { id:"gunes", grade:"7", name:"Güneş Sistemi ve Ötesi", icon:"☀", color:"#ef9e54", question:"Güneş'in çevresinde dolanan gezegenlerin hepsini etkilemesi hangi kuvvetle açıklanır?",
    choices:["Yer çekimi","Manyetik kuvvet","Sürtünme","Kaldırma kuvveti"], answer:0,
    explanation:"Güneş, kütlesi nedeniyle gezegenler üzerinde yer çekimi kuvveti uygular." },
  { id:"hucre", grade:"7", name:"Hücre ve Bölünmeler", icon:"⬡", color:"#5476dc", question:"Bitki hücresinde hayvan hücresinde bulunmayan bir yapı hangisidir?",
    choices:["Çekirdek","Sitoplazma","Hücre duvarı","Mitokondri"], answer:2,
    explanation:"Bitki hücrelerinde hücre duvarı ve kloroplast bulunur." },
  { id:"kuvvet", grade:"7", name:"Kuvvet ve Enerji", icon:"↗", color:"#38a77a", question:"Duran bir cisme kuvvet uygulandığında gerçekleşmesi beklenen temel durum hangisidir?",
    choices:["Mutlaka hızlanır","Mutlaka şekli bozulur","Hareket veya şekil değiştirebilir","Mutlaka durur"], answer:2,
    explanation:"Kuvvet, cismin hareket durumunu veya şeklini değiştirebilir." },
  { id:"madde", grade:"7", name:"Saf Maddeler ve Karışımlar", icon:"◉", color:"#8a75d6", question:"Soda ayrılırken hangi yöntem kullanılabilir?",
    choices:["Eleme","Yoğunlaşma","Ayırma hunisi","Manyetik ayırma"], answer:1,
    explanation:"Farklı bileşenler kaynama noktası, yoğunlaşma veya damıtmayla ayrılabilir." },
  { id:"isik", grade:"7", name:"Işığın Kırılması ve Aynalar", icon:"◒", color:"#e7a93b", question:"Işığın ortam değiştirdiğinde yönünün değişmesine ne denir?",
    choices:["Yansıma","Kırılma","Soğurma","Dağılma"], answer:1,
    explanation:"Işık farklı yoğunlukta ortamlara geçerken yönünü değiştirir; buna kırılma denir." },
  { id:"uzerinde", grade:"7", name:"Üremeyi Sağlayan Yapılar", icon:"✿", color:"#df7aa2", question:"İnsanlarda yumurtanın döllenmesi en çok nerede gerçekleşir?",
    choices:["Rahim","Yumurta kanalı","Vagina","Yumurtalık"], answer:1,
    explanation:"Yumurta kanalı, sperm ile yumurtanın birleştiği yerdir." },
  { id:"sinir", grade:"7", name:"Vücudumuzdaki Sistemler", icon:"⌁", color:"#5ba6b6", question:"Sinerjde sinyali bir nörondan diğerine taşıyan madde hangisidir?",
    choices:["Nörotransmitter","Hemoglobin","Enzim","Hormon"], answer:0,
    explanation:"Sinaps boşluğunda nörotransmitterler sinyali aktarır." },
  { id:"enerji", grade:"7", name:"Enerji Dönüşümleri", icon:"ϟ", color:"#efb44e", question:"Bir su ısıtıcısında elektrik enerjisi öncelikle neye dönüşür?",
    choices:["Işık","Ses","Isı","Kinetik"], answer:2,
    explanation:"Elektrikli ısıtıcılar elektrik enerjisinin büyük kısmını ısıya dönüştürür." },
  { id:"uyari", grade:"7", name:"Hayvanlarda Uyaran", icon:"◉", color:"#6b88bd", question:"Bir köpeğin beklenmedik sese kulaklarını dikmesi hangi olaya örnektir?",
    choices:["Besin bulma","Uyaranlara tepki","Kendini çoğaltma","Fotosentez"], answer:1,
    explanation:"Canlılar çevresel uyaranlara belirli tepki gösterebilir." },
  { id:"elektrik", grade:"7", name:"Elektrik Devreleri", icon:"⌁", color:"#5476dc", question:"Seri bağlı iki ampulden biri yanmazsa devrede ne olur?",
    choices:["Diğeri daha parlak yanar","Diğeri aynı parlaklıkta yanar","Akım kesilir","Gerilim artar"], answer:2,
    explanation:"Seri devrede ortak akım yolu kesildiğinde diğer ampuller de yanmaz." },
  { id:"dna", grade:"8", name:"DNA ve Genetik Kod", icon:"⌇", color:"#5476dc", question:"DNA'nın yapısında dört çeşit organik bazdan hangisi yoktur?",
    choices:["Adenin","Timin","Sitrülin","Guanin"], answer:2,
    explanation:"DNA'da adenin, timin, guanin ve sitozin bulunur." },
  { id:"basinc", grade:"8", name:"Basınç", icon:"↓", color:"#38a77a", question:"Birim yüzeye dik olarak uygulanan kuvvete ne denir?",
    choices:["Ağırlık","Basınç","Kütle","Hacim"], answer:1,
    explanation:"Basınç, kuvvetin yüzey alanına bölünmesiyle bulunur: P = F / A." },
  { id:"madde8", grade:"8", name:"Madde ve Endüstri", icon:"◆", color:"#8a75d6", question:"Periyodik tabloda dikey sütunlara ne ad verilir?",
    choices:["Periyot","Grup","Aşama","Seri"], answer:1,
    explanation:"Periyodik sistemde yatay sıralar periyot, dikey sütunlar gruptur." },
  { id:"kimya", grade:"8", name:"Basit Makineler", icon:"⚙", color:"#6b88bd", question:"Bir makarada yükü yukarı kaldırmak için kuvvet yönünü değiştirmek amacıyla kullanılıyorsa hangi türdür?",
    choices:["Sabit makara","Hareketli makara","Eğik düzlem","Kaldıraç"], answer:0,
    explanation:"Sabit makara kuvvet yönünü değiştirir fakat kuvvetten kazanç sağlamaz." },
  { id:"enerji8", grade:"8", name:"Enerji Dönüşümleri", icon:"ϟ", color:"#efb44e", question:"Bir tepedeki durgun topun yere göre sahip olduğu enerji türü hangisidir?",
    choices:["Kinetik","Potansiyel","Kimyasal","Elektrik"], answer:1,
    explanation:"Yüksekliği nedeniyle durgun topun yer çekimine bağlı potansiyel enerjisi vardır." },
  { id:"isitma", grade:"8", name:"Isı ve Sıcaklık", icon:"♨", color:"#dc6b68", question:"İki madde temas ettiğinde sıcaklığı yüksek olan maddeden ne geçer?",
    choices:["Sıcaklık maddeye dönüşür","Isı düşük sıcaklığa geçer","Soğuk maddeye geçer","Madde aktarımı olmaz"], answer:1,
    explanation:"Isı, sıcaklığı yüksek olan cisimden düşük olana kendiliğinden aktarılır." },
  { id:"kimyasal", grade:"8", name:"Kimyasal Tepkimeler", icon:"⚗", color:"#5ba6b6", question:"Kimyasal bir tepkimede ürünlerin oluştuğunu gösteren temel kanıt hangisi olabilir?",
    choices:["Başlangıç maddesinin aynı kalması","Yeni madde oluşması","Maddenin sadece şeklini değiştirmesi","Kütlenin kaybolması"], answer:1,
    explanation:"Gaz oluşumu, renk veya sıcaklık değişimi gibi işaretlerle yeni maddeler oluşabilir." },
  { id:"asit", grade:"8", name:"Asitler, Bazlar ve pH", icon:"pH", color:"#df7aa2", question:"Sulu çözeltilerde pH değeri 7'nin altında olan maddelere ne denir?",
    choices:["Baz","Asit","Tuz","Nötr"], answer:1,
    explanation:"Asitlerin pH değeri 7'den küçüktür." },
  { id:"iklim", grade:"8", name:"Iklim ve Hava Hareketleri", icon:"☁", color:"#6b88bd", question:"Dünyadaki mevsimlerin oluşmasında temel neden hangisidir?",
    choices:["Dünyanın eksen eğikliği","Ay'ın büyüklüğü","Güneş'in küçülmesi","Dünyanın büyüklüğü"], answer:0,
    explanation:"Dünya ekseni eğik olarak dönüp Güneş çevresinde dolanırken mevsimler oluşur." },
  { id:"elektrik8", grade:"8", name:"Elektrik Yükleri ve Enerji", icon:"ϟ", color:"#5476dc", question:"İki özdeş pozitif yüke uygulanan kuvvetin türü hangisidir?",
    choices:["İtme","Çekme","Hiçbir kuvvet","Her ikisi"], answer:0,
    explanation:"Aynı tür elektrik yükleri birbirini iter." }
];

const state = JSON.parse(localStorage.getItem("fenLgsState") || "null") || {
  solved: 0, correct: 0, streak: 0, lastDate: null,
  topicSolved: {}, topicCorrect: {}, completedSessions: []
};

let questionBank = [];
let session = [];
let sessionIndex = 0;
let sessionCorrect = 0;
let selectedTopicId = null;

function buildBank() {
  const bank = [];
  topics.forEach((topic, topicIndex) => {
    for (let i = 0; i < 50; i++) {
      const n = i + 1;
      bank.push(makeQuestion(topic, i, n));
    }
  });
  questionBank = bank;
}

function makeQuestion(topic, i, n) {
  if (i === 0) return {
    id: `${topic.id}-1`,
    topicId: topic.id,
    grade: topic.grade,
    topic: topic.name,
    question: topic.question,
    choices: topic.choices,
    answer: topic.answer,
    explanation: topic.explanation
  };

  const variants = [
    { stem: `${n}. uygulama: ${topic.question}`, choices: topic.choices, answer: topic.answer },
    { stem: `Aşağıdakilerden hangisi ${topic.name} konusunda ${n}. örnekte doğru ifadedir?`,
      choices: topic.choices.map((x, j) => j === topic.answer ? x : x), answer: topic.answer },
    { stem: `${topic.name} konusuyla ilgili aşağıdaki bilgi parçasını inceleyiniz: "${topic.explanation}" Buna göre soru seçeneği hangisi en uygundur?`,
      choices: topic.choices, answer: topic.answer }
  ];
  const variant = variants[i % variants.length];
  const shift = (i + topic.answer) % 4;
  let choices = variant.choices.slice();
  if (i % 2 === 0) {
    choices = [...choices.slice(shift), ...choices.slice(0, shift)];
    let newAnswer = (variant.answer - shift + 4) % 4;
    variant.answer = newAnswer;
  }
  return {
    id: `${topic.id}-${n}`, grade: topic.grade, topicId: topic.id, topic: topic.name,
    question: variant.stem, choices, answer: variant.answer, explanation: topic.explanation
  };
}

function save() { localStorage.setItem("fenLgsState", JSON.stringify(state)); }
function totalTopicSolved(id) { return state.topicSolved[id] || 0; }
function topicAccuracy(id) {
  const solved = state.topicSolved[id] || 0;
  if (!solved) return 0;
  return Math.round(((state.topicCorrect[id] || 0) / solved) * 100);
}

function navigate(view) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`${view}View`).classList.add("active");
  document.querySelectorAll(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === view));
  const titles = { dashboard:"Merhaba!", practice:"Soru Çöz", topics:"Konular", lessons:"Ders Videoları", stats:"İstatistikler" };
  document.getElementById("pageTitle").textContent = titles[view];
  if (view === "dashboard") renderDashboard();
  if (view === "topics") renderTopics();
  if (view === "lessons") renderLessons();
  if (view === "stats") renderStats();
}

function renderDashboard() {
  const container = document.getElementById("dashboardTopics");
  container.innerHTML = "";
  topics.slice(0, 6).forEach(topic => {
    const solved = totalTopicSolved(topic.id);
    const percent = Math.min(100, solved);
    container.insertAdjacentHTML("beforeend", `
      <article class="topic-card" data-topic="${topic.id}">
        <div class="topic-card-top"><div class="topic-icon" style="background:${topic.color}18;color:${topic.color}">${topic.icon}</div>
          <div><h3>${topic.name}</h3><small>${topic.grade}. sınıf · ${solved}/50 soru</small></div></div>
        <div class="bar"><div style="width:${percent}%"></div></div>
      </article>`);
  });
  container.querySelectorAll(".topic-card").forEach(card => card.addEventListener("click", () => startSession(card.dataset.topic)));
  updateSummary();
}

function renderTopics(filter = "all") {
  const container = document.getElementById("topicList");
  container.innerHTML = "";
  topics.filter(t => filter === "all" || t.grade === filter).forEach(topic => {
    const solved = totalTopicSolved(topic.id);
    const percent = Math.min(100, Math.round(solved * 2));
    container.insertAdjacentHTML("beforeend", `
      <article class="topic-row">
        <div class="topic-icon" style="background:${topic.color}18;color:${topic.color}">${topic.icon}</div>
        <div><h3>${topic.name}</h3><small>${topic.grade}. Sınıf · ${topicAccuracy(topic.id)}% başarı</small></div>
        <div><div class="progress-line"><div style="width:${percent}%"></div></div></div>
        <button data-topic="${topic.id}" title="Bu konuya başla">→</button>
      </article>`);
  });
  container.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => startSession(btn.dataset.topic)));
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
  const pct = Math.round(state.solved / 1000 * 100);
  document.getElementById("sidePercent").textContent = `${pct}%`;
  document.getElementById("sideRing").style.setProperty("--p", `${pct * 3.6}deg`);
  document.getElementById("sideCount").textContent = `${state.solved} / 1000 soru`;
  document.getElementById("streakCount").textContent = state.streak;
}

function startSession(topicId = null, grade = null) {
  selectedTopicId = topicId;
  let pool = topicId ? questionBank.filter(q => q.topicId === topicId) : questionBank;
  if (grade) pool = pool.filter(q => q.grade === grade);
  const offset = state.completedSessions.length * 10;
  session = pool.slice(offset % Math.max(pool.length - 9, 1), (offset % Math.max(pool.length - 9, 1)) + 10);
  if (session.length < 10) session = pool.slice(0,10);
  sessionIndex = 0;
  sessionCorrect = 0;
  navigate("practice");
  renderQuestion();
  document.getElementById("feedback").hidden = true;
  document.getElementById("sessionSolved").textContent = "0";
  document.getElementById("sessionLeft").textContent = "10";
  document.getElementById("sessionCorrect").textContent = "0";
}

function renderQuestion() {
  const q = session[sessionIndex];
  document.getElementById("quizTopic").textContent = q.topic;
  document.getElementById("quizMeta").textContent = `Soru ${sessionIndex + 1} / 10`;
  document.getElementById("quizProgress").style.width = `${((sessionIndex + 1) / 10) * 100}%`;
  document.getElementById("questionText").textContent = q.question;
  document.getElementById("feedback").hidden = true;
  const next = document.getElementById("nextButton");
  next.disabled = true;
  next.innerHTML = sessionIndex === 9 ? `Sonucu Gör <span>→</span>` : `Sonraki Soru <span>→</span>`;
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
  save();
  document.getElementById("sessionCorrect").textContent = sessionCorrect;
  document.getElementById("sessionSolved").textContent = sessionIndex + 1;
  document.getElementById("sessionLeft").textContent = 9 - sessionIndex;
  updateSummary();
}

function nextQuestion() {
  if (document.getElementById("nextButton").disabled) return;
  if (sessionIndex < 9) {
    sessionIndex++;
    renderQuestion();
  } else {
    state.completedSessions.push({ date: new Date().toISOString(), correct: sessionCorrect });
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
  if (btn.dataset.view === "practice") startSession();
  else navigate(btn.dataset.view);
}));
document.querySelectorAll("[data-view-target]").forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.viewTarget)));
document.getElementById("brandButton").addEventListener("click", () => navigate("dashboard"));
document.getElementById("startDaily").addEventListener("click", () => startSession());
document.getElementById("closePractice").addEventListener("click", () => navigate("dashboard"));
document.getElementById("nextButton").addEventListener("click", nextQuestion);
document.querySelectorAll("#gradeFilter button").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("#gradeFilter button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderTopics(btn.dataset.grade);
}));

let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  document.getElementById("installButton").hidden = false;
});

document.getElementById("installButton").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  const { outcome } = await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.getElementById("installButton").hidden = true;
  if (outcome === "accepted") {
    const toast = document.getElementById("toast");
    toast.textContent = "Uygulama masaüstünüze ekleniyor.";
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
  }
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
renderDashboard();


