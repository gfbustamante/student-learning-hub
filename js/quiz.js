// ===== Quiz Data =====
const QUIZZES = [
  {
    id: 'algebra',
    title: 'Algebra Basics',
    subject: 'Mathematics',
    icon: '🔢',
    description: 'Test your knowledge of algebraic expressions, equations, and inequalities.',
    questions: 8,
    duration: 10,
    difficulty: 'Beginner',
    color: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
  },
  {
    id: 'chemistry',
    title: 'Chemistry: Atoms & Bonds',
    subject: 'Chemistry',
    icon: '⚗️',
    description: 'Quiz on atomic structure, chemical bonding, and the periodic table.',
    questions: 10,
    duration: 12,
    difficulty: 'Intermediate',
    color: 'linear-gradient(135deg, #06b6d4, #0284c7)',
  },
  {
    id: 'history',
    title: 'World History Review',
    subject: 'History',
    icon: '🌍',
    description: 'Test your knowledge of major historical events, figures, and timelines.',
    questions: 8,
    duration: 10,
    difficulty: 'Beginner',
    color: 'linear-gradient(135deg, #059669, #10b981)',
  },
];

const QUESTIONS = {
  algebra: [
    {
      q: 'What is the solution to 2x + 6 = 14?',
      options: ['x = 3', 'x = 4', 'x = 5', 'x = 7'],
      answer: 1,
      explanation: 'Subtract 6 from both sides: 2x = 8, then divide by 2: x = 4.',
    },
    {
      q: 'Which of the following is a quadratic equation?',
      options: ['3x + 2 = 0', 'x² + 3x – 4 = 0', '4x – 1 = 7', '2(x + 3) = 10'],
      answer: 1,
      explanation: 'A quadratic equation has a degree of 2 (contains x²).',
    },
    {
      q: 'Simplify: 3(2x – 4) + 5x',
      options: ['11x – 12', '11x – 4', '6x – 12', '11x + 12'],
      answer: 0,
      explanation: '3(2x – 4) = 6x – 12, then + 5x = 11x – 12.',
    },
    {
      q: 'If f(x) = x² – 3x + 2, what is f(3)?',
      options: ['8', '4', '2', '11'],
      answer: 2,
      explanation: 'f(3) = 9 – 9 + 2 = 2.',
    },
    {
      q: 'The discriminant of ax² + bx + c = 0 is:',
      options: ['b² + 4ac', 'b² – 4ac', '–b² + 4ac', '√(b² – 4ac)'],
      answer: 1,
      explanation: 'The discriminant is b² – 4ac, which determines the nature of the roots.',
    },
    {
      q: 'Solve: |2x – 3| = 7',
      options: ['x = 5 only', 'x = –2 only', 'x = 5 or x = –2', 'x = 2 or x = –5'],
      answer: 2,
      explanation: '2x – 3 = 7 → x = 5, or 2x – 3 = –7 → x = –2.',
    },
    {
      q: 'Factor: x² – 9',
      options: ['(x – 3)(x – 3)', '(x + 3)(x + 3)', '(x – 3)(x + 3)', 'Cannot be factored'],
      answer: 2,
      explanation: 'x² – 9 is a difference of squares: (x – 3)(x + 3).',
    },
    {
      q: 'What is the slope of the line y = –2x + 5?',
      options: ['5', '–2', '2', '1/2'],
      answer: 1,
      explanation: 'In y = mx + b form, m is the slope. Here m = –2.',
    },
  ],
  chemistry: [
    {
      q: 'What is the atomic number of Carbon?',
      options: ['4', '6', '8', '12'],
      answer: 1,
      explanation: 'Carbon has 6 protons, so its atomic number is 6.',
    },
    {
      q: 'Which subatomic particle has a negative charge?',
      options: ['Proton', 'Neutron', 'Electron', 'Nucleus'],
      answer: 2,
      explanation: 'Electrons carry a negative charge of –1.',
    },
    {
      q: 'What type of bond is formed when electrons are shared?',
      options: ['Ionic bond', 'Covalent bond', 'Hydrogen bond', 'Metallic bond'],
      answer: 1,
      explanation: 'Covalent bonds involve the sharing of electron pairs between atoms.',
    },
    {
      q: 'How many electrons can the second shell hold?',
      options: ['2', '4', '8', '18'],
      answer: 2,
      explanation: 'The second electron shell can hold a maximum of 8 electrons.',
    },
    {
      q: 'The periodic table is organized by:',
      options: ['Atomic mass', 'Atomic number', 'Number of neutrons', 'Electronegativity'],
      answer: 1,
      explanation: 'Elements are arranged by increasing atomic number (number of protons).',
    },
    {
      q: 'Which group of elements is known as noble gases?',
      options: ['Group 1', 'Group 2', 'Group 17', 'Group 18'],
      answer: 3,
      explanation: 'Noble gases are in Group 18 and have full outer electron shells.',
    },
    {
      q: 'What is the chemical formula for water?',
      options: ['HO', 'H₂O', 'H₃O', 'OH₂'],
      answer: 1,
      explanation: 'Water consists of 2 hydrogen atoms and 1 oxygen atom: H₂O.',
    },
    {
      q: 'Isotopes are atoms with the same number of protons but different:',
      options: ['Electrons', 'Neutrons', 'Protons', 'Charges'],
      answer: 1,
      explanation: 'Isotopes have the same atomic number but different mass numbers due to different neutron counts.',
    },
    {
      q: 'What does pH measure?',
      options: ['Temperature', 'Density', 'Acidity/alkalinity', 'Pressure'],
      answer: 2,
      explanation: 'pH measures hydrogen ion concentration, indicating acidity (< 7) or alkalinity (> 7).',
    },
    {
      q: 'Which element has the symbol "Fe"?',
      options: ['Fluorine', 'Francium', 'Iron', 'Fermium'],
      answer: 2,
      explanation: 'Fe comes from the Latin "ferrum," meaning iron.',
    },
  ],
  history: [
    {
      q: 'When did World War II end?',
      options: ['1943', '1944', '1945', '1946'],
      answer: 2,
      explanation: 'WWII ended in 1945 — V-E Day (May 8) and V-J Day (September 2).',
    },
    {
      q: 'The Industrial Revolution began in which country?',
      options: ['France', 'Germany', 'United States', 'Great Britain'],
      answer: 3,
      explanation: 'The Industrial Revolution started in Great Britain in the late 18th century.',
    },
    {
      q: 'Who was the first President of the United States?',
      options: ['John Adams', 'Thomas Jefferson', 'George Washington', 'Benjamin Franklin'],
      answer: 2,
      explanation: 'George Washington was inaugurated as the 1st President on April 30, 1789.',
    },
    {
      q: 'The Magna Carta was signed in:',
      options: ['1215', '1314', '1066', '1492'],
      answer: 0,
      explanation: 'The Magna Carta was signed by King John of England in 1215.',
    },
    {
      q: 'Which ancient wonder was located in Alexandria, Egypt?',
      options: ['Colossus of Rhodes', 'Lighthouse of Alexandria', 'Hanging Gardens', 'Temple of Artemis'],
      answer: 1,
      explanation: 'The Lighthouse of Alexandria was one of the Seven Wonders of the Ancient World.',
    },
    {
      q: 'The French Revolution began in which year?',
      options: ['1776', '1789', '1799', '1804'],
      answer: 1,
      explanation: 'The French Revolution began in 1789 with the storming of the Bastille.',
    },
    {
      q: 'Which empire was ruled by Genghis Khan?',
      options: ['Roman Empire', 'Ottoman Empire', 'Mongol Empire', 'Byzantine Empire'],
      answer: 2,
      explanation: 'Genghis Khan founded and ruled the Mongol Empire in the 13th century.',
    },
    {
      q: 'In what year did humans first land on the Moon?',
      options: ['1961', '1965', '1969', '1972'],
      answer: 2,
      explanation: 'Apollo 11 landed on the Moon on July 20, 1969.',
    },
  ],
};

// ===== Quiz State =====
let currentQuiz = null;
let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let answered = false;

// ===== Render Quiz List =====
function renderQuizList() {
  const grid = document.getElementById('quiz-grid');
  if (!grid) return;

  const savedScores = JSON.parse(localStorage.getItem('quizScores') || '{}');

  grid.innerHTML = QUIZZES.map(quiz => {
    const saved = savedScores[quiz.id];
    const scoreHtml = saved !== undefined
      ? `<div style="margin-top:8px;"><span class="badge badge-green">Last score: ${saved}%</span></div>`
      : '';
    return `
      <div class="card" style="cursor:pointer;" onclick="startQuiz('${quiz.id}')">
        <div style="background: ${quiz.color}; border-radius: 12px; padding: 20px; text-align:center; margin-bottom:14px;">
          <div style="font-size:44px; margin-bottom:8px;">${quiz.icon}</div>
          <span class="badge" style="background:rgba(255,255,255,.2);color:#fff;">${quiz.difficulty}</span>
        </div>
        <div class="badge badge-purple" style="margin-bottom:8px;">${quiz.subject}</div>
        <h3 style="font-size:15px;font-weight:600;color:var(--text);margin-bottom:6px;">${quiz.title}</h3>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;line-height:1.5;">${quiz.description}</p>
        <div style="display:flex;gap:12px;font-size:12px;color:var(--text-muted);margin-bottom:12px;">
          <span>❓ ${quiz.questions} questions</span>
          <span>⏱️ ~${quiz.duration} min</span>
        </div>
        ${scoreHtml}
        <button class="btn btn-primary w-full" style="justify-content:center;margin-top:10px;">Start Quiz →</button>
      </div>
    `;
  }).join('');
}

// ===== Start Quiz =====
function startQuiz(id) {
  currentQuiz = id;
  currentQuestion = 0;
  score = 0;
  selectedOption = null;
  answered = false;

  document.getElementById('quiz-list-section').style.display = 'none';
  document.getElementById('quiz-active-section').style.display = 'block';
  document.getElementById('quiz-result-section').style.display = 'none';

  renderQuestion();
}

// ===== Render Question =====
function renderQuestion() {
  const questions = QUESTIONS[currentQuiz];
  const q = questions[currentQuestion];
  const total = questions.length;
  const pct = Math.round((currentQuestion / total) * 100);
  const letters = ['A', 'B', 'C', 'D'];

  selectedOption = null;
  answered = false;

  document.getElementById('quiz-progress-text').textContent = `Question ${currentQuestion + 1} of ${total}`;
  document.getElementById('quiz-score-text').textContent = `Score: ${score}/${total}`;
  document.getElementById('quiz-progress-fill').style.width = pct + '%';

  document.getElementById('question-text').textContent = q.q;
  document.getElementById('explanation-box').style.display = 'none';

  const optionsList = document.getElementById('options-list');
  optionsList.innerHTML = q.options.map((opt, i) => `
    <div class="option-item" id="opt-${i}" onclick="selectOption(${i})">
      <div class="option-letter">${letters[i]}</div>
      <div class="option-text">${opt}</div>
    </div>
  `).join('');

  document.getElementById('next-btn').disabled = true;
  document.getElementById('next-btn').textContent =
    currentQuestion === total - 1 ? '✅ Finish Quiz' : 'Next →';
}

// ===== Select Option =====
function selectOption(index) {
  if (answered) return;
  answered = true;

  const questions = QUESTIONS[currentQuiz];
  const q = questions[currentQuestion];
  const correct = q.answer;

  document.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));

  if (index === correct) {
    score++;
    document.getElementById(`opt-${index}`).classList.add('correct');
    showToast('✅ Correct!', 'success', 1500);
  } else {
    document.getElementById(`opt-${index}`).classList.add('incorrect');
    document.getElementById(`opt-${correct}`).classList.add('correct');
    showToast('❌ Incorrect', 'error', 1500);
  }

  // Show explanation
  const expBox = document.getElementById('explanation-box');
  expBox.textContent = '💡 ' + q.explanation;
  expBox.style.display = 'block';

  document.getElementById('next-btn').disabled = false;
  selectedOption = index;
}

// ===== Next Question =====
function nextQuestion() {
  const questions = QUESTIONS[currentQuiz];
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

// ===== Show Result =====
function showResult() {
  document.getElementById('quiz-active-section').style.display = 'none';
  document.getElementById('quiz-result-section').style.display = 'block';

  const questions = QUESTIONS[currentQuiz];
  const total = questions.length;
  const pct = Math.round((score / total) * 100);

  // Save score
  const scores = JSON.parse(localStorage.getItem('quizScores') || '{}');
  scores[currentQuiz] = pct;
  localStorage.setItem('quizScores', JSON.stringify(scores));

  document.getElementById('result-score').textContent = score;
  document.getElementById('result-total').textContent = '/' + total;
  document.getElementById('result-pct').textContent = pct + '%';

  const circle = document.getElementById('result-circle');
  circle.style.setProperty('--pct', `${pct * 3.6}deg`);

  let msg, color;
  if (pct >= 90) { msg = '🎉 Excellent! Outstanding performance!'; color = 'var(--success)'; }
  else if (pct >= 75) { msg = '👍 Great job! Keep it up!'; color = 'var(--primary)'; }
  else if (pct >= 60) { msg = '📚 Good effort! Review missed topics.'; color = 'var(--warning)'; }
  else { msg = '💪 Keep practicing. You can do it!'; color = 'var(--danger)'; }

  document.getElementById('result-msg').textContent = msg;
  document.getElementById('result-msg').style.color = color;

  // XP
  const xp = Math.round((score / total) * 100);
  document.getElementById('result-xp').textContent = '+' + xp + ' XP earned!';

  showToast(`Quiz complete! You scored ${pct}%`, pct >= 60 ? 'success' : 'warning');
}

// ===== Retry =====
function retryQuiz() {
  startQuiz(currentQuiz);
}

function backToList() {
  document.getElementById('quiz-list-section').style.display = 'block';
  document.getElementById('quiz-active-section').style.display = 'none';
  document.getElementById('quiz-result-section').style.display = 'none';
  renderQuizList();
}
