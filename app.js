/* ==========================================================================
   PROVAL Landing Page Logic (app.js)
   Developed by AI Coordinator Demian (FLOW: AX Design Institute)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. Theme Configuration (Dark / Light Mode)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const body = document.body;

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem('proval-theme') || 'dark-theme';
  body.className = savedTheme;

  themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('proval-theme', 'light-theme');
    } else {
      body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('proval-theme', 'dark-theme');
    }
    // Re-initialize particles with theme color if necessary
    initParticles();
  });

  // ==========================================================================
  // 2. Tutorial Modal (3 Steps)
  // ==========================================================================
  const tutorialModal = document.getElementById('tutorial-modal');
  const tutorialSlides = document.querySelectorAll('.tutorial-slide');
  const dots = document.querySelectorAll('.tutorial-dots .dot');
  const skipBtn = document.getElementById('skip-tutorial-btn');
  const nextBtn = document.getElementById('next-tutorial-btn');
  const tutorialBtn = document.getElementById('tutorial-btn');

  let currentStep = 0;

  // Show tutorial if first time visiting
  const hasVisited = localStorage.getItem('proval-visited');
  if (!hasVisited) {
    tutorialModal.classList.remove('hide');
  }

  function showSlide(index) {
    tutorialSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    if (index === tutorialSlides.length - 1) {
      nextBtn.textContent = '시작하기 🚀';
    } else {
      nextBtn.textContent = '다음 단계';
    }
  }

  nextBtn.addEventListener('click', () => {
    if (currentStep < tutorialSlides.length - 1) {
      currentStep++;
      showSlide(currentStep);
    } else {
      closeTutorial();
    }
  });

  skipBtn.addEventListener('click', closeTutorial);

  function closeTutorial() {
    tutorialModal.classList.add('hide');
    localStorage.setItem('proval-visited', 'true');
    currentStep = 0;
    showSlide(currentStep);
  }

  // 상시 사용법 버튼 클릭 시 모달 활성화
  tutorialBtn.addEventListener('click', () => {
    tutorialModal.classList.remove('hide');
    currentStep = 0;
    showSlide(currentStep);
  });

  // ==========================================================================
  // 3. Interactive Valve Simulator (HTML5 Canvas + Rotation Control)
  // ==========================================================================
  const canvas = document.getElementById('pipe-canvas');
  const ctx = canvas.getContext('2d');
  const valveKnob = document.getElementById('valve-knob');
  const valveSlider = document.getElementById('valve-slider');

  // Indicators
  const statGateLevel = document.getElementById('stat-gate-level');
  const statFlowSpeed = document.getElementById('stat-flow-speed');
  const statPressure = document.getElementById('stat-pressure');
  const pressureProgress = document.getElementById('pressure-progress');
  const alertMessage = document.getElementById('alert-message');

  // Simulator State
  let openRatio = 0.2; // 0.0 (Closed) ~ 1.0 (Fully Open)
  let isDragging = false;
  let startAngle = 0;
  let currentRotation = 72; // default 20% (0.2 * 360)

  // Resize canvas responsively
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle Class
  class Particle {
    constructor(x, y, isLeftOfValve) {
      this.x = x;
      this.y = y;
      this.radius = Math.random() * 3 + 2;
      this.color = '';
      this.speedX = 0;
      this.isLeftOfValve = isLeftOfValve;
    }

    reset(width, height) {
      this.x = Math.random() * (width * 0.4); // Start at left pipe area
      this.y = height * 0.45 + Math.random() * (height * 0.1);
      this.radius = Math.random() * 3 + 2;
      this.isLeftOfValve = true;
    }

    update(width, height, ratio) {
      const isDark = body.classList.contains('dark-theme');
      
      // Calculate color dynamically
      if (ratio < 0.15) {
        // High pressure block status: particles turn orange/red
        this.color = isDark ? '#ff4400' : '#ea580c';
      } else {
        // Normal flowing state
        this.color = isDark ? '#00ffcc' : '#10b981';
      }

      const valveX = width * 0.5;

      if (this.isLeftOfValve) {
        // Left side of the valve (incoming pressure)
        // If valve is closed (ratio -> 0), particles stack up and jitter
        if (ratio < 0.05) {
          this.speedX = Math.random() * 0.3; // Barely move
          this.x += this.speedX + (Math.random() - 0.5) * 2; // high pressure jitter
          if (this.x >= valveX - 15) {
            this.x = valveX - 15;
          }
        } else {
          // Normal speed toward the valve
          this.speedX = (3 + ratio * 8) * (1 - Math.exp(-this.x / 100)); 
          this.x += this.speedX;
          
          if (this.x >= valveX) {
            // Decision point: does particle pass through?
            if (Math.random() < ratio) {
              this.isLeftOfValve = false;
              this.x = valveX + 5;
            } else {
              // Blocked and bounced back/upward jitter
              this.x = valveX - Math.random() * 15;
              this.y = height * 0.45 + Math.random() * (height * 0.1);
            }
          }
        }
      } else {
        // Right side of the valve (outgoing flow)
        this.speedX = 4 + ratio * 10;
        this.x += this.speedX;

        // Reset if it goes off the right boundary
        if (this.x > width) {
          this.reset(width, height);
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = body.classList.contains('dark-theme') ? 8 : 0;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0; // reset shadow
    }
  }

  // Initialize Particles
  const particles = [];
  const particleCount = 70;

  function initParticles() {
    const width = canvas.width / window.devicePixelRatio;
    const height = canvas.height / window.devicePixelRatio;
    particles.length = 0;
    for (let i = 0; i < particleCount; i++) {
      const isLeft = Math.random() < 0.6;
      const x = isLeft ? Math.random() * (width * 0.48) : (width * 0.52) + Math.random() * (width * 0.45);
      const y = height * 0.45 + Math.random() * (height * 0.1);
      particles.push(new Particle(x, y, isLeft));
    }
  }
  initParticles();

  // Animation Loop
  function animate() {
    const width = canvas.width / window.devicePixelRatio;
    const height = canvas.height / window.devicePixelRatio;
    ctx.clearRect(0, 0, width, height);

    const isDark = body.classList.contains('dark-theme');

    // 1. Draw Pipe Layout
    ctx.lineWidth = 40;
    ctx.strokeStyle = isDark ? '#1e293b' : '#cbd5e1';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Left Horizontal Pipe
    ctx.beginPath();
    ctx.moveTo(0, height * 0.5);
    ctx.lineTo(width * 0.5 - 20, height * 0.5);
    ctx.stroke();

    // Right Horizontal Pipe
    ctx.beginPath();
    ctx.moveTo(width * 0.5 + 20, height * 0.5);
    ctx.lineTo(width, height * 0.5);
    ctx.stroke();

    // Valve Outer Body
    ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.5, 35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#475569' : '#64748b';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Valve Gate inside (flashes red when blocked)
    if (openRatio < 0.05) {
      ctx.fillStyle = isDark ? '#7f1d1d' : '#fee2e2';
    } else {
      ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
    }
    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.5, 25, 0, Math.PI * 2);
    ctx.fill();

    // 2. Update and Draw Particles
    particles.forEach(p => {
      p.update(width, height, openRatio);
      p.draw();
    });

    requestAnimationFrame(animate);
  }
  animate();

  // Update Indicator Dashboard
  function updateIndicators() {
    // 1. Gate level display
    const gatePercentage = Math.round(openRatio * 100);
    statGateLevel.textContent = `${gatePercentage}%`;
    if (gatePercentage < 15) {
      statGateLevel.className = 'stat-value text-green'; // blocked color
    } else {
      statGateLevel.className = 'stat-value text-green';
    }

    // 2. Flow speed display
    const flowSpeed = (openRatio * 12).toFixed(1);
    statFlowSpeed.textContent = `${flowSpeed} m/s`;

    // 3. Pressure display (Inverse of open ratio)
    // Closed -> Pressure high. Opened -> Pressure normal.
    const pressure = Math.round((1 - openRatio) * 90 + 10);
    statPressure.textContent = `${pressure} PSI`;

    // Update Progress Bar color and width
    pressureProgress.style.width = `${pressure}%`;
    if (pressure > 85) {
      pressureProgress.classList.add('overload');
      alertMessage.classList.remove('hide');
    } else {
      pressureProgress.classList.remove('overload');
      alertMessage.classList.add('hide');
    }
  }

  // Handle Rotation Logic for Valve Knob
  function getAngle(clientX, clientY) {
    const knobRect = valveKnob.getBoundingClientRect();
    const knobCenterX = knobRect.left + knobRect.width / 2;
    const knobCenterY = knobRect.top + knobRect.height / 2;
    const x = clientX - knobCenterX;
    const y = clientY - knobCenterY;
    return Math.atan2(y, x) * (180 / Math.PI);
  }

  function handleStart(e) {
    isDragging = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    startAngle = getAngle(clientX, clientY) - currentRotation;
    e.preventDefault();
  }

  function handleMove(e) {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    let angle = getAngle(clientX, clientY) - startAngle;

    // Constrain angle between 0 and 360
    if (angle < 0) angle += 360;
    angle = angle % 360;

    currentRotation = angle;
    valveKnob.style.transform = `rotate(${currentRotation}deg)`;

    // Convert angle to ratio (0.0 ~ 1.0)
    openRatio = currentRotation / 360;
    valveSlider.value = Math.round(openRatio * 100);

    updateIndicators();
  }

  function handleEnd() {
    isDragging = false;
  }

  // Event Listeners for Knob (Mouse & Touch)
  valveKnob.addEventListener('mousedown', handleStart);
  window.addEventListener('mousemove', handleMove);
  window.addEventListener('mouseup', handleEnd);

  valveKnob.addEventListener('touchstart', handleStart, { passive: false });
  window.addEventListener('touchmove', handleMove, { passive: false });
  window.addEventListener('touchend', handleEnd);

  // Sync Slider to Knob
  valveSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    openRatio = val / 100;
    currentRotation = openRatio * 360;
    valveKnob.style.transform = `rotate(${currentRotation}deg)`;
    updateIndicators();
  });

  // Init default state indicator
  updateIndicators();
  valveKnob.style.transform = `rotate(${currentRotation}deg)`;

  // ==========================================================================
  // 4. MBTI Valve Personality Quiz
  // ==========================================================================
  const startQuizBtn = document.getElementById('start-quiz-btn');
  const restartQuizBtn = document.getElementById('restart-quiz-btn');
  const quizIntro = document.getElementById('quiz-intro');
  const quizPlay = document.getElementById('quiz-play');
  const quizResult = document.getElementById('quiz-result');
  const quizProgressBar = document.getElementById('quiz-progress-bar');
  const quizQuestion = document.getElementById('quiz-question');
  const optionBtns = document.querySelectorAll('.option-btn');

  // Result Elements
  const resultEmoji = document.getElementById('result-emoji');
  const resultTitle = document.getElementById('result-title');
  const resultDesc = document.getElementById('result-desc');

  // Quiz Data
  const questions = [
    {
      q: "중요한 프로젝트 마감이 코앞인 상황! 당신의 업무 대처 스타일은?",
      options: [
        { text: "A. 스케줄러와 계획에 따라 한 치의 오차도 없이 꼼꼼하게 통제한다.", val: "A" },
        { text: "B. 돌발 상황이 오면 임기응변으로 빠르고 날렵하게 해결한다.", val: "B" }
      ]
    },
    {
      q: "동료들 간의 의견 대립이 팽팽하게 찌릿찌릿 맞설 때, 당신의 행동은?",
      options: [
        { text: "A. 중간에서 원활하게 흐름을 분배하고 조율하여 중재안을 찾는다.", val: "A" },
        { text: "B. 문제의 원인이 되는 슬러지(갈등요소)를 단번에 뚫어내고 돌파한다.", val: "B" }
      ]
    },
    {
      q: "가장 보람을 느끼는 순간은 언제인가요?",
      options: [
        { text: "A. 빈틈없는 완벽한 결과로 단 한 방울의 예외 없이 안정적일 때", val: "A" },
        { text: "B. 대용량 업무나 어려운 난제를 거침없이 뚫어내어 성과를 낼 때", val: "B" }
      ]
    }
  ];

  let currentQuestionIndex = 0;
  const userAnswers = [];

  // Result Database
  const resultData = {
    "AAA": {
      emoji: "🎛️",
      title: "철통방어 정밀제어형 '글로브 밸브' (Globe Valve)",
      desc: "당신은 매사에 신중하며 스케줄과 규칙을 완벽하게 따르는 계획주의자입니다! 단 한 방울의 오차도 허용하지 않는 철두철미함으로 조직 내 시스템의 안전과 규격을 수호하는 듬직한 사람입니다."
    },
    "AAB": {
      emoji: "🔀",
      title: "교통정리 평화중재형 '3-Way 밸브' (3-Way Globe)",
      desc: "당신은 사람들의 서로 다른 의견을 하나로 멋지게 결합하거나, 적재적소에 올바르게 분산하는 소통과 중재의 달인입니다! 복잡한 인간관계의 트래픽을 원활하게 교통정리 해주는 소중한 리더입니다."
    },
    "ABA": {
      emoji: "🌕",
      title: "거침없는 직진돌파형 '에센트릭 볼 밸브' (Eccentric Segment Ball)",
      desc: "당신은 장애물이 나타나거나 어려운 문제(슬러리)가 얽혀도 끈기와 돌파력으로 끝내 뚫어내는 해결사입니다! 겉으로는 무던해 보여도 뚝심 있게 결과를 만들어내는 내공이 깊은 사람입니다."
    },
    "ABB": {
      emoji: "🦋",
      title: "신속정확 스마트형 '버터플라이 밸브' (High-Performance Butterfly)",
      desc: "당신은 가볍고 경쾌하며 순발력이 뛰어난 트렌드세터입니다! 복잡한 절차에 얽매이지 않고 대용량의 태스크를 빠르게 처리하며, 효율성과 기민함으로 조직의 스피드를 끌어올리는 주역입니다."
    },
    "BAA": {
      emoji: "🎛️",
      title: "철통방어 정밀제어형 '글로브 밸브' (Globe Valve)",
      desc: "당신은 매사에 신중하며 스케줄과 규칙을 완벽하게 따르는 계획주의자입니다! 단 한 방울의 오차도 허용하지 않는 철두철미함으로 조직 내 시스템의 안전과 규격을 수호하는 듬직한 사람입니다."
    },
    "BAB": {
      emoji: "🔀",
      title: "교통정리 평화중재형 '3-Way 밸브' (3-Way Globe)",
      desc: "당신은 사람들의 서로 다른 의견을 하나로 멋지게 결합하거나, 적재적소에 올바르게 분산하는 소통과 중재의 달인입니다! 복잡한 인간관계의 트래픽을 원활하게 교통정리 해주는 소중한 리더입니다."
    },
    "BBA": {
      emoji: "🌕",
      title: "거침없는 직진돌파형 '에센트릭 볼 밸브' (Eccentric Segment Ball)",
      desc: "당신은 장애물이 나타나거나 어려운 문제(슬러리)가 얽혀도 끈기와 돌파력으로 끝내 뚫어내는 해결사입니다! 겉으로는 무던해 보여도 뚝심 있게 결과를 만들어내는 내공이 깊은 사람입니다."
    },
    "BBB": {
      emoji: "🦋",
      title: "신속정확 스마트형 '버터플라이 밸브' (High-Performance Butterfly)",
      desc: "당신은 가볍고 경쾌하며 순발력이 뛰어난 트렌드세터입니다! 복잡한 절차에 얽매이지 않고 대용량의 태스크를 빠르게 처리하며, 효율성과 기민함으로 조직의 스피드를 끌어올리는 주역입니다."
    }
  };

  startQuizBtn.addEventListener('click', startQuiz);
  restartQuizBtn.addEventListener('click', startQuiz);

  function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers.length = 0;
    quizIntro.classList.add('hide');
    quizResult.classList.add('hide');
    quizPlay.classList.remove('hide');
    loadQuestion();
  }

  function loadQuestion() {
    const currentQ = questions[currentQuestionIndex];
    quizQuestion.textContent = currentQ.q;
    
    // Set Option text & handler
    optionBtns.forEach((btn, idx) => {
      btn.textContent = currentQ.options[idx].text;
      btn.dataset.val = currentQ.options[idx].val;
    });

    // Update progress bar
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    quizProgressBar.style.width = `${progressPercent}%`;
  }

  optionBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const choice = e.target.dataset.val;
      userAnswers.push(choice);

      if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
      } else {
        showQuizResult();
      }
    });
  });

  function showQuizResult() {
    quizPlay.classList.add('hide');
    quizResult.classList.remove('hide');

    const resultKey = userAnswers.join('');
    const result = resultData[resultKey] || resultData["AAA"];

    resultEmoji.textContent = result.emoji;
    resultTitle.textContent = result.title;
    resultDesc.textContent = result.desc;
  }

});
