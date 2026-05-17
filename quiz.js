const questions = [
  {
    q: "Em quantas transações financeiras o COBOL está envolvido, por dia?",
    opts: [
      "Cerca de 10 milhões",
      "Cerca de 1 bilhão",
      "Mais de 800 bilhões",
      "Menos de 100 milhões"
    ],
    correct: 2,
    fact: "800 bilhões de transações por dia. Para ter uma ideia: são mais de 9 milhões por segundo, 24 horas por dia, 7 dias por semana."
  },
  {
    q: "Em que ano o COBOL foi criado?",
    opts: ["1975", "1959", "1968", "1982"],
    correct: 1,
    fact: "1959. O COBOL nasceu antes da maioria dos países ter televisão em cores. Python surgiu 32 anos depois, em 1991."
  },
  {
    q: "Quem liderou a criação do COBOL?",
    opts: [
      "Alan Turing",
      "Bill Gates",
      "Grace Hopper",
      "Dennis Ritchie"
    ],
    correct: 2,
    fact: "Grace Hopper, contraalmirante da Marinha dos EUA e pioneira da computação. Ela também criou o primeiro compilador da história, em 1952."
  },
  {
    q: "Qual porcentagem dos caixas eletrônicos do mundo roda sistemas COBOL?",
    opts: ["30%", "55%", "75%", "95%"],
    correct: 3,
    fact: "95% dos ATMs do mundo dependem de COBOL. Cada saque que você faz provavelmente passa por código escrito em COBOL."
  },
  {
    q: "Quantas linhas de código COBOL existem em produção no mundo hoje?",
    opts: [
      "Menos de 1 bilhão",
      "Cerca de 5 bilhões",
      "Mais de 220 bilhões",
      "Exatamente 10 bilhões"
    ],
    correct: 2,
    fact: "Estima-se que haja mais de 220 bilhões de linhas de COBOL rodando em produção — mais do que Java, Python e C# combinados."
  },
  {
    q: "Em 2020, durante a pandemia, o que governos americanos pediram em regime de emergência?",
    opts: [
      "Desenvolvedores Python para criar apps de rastreamento",
      "Programadores COBOL para processar o seguro-desemprego",
      "Especialistas em cloud para migrar sistemas",
      "Engenheiros de dados para análise epidemiológica"
    ],
    correct: 1,
    fact: "Estados americanos como Nova Jersey publicaram anúncios pedindo voluntários com experiência em COBOL. A demanda por benefícios explodiu e os sistemas legados precisavam de manutenção urgente."
  },
  {
    q: "Quantos dos 100 maiores bancos do mundo operam mainframes IBM Z com COBOL?",
    opts: ["23", "45", "71", "Nenhum"],
    correct: 2,
    fact: "71 dos 100 maiores bancos do mundo. Quando você pensa em 'banco moderno', a camada central quase sempre roda em mainframe com COBOL."
  },
  {
    q: "Qual foi o custo estimado da migração mal-sucedida do TSB Bank (Reino Unido), que falhou em 2018?",
    opts: ["£10 milhões", "£50 milhões", "£150 milhões", "£330 milhões"],
    correct: 3,
    fact: "£330 milhões — e isso sem contar o dano à reputação. Milhões de clientes ficaram sem acesso às contas por dias. A migração de sistemas legados é um dos maiores riscos operacionais do setor financeiro."
  },
  {
    q: "Qual é a média de idade dos programadores COBOL no mercado hoje?",
    opts: ["Abaixo de 35 anos", "Entre 35 e 45 anos", "Entre 45 e 55 anos", "Acima de 55 anos"],
    correct: 3,
    fact: "A média supera os 55 anos. Quando essa geração se aposentar, haverá uma crise real de manutenção em sistemas que sustentam a economia global — e poucas pessoas treinadas para assumir."
  },
  {
    q: "COBOL é ensinado na grade curricular da maioria das faculdades de computação no Brasil?",
    opts: [
      "Sim, é disciplina obrigatória",
      "Sim, mas apenas como optativa",
      "Raramente — quase não aparece nos currículos",
      "Apenas em MBAs de tecnologia financeira"
    ],
    correct: 2,
    fact: "Praticamente nenhuma universidade brasileira inclui COBOL na grade. Profissionais aprendem no trabalho — ou não aprendem nunca. Esta aplicação existe exatamente por causa disso."
  }
];

let current = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const q = questions[current];
  document.getElementById('quiz-counter').textContent = `Pergunta ${current + 1} de ${questions.length}`;
  document.getElementById('progress-fill').style.width = `${((current) / questions.length) * 100}%`;
  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('btn-next').style.display = 'none';
  answered = false;

  const opts = document.getElementById('quiz-options');
  opts.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    opts.appendChild(btn);
  });
}

function selectAnswer(idx) {
  if (answered) return;
  answered = true;
  const q = questions[current];
  const btns = document.querySelectorAll('.quiz-opt');
  btns.forEach(b => b.disabled = true);
  btns[q.correct].classList.add('correct');
  if (idx !== q.correct) {
    btns[idx].classList.add('wrong');
  } else {
    score++;
  }
  document.getElementById('quiz-feedback').textContent = q.fact;
  document.getElementById('btn-next').style.display = 'inline-block';
}

function nextQuestion() {
  current++;
  if (current >= questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult() {
  document.getElementById('quiz-box').style.display = 'none';
  const result = document.getElementById('quiz-result');
  result.style.display = 'block';
  document.getElementById('result-score').textContent = `${score}/${questions.length}`;

  let msg;
  if (score <= 3) msg = "Não se preocupe — a maioria das pessoas acerta menos que isso. Agora você sabe mais sobre COBOL do que 99% dos profissionais de TI que nunca trabalharam com ele.";
  else if (score <= 6) msg = "Bom resultado! Você já tinha alguma noção da relevância dos sistemas legados. Compartilhe com alguém que ainda acha que COBOL é coisa do passado.";
  else if (score <= 8) msg = "Muito bem! Você claramente presta atenção na infraestrutura invisível que sustenta a economia digital.";
  else msg = "Impressionante. Você deveria considerar trabalhar com sistemas legados — o mercado precisa de gente que entende isso.";

  document.getElementById('result-msg').textContent = msg;
}

function resetQuiz() {
  current = 0;
  score = 0;
  answered = false;
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-box').style.display = 'block';
  renderQuestion();
}

document.getElementById('btn-next').addEventListener('click', nextQuestion);
renderQuestion();
