const HIRAGANA_SET = [
  { char: "あ", answers: ["아"] },
  { char: "い", answers: ["이"] },
  { char: "う", answers: ["우"] },
  { char: "え", answers: ["에"] },
  { char: "お", answers: ["오"] },
  { char: "か", answers: ["카"] },
  { char: "き", answers: ["키"] },
  { char: "く", answers: ["쿠"] },
  { char: "け", answers: ["케"] },
  { char: "こ", answers: ["코"] },
  { char: "さ", answers: ["사"] },
  { char: "し", answers: ["시"] },
  { char: "す", answers: ["스"] },
  { char: "せ", answers: ["세"] },
  { char: "そ", answers: ["소"] },
  { char: "た", answers: ["타"] },
  { char: "ち", answers: ["치"] },
  { char: "つ", answers: ["츠"] },
  { char: "て", answers: ["테"] },
  { char: "と", answers: ["토"] },
  { char: "な", answers: ["나"] },
  { char: "に", answers: ["니"] },
  { char: "ぬ", answers: ["누"] },
  { char: "ね", answers: ["네"] },
  { char: "の", answers: ["노"] },
  { char: "は", answers: ["하"] },
  { char: "ひ", answers: ["히"] },
  { char: "ふ", answers: ["후"] },
  { char: "へ", answers: ["헤"] },
  { char: "ほ", answers: ["호"] },
  { char: "ま", answers: ["마"] },
  { char: "み", answers: ["미"] },
  { char: "む", answers: ["무"] },
  { char: "め", answers: ["메"] },
  { char: "も", answers: ["모"] },
  { char: "や", answers: ["야"] },
  { char: "ゆ", answers: ["유"] },
  { char: "よ", answers: ["요"] },
  { char: "ら", answers: ["라"] },
  { char: "り", answers: ["리"] },
  { char: "る", answers: ["루"] },
  { char: "れ", answers: ["레"] },
  { char: "ろ", answers: ["로"] },
  { char: "わ", answers: ["와"] },
  { char: "を", answers: ["오"] },
  { char: "ん", answers: ["응"] }
];

const KATAKANA_SET = [
  { char: "ア", answers: ["아"] },
  { char: "イ", answers: ["이"] },
  { char: "ウ", answers: ["우"] },
  { char: "エ", answers: ["에"] },
  { char: "オ", answers: ["오"] },
  { char: "カ", answers: ["카"] },
  { char: "キ", answers: ["키"] },
  { char: "ク", answers: ["쿠"] },
  { char: "ケ", answers: ["케"] },
  { char: "コ", answers: ["코"] },
  { char: "サ", answers: ["사"] },
  { char: "シ", answers: ["시"] },
  { char: "ス", answers: ["스"] },
  { char: "セ", answers: ["세"] },
  { char: "ソ", answers: ["소"] },
  { char: "タ", answers: ["타"] },
  { char: "チ", answers: ["치"] },
  { char: "ツ", answers: ["츠"] },
  { char: "テ", answers: ["테"] },
  { char: "ト", answers: ["토"] },
  { char: "ナ", answers: ["나"] },
  { char: "ニ", answers: ["니"] },
  { char: "ヌ", answers: ["누"] },
  { char: "ネ", answers: ["네"] },
  { char: "ノ", answers: ["노"] },
  { char: "ハ", answers: ["하"] },
  { char: "ヒ", answers: ["히"] },
  { char: "フ", answers: ["후"] },
  { char: "ヘ", answers: ["헤"] },
  { char: "ホ", answers: ["호"] },
  { char: "マ", answers: ["마"] },
  { char: "ミ", answers: ["미"] },
  { char: "ム", answers: ["무"] },
  { char: "メ", answers: ["메"] },
  { char: "モ", answers: ["모"] },
  { char: "ヤ", answers: ["야"] },
  { char: "ユ", answers: ["유"] },
  { char: "ヨ", answers: ["요"] },
  { char: "ラ", answers: ["라"] },
  { char: "リ", answers: ["리"] },
  { char: "ル", answers: ["루"] },
  { char: "レ", answers: ["레"] },
  { char: "ロ", answers: ["로"] },
  { char: "ワ", answers: ["와"] },
  { char: "ヲ", answers: ["오"] },
  { char: "ン", answers: ["응"] }
];

const roundLabel = document.getElementById("roundLabel");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const hiraganaChar = document.getElementById("hiraganaChar");
const answerForm = document.getElementById("answerForm");
const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");
const feedbackStatus = document.getElementById("feedbackStatus");
const feedbackDetail = document.getElementById("feedbackDetail");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const resultTitle = document.getElementById("resultTitle");
const resultSummary = document.getElementById("resultSummary");
const wrongList = document.getElementById("wrongList");
const retryButton = document.getElementById("retryButton");
const startCard = document.getElementById("startCard");
const startModeButtons = Array.from(document.querySelectorAll("[data-start-kana-mode]"));
const modeButtons = Array.from(document.querySelectorAll("[data-kana-mode]"));

let currentRound = 1;
let kanaMode = null; // 'hiragana' | 'katakana'
let questions = [];
let wrongAnswers = [];
let currentIndex = 0;
let roundCorrectCount = 0;

function normalizeAnswer(value) {
  return value.trim().replace(/\s+/g, "");
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getKanaSet(mode) {
  return mode === "katakana" ? KATAKANA_SET : HIRAGANA_SET;
}

function updateModeButtons(mode) {
  modeButtons.forEach((btn) => {
    const isActive = btn.dataset.kanaMode === mode;
    btn.classList.toggle("active", isActive);
  });
}

function startNewRun(mode) {
  kanaMode = mode;
  currentRound = 1;
  questions = shuffle([...getKanaSet(kanaMode)]);
  wrongAnswers = [];
  currentIndex = 0;
  roundCorrectCount = 0;

  updateModeButtons(kanaMode);

  startCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  roundLabel.textContent = `ROUND ${currentRound}`;
  const current = questions[currentIndex];
  const problemNo = currentIndex + 1;

  progressText.textContent = `문제 ${problemNo} / ${questions.length}`;
  progressFill.style.width = `${(problemNo / questions.length) * 100}%`;
  hiraganaChar.textContent = current.char;

  feedbackStatus.textContent = "대기중";
  feedbackDetail.textContent = "정답 확인을 누르면 결과가 표시됩니다.";
  feedback.className = "feedback";
  answerInput.value = "";
  answerInput.focus();
}

function showRoundResult() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  if (wrongAnswers.length === 0) {
    resultTitle.textContent = "완벽해요. 전부 정답입니다";
    resultSummary.textContent = `${currentRound}라운드에서 ${questions.length}문제를 모두 맞췄어요.`;
    wrongList.innerHTML = "";
    retryButton.textContent = "처음부터 다시 하기";
    retryButton.dataset.mode = "restart";
    return;
  }

  resultTitle.textContent = `${currentRound}라운드 결과`;
  resultSummary.textContent = `정답 ${roundCorrectCount}개 / 오답 ${wrongAnswers.length}개. 틀린 문제만 다시 풉니다.`;

  wrongList.innerHTML = "";
  wrongAnswers.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.char} -> 정답: ${item.answers[0]} / 입력: ${item.userAnswer || "(빈칸)"}`;
    wrongList.appendChild(li);
  });

  retryButton.textContent = `오답 ${wrongAnswers.length}개 다시 풀기`;
  retryButton.dataset.mode = "retry";
}

function moveNext() {
  currentIndex += 1;
  if (currentIndex < questions.length) {
    renderQuestion();
    return;
  }

  showRoundResult();
}

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const current = questions[currentIndex];
  const userAnswer = normalizeAnswer(answerInput.value);
  const isCorrect = current.answers.some((answer) => normalizeAnswer(answer) === userAnswer);

  if (isCorrect) {
    roundCorrectCount += 1;
    feedbackStatus.textContent = "정답";
    feedbackDetail.textContent = `입력: ${userAnswer}`;
    feedback.className = "feedback ok";
  } else {
    feedbackStatus.textContent = "오답";
    feedbackDetail.textContent = `정답: ${current.answers[0]} / 입력: ${userAnswer || "(빈칸)"}`;
    feedback.className = "feedback bad";
    wrongAnswers.push({ ...current, userAnswer });
  }

  setTimeout(moveNext, 650);
});

retryButton.addEventListener("click", () => {
  const mode = retryButton.dataset.mode;

  if (mode === "restart") {
    currentRound = 1;
    questions = shuffle([...getKanaSet(kanaMode)]);
  } else {
    currentRound += 1;
    questions = shuffle(wrongAnswers.map(({ char, answers }) => ({ char, answers })));
  }

  currentIndex = 0;
  roundCorrectCount = 0;
  wrongAnswers = [];

  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  renderQuestion();
});

startModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.startKanaMode;
    startNewRun(mode);
  });
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.kanaMode;
    if (!mode || mode === kanaMode) return;
    startNewRun(mode);
  });
});

quizCard.classList.add("hidden");
resultCard.classList.add("hidden");
startCard.classList.remove("hidden");
