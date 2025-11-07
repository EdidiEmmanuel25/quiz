    // --- Utilities ---
    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    // --- Question Bank (100 unique) ---
    const questions = [
      { q: "What is the capital of France?", opts: ["London", "Berlin", "Paris", "Rome"], a: "Paris" },
      { q: "Which planet is known as the Red Planet?", opts: ["Mars", "Venus", "Jupiter", "Mercury"], a: "Mars" },
      { q: "Who wrote 'Romeo and Juliet'?", opts: ["William Shakespeare", "Homer", "Leo Tolstoy", "Charles Dickens"], a: "William Shakespeare" },
      { q: "What is the largest mammal?", opts: ["African Elephant", "Blue Whale", "Giraffe", "Great White Shark"], a: "Blue Whale" },
      { q: "How many continents are there?", opts: ["5", "6", "7", "8"], a: "7" },
      { q: "Which element has the chemical symbol O?", opts: ["Oxygen", "Gold", "Osmium", "Iron"], a: "Oxygen" },
      { q: "What is the fastest land animal?", opts: ["Cheetah", "Lion", "Horse", "Tiger"], a: "Cheetah" },
      { q: "Who painted the Mona Lisa?", opts: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Rembrandt"], a: "Leonardo da Vinci" },
      { q: "What is the boiling point of water at sea level?", opts: ["90°C", "100°C", "80°C", "120°C"], a: "100°C" },
      { q: "Which gas do humans need to breathe?", opts: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Helium"], a: "Oxygen" },
      { q: "Which country is famous for pizza and pasta?", opts: ["Spain", "Italy", "Greece", "Mexico"], a: "Italy" },
      { q: "Who was the first President of the USA?", opts: ["George Washington", "Abraham Lincoln", "Thomas Jefferson", "John Adams"], a: "George Washington" },
      { q: "What is the smallest prime number?", opts: ["0", "1", "2", "3"], a: "2" },
      { q: "Which ocean is the largest?", opts: ["Atlantic", "Pacific", "Indian", "Arctic"], a: "Pacific" },
      { q: "Who discovered penicillin?", opts: ["Alexander Fleming", "Marie Curie", "Louis Pasteur", "Isaac Newton"], a: "Alexander Fleming" },
      { q: "What is the hardest natural substance?", opts: ["Gold", "Diamond", "Steel", "Quartz"], a: "Diamond" },
      { q: "What is considered the national sport of Japan?", opts: ["Baseball", "Sumo Wrestling", "Karate", "Judo"], a: "Sumo Wrestling" },
      { q: "As of 2025, which country has the largest population?", opts: ["China", "United States", "India", "Indonesia"], a: "India" },
      { q: "What is H2O commonly known as?", opts: ["Oxygen", "Hydrogen", "Water", "Salt"], a: "Water" },
      { q: "Which organ pumps blood in the human body?", opts: ["Brain", "Heart", "Lungs", "Kidneys"], a: "Heart" },
      { q: "What is the tallest mountain in the world?", opts: ["K2", "Mount Everest", "Kangchenjunga", "Makalu"], a: "Mount Everest" },
      { q: "Who invented the telephone?", opts: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "James Watt"], a: "Alexander Graham Bell" },
      { q: "Which blood type is known as the universal donor?", opts: ["A", "B", "O negative", "AB"], a: "O negative" },
      { q: "Which is the largest desert in the world?", opts: ["Sahara", "Arctic", "Gobi", "Antarctica"], a: "Antarctica" },
      { q: "What is the national flower of Japan?", opts: ["Rose", "Lotus", "Cherry Blossom", "Tulip"], a: "Cherry Blossom" },
      { q: "What is the chemical symbol for gold?", opts: ["Ag", "Au", "Gd", "Go"], a: "Au" },
      { q: "Who developed the theory of relativity?", opts: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Johannes Kepler"], a: "Albert Einstein" },
      { q: "Which country gifted the Statue of Liberty to the USA?", opts: ["England", "Germany", "France", "Spain"], a: "France" },
      { q: "How many players are on a soccer team on the field?", opts: ["9", "10", "11", "12"], a: "11" },
      { q: "Which gas makes balloons float?", opts: ["Oxygen", "Hydrogen", "Helium", "Nitrogen"], a: "Helium" },
      { q: "What is the capital of Japan?", opts: ["Seoul", "Tokyo", "Kyoto", "Beijing"], a: "Tokyo" },
      { q: "Which continent is Egypt located in?", opts: ["Asia", "Africa", "Europe", "South America"], a: "Africa" },
      { q: "What is the largest planet in our solar system?", opts: ["Earth", "Mars", "Saturn", "Jupiter"], a: "Jupiter" },
      { q: "Who painted The Starry Night?", opts: ["Leonardo da Vinci", "Vincent van Gogh", "Pablo Picasso", "Michelangelo"], a: "Vincent van Gogh" },
      { q: "Which metal is liquid at room temperature?", opts: ["Mercury", "Iron", "Aluminum", "Copper"], a: "Mercury" },
      { q: "Which is the longest river in the world (by many measurements)?", opts: ["Amazon", "Nile", "Yangtze", "Mississippi"], a: "Nile" },
      { q: "In which country are the Pyramids of Giza?", opts: ["India", "Egypt", "Mexico", "Peru"], a: "Egypt" },
      { q: "Which planet has prominent rings?", opts: ["Mars", "Venus", "Saturn", "Mercury"], a: "Saturn" },
      { q: "What is the freezing point of water?", opts: ["0°C", "32°C", "-1°C", "100°C"], a: "0°C" },
      { q: "Who was the first person to walk on the Moon?", opts: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins"], a: "Neil Armstrong" },
      { q: "What is the currency of the UK?", opts: ["Euro", "Pound Sterling", "US Dollar", "Yen"], a: "Pound Sterling" },
      { q: "What is the national animal of Australia?", opts: ["Kangaroo", "Koala", "Emu", "Platypus"], a: "Kangaroo" },
      { q: "Which instrument measures temperature?", opts: ["Barometer", "Thermometer", "Hygrometer", "Anemometer"], a: "Thermometer" },
      { q: "Which vitamin is produced when skin is exposed to sunlight?", opts: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], a: "Vitamin D" },
      { q: "What is the capital of Canada?", opts: ["Toronto", "Vancouver", "Ottawa", "Montreal"], a: "Ottawa" },
      { q: "Who wrote the 'Harry Potter' series?", opts: ["J.K. Rowling", "J.R.R. Tolkien", "Lewis Carroll", "Stephen King"], a: "J.K. Rowling" },
      { q: "Which bird is a universal symbol of peace?", opts: ["Eagle", "Dove", "Swan", "Crow"], a: "Dove" },
      { q: "Which is the hottest planet in our solar system?", opts: ["Venus", "Mercury", "Mars", "Jupiter"], a: "Venus" },
      { q: "Who was the first woman to fly solo across the Atlantic?", opts: ["Amelia Earhart", "Valentina Tereshkova", "Sally Ride", "Bessie Coleman"], a: "Amelia Earhart" },
      { q: "Which is the fastest bird in the world?", opts: ["Golden Eagle", "Peregrine Falcon", "Ostrich", "Albatross"], a: "Peregrine Falcon" },
      { q: "What is the capital of Germany?", opts: ["Munich", "Berlin", "Frankfurt", "Hamburg"], a: "Berlin" },
      { q: "What is the process by which plants make food?", opts: ["Respiration", "Photosynthesis", "Fermentation", "Digestion"], a: "Photosynthesis" },
      { q: "What is the largest internal organ in the human body?", opts: ["Heart", "Liver", "Lungs", "Kidneys"], a: "Liver" },
      { q: "Who was the first African American President of the USA?", opts: ["Barack Obama", "Martin Luther King Jr.", "Malcolm X", "Colin Powell"], a: "Barack Obama" },
      { q: "Which continent was historically nicknamed the 'Dark Continent'?", opts: ["Africa", "Asia", "South America", "Australia"], a: "Africa" },
      { q: "What is the main gas in Earth's atmosphere?", opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], a: "Nitrogen" },
      { q: "Who was the Greek god of the sea?", opts: ["Zeus", "Hades", "Poseidon", "Apollo"], a: "Poseidon" },
      { q: "What is the largest bone in the human body?", opts: ["Tibia", "Femur", "Humerus", "Fibula"], a: "Femur" },
      { q: "On which continent is the Sahara Desert located?", opts: ["Asia", "Africa", "Australia", "North America"], a: "Africa" },
      { q: "What is the capital of Russia?", opts: ["Moscow", "St. Petersburg", "Kyiv", "Sochi"], a: "Moscow" },
      { q: "What is the capital of India?", opts: ["Mumbai", "Delhi", "New Delhi", "Kolkata"], a: "New Delhi" },
      { q: "Who painted the ceiling of the Sistine Chapel?", opts: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], a: "Michelangelo" },
      { q: "What is the capital of South Korea?", opts: ["Seoul", "Busan", "Incheon", "Daegu"], a: "Seoul" },
      { q: "Which country is known as the Land of the Rising Sun?", opts: ["China", "Japan", "Thailand", "South Korea"], a: "Japan" },
      { q: "Which language has the most native speakers?", opts: ["English", "Spanish", "Mandarin Chinese", "Hindi"], a: "Mandarin Chinese" },
      { q: "As of 2025, which is the tallest building in the world?", opts: ["Shanghai Tower", "Burj Khalifa", "One World Trade Center", "Petronas Towers"], a: "Burj Khalifa" },
      { q: "What is the capital of Brazil?", opts: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], a: "Brasília" },
      { q: "What is the square root of 64?", opts: ["6", "7", "8", "9"], a: "8" },
      { q: "Which planet is closest to the Sun?", opts: ["Venus", "Earth", "Mercury", "Mars"], a: "Mercury" },
      { q: "Who is widely credited with reaching the Americas in 1492?", opts: ["Ferdinand Magellan", "Christopher Columbus", "Vasco da Gama", "James Cook"], a: "Christopher Columbus" },
      { q: "Which country won the FIFA World Cup in 2018?", opts: ["Germany", "Argentina", "Brazil", "France"], a: "France" },
      { q: "What is the main ingredient in guacamole?", opts: ["Tomato", "Avocado", "Cucumber", "Lettuce"], a: "Avocado" },
      { q: "What is the capital of Spain?", opts: ["Madrid", "Barcelona", "Seville", "Valencia"], a: "Madrid" },
      { q: "What is the chemical symbol for sodium?", opts: ["So", "Na", "S", "Sn"], a: "Na" },
      { q: "Which organs are primarily responsible for filtering blood?", opts: ["Heart", "Liver", "Kidneys", "Lungs"], a: "Kidneys" },
      { q: "Which instrument measures air pressure?", opts: ["Barometer", "Thermometer", "Anemometer", "Seismograph"], a: "Barometer" },
      { q: "Which is the smallest country in the world?", opts: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], a: "Vatican City" },
      { q: "What is the capital of Nigeria?", opts: ["Lagos", "Abuja", "Kano", "Port Harcourt"], a: "Abuja" },
      { q: "Which animal is known as the 'Ship of the Desert'?", opts: ["Camel", "Horse", "Donkey", "Elephant"], a: "Camel" },
      { q: "Which is the largest island in the world?", opts: ["Greenland", "Madagascar", "Borneo", "Australia"], a: "Greenland" },
      { q: "Who was the first woman to win a Nobel Prize?", opts: ["Marie Curie", "Rosalind Franklin", "Mother Teresa", "Ada Lovelace"], a: "Marie Curie" },
      { q: "What is the deepest ocean trench on Earth?", opts: ["Tonga Trench", "Mariana Trench", "Java Trench", "Puerto Rico Trench"], a: "Mariana Trench" },
      { q: "What is the chemical symbol for iron?", opts: ["Ir", "In", "Fe", "I"], a: "Fe" },
      { q: "Which is the largest continent by area?", opts: ["Africa", "Asia", "North America", "Europe"], a: "Asia" },
      { q: "Who wrote 'Pride and Prejudice'?", opts: ["Jane Austen", "Charlotte Brontë", "Emily Brontë", "George Eliot"], a: "Jane Austen" },
      { q: "How many sides does a hexagon have?", opts: ["5", "6", "7", "8"], a: "6" },
      { q: "What is it called when a liquid turns into vapor?", opts: ["Condensation", "Precipitation", "Evaporation", "Sublimation"], a: "Evaporation" },
      { q: "What is the largest organ of the human body?", opts: ["Liver", "Skin", "Lungs", "Brain"], a: "Skin" },
      { q: "Who painted 'The Last Supper'?", opts: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Titian"], a: "Leonardo da Vinci" },
      { q: "What is the currency of China?", opts: ["Yen", "Yuan (Renminbi)", "Won", "Dollar"], a: "Yuan (Renminbi)" },
      { q: "What is the capital of Italy?", opts: ["Rome", "Milan", "Venice", "Florence"], a: "Rome" },
      { q: "The Great Barrier Reef is located off the coast of which country?", opts: ["USA", "Australia", "South Africa", "India"], a: "Australia" },
      { q: "What is the chemical symbol for silver?", opts: ["Si", "Ag", "Au", "Sr"], a: "Ag" },
      { q: "What is the smallest unit of life?", opts: ["Atom", "Molecule", "Cell", "Tissue"], a: "Cell" },
      { q: "H2SO4 is commonly known as what?", opts: ["Hydrochloric acid", "Sulfuric acid", "Nitric acid", "Acetic acid"], a: "Sulfuric acid" },
      { q: "Which city hosted the 2016 Summer Olympics?", opts: ["Tokyo", "London", "Rio de Janeiro", "Beijing"], a: "Rio de Janeiro" },
      { q: "What is the largest rainforest in the world?", opts: ["Congo Rainforest", "Amazon Rainforest", "Southeast Asian Rainforest", "Daintree"], a: "Amazon Rainforest" },
      { q: "Which planet is often called the 'Morning Star' and 'Evening Star'?", opts: ["Mercury", "Venus", "Mars", "Jupiter"], a: "Venus" },
      { q: "Which language is primarily used for styling web pages?", opts: ["HTML", "CSS", "JavaScript", "Python"], a: "CSS" },
      { q: "How many minutes are in two hours?", opts: ["60", "90", "120", "150"], a: "120" }
    ];

    // Simple integrity checks (dev console)
    console.assert(questions.length === 100, `Expected 100 questions, found ${questions.length}`);
    console.assert(new Set(questions.map(q => q.q)).size === 100, 'Duplicate question text detected');

    // --- Game State ---
    let order = shuffle(questions); // shuffled questions each run
    let current = 0;
    let score = 0;         // total score including bonuses
    let correctCount = 0;  // number of correct answers
    let timer = null;
    const perQuestionSeconds = 30;
    let timeLeft = perQuestionSeconds;

    // Elements
    const qEl = document.getElementById('question');
    const optsEl = document.getElementById('options');
    const progressEl = document.getElementById('progress');
    const qCounterEl = document.getElementById('qCounter');
    const scorePill = document.getElementById('scorePill');
    const timerFill = document.getElementById('timerFill');
    const timeLeftEl = document.getElementById('timeLeft');

    const skipBtn = document.getElementById('skipBtn');
    const restartBtn = document.getElementById('restartBtn');
    const submit = document.getElementById('submit');
    const submitResult = document.getElementById('submitResult')

    const summary = document.getElementById('summary');
    const finalText = document.getElementById('finalText');
    const playerName = document.getElementById('playerName');
    const saveScoreBtn = document.getElementById('saveScoreBtn');
    const playAgainBtn = document.getElementById('playAgainBtn');
    const clearBoardBtn = document.getElementById('clearBoardBtn');
    const leaderRows = document.getElementById('leaderRows');

    function startTimer() {
      stopTimer();
      timeLeft = perQuestionSeconds;
      updateTimerUI();
      timer = setInterval(() => {
        timeLeft -= 1;
        updateTimerUI();
        if (timeLeft <= 0) {
          finishQuestion(null, true); // timed out
        }
      }, 1000);
    }

    function stopTimer() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function updateTimerUI() {
      timeLeftEl.textContent = `${Math.max(0, timeLeft)}s`;
      const pct = Math.max(0, Math.min(1, timeLeft / perQuestionSeconds));
      timerFill.style.width = `${pct * 100}%`;
    }

    function renderQuestion() {
      const total = order.length;
      const q = order[current];
      qCounterEl.textContent = `Q ${current + 1}/${total}`;
      qEl.textContent = q.q;

      const shuffledOpts = shuffle(q.opts);
      optsEl.innerHTML = '';
      shuffledOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.addEventListener('click', () => handleAnswer(btn, opt === q.a));
        optsEl.appendChild(btn);
      });

      progressEl.textContent = `Question ${current + 1} of ${total}`;
      startTimer();
    }

    function handleAnswer(btn, isCorrect) {
      // prevent multiple answers
      if ([...optsEl.querySelectorAll('button')].some(b => b.disabled)) return;
      stopTimer();

      const buttons = optsEl.querySelectorAll('button');
      buttons.forEach(b => b.disabled = true);
      buttons.forEach(b => {
        const text = b.textContent;
        if (text === order[current].a) b.classList.add('correct');
        if (b === btn && !isCorrect) b.classList.add('wrong');
      });

      // Scoring: 1 point for correct + time bonus up to 3 points (per 10s remaining)
      let gained = 0;
      if (isCorrect) {
        correctCount += 1;
        gained = 1 + Math.floor(timeLeft / 10); // 0..3 bonus
        score += gained;
      }
      scorePill.textContent = `Score: ${score}`;

      // brief pause, then next
      setTimeout(nextQuestion, 900);
    }

    function finishQuestion(_, timedOut = false) {
      stopTimer();
      const buttons = optsEl.querySelectorAll('button');
      buttons.forEach(b => {
        b.disabled = true;
        if (b.textContent === order[current].a) b.classList.add('correct');
      });
      // No points for timeout/skip
      setTimeout(nextQuestion, 900);
    }

    function nextQuestion() {
      current += 1;
      if (current < order.length) {
        renderQuestion();
      } else {
        endGame();
      }
    }

    function restartGame() {
      stopTimer();
      order = shuffle(questions);
      current = 0;
      score = 0;
      correctCount = 0;
      scorePill.textContent = 'Score: 0';
      summary.classList.add('hidden');
      document.getElementById('quiz').classList.remove('hidden');
      submitResult.textContent = '';
      finalText.textContent = '';
   
      renderQuestion();
    }

    function endGame() {
      document.getElementById('quiz').classList.add('hidden');
      summary.classList.remove('hidden');
      finalText.textContent = `You answered ${correctCount} / ${order.length} correctly. Final score: ${score}`;
      renderLeaderboard();
    }

    // --- Leaderboard (Top 5) ---
    const LS_KEY = 'quizLeaderboard_v1';
    function loadBoard() {
      try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch { return []; }
    }
    function saveBoard(list) {
      localStorage.setItem(LS_KEY, JSON.stringify(list));
    }
    function addScore(name, score) {
      const list = loadBoard();
      list.push({ name: name || 'Player', score, ts: Date.now() });
      list.sort((a,b) => b.score - a.score || a.ts - b.ts);
      const top5 = list.slice(0,5);
      saveBoard(top5);
      return top5;
    }
    function renderLeaderboard() {
      const rows = loadBoard();
      leaderRows.innerHTML = rows.map((r, i) => {
        const date = new Date(r.ts).toLocaleString();
        return `<tr><td>${i+1}</td><td>${r.name}</td><td>${r.score}</td><td>${date}</td></tr>`;
      }).join('');
    }

    // --- Event bindings ---
    skipBtn.addEventListener('click', () => finishQuestion(null, true));
    restartBtn.addEventListener('click', restartGame);
 submit.addEventListener('click', () => {
  // total answered so far = current index + 1 (because it starts from 0)
  const answeredSoFar = current + 1;  

  // Show correctCount over answered
  submitResult.textContent =
    `You answered ${correctCount} / ${answeredSoFar} correctly so far.`;
});
    playAgainBtn.addEventListener('click', restartGame);
    clearBoardBtn.addEventListener('click', () => { saveBoard([]); renderLeaderboard(); });
    saveScoreBtn.addEventListener('click', () => {
      addScore(playerName.value.trim(), score);
      renderLeaderboard();
      playerName.value = '';
    });

    // Start game
    renderQuestion();
