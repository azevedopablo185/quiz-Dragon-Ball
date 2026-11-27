const questions = [
  {category:"Personagens", question:"Quem é o protagonista principal de Dragon Ball?", options:["Vegeta","Goku","Gohan","Trunks"], answer:1},
  {category:"Personagens", question:"Qual é o nome do mestre que ensinou Goku a lutar?", options:["Mestre Karin","Mestre Kame","Rei Vegeta","Mr. Popo"], answer:1},
  {category:"Personagens", question:"Quem é o filho mais velho de Goku?", options:["Goten","Trunks","Gohan","Pan"], answer:2},
  {category:"Personagens", question:"Como se chama o melhor amigo de Goku?", options:["Yamcha","Kuririn","Piccolo","Tenshinhan"], answer:1},
  {category:"Personagens", question:"Quem é o príncipe dos Saiyajins?", options:["Broly","Goku","Vegeta","Raditz"], answer:2},
  {category:"Personagens", question:"Qual personagem foi transformada em androide depois de nascer humana?", options:["Bulma","Chi-Chi","Androide 18","Videl"], answer:2},
  {category:"Personagens", question:"Quem criou as Esferas do Dragão da Terra?", options:["Kami-Sama","Mr. Popo","Piccolo","Dende"], answer:0},
  {category:"Personagens", question:"Qual é o nome da filha de Goku?", options:["Pan","Bra","Marion","Goku não tem filha"], answer:3},
  {category:"Personagens", question:"Quem é o guerreiro Namekuseijin aliado da Terra?", options:["Freeza","Nappa","Dende","Piccolo"], answer:3},
  {category:"Personagens", question:"Quem é o pai de Gohan?", options:["Vegeta","Piccolo","Goku","Kuririn"], answer:2},
  {category:"Transformações", question:"Qual transformação tem cabelo dourado e aura dourada?", options:["Super Saiyajin","Kaio-ken","Modo Potara","Ultra Instinto"], answer:0},
  {category:"Transformações", question:"Qual técnica usa a aura vermelha?", options:["Genki Dama","Kaio-ken","Teleporte","Kamehameha"], answer:1},
  {category:"Transformações", question:"Em qual nível Goku começa a deixar o cabelo cinza-prateado?", options:["Super Saiyajin Deus","Super Saiyajin 2","Super Saiyajin Blue","Ultra Instinto"], answer:3},
  {category:"Transformações", question:"O que acontece com os cabelos de Goku no Super Saiyajin Blue?", options:["Ficam vermelhos","Ficam azuis","Ficam verdes","Ficam pretos"], answer:1},
  {category:"Transformações", question:"Qual transformação combina o poder de um Deus com o Super Saiyajin?", options:["Super Saiyajin 3","Super Saiyajin Deus","Modo Bestial","Ozaru"], answer:1},
  {category:"Transformações", question:"Como é chamada a forma gigante dos Saiyajins?", options:["Ozaru","Majin","Evolução","Godlike"], answer:0},
  {category:"Transformações", question:"Qual personagem alcança o poder de forma instintiva?", options:["Gotenks","Goku","Trunks","Vegeta"], answer:1},
  {category:"Transformações", question:"Qual é a forma mais poderosa conhecida de Broly em Dragon Ball Super?", options:["Super Saiyajin","Super Saiyajin 2","Super Saiyajin Full Power","Ultra Ego"], answer:2},
  {category:"Transformações", question:"O que diferencia Gohan no despertar conhecido como Bestial?", options:["Cabelo dourado","Olhos vermelhos e cabelo cinza","Aura azul","Pele verde"], answer:1},
  {category:"Transformações", question:"Qual técnica permite multiplicar o poder de base por vários níveis?", options:["Telecinese","Kamehameha","Kaio-ken","Masenko"], answer:2},
  {category:"Técnicas", question:"Qual é o ataque mais famoso de Goku?", options:["Kamehameha","Final Flash","Big Bang Attack","Makankosappo"], answer:0},
  {category:"Técnicas", question:"Quem criou o Kamehameha?", options:["Mestre Kame","Goku","Kami-Sama","Mr. Satan"], answer:0},
  {category:"Técnicas", question:"Como é chamado o ataque de energia de Vegeta?", options:["Makankosappo","Kamehameha","Final Flash","Galick Gun"], answer:2},
  {category:"Técnicas", question:"Qual técnica concentra a energia ao redor do usuário?", options:["Genki Dama","Teleporte","Pilaf Gun","Dodonpa"], answer:0},
  {category:"Técnicas", question:"Qual técnica Piccolo usa contra adversários?", options:["Makankosappo","Final Flash","Masenko","Kamehameha"], answer:0},
  {category:"Técnicas", question:"Gohan usa com frequência qual técnica de energia?", options:["Final Flash","Masenko","Destructo Disc","Galick Gun"], answer:1},
  {category:"Técnicas", question:"Qual técnica permite teletransportar-se pela energia?", options:["Shunkan Idō","Kaiōken","Solar Flare","Hakai"], answer:0},
  {category:"Técnicas", question:"Qual técnica de Kuririn utiliza discos cortantes?", options:["Kienzan","Mafuba","Dodonpa","Tri-Beam"], answer:0},
  {category:"Técnicas", question:"Qual técnica aprisiona o oponente em uma garrafa ou pote mágico?", options:["Mafuba","Kaio-ken","Makankosappo","Genki Dama"], answer:0},
  {category:"Técnicas", question:"Qual técnica explosiva Goku aprende com King Kai?", options:["Kaio-ken","Mafuba","Solar Flare","Hiei"], answer:0},
  {category:"Vilões", question:"Quem é o principal antagonista da saga Freeza?", options:["Cell","Majin Buu","Freeza","Vegeta"], answer:2},
  {category:"Vilões", question:"Qual vilão é um andróide criado pelo Dr. Gero?", options:["Freeza","Cell","Majin Buu","Broly"], answer:1},
  {category:"Vilões", question:"Quem é o guerreiro demoníaco criado por Bibidi?", options:["Majin Buu","Garlic Jr.","Zamasu","Beerus"], answer:0},
  {category:"Vilões", question:"Qual vilão tenta roubar as Esferas do Dragão com a força militar?", options:["Red Ribbon","Demon King","Saiyajins","Patrulha Galáctica"], answer:0},
  {category:"Vilões", question:"Quem deseja destruir a Terra por uma previsão no futuro?", options:["Broly","Zamasu","Majin Buu","Raditz"], answer:1},
  {category:"Vilões", question:"Qual vilão é conhecido por destruir o planeta Vegeta?", options:["Freeza","Cell","Nappa","Garlic Jr."], answer:0},
  {category:"Vilões", question:"Quem foi o primeiro vilão grande a enfrentar Goku na série clássica?", options:["Piccolo Daimaoh","Pilaf","Rei Cutelo","Tao Pai Pai"], answer:1},
  {category:"Vilões", question:"Qual personagem é o filho artificial criado pelo Dr. Gero?", options:["Androide 17","Freeza","Cell","Majin Buu"], answer:2},
  {category:"Vilões", question:"Quem é o Deus da Destruição mais ligado a Goku?", options:["Beerus","Zeno","Whis","Champa"], answer:0},
  {category:"Vilões", question:"Qual vilão é conhecido como Rei Demônio da Terra?", options:["Piccolo Daimaoh","Raditz","Vegeta","Dabura"], answer:0},
  {category:"Esferas do Dragão", question:"Quantas Esferas do Dragão da Terra existem?", options:["4","6","7","12"], answer:2},
  {category:"Esferas do Dragão", question:"Como se chama o dragão invocado pelas Esferas da Terra?", options:["Porunga","Shenlong","Zalama","Black Smoke Shenron"], answer:1},
  {category:"Esferas do Dragão", question:"Como se chama o dragão Namekuseijin?", options:["Shenlong","Porunga","Zalama","Toronbo"], answer:1},
  {category:"Esferas do Dragão", question:"Quando as Esferas da Terra podem ser usadas novamente após um desejo?", options:["Depois de um ano","No dia seguinte","Após um mês","Nunca"], answer:0},
  {category:"Esferas do Dragão", question:"Qual é o poder especial das Super Dragon Balls?", options:["Conceder desejos universais","Criar vegetais","Curar feridas","Multiplicar energia"], answer:0},
  {category:"Esferas do Dragão", question:"Quem é o dragão das Esferas de uma estrela negra?", options:["Black Smoke Shenron","Shenlong","Porunga","Zalama"], answer:0},
  {category:"Esferas do Dragão", question:"O que acontece quando todas as Esferas são reunidas?", options:["Um dragão aparece","A Lua cresce","Um torneio começa","Um guerreiro renasce"], answer:0},
  {category:"Esferas do Dragão", question:"Em qual planeta encontra-se Porunga?", options:["Terra","Namekusei","Vegeta","Yardrat"], answer:1},
  {category:"Esferas do Dragão", question:"Quantos desejos Porunga costuma conceder por chamada?", options:["Um","Dois","Três","Sete"], answer:2},
  {category:"Esferas do Dragão", question:"Qual civilização criou as Dragon Balls originais da Terra?", options:["Saiyajins","Namekuseijins","Terráqueos","Tsufurujins"], answer:1},
  {category:"Universo", question:"Qual planeta é o lar de Goku?", options:["Namekusei","Vegeta","Terra","Yardrat"], answer:2},
  {category:"Universo", question:"Qual é o planeta natal dos Saiyajins?", options:["Vegeta","Freeza","Kaishin","Sadala"], answer:0},
  {category:"Universo", question:"Qual planeta foi destruído pelo meteoro durante a infância de Goku?", options:["Terra","Namekusei","Kaioshin","Nenhum"], answer:3},
  {category:"Universo", question:"Em qual planeta Goku aprende o teletransporte?", options:["Planeta Yardrat","Planeta Vegeta","Namekusei","Kaioshin"], answer:0},
  {category:"Universo", question:"Qual torneio reúne lutadores de universos diferentes?", options:["Torneio das Artes Marciais","Torneio do Poder","Torneio do Outro Mundo","Torneio Juvenil"], answer:1},
  {category:"Universo", question:"Quem organiza o Torneio do Poder em Dragon Ball Super?", options:["Zeno","Beerus","Whis","Vados"], answer:0},
  {category:"Universo", question:"Quantos universos enfrentam Goku no Torneio do Poder?", options:["Um","Quatro","Vários universos","Nenhum"], answer:2},
  {category:"Universo", question:"Como é chamado o planeta governado pelo Rei Kai?", options:["Terra","Planeta dos Kaioshins","Planeta dos Saiyajins","Outro Mundo"], answer:3},
  {category:"Universo", question:"Qual é o nome do mundo onde Goku treina com seres divinos?", options:["Outro Mundo","Planeta dos Kaioshins","Namekusei","Planeta Yardrat"], answer:1},
  {category:"Universo", question:"Qual raça é conhecida por sua forte força de vontade e pele verde?", options:["Saiyajins","Namekuseijins","Humanos","Majins"], answer:1}
];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startForm = document.getElementById("startForm");
const playerName = document.getElementById("playerName");
const answersElement = document.getElementById("answers");
const questionText = document.getElementById("questionText");
const categoryLabel = document.getElementById("categoryLabel");
const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");
const scoreValue = document.getElementById("scoreValue");
const feedback = document.getElementById("feedback");
const feedbackMessage = document.getElementById("feedbackMessage");
const correctAnswer = document.getElementById("correctAnswer");
const nextButton = document.getElementById("nextButton");
const progressTrack = document.querySelector(".progress-track");

let selectedQuestions = [];
let selectedAnswers = [];
let currentIndex = 0;
let score = 0;
let player = "Guerreiro";
let locked = false;

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(item => item.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function startQuiz() {
  player = playerName.value.trim() || "Guerreiro";
  selectedQuestions = shuffle(questions).slice(0, 10);
  selectedAnswers = [];
  currentIndex = 0;
  score = 0;
  locked = false;
  scoreValue.textContent = "000";
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const item = selectedQuestions[currentIndex];
  locked = false;
  feedback.className = "feedback";
  feedback.hidden = true;
  questionNumber.textContent = currentIndex + 1;
  progressBar.style.width = `${((currentIndex + 1) / selectedQuestions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", currentIndex + 1);
  categoryLabel.textContent = item.category.toLocaleUpperCase("pt-BR");
  questionText.textContent = item.question;
  answersElement.innerHTML = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.setAttribute("aria-label", `Alternativa ${String.fromCharCode(65 + index)}: ${option}`);
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const text = document.createElement("span");
    text.textContent = option;
    button.append(letter, text);
    button.addEventListener("click", () => selectAnswer(index, button));
    answersElement.appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (locked) return;
  locked = true;
  const item = selectedQuestions[currentIndex];
  const buttons = [...answersElement.querySelectorAll(".answer")];
  const correct = index === item.answer;
  selectedAnswers.push(index);

  buttons.forEach(button => button.disabled = true);
  if (correct) {
    selectedButton.classList.add("correct");
    score++;
    feedbackMessage.textContent = "✓ Correto! Boa resposta.";
    feedback.className = "feedback correct";
  } else {
    selectedButton.classList.add("wrong");
    buttons[item.answer].classList.add("correct");
    feedbackMessage.textContent = "✕ Essa não era a resposta certa.";
    feedback.className = "feedback wrong";
  }

  correctAnswer.textContent = `Resposta correta: ${item.options[item.answer]}`;
  nextButton.innerHTML = currentIndex === selectedQuestions.length - 1
    ? "Ver resultado <span aria-hidden=\"true\">→</span>"
    : "Próxima pergunta <span aria-hidden=\"true\">→</span>";
  feedback.hidden = false;
  scoreValue.textContent = String(score * 100).padStart(3, "0");
  nextButton.focus();
}

function goToNextQuestion() {
  currentIndex++;
  if (currentIndex < selectedQuestions.length) renderQuestion();
  else showResults();
}

function showResults() {
  showScreen(resultScreen);
  document.getElementById("finalScore").textContent = `${score}/10`;
  document.getElementById("resultRing").style.setProperty("--progress", `${score * 36}deg`);
  renderAnswerReview();

  let title;
  let message;
  let kicker;
  if (score <= 3) {
    kicker = "NÍVEL INICIANTE";
    title = "Hora de treinar!";
    message = `${player}, até os maiores guerreiros começaram do zero. Revise suas técnicas e tente novamente.`;
  } else if (score <= 6) {
    kicker = "NÍVEL GUERREIRO";
    title = "Você está evoluindo!";
    message = `${player}, seu conhecimento está bom, mas ainda há desafios esperando por você.`;
  } else if (score <= 9) {
    kicker = "NÍVEL SUPER SAIYAJIN";
    title = "Poder extraordinário!";
    message = `${player}, você domina muitas sagas e técnicas. Quase atingiu o nível máximo!`;
  } else {
    kicker = "NÍVEL MÁXIMO";
    title = "Você é lendário!";
    message = `${player}, acertou todas as questões. Seu conhecimento atingiu o Ultra Instinto do quiz!`;
  }
  document.getElementById("resultKicker").textContent = kicker;
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultMessage").textContent = message;
}

function renderAnswerReview() {
  const review = document.getElementById("answerReview");
  review.innerHTML = "";

  selectedQuestions.forEach((item, index) => {
    const isCorrect = selectedAnswers[index] === item.answer;
    const entry = document.createElement("li");
    entry.className = isCorrect ? "review-item is-correct" : "review-item is-wrong";

    const question = document.createElement("strong");
    question.textContent = `${index + 1}. ${item.question}`;
    const yourAnswer = document.createElement("span");
    yourAnswer.textContent = `Sua resposta: ${item.options[selectedAnswers[index]]}`;
    const rightAnswer = document.createElement("span");
    rightAnswer.textContent = `Resposta correta: ${item.options[item.answer]}`;

    entry.append(question, yourAnswer, rightAnswer);
    review.appendChild(entry);
  });
}

function goHome() {
  showScreen(startScreen);
  playerName.value = "";
  playerName.focus();
}

startForm.addEventListener("submit", event => {
  event.preventDefault();
  startQuiz();
});
nextButton.addEventListener("click", goToNextQuestion);
document.getElementById("restartButton").addEventListener("click", startQuiz);
document.getElementById("homeButton").addEventListener("click", goHome);
document.getElementById("backButton").addEventListener("click", goHome);
