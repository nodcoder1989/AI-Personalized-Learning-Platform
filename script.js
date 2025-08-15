// Foydalanuvchi ma'lumotlari
let userData = {
    name: 'O\'quvchi',
    level: 1,
    totalPoints: 0,
    gamesPlayed: 0,
    achievements: [],
    stabilityProgress: 0,
    cognitiveProgress: 0,
    gameStats: {
        breathing: { played: 0, bestScore: 0 },
        meditation: { played: 0, bestScore: 0 },
        emotion: { played: 0, bestScore: 0 },
        memory: { played: 0, bestScore: 0 },
        attention: { played: 0, bestScore: 0 },
        logic: { played: 0, bestScore: 0 }
    }
};

// Yutuqlar ro'yxati
const achievements = [
    { id: 'first_game', name: 'Birinchi O\'yin', description: 'Birinchi o\'yinni o\'ynang', icon: 'fas fa-play', points: 10 },
    { id: 'breathing_master', name: 'Nafas Olish Ustasi', description: '10 marta nafas olish mashqini bajaring', icon: 'fas fa-wind', points: 50 },
    { id: 'memory_champion', name: 'Xotira Chempioni', description: 'Xotira o\'yinida 80% natijaga erishing', icon: 'fas fa-brain', points: 100 },
    { id: 'emotion_expert', name: 'Hissiyot Mutaxassisi', description: 'Barcha hissiyotlarni to\'g\'ri tanib oling', icon: 'fas fa-heart', points: 75 },
    { id: 'daily_player', name: 'Kundalik O\'yinchi', description: '7 kun ketma-ket o\'ynang', icon: 'fas fa-calendar', points: 200 },
    { id: 'point_collector', name: 'Ball Yig\'uvchi', description: '500 ball to\'plang', icon: 'fas fa-trophy', points: 300 }
];

// DOM elementlari
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const gameModal = document.getElementById('game-modal');
const gameContainer = document.getElementById('game-container');
const closeModal = document.querySelector('.close');
const playButtons = document.querySelectorAll('.play-btn');

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    updateStats();
    initializeAchievements();
    setupEventListeners();
});

// Event listener'larni sozlash
function setupEventListeners() {
    // Navigatsiya
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            showSection(section);
        });
    });

    // O'yin tugmalari
    playButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const gameType = e.target.closest('.game-card').dataset.game;
            startGame(gameType);
        });
    });

    // Modal yopish
    closeModal.addEventListener('click', closeGameModal);
    window.addEventListener('click', (e) => {
        if (e.target === gameModal) {
            closeGameModal();
        }
    });
}

// Bo'limni ko'rsatish
function showSection(sectionName) {
    sections.forEach(section => section.classList.remove('active'));
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(sectionName).classList.add('active');
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
}

// Statistikani yangilash
function updateStats() {
    document.getElementById('total-points').textContent = userData.totalPoints;
    document.getElementById('games-played').textContent = userData.gamesPlayed;
    document.getElementById('achievements-count').textContent = userData.achievements.length;
    document.getElementById('user-level').textContent = userData.level;
    document.getElementById('stability-progress').style.width = userData.stabilityProgress + '%';
    document.getElementById('stability-percent').textContent = userData.stabilityProgress + '%';
    document.getElementById('cognitive-progress').style.width = userData.cognitiveProgress + '%';
    document.getElementById('cognitive-percent').textContent = userData.cognitiveProgress + '%';
}

// O'yinni boshlash
function startGame(gameType) {
    gameModal.style.display = 'block';
    
    switch(gameType) {
        case 'breathing':
            startBreathingGame();
            break;
        case 'meditation':
            startMeditationGame();
            break;
        case 'emotion':
            startEmotionGame();
            break;
        case 'memory':
            startMemoryGame();
            break;
        case 'attention':
            startAttentionGame();
            break;
        case 'logic':
            startLogicGame();
            break;
    }
}

// Modal yopish
function closeGameModal() {
    gameModal.style.display = 'none';
    gameContainer.innerHTML = '';
}

// Nafas olish o'yini
function startBreathingGame() {
    gameContainer.innerHTML = `
        <div class="game-content">
            <h2>Nafas Olish Mashqi</h2>
            <p>Aylanani kuzatib, nafasingizni boshqaring</p>
            <div class="breathing-circle" id="breathing-circle">Boshlash</div>
            <div class="breathing-instructions">
                <p id="breathing-text">Boshlash tugmasini bosing</p>
                <button id="start-breathing" class="play-btn" style="max-width: 200px; margin: 1rem auto;">Boshlash</button>
            </div>
        </div>
    `;

    const circle = document.getElementById('breathing-circle');
    const text = document.getElementById('breathing-text');
    const startBtn = document.getElementById('start-breathing');
    let isActive = false;
    let cycleCount = 0;

    startBtn.addEventListener('click', () => {
        if (!isActive) {
            isActive = true;
            startBtn.textContent = 'To\'xtatish';
            breathingCycle();
        } else {
            isActive = false;
            startBtn.textContent = 'Boshlash';
            circle.className = 'breathing-circle';
            text.textContent = 'To\'xtatildi';
        }
    });

    function breathingCycle() {
        if (!isActive) return;
        
        // Nafas olish (4 soniya)
        circle.className = 'breathing-circle inhale';
        text.textContent = 'Nafas oling... (4 soniya)';
        
        setTimeout(() => {
            if (!isActive) return;
            // Ushlab turish (4 soniya)
            text.textContent = 'Ushlab turing... (4 soniya)';
            
            setTimeout(() => {
                if (!isActive) return;
                // Nafas chiqarish (4 soniya)
                circle.className = 'breathing-circle exhale';
                text.textContent = 'Nafas chiqaring... (4 soniya)';
                
                setTimeout(() => {
                    if (!isActive) return;
                    cycleCount++;
                    
                    if (cycleCount >= 5) {
                        completeBreathingGame();
                    } else {
                        breathingCycle();
                    }
                }, 4000);
            }, 4000);
        }, 4000);
    }

    function completeBreathingGame() {
        isActive = false;
        circle.className = 'breathing-circle';
        text.innerHTML = '<strong>Ajoyib! Mashq tugadi.</strong><br>Siz 5 ta to\'liq nafas olish siklini bajardingiz.';
        startBtn.style.display = 'none';
        
        // Ball qo'shish
        addPoints(20);
        updateGameStats('breathing', 20);
        checkAchievements('breathing_master');
        
        setTimeout(() => {
            closeGameModal();
        }, 3000);
    }
}

// Meditatsiya o'yini
function startMeditationGame() {
    gameContainer.innerHTML = `
        <div class="game-content">
            <h2>Meditatsiya Mashqi</h2>
            <p>5 daqiqa davomida tinch o'tiring va nafasingizga e'tibor bering</p>
            <div class="meditation-timer">
                <div class="timer-circle">
                    <span id="timer-text">5:00</span>
                </div>
                <button id="start-meditation" class="play-btn" style="max-width: 200px; margin: 1rem auto;">Boshlash</button>
            </div>
            <div class="meditation-tips">
                <h4>Maslahatlar:</h4>
                <ul>
                    <li>Qulay holatda o'tiring</li>
                    <li>Ko'zlaringizni yuming</li>
                    <li>Nafasingizga e'tibor bering</li>
                    <li>Fikrlaringiz chalg'itsa, nafasga qaytaring</li>
                </ul>
            </div>
        </div>
    `;

    let timeLeft = 300; // 5 daqiqa
    let timerInterval;
    let isRunning = false;

    const timerText = document.getElementById('timer-text');
    const startBtn = document.getElementById('start-meditation');

    startBtn.addEventListener('click', () => {
        if (!isRunning) {
            isRunning = true;
            startBtn.textContent = 'To\'xtatish';
            startTimer();
        } else {
            isRunning = false;
            clearInterval(timerInterval);
            startBtn.textContent = 'Davom etish';
        }
    });

    function startTimer() {
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            
            if (timeLeft <= 0) {
                completeMeditationGame();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerText.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    function completeMeditationGame() {
        clearInterval(timerInterval);
        isRunning = false;
        timerText.textContent = 'Tugadi!';
        startBtn.style.display = 'none';
        
        gameContainer.innerHTML += `
            <div style="margin-top: 2rem; padding: 1rem; background: #f0fff4; border-radius: 8px;">
                <h3>Tabriklaymiz!</h3>
                <p>Siz 5 daqiqalik meditatsiyani muvaffaqiyatli tugatdingiz!</p>
            </div>
        `;
        
        addPoints(30);
        updateGameStats('meditation', 30);
        
        setTimeout(() => {
            closeGameModal();
        }, 3000);
    }
}

// Hissiyotlarni boshqarish o'yini
function startEmotionGame() {
    const emotions = [
        { name: 'Baxt', emoji: '😊', color: '#ffd700' },
        { name: 'G\'azab', emoji: '😠', color: '#ff6b6b' },
        { name: 'Qo\'rquv', emoji: '😨', color: '#845ec2' },
        { name: 'G\'amginlik', emoji: '😢', color: '#4dabf7' },
        { name: 'Hayrat', emoji: '😲', color: '#69db7c' },
        { name: 'Jirkanish', emoji: '🤢', color: '#51cf66' }
    ];

    let currentEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    let score = 0;
    let attempts = 0;

    gameContainer.innerHTML = `
        <div class="game-content">
            <h2>Hissiyotlarni Tanib Oling</h2>
            <p>Quyidagi hissiyotni toping: <strong>${currentEmotion.name}</strong></p>
            <div class="emotion-faces" id="emotion-faces">
                ${emotions.map(emotion => `
                    <div class="emotion-face" data-emotion="${emotion.name}" style="border-color: ${emotion.color}">
                        ${emotion.emoji}
                    </div>
                `).join('')}
            </div>
            <div class="game-stats">
                <p>Ball: <span id="emotion-score">0</span></p>
                <p>Urinishlar: <span id="emotion-attempts">0</span></p>
            </div>
        </div>
    `;

    const faces = document.querySelectorAll('.emotion-face');
    const scoreEl = document.getElementById('emotion-score');
    const attemptsEl = document.getElementById('emotion-attempts');

    faces.forEach(face => {
        face.addEventListener('click', () => {
            const selected = face.dataset.emotion;
            attempts++;
            attemptsEl.textContent = attempts;

            if (selected === currentEmotion.name) {
                score += 10;
                scoreEl.textContent = score;
                face.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
                face.style.color = 'white';
                
                setTimeout(() => {
                    if (attempts < 5) {
                        nextEmotion();
                    } else {
                        completeEmotionGame();
                    }
                }, 1000);
            } else {
                face.classList.add('shake');
                setTimeout(() => face.classList.remove('shake'), 500);
            }
        });
    });

    function nextEmotion() {
        currentEmotion = emotions[Math.floor(Math.random() * emotions.length)];
        document.querySelector('.game-content p').innerHTML = `Quyidagi hissiyotni toping: <strong>${currentEmotion.name}</strong>`;
        
        faces.forEach(face => {
            face.style.background = '';
            face.style.color = '';
        });
    }

    function completeEmotionGame() {
        gameContainer.innerHTML = `
            <div class="game-content">
                <h2>O'yin Tugadi!</h2>
                <div style="background: #f0fff4; padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                    <h3>Natijangiz: ${score}/50</h3>
                    <p>Siz ${attempts} urinishda ${score} ball to'pladingiz!</p>
                    ${score >= 40 ? '<p><strong>Ajoyib natija!</strong></p>' : 
                      score >= 25 ? '<p><strong>Yaxshi natija!</strong></p>' : 
                      '<p><strong>Mashq qiling va yaxshilang!</strong></p>'}
                </div>
            </div>
        `;

        addPoints(score);
        updateGameStats('emotion', score);
        if (score >= 40) checkAchievements('emotion_expert');
        
        setTimeout(() => {
            closeGameModal();
        }, 3000);
    }
}

// Xotira o'yini
function startMemoryGame() {
    const symbols = ['🌟', '🎈', '🎯', '🎨', '🎪', '🎭', '🎸', '🎹'];
    let cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;

    gameContainer.innerHTML = `
        <div class="game-content">
            <h2>Xotira O'yini</h2>
            <p>Bir xil kartalarni toping</p>
            <div class="memory-grid" id="memory-grid">
                ${cards.map((symbol, index) => `
                    <div class="memory-card" data-symbol="${symbol}" data-index="${index}">
                        ?
                    </div>
                `).join('')}
            </div>
            <div class="game-stats">
                <p>Harakatlar: <span id="memory-moves">0</span></p>
                <p>Juftliklar: <span id="memory-pairs">0/8</span></p>
            </div>
        </div>
    `;

    const memoryCards = document.querySelectorAll('.memory-card');
    const movesEl = document.getElementById('memory-moves');
    const pairsEl = document.getElementById('memory-pairs');

    memoryCards.forEach(card => {
        card.addEventListener('click', () => {
            if (card.classList.contains('flipped') || flippedCards.length === 2) return;

            card.classList.add('flipped');
            card.textContent = card.dataset.symbol;
            flippedCards.push(card);

            if (flippedCards.length === 2) {
                moves++;
                movesEl.textContent = moves;
                
                if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
                    matchedPairs++;
                    pairsEl.textContent = `${matchedPairs}/8`;
                    flippedCards = [];
                    
                    if (matchedPairs === 8) {
                        completeMemoryGame();
                    }
                } else {
                    setTimeout(() => {
                        flippedCards.forEach(card => {
                            card.classList.remove('flipped');
                            card.textContent = '?';
                        });
                        flippedCards = [];
                    }, 1000);
                }
            }
        });
    });

    function completeMemoryGame() {
        const score = Math.max(100 - moves * 5, 20);
        const percentage = Math.round((score / 100) * 100);
        
        gameContainer.innerHTML = `
            <div class="game-content">
                <h2>Tabriklaymiz!</h2>
                <div style="background: #f0fff4; padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                    <h3>O'yin tugadi!</h3>
                    <p>Harakatlar: ${moves}</p>
                    <p>Ball: ${score}</p>
                    <p>Natija: ${percentage}%</p>
                    ${percentage >= 80 ? '<p><strong>Ajoyib xotira!</strong></p>' : 
                      percentage >= 60 ? '<p><strong>Yaxshi natija!</strong></p>' : 
                      '<p><strong>Mashq qiling!</strong></p>'}
                </div>
            </div>
        `;

        addPoints(score);
        updateGameStats('memory', score);
        if (percentage >= 80) checkAchievements('memory_champion');
        
        setTimeout(() => {
            closeGameModal();
        }, 3000);
    }
}

// Diqqat mashqi o'yini
function startAttentionGame() {
    let score = 0;
    let timeLeft = 30;
    let gameInterval;
    let targetColor = '#667eea';

    gameContainer.innerHTML = `
        <div class="game-content">
            <h2>Diqqat Mashqi</h2>
            <p>Faqat ko'k rangdagi doiralarga bosing!</p>
            <div class="attention-game">
                <div class="game-info">
                    <span>Vaqt: <span id="attention-time">30</span>s</span>
                    <span>Ball: <span id="attention-score">0</span></span>
                </div>
                <div class="attention-area" id="attention-area">
                    <button id="start-attention" class="play-btn">Boshlash</button>
                </div>
            </div>
        </div>
    `;

    const timeEl = document.getElementById('attention-time');
    const scoreEl = document.getElementById('attention-score');
    const areaEl = document.getElementById('attention-area');
    const startBtn = document.getElementById('start-attention');

    startBtn.addEventListener('click', startAttentionTest);

    function startAttentionTest() {
        startBtn.style.display = 'none';
        
        gameInterval = setInterval(() => {
            timeLeft--;
            timeEl.textContent = timeLeft;
            
            if (timeLeft <= 0) {
                completeAttentionGame();
            } else {
                createCircle();
            }
        }, 1000);
    }

    function createCircle() {
        const colors = ['#667eea', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const isTarget = randomColor === targetColor;

        const circle = document.createElement('div');
        circle.style.cssText = `
            position: absolute;
            width: 50px;
            height: 50px;
            background: ${randomColor};
            border-radius: 50%;
            cursor: pointer;
            top: ${Math.random() * 70}%;
            left: ${Math.random() * 70}%;
            animation: fadeOut 2s ease-out forwards;
        `;

        circle.addEventListener('click', () => {
            if (isTarget) {
                score += 10;
                scoreEl.textContent = score;
                circle.style.transform = 'scale(1.2)';
                circle.style.background = '#48bb78';
            } else {
                score = Math.max(0, score - 5);
                scoreEl.textContent = score;
                circle.classList.add('shake');
            }
            
            setTimeout(() => circle.remove(), 200);
        });

        areaEl.appendChild(circle);
        
        setTimeout(() => {
            if (circle.parentNode) circle.remove();
        }, 2000);
    }

    function completeAttentionGame() {
        clearInterval(gameInterval);
        
        gameContainer.innerHTML = `
            <div class="game-content">
                <h2>O'yin Tugadi!</h2>
                <div style="background: #f0fff4; padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                    <h3>Natijangiz: ${score} ball</h3>
                    <p>30 soniya davomida siz ${score} ball to'pladingiz!</p>
                    ${score >= 100 ? '<p><strong>Ajoyib diqqat!</strong></p>' : 
                      score >= 50 ? '<p><strong>Yaxshi natija!</strong></p>' : 
                      '<p><strong>Mashq qiling!</strong></p>'}
                </div>
            </div>
        `;

        addPoints(score);
        updateGameStats('attention', score);
        
        setTimeout(() => {
            closeGameModal();
        }, 3000);
    }
}

// Mantiqiy fikrlash o'yini
function startLogicGame() {
    const questions = [
        {
            question: "Agar A > B va B > C bo'lsa, A va C orasidagi munosabat qanday?",
            options: ["A < C", "A > C", "A = C", "Aniqlab bo'lmaydi"],
            correct: 1
        },
        {
            question: "Ketma-ketlikni davom ettiring: 2, 4, 8, 16, ?",
            options: ["24", "32", "20", "18"],
            correct: 1
        },
        {
            question: "Agar barcha itlar hayvon bo'lsa va Rex it bo'lsa, Rex nima?",
            options: ["Mushuk", "Hayvon", "Qush", "O'simlik"],
            correct: 1
        },
        {
            question: "9 ta tuxum bor, 3 tasini sindirdim, 2 tasini pishirdim. Qancha tuxum qoldi?",
            options: ["4", "6", "7", "9"],
            correct: 3
        },
        {
            question: "Agar bugun dushanba bo'lsa, 100 kun keyin qaysi kun bo'ladi?",
            options: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba"],
            correct: 2
        }
    ];

    let currentQuestion = 0;
    let score = 0;

    showQuestion();

    function showQuestion() {
        const q = questions[currentQuestion];
        
        gameContainer.innerHTML = `
            <div class="game-content">
                <h2>Mantiqiy Fikrlash</h2>
                <div class="logic-question">
                    <h3>Savol ${currentQuestion + 1}/5</h3>
                    <p class="question-text">${q.question}</p>
                    <div class="options">
                        ${q.options.map((option, index) => `
                            <button class="option-btn" data-index="${index}">
                                ${option}
                            </button>
                        `).join('')}
                    </div>
                    <div class="question-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${((currentQuestion + 1) / 5) * 100}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const optionBtns = document.querySelectorAll('.option-btn');
        optionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const selectedIndex = parseInt(btn.dataset.index);
                checkAnswer(selectedIndex, btn);
            });
        });
    }

    function checkAnswer(selectedIndex, selectedBtn) {
        const q = questions[currentQuestion];
        const isCorrect = selectedIndex === q.correct;
        
        if (isCorrect) {
            score += 20;
            selectedBtn.style.background = '#48bb78';
            selectedBtn.style.color = 'white';
        } else {
            selectedBtn.style.background = '#f56565';
            selectedBtn.style.color = 'white';
            // To'g'ri javobni ko'rsatish
            document.querySelectorAll('.option-btn')[q.correct].style.background = '#48bb78';
            document.querySelectorAll('.option-btn')[q.correct].style.color = 'white';
        }

        // Barcha tugmalarni o'chirish
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.disabled = true;
        });

        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                completeLogicGame();
            }
        }, 2000);
    }

    function completeLogicGame() {
        const percentage = (score / 100) * 100;
        
        gameContainer.innerHTML = `
            <div class="game-content">
                <h2>Test Tugadi!</h2>
                <div style="background: #f0fff4; padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                    <h3>Natijangiz: ${score}/100</h3>
                    <p>To'g'ri javoblar: ${score/20}/5</p>
                    <p>Foiz: ${percentage}%</p>
                    ${percentage >= 80 ? '<p><strong>Ajoyib mantiqiy fikrlash!</strong></p>' : 
                      percentage >= 60 ? '<p><strong>Yaxshi natija!</strong></p>' : 
                      '<p><strong>Mashq qiling!</strong></p>'}
                </div>
            </div>
        `;

        addPoints(score);
        updateGameStats('logic', score);
        
        setTimeout(() => {
            closeGameModal();
        }, 3000);
    }
}

// Ball qo'shish
function addPoints(points) {
    userData.totalPoints += points;
    userData.level = Math.floor(userData.totalPoints / 100) + 1;
    updateStats();
    saveUserData();
    checkAchievements('point_collector');
}

// O'yin statistikasini yangilash
function updateGameStats(gameType, score) {
    userData.gamesPlayed++;
    userData.gameStats[gameType].played++;
    
    if (score > userData.gameStats[gameType].bestScore) {
        userData.gameStats[gameType].bestScore = score;
    }

    // Progress yangilash
    const stabilityGames = ['breathing', 'meditation', 'emotion'];
    const cognitiveGames = ['memory', 'attention', 'logic'];

    if (stabilityGames.includes(gameType)) {
        userData.stabilityProgress = Math.min(100, userData.stabilityProgress + 5);
    }
    
    if (cognitiveGames.includes(gameType)) {
        userData.cognitiveProgress = Math.min(100, userData.cognitiveProgress + 5);
    }

    updateStats();
    saveUserData();
    checkAchievements('first_game');
}

// Yutuqlarni tekshirish
function checkAchievements(achievementId) {
    const achievement = achievements.find(a => a.id === achievementId);
    if (!achievement || userData.achievements.includes(achievementId)) return;

    let unlocked = false;

    switch(achievementId) {
        case 'first_game':
            unlocked = userData.gamesPlayed >= 1;
            break;
        case 'breathing_master':
            unlocked = userData.gameStats.breathing.played >= 10;
            break;
        case 'memory_champion':
            unlocked = userData.gameStats.memory.bestScore >= 80;
            break;
        case 'emotion_expert':
            unlocked = userData.gameStats.emotion.bestScore >= 40;
            break;
        case 'point_collector':
            unlocked = userData.totalPoints >= 500;
            break;
    }

    if (unlocked) {
        userData.achievements.push(achievementId);
        addPoints(achievement.points);
        showAchievementNotification(achievement);
        updateAchievementsDisplay();
        saveUserData();
    }
}

// Yutuq bildirishnomasi
function showAchievementNotification(achievement) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #48bb78, #38a169);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(72, 187, 120, 0.3);
        z-index: 3000;
        animation: slideIn 0.5s ease-out;
    `;

    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="${achievement.icon}" style="font-size: 1.5rem;"></i>
            <div>
                <h4 style="margin: 0;">Yangi Yutuq!</h4>
                <p style="margin: 0; opacity: 0.9;">${achievement.name}</p>
            </div>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 4000);
}

// Yutuqlarni ko'rsatish
function initializeAchievements() {
    updateAchievementsDisplay();
}

function updateAchievementsDisplay() {
    const achievementsList = document.getElementById('achievements-list');
    
    achievementsList.innerHTML = achievements.map(achievement => {
        const isUnlocked = userData.achievements.includes(achievement.id);
        return `
            <div class="achievement-card ${isUnlocked ? 'unlocked' : ''}">
                <div class="achievement-icon">
                    <i class="${achievement.icon}"></i>
                </div>
                <h4>${achievement.name}</h4>
                <p>${achievement.description}</p>
                <div class="achievement-points">
                    <i class="fas fa-star"></i> ${achievement.points} ball
                </div>
                ${isUnlocked ? '<div class="unlocked-badge">✓ Ochilgan</div>' : ''}
            </div>
        `;
    }).join('');
}

// Ma'lumotlarni saqlash va yuklash
function saveUserData() {
    localStorage.setItem('psychoGameUserData', JSON.stringify(userData));
}

function loadUserData() {
    const saved = localStorage.getItem('psychoGameUserData');
    if (saved) {
        userData = { ...userData, ...JSON.parse(saved) };
    }
}

// CSS animatsiyasini qo'shish
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .option-btn {
        display: block;
        width: 100%;
        padding: 1rem;
        margin: 0.5rem 0;
        background: #f8f9ff;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 1rem;
    }
    
    .option-btn:hover {
        border-color: var(--primary-color);
        background: #f0f4ff;
    }
    
    .question-text {
        font-size: 1.2rem;
        margin: 1.5rem 0;
        line-height: 1.6;
    }
    
    .question-progress {
        margin-top: 2rem;
    }
    
    .attention-game {
        margin-top: 2rem;
    }
    
    .game-info {
        display: flex;
        justify-content: space-between;
        margin-bottom: 1rem;
        font-weight: 500;
    }
    
    .attention-area {
        position: relative;
        width: 100%;
        height: 300px;
        background: #f8f9ff;
        border: 2px solid #e2e8f0;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0.3; }
    }
    
    .timer-circle {
        width: 150px;
        height: 150px;
        border: 4px solid var(--primary-color);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 2rem auto;
        font-size: 2rem;
        font-weight: bold;
        color: var(--primary-color);
    }
    
    .meditation-tips {
        margin-top: 2rem;
        text-align: left;
        max-width: 400px;
        margin-left: auto;
        margin-right: auto;
    }
    
    .meditation-tips ul {
        list-style: none;
        padding: 0;
    }
    
    .meditation-tips li {
        padding: 0.5rem 0;
        border-left: 3px solid var(--primary-color);
        padding-left: 1rem;
        margin: 0.5rem 0;
    }
    
    .unlocked-badge {
        background: #48bb78;
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        font-size: 0.8rem;
        margin-top: 0.5rem;
    }
    
    .achievement-points {
        color: #ed8936;
        font-weight: 500;
        margin-top: 0.5rem;
    }
`;
document.head.appendChild(style);