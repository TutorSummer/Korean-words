// 총 30개의 단어 세트 (1~2음절 15개 / 3음절 이상 15개 분리 관리)
const cards = [
  // [세트 1] 기본 및 1~2음절 단어 (15개)
  {k:"나무", a:"na moo", e:"tree"},
  {k:"바지", a:"ba ji", e:"pants"},
  {k:"우유", a:"oo yoo", e:"milk"},
  {k:"고기", a:"go gi", e:"meat"},
  {k:"아기", a:"ah gi", e:"baby"},
  {k:"모자", a:"mo ja", e:"hat"},
  {k:"가수", a:"ga soo", e:"singer"},
  {k:"토끼", a:"to kki", e:"rabbit"},
  {k:"여우", a:"yuh oo", e:"fox"},
  {k:"도로", a:"do ro", e:"road"},
  {k:"집", a:"jip", e:"house"},
  {k:"책", a:"chaek", e:"book"},
  {k:"밥", a:"bap", e:"rice / meal"},
  {k:"산", a:"san", e:"mountain"},
  {k:"꽃", a:"kkot", e:"flower"},

  // [세트 2] 복잡한 단어 및 3음절 이상 단어 (15개)
  {k:"호랑이", a:"ho rang i", e:"tiger"},
  {k:"자전거", a:"ja jeon geo", e:"bicycle"},
  {k:"고양이", a:"go yang i", e:"cat"},
  {k:"강아지", a:"gang ah ji", e:"puppy"},
  {k:"컴퓨터", a:"keom pyu teo", e:"computer"},
  {k:"비행기", a:"bi haeng gi", e:"airplane"},
  {k:"자동차", a:"ja dong cha", e:"car"},
  {k:"사과", a:"sa gwa", e:"apple"},
  {k:"수박", a:"soo bak", e:"watermelon"},
  {k:"바나나", a:"ba na na", e:"banana"},
  {k:"한국어", a:"han gug eo", e:"Korean language"},
  {k:"선생님", a:"seon saeng nim", e:"teacher"},
  {k:"학생", a:"hak saeng", e:"student"},
  {k:"학교", a:"hak gyo", e:"school"},
  {k:"도서관", a:"do seo gwan", e:"library"}
];

let index = 0;
let flipped = false;
let score = 0;
let quiz = false;

// 카드를 화면에 표시하는 함수
function showCard() {
  const card = cards[index];
  document.getElementById("card").innerHTML = `
    ${card.k} <br>
    <span class="sub-text">tap to flip</span>
  `;
  flipped = false;
  document.getElementById("options").innerHTML = "";
}

// 카드를 뒤집는 함수 (일반 모드에서만 작동)
function flipCard() {
  if (!quiz) {
    const card = cards[index];

    if (!flipped) {
      document.getElementById("card").innerHTML = `
        ${card.a} <br>
        <span class="sub-text">${card.e}</span>
      `;
    } else {
      document.getElementById("card").innerHTML = `
        ${card.k} <br>
        <span class="sub-text">tap to flip</span>
      `;
    }
    flipped = !flipped;
  }
}

// 다음 카드로 넘어가는 함수
function nextCard() {
  index = Math.floor(Math.random() * cards.length);
  showCard();
  if (quiz) makeQuiz();
}

// 퀴즈 모드 온/오프 토글 함수
function quizMode() {
  quiz = !quiz;
  alert(quiz ? "Quiz Mode ON 🎮" : "Quiz Mode OFF");
  nextCard();
}

// 4지선다 보기를 생성하는 함수
function makeQuiz() {
  let correct = cards[index].a;
  let options = [correct];

  while (options.length < 4) {
    let rand = cards[Math.floor(Math.random() * cards.length)].a;
    if (!options.includes(rand)) options.push(rand);
  }

  // 보기 무작위 섞기
  options.sort(() => Math.random() - 0.5);

  document.getElementById("options").innerHTML = options.map(o =>
    `<button onclick="checkAnswer('${o}')">${o}</button>`
  ).join("");
}

// 유저가 고른 답을 체크하는 함수
function checkAnswer(ans) {
  if (ans === cards[index].a) {
    score++;
    alert("✔ 정답!");
  } else {
    alert("❌ 틀렸어요!");
  }

  document.getElementById("score").innerText = "Score: " + score;
  nextCard();
}

// 게임을 초기 상태로 리셋하는 함수
function resetGame() {
  score = 0;
  index = 0;
  quiz = false;
  document.getElementById("score").innerText = "Score: 0";
  showCard();
}

// 페이지 로드 시 첫 카드 실행
showCard();