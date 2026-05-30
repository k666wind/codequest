const Game = (() => {
  let state = {
    xp: 0,
    completedLevels: [],
    currentLevel: null,
    currentQ: 0,
    correctCount: 0,
    answered: false,
    streak: 0,
    lastPlayDate: null
  };

  function save() {
    localStorage.setItem('codequest', JSON.stringify(state));
  }

  function load() {
    const saved = localStorage.getItem('codequest');
    if (saved) {
      state = Object.assign(state, JSON.parse(saved));
    }
    checkStreak();
  }

  function checkStreak() {
    const today = new Date().toDateString();
    if (state.lastPlayDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (state.lastPlayDate === yesterday.toDateString()) {
        state.streak = (state.streak || 0) + 1;
      } else if (state.lastPlayDate !== today) {
        state.streak = 1;
      }
      state.lastPlayDate = today;
      save();
    }
  }

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  function updateXPDisplay() {
    document.querySelectorAll('#map-xp, #game-xp').forEach(el => {
      if (el) el.textContent = '⭐ ' + state.xp + ' XP';
    });
  }

  function showWorldMap() {
    showScreen('worldmap');
    updateXPDisplay();
    renderLevelGrid();
    document.getElementById('streak-text').textContent =
      '今日連續：' + (state.streak || 1) + ' 天 🔥';
  }

  function renderLevelGrid() {
    const grid = document.getElementById('level-grid');
    grid.innerHTML = '';
    LEVELS.forEach((level, idx) => {
      const done = state.completedLevels.includes(level.id);
      const locked = idx > 0 && !state.completedLevels.includes(LEVELS[idx - 1].id);
      const btn = document.createElement('button');
      btn.className = 'level-card' + (done ? ' done' : locked ? ' locked' : ' available');
      btn.innerHTML = `
        <div class="level-emoji">${level.emoji}</div>
        <div class="level-name">${level.title}</div>
        <div class="level-sub">${level.subtitle}</div>
        ${done ? '<div class="level-check">✓</div>' : ''}
        ${locked ? '<div class="level-lock">🔒</div>' : ''}
      `;
      if (!locked) {
        btn.onclick = () => startLevel(level.id);
      }
      grid.appendChild(btn);
    });
  }

  function startLevel(levelId) {
    state.currentLevel = levelId;
    state.currentQ = 0;
    state.correctCount = 0;
    state.answered = false;
    showScreen('gamescreen');
    updateXPDisplay();
    renderQuestion();
  }

  function renderQuestion() {
    const level = LEVELS.find(l => l.id === state.currentLevel);
    const q = level.questions[state.currentQ];
    const total = level.questions.length;

    document.getElementById('q-counter').textContent = (state.currentQ + 1) + '/' + total;
    const pct = (state.currentQ / total) * 100;
    document.getElementById('progress-fill').style.width = pct + '%';

    const bubble = document.getElementById('speech-bubble');
    bubble.textContent = q.turtle;
    bubble.style.display = 'block';

    const typeBadge = document.getElementById('q-type-badge');
    typeBadge.textContent = q.type === 'choice' ? '選擇題' : '填空題';
    typeBadge.className = 'q-type-badge ' + (q.type === 'choice' ? 'type-choice' : 'type-fill');

    document.getElementById('q-text').textContent = q.text;

    const codeDisplay = document.getElementById('code-display');
    if (q.code) {
      codeDisplay.style.display = 'block';
      codeDisplay.innerHTML = formatCode(q.code);
    } else {
      codeDisplay.style.display = 'none';
    }

    const feedbackBar = document.getElementById('feedback-bar');
    feedbackBar.style.display = 'none';
    state.answered = false;

    if (q.type === 'blanks') {
      renderBlanksQuestion(q);
    } else {
      renderChoiceQuestion(q);
    }
  }

  function formatCode(code) {
    const keywords = ['for', 'let', 'if', 'else', 'function', 'return', 'const', 'var'];
    let html = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"([^"]*)"/g, '<span class="str">"$1"</span>')
      .replace(/'([^']*)'/g, '<span class="str">\'$1\'</span>');
    keywords.forEach(kw => {
      html = html.replace(new RegExp('\\b' + kw + '\\b', 'g'), '<span class="kw">' + kw + '</span>');
    });
    html = html.replace(/___/g, '<span class="blank">___</span>');
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  function renderChoiceQuestion(q) {
    document.getElementById('fill-input-zone').style.display = 'none';
    const grid = document.getElementById('choices-grid');
    grid.innerHTML = '';
    grid.className = 'choices-grid';
    q.choices.forEach(choice => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice;
      btn.onclick = () => submitChoice(choice, q);
      grid.appendChild(btn);
    });
  }

  function renderBlanksQuestion(q) {
    document.getElementById('choices-grid').innerHTML = '';
    document.getElementById('fill-input-zone').style.display = 'none';

    const grid = document.getElementById('choices-grid');
    grid.className = 'choices-grid';
    q.choices.forEach(choice => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice;
      btn.onclick = () => submitChoice(choice, q);
      grid.appendChild(btn);
    });
  }

  function submitChoice(choice, q) {
    if (state.answered) return;
    state.answered = true;
    const correct = choice === q.answer;
    if (correct) {
      state.correctCount++;
      state.xp += 20;
      save();
    }
    showFeedback(correct, q.explanation);
    highlightChoices(choice, q.answer);
    updateXPDisplay();
  }

  function submitFill() {
    if (state.answered) return;
    const level = LEVELS.find(l => l.id === state.currentLevel);
    const q = level.questions[state.currentQ];
    const input = document.getElementById('fill-input').value.trim();
    submitChoice(input, q);
  }

  function highlightChoices(chosen, correct) {
    document.querySelectorAll('.choice-btn').forEach(btn => {
      if (btn.textContent === correct) {
        btn.classList.add('correct');
      } else if (btn.textContent === chosen && chosen !== correct) {
        btn.classList.add('wrong');
      }
      btn.disabled = true;
    });
  }

  function showFeedback(correct, explanation) {
    const bar = document.getElementById('feedback-bar');
    bar.style.display = 'flex';
    bar.className = 'feedback-bar ' + (correct ? 'feedback-correct' : 'feedback-wrong');
    document.getElementById('feedback-icon').textContent = correct ? '🎉' : '💡';
    document.getElementById('feedback-text').textContent = correct
      ? '正確！' + explanation
      : '唔係喎… ' + explanation;
    animateTurtle(correct);
  }

  function animateTurtle(correct) {
    const turtle = document.getElementById('turtle-char');
    turtle.style.transform = correct ? 'scale(1.3) rotate(10deg)' : 'scale(0.9) rotate(-10deg)';
    setTimeout(() => { turtle.style.transform = ''; }, 500);
  }

  function nextQuestion() {
    const level = LEVELS.find(l => l.id === state.currentLevel);
    state.currentQ++;
    if (state.currentQ >= level.questions.length) {
      showLevelComplete(level);
    } else {
      renderQuestion();
    }
  }

  function showLevelComplete(level) {
    if (!state.completedLevels.includes(level.id)) {
      state.completedLevels.push(level.id);
      state.xp += 50;
      save();
    }
    showScreen('levelcomplete');
    const ratio = state.correctCount / level.questions.length;
    const stars = ratio >= 0.8 ? '⭐⭐⭐' : ratio >= 0.6 ? '⭐⭐' : '⭐';
    document.getElementById('complete-title').textContent = level.title + ' 完成！';
    document.getElementById('stars-display').textContent = stars;
    document.getElementById('xp-earned').textContent =
      '+' + (state.correctCount * 20 + 50) + ' XP 獲得！';
    document.getElementById('concept-summary').innerHTML =
      '<strong>今日學咗：</strong><br>' + level.concept;
  }

  function init() {
    load();
    const splash = document.getElementById('splash');
    if (splash) {
      const xpEl = document.getElementById('splash-xp');
      if (state.xp > 0) {
        xpEl.textContent = '繼續冒險！已有 ' + state.xp + ' XP ⭐';
      }
    }
  }

  return { showWorldMap, startLevel, nextQuestion, submitFill, init };
})();

document.addEventListener('DOMContentLoaded', () => {
  Game.init();
  const turtle = document.getElementById('turtle-char');
  if (turtle) {
    setInterval(() => {
      turtle.style.transform = 'translateY(-4px)';
      setTimeout(() => { turtle.style.transform = ''; }, 400);
    }, 2000);
  }
});
