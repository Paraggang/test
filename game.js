// ============================================
// LEVEL DEVIL - GAME ENGINE
// Core game logic, physics, and rendering
// VERSION: 2025-12-05-v5 - ENHANCED
// ============================================
console.log('[game.js] VERSION 2025-12-05-v5 LOADED');

// Game State
const GameState = {
    MENU: 'menu',
    PLAYING: 'playing',
    PAUSED: 'paused',
    DEAD: 'dead',
    WIN: 'win',
    LEVEL_SELECT: 'levelSelect',
    SETTINGS: 'settings'
};

// Game Configuration (from specification)
const CONFIG = {
    // Physics (normalized for 60fps game loop)
    gravity: 0.6,           // Applied per frame (~980px/s² when *60fps)
    friction: 0.85,
    playerSpeed: 3,         // Per frame (~180px/s)
    jumpForce: -12,         // Per frame (~-420px/s initial)
    maxFallSpeed: 15,
    coyoteTime: 100,        // ms
    jumpBufferTime: 100,    // ms
    respawnDelay: 500,      // ms
    canvasWidth: 1200,
    canvasHeight: 600,
    // Player dimensions
    playerWidth: 32,
    playerHeight: 32
};

// Main Game Class
class LevelDevil {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.state = GameState.MENU;
        this.currentLevel = 0;
        this.deaths = 0;
        this.totalDeaths = 0;
        this.levelsCompleted = 0;
        this.timer = 0;
        this.timerInterval = null;
        this.keys = {};
        this.player = null;
        this.level = null;
        this.camera = { x: 0, y: 0 };
        this.screenShake = { x: 0, y: 0, intensity: 0 };
        this.particles = [];
        this.settings = {
            musicVol: 70,
            sfxVol: 80,
            screenShake: true,
            showTimer: true,
            deathParticles: true
        };

        // Initialize new systems
        this.particleSystem = new ParticleSystem();
        this.shakeSystem = new ScreenShake();
        this.analytics = new GameAnalytics();
        this.localization = new Localization();
        this.assetLoader = new AssetLoader();
        this.assetsLoaded = false;

        this.init();
    }

    async init() {
        this.setupCanvas();
        this.loadProgress();
        this.loadSettings();
        this.bindEvents();
        this.bindMenuEvents();
        this.updateStats();

        // Load assets
        try {
            await this.assetLoader.loadAll((progress) => {
                console.log(`Loading assets: ${Math.round(progress * 100)}%`);
            });
            this.assetsLoaded = true;
            console.log('Assets loaded successfully');
        } catch (e) {
            console.warn('Some assets failed to load, using fallbacks');
        }

        // Initialize localization
        await this.localization.init();

        // Start analytics session
        this.analytics.startSession();

        this.gameLoop();
    }

    setupCanvas() {
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        // Use window dimensions since the container may be hidden initially
        const headerHeight = 60;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight - headerHeight;
        CONFIG.canvasWidth = this.canvas.width;
        CONFIG.canvasHeight = this.canvas.height;
    }

    bindEvents() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (e.code === 'Escape' && this.state === GameState.PLAYING) {
                this.pauseGame();
            }
            if (e.code === 'KeyR' && this.state === GameState.PLAYING) {
                this.respawnPlayer();
            }
        });
        window.addEventListener('keyup', (e) => this.keys[e.code] = false);
    }

    bindMenuEvents() {
        // Main Menu
        document.getElementById('play-btn').onclick = () => this.startGame();
        document.getElementById('level-select-btn').onclick = () => {
            this.showScreen('level-select');
            this.updateDoorCards();
        };
        document.getElementById('settings-btn').onclick = () => this.showScreen('settings-screen');

        // Level Select - Door Cards
        document.getElementById('back-to-menu').onclick = () => {
            this.showScreen('main-menu');
            document.getElementById('level-selector').classList.add('hidden');
        };

        document.querySelectorAll('.door-card').forEach(card => {
            card.onclick = () => this.selectDoor(parseInt(card.dataset.door));
        });

        // Level Buttons in selector
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.onclick = () => this.selectLevel(parseInt(btn.dataset.level));
        });

        // Game Controls
        document.getElementById('pause-btn').onclick = () => this.pauseGame();
        document.getElementById('resume-btn').onclick = () => this.resumeGame();
        document.getElementById('restart-btn').onclick = () => this.respawnPlayer();
        document.getElementById('quit-btn').onclick = () => this.quitToMenu();
        document.getElementById('next-level-btn').onclick = () => this.nextLevel();

        // Replay button
        const replayBtn = document.getElementById('replay-btn');
        if (replayBtn) replayBtn.onclick = () => this.replayLevel();

        // Level select from pause
        const pauseLevelBtn = document.getElementById('level-select-from-pause');
        if (pauseLevelBtn) {
            pauseLevelBtn.onclick = () => {
                this.state = GameState.MENU;
                document.getElementById('pause-menu').classList.add('hidden');
                this.showScreen('level-select');
                this.updateDoorCards();
            };
        }

        // Settings
        document.getElementById('settings-back').onclick = () => this.showScreen('main-menu');
        document.getElementById('reset-progress').onclick = () => this.resetProgress();

        // Settings sliders
        this.bindSettingsEvents();
        this.updateDoorCards();
    }

    bindSettingsEvents() {
        const musicVol = document.getElementById('music-vol');
        const sfxVol = document.getElementById('sfx-vol');

        if (musicVol) {
            musicVol.oninput = () => {
                const valueSpan = musicVol.nextElementSibling;
                if (valueSpan) valueSpan.textContent = musicVol.value + '%';
            };
        }
        if (sfxVol) {
            sfxVol.oninput = () => {
                const valueSpan = sfxVol.nextElementSibling;
                if (valueSpan) valueSpan.textContent = sfxVol.value + '%';
            };
        }
    }

    updateDoorCards() {
        // Update door cards with completion status
        document.querySelectorAll('.door-card').forEach((card, doorIndex) => {
            const door = doorIndex + 1;
            const startLevel = doorIndex * 5;
            const doorLevelsCompleted = Math.max(0, Math.min(5, this.levelsCompleted - startLevel));

            // Update dots
            const dots = card.querySelectorAll('.level-dot');
            dots.forEach((dot, i) => {
                dot.classList.remove('completed', 'current');
                const levelNum = startLevel + i;
                if (levelNum < this.levelsCompleted) {
                    dot.classList.add('completed');
                } else if (levelNum === this.levelsCompleted) {
                    dot.classList.add('current');
                }
            });

            // Update progress text
            const progressText = card.querySelector('.progress-text');
            if (progressText) {
                progressText.textContent = `${doorLevelsCompleted}/5`;
            }

            // Lock/unlock cards - UNLOCKED FOR TESTING
            card.classList.remove('locked', 'completed');
            // if (door > 1 && this.levelsCompleted < (door - 1) * 5) {
            //     card.classList.add('locked');
            // }
            if (doorLevelsCompleted === 5) {
                card.classList.add('completed');
            }
        });
    }

    selectDoor(doorNum) {
        // UNLOCKED FOR TESTING - removed lock check
        // if (doorNum > 1 && this.levelsCompleted < (doorNum - 1) * 5) return;

        this.selectedDoor = doorNum;
        const selector = document.getElementById('level-selector');
        const title = document.getElementById('selected-door-title');
        const levelsRow = selector.querySelector('.levels-row');

        // Get door theme from LEVELS
        const doorNames = ['PITS', 'SPIKES', 'PUSH', 'SPRINGS'];
        title.textContent = `DOOR ${doorNum}: ${doorNames[doorNum - 1]}`;

        // Update level buttons
        const startLevel = (doorNum - 1) * 5;
        levelsRow.innerHTML = '';

        for (let i = 0; i < 5; i++) {
            const levelIndex = startLevel + i;
            const btn = document.createElement('button');
            btn.className = 'level-btn';
            btn.dataset.level = levelIndex;
            btn.textContent = `${doorNum}-${i + 1}`;

            if (i === 4) {
                btn.classList.add('boss');
                btn.textContent += ' 👿';
            }

            if (levelIndex < this.levelsCompleted) {
                btn.classList.add('completed');
            }
            // UNLOCKED FOR TESTING - removed lock check
            // else if (levelIndex > this.levelsCompleted) {
            //     btn.classList.add('locked');
            // }

            btn.onclick = () => this.selectLevel(levelIndex);
            levelsRow.appendChild(btn);
        }

        selector.classList.remove('hidden');
    }

    selectLevel(levelIndex) {
        // UNLOCKED FOR TESTING - removed lock check
        // if (levelIndex > this.levelsCompleted) return;

        this.currentLevel = levelIndex;
        this.loadLevel(levelIndex);
        this.showScreen('game-screen');
        this.state = GameState.PLAYING;
        this.startTimer();
        document.getElementById('level-selector').classList.add('hidden');
    }

    initLevelDots() {
        this.updateDoorCards();
    }

    updateLevelDots() {
        this.updateDoorCards();
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }

    replayLevel() {
        document.getElementById('win-overlay').classList.add('hidden');
        this.loadLevel(this.currentLevel);
        this.state = GameState.PLAYING;
        this.startTimer();
    }

    startGame() {
        this.currentLevel = this.levelsCompleted;
        this.loadLevel(this.currentLevel);
        this.showScreen('game-screen');
        this.state = GameState.PLAYING;
        this.startTimer();
    }

    selectGate(gateNum) {
        if (this.levelsCompleted < (gateNum - 1) * 5) return;
        this.currentLevel = (gateNum - 1) * 5;
        this.loadLevel(this.currentLevel);
        this.showScreen('game-screen');
        this.state = GameState.PLAYING;
        this.startTimer();
    }

    loadLevel(levelIndex) {
        if (levelIndex >= LEVELS.length) {
            this.showVictory();
            return;
        }

        this.level = JSON.parse(JSON.stringify(LEVELS[levelIndex]));
        this.deaths = 0;
        this.timer = 0;

        // Initialize player
        this.player = new Player(this.level.spawn.x, this.level.spawn.y);

        // Update HUD with door info
        const door = this.level.door || Math.floor(levelIndex / 5) + 1;
        const lvl = this.level.id || `${door}-${(levelIndex % 5) + 1}`;
        document.getElementById('current-level').textContent = `Door ${door} | ${lvl}`;
        document.getElementById('level-name').textContent = this.level.name || `Level ${lvl}`;
        document.getElementById('death-counter').textContent = `💀 ${this.deaths}`;

        this.camera = { x: 0, y: 0 };
        this.particles = [];
    }

    scaleLevel(scaleX, scaleY) {
        const level = this.level;

        // Scale spawn and exit
        level.spawn.x *= scaleX;
        level.spawn.y *= scaleY;
        level.exit.x *= scaleX;
        level.exit.y *= scaleY;
        level.width = this.canvas.width;
        level.height = this.canvas.height;

        // Scale all platform arrays
        const scaleArray = (arr) => {
            if (!arr) return;
            arr.forEach(obj => {
                if (obj.x !== undefined) obj.x *= scaleX;
                if (obj.y !== undefined) obj.y *= scaleY;
                if (obj.width !== undefined) obj.width *= scaleX;
                if (obj.height !== undefined) obj.height *= scaleY;
            });
        };

        scaleArray(level.platforms);
        scaleArray(level.disappearingPlatforms);
        scaleArray(level.invisiblePlatforms);
        scaleArray(level.fakePlatforms);
        scaleArray(level.floatingPlatforms);
        scaleArray(level.movingPlatforms);
        scaleArray(level.spikes);
        scaleArray(level.hiddenSpikes);
        scaleArray(level.patternSpikes);
        scaleArray(level.ceilingSpikes);
        scaleArray(level.ceilingCrush);
        scaleArray(level.springs);
        scaleArray(level.trapSprings);
        scaleArray(level.pushBlocks);
        scaleArray(level.trapBlocks);
        scaleArray(level.pressurePlates);
        scaleArray(level.saws);
        scaleArray(level.portals);
        scaleArray(level.gravityZones);
        scaleArray(level.controlZones);
    }

    startTimer() {
        this.stopTimer();
        this.timerInterval = setInterval(() => {
            this.timer++;
            this.updateTimerDisplay();
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    updateTimerDisplay() {
        const mins = Math.floor(this.timer / 60);
        const secs = this.timer % 60;
        document.getElementById('timer').textContent =
            `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    pauseGame() {
        if (this.state !== GameState.PLAYING) return;
        this.state = GameState.PAUSED;
        this.stopTimer();
        document.getElementById('pause-menu').classList.remove('hidden');
    }

    resumeGame() {
        this.state = GameState.PLAYING;
        this.startTimer();
        document.getElementById('pause-menu').classList.add('hidden');
    }

    quitToMenu() {
        this.state = GameState.MENU;
        this.stopTimer();
        document.getElementById('pause-menu').classList.add('hidden');
        this.showScreen('main-menu');
        this.updateStats();
    }

    respawnPlayer() {
        this.player = new Player(this.level.spawn.x, this.level.spawn.y);
        this.state = GameState.PLAYING;
        document.getElementById('pause-menu').classList.add('hidden');

        // Reset level state
        this.level = JSON.parse(JSON.stringify(LEVELS[this.currentLevel]));
    }

    playerDeath(message = "YOU DIED", cause = "unknown") {
        if (this.state !== GameState.PLAYING) return;

        this.state = GameState.DEAD;
        this.deaths++;
        this.totalDeaths++;
        document.getElementById('death-counter').textContent = `💀 ${this.deaths}`;

        // Screen shake using new system
        if (this.settings.screenShake && this.shakeSystem) {
            this.shakeSystem.death();
        }

        // Death particles using new system
        if (this.settings.deathParticles && this.particleSystem) {
            this.particleSystem.createDeathParticles(
                this.player.x + this.player.width / 2,
                this.player.y + this.player.height / 2,
                15
            );
            this.particleSystem.createSparkEffect(
                this.player.x + this.player.width / 2,
                this.player.y + this.player.height / 2
            );
        }

        // Track death in analytics
        if (this.analytics) {
            const levelId = this.level.id || `${Math.floor(this.currentLevel / 5) + 1}-${(this.currentLevel % 5) + 1}`;
            this.analytics.trackDeath(levelId, this.player.x, this.player.y, cause);
        }

        // Get localized death message
        let displayMessage = message;
        if (this.localization && this.localization.strings.death) {
            displayMessage = this.localization.getRandomDeathMessage();
        }

        // Show death message with GSAP animation
        const overlay = document.getElementById('death-overlay');
        const deathMsg = overlay.querySelector('.death-message');
        deathMsg.textContent = displayMessage;
        overlay.classList.remove('hidden');

        // GSAP animation if available
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(overlay.querySelector('.death-skull'),
                { scale: 0, rotation: -30 },
                { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2)" }
            );
            gsap.fromTo(deathMsg,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.3, delay: 0.1 }
            );
        }

        // Respawn after delay
        setTimeout(() => {
            overlay.classList.add('hidden');
            this.respawnPlayer();
        }, CONFIG.respawnDelay);

        this.saveProgress();
    }

    levelComplete() {
        this.state = GameState.WIN;
        this.stopTimer();

        if (this.currentLevel >= this.levelsCompleted) {
            this.levelsCompleted = this.currentLevel + 1;
        }

        // Calculate XP (base XP minus deaths penalty, plus time bonus)
        const baseXP = 100;
        const deathPenalty = this.deaths * 10;
        const timeBonus = Math.max(0, 30 - this.timer) * 2;
        const xpEarned = Math.max(10, baseXP - deathPenalty + timeBonus);

        // Update win overlay stats
        document.getElementById('level-deaths').textContent = this.deaths;
        document.getElementById('level-time').textContent =
            `${Math.floor(this.timer / 60)}:${(this.timer % 60).toString().padStart(2, '0')}`;
        document.getElementById('xp-earned').textContent = `+${xpEarned} XP`;

        // Track level completion in analytics
        if (this.analytics) {
            const levelId = this.level.id || `${Math.floor(this.currentLevel / 5) + 1}-${(this.currentLevel % 5) + 1}`;
            const achievements = this.analytics.trackLevelComplete(levelId, this.timer, this.deaths);

            // Show achievement toast if any
            if (achievements && achievements.length > 0) {
                this.showAchievementToast(achievements[0]);
            }
        }

        // Show win overlay
        const winOverlay = document.getElementById('win-overlay');
        winOverlay.classList.remove('hidden');

        // Create confetti
        const confettiContainer = winOverlay.querySelector('.confetti-container');
        if (confettiContainer && this.particleSystem) {
            confettiContainer.innerHTML = ''; // Clear previous confetti
            this.particleSystem.createConfetti(confettiContainer, 80);
        }

        // GSAP animations
        if (typeof gsap !== 'undefined') {
            const winContent = winOverlay.querySelector('.win-content');
            gsap.fromTo(winContent,
                { scale: 0.5, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.5)" }
            );
            gsap.fromTo('.win-title',
                { y: -30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, delay: 0.2 }
            );
            gsap.fromTo('.stat-row',
                { x: -20, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.3, stagger: 0.1, delay: 0.4 }
            );
        }

        this.saveProgress();
        this.updateLevelDots();
    }

    showAchievementToast(achievement) {
        const toast = document.getElementById('achievement-toast');
        if (!toast) return;

        toast.querySelector('.toast-name').textContent = `${achievement.icon} ${achievement.name}`;
        toast.classList.remove('hidden');
        toast.classList.add('show');

        // GSAP animation
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(toast,
                { x: 100, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5, ease: "back.out(2)" }
            );
        }

        // Hide after 4 seconds
        setTimeout(() => {
            if (typeof gsap !== 'undefined') {
                gsap.to(toast, {
                    x: 100, opacity: 0, duration: 0.3,
                    onComplete: () => {
                        toast.classList.add('hidden');
                        toast.classList.remove('show');
                    }
                });
            } else {
                toast.classList.add('hidden');
                toast.classList.remove('show');
            }
        }, 4000);
    }

    nextLevel() {
        document.getElementById('win-overlay').classList.add('hidden');
        this.currentLevel++;
        if (this.currentLevel >= LEVELS.length) {
            this.showVictory();
        } else {
            this.loadLevel(this.currentLevel);
            this.state = GameState.PLAYING;
            this.startTimer();
        }
    }

    showVictory() {
        alert('Congratulations! You have conquered all levels!');
        this.quitToMenu();
    }

    createDeathParticles(x, y) {
        for (let i = 0; i < 20; i++) {
            this.particles.push({
                x, y,
                vx: (Math.random() - 0.5) * 15,
                vy: (Math.random() - 0.5) * 15 - 5,
                size: Math.random() * 8 + 4,
                color: Math.random() > 0.5 ? '#ff3366' : '#ff6699',
                life: 1
            });
        }
    }

    updateParticles() {
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.3;
            p.life -= 0.02;
            return p.life > 0;
        });
    }

    drawParticles() {
        this.particles.forEach(p => {
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.life;
            this.ctx.fillRect(p.x - this.camera.x, p.y - this.camera.y, p.size, p.size);
            this.ctx.globalAlpha = 1;
        });
    }

    updateStats() {
        document.getElementById('total-deaths').textContent = `Deaths: ${this.totalDeaths}`;
        document.getElementById('levels-completed').textContent = `Completed: ${this.levelsCompleted}/20`;
    }

    saveProgress() {
        localStorage.setItem('levelDevil', JSON.stringify({
            levelsCompleted: this.levelsCompleted,
            totalDeaths: this.totalDeaths,
            settings: this.settings
        }));
    }

    loadProgress() {
        const data = localStorage.getItem('levelDevil');
        if (data) {
            const parsed = JSON.parse(data);
            this.levelsCompleted = parsed.levelsCompleted || 0;
            this.totalDeaths = parsed.totalDeaths || 0;
            this.settings = { ...this.settings, ...parsed.settings };
        }
    }

    loadSettings() {
        // Apply settings to DOM elements
        const screenShakeEl = document.getElementById('screen-shake');
        const showTimerEl = document.getElementById('show-timer');
        const deathParticlesEl = document.getElementById('death-particles');
        const musicVolEl = document.getElementById('music-vol');
        const sfxVolEl = document.getElementById('sfx-vol');

        if (screenShakeEl) screenShakeEl.checked = this.settings.screenShake;
        if (showTimerEl) showTimerEl.checked = this.settings.showTimer;
        if (deathParticlesEl) deathParticlesEl.checked = this.settings.deathParticles;
        if (musicVolEl) musicVolEl.value = this.settings.musicVol;
        if (sfxVolEl) sfxVolEl.value = this.settings.sfxVol;

        // Update shake system state
        if (this.shakeSystem) {
            this.shakeSystem.enabled = this.settings.screenShake;
        }
    }

    resetProgress() {
        if (confirm('Are you sure you want to reset all progress?')) {
            localStorage.removeItem('levelDevil');
            this.levelsCompleted = 0;
            this.totalDeaths = 0;
            this.updateStats();
            this.updateLevelDots();
        }
    }

    // Main game loop
    gameLoop() {
        this.update();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        if (this.state !== GameState.PLAYING) return;

        this.player.update(this.keys, this.level, this);
        this.updateCamera();
        this.updateScreenShake();
        this.updateParticles();
        this.updateLevelMechanics();
    }

    updateCamera() {
        const targetX = this.player.x - this.canvas.width / 2 + this.player.width / 2;
        const targetY = this.player.y - this.canvas.height / 2 + this.player.height / 2;

        this.camera.x += (targetX - this.camera.x) * 0.1;
        this.camera.y += (targetY - this.camera.y) * 0.1;

        // Clamp camera - handle cases where level is smaller than canvas
        const maxCamX = Math.max(0, this.level.width - this.canvas.width);
        const maxCamY = Math.max(0, this.level.height - this.canvas.height);
        this.camera.x = Math.max(0, Math.min(this.camera.x, maxCamX));
        this.camera.y = Math.max(0, Math.min(this.camera.y, maxCamY));
    }

    updateScreenShake() {
        if (this.screenShake.intensity > 0) {
            this.screenShake.x = (Math.random() - 0.5) * this.screenShake.intensity;
            this.screenShake.y = (Math.random() - 0.5) * this.screenShake.intensity;
            this.screenShake.intensity *= 0.9;
            if (this.screenShake.intensity < 0.5) {
                this.screenShake.intensity = 0;
                this.screenShake.x = 0;
                this.screenShake.y = 0;
            }
        }
    }

    updateLevelMechanics() {
        const level = this.level;
        const player = this.player;

        // Update disappearing platforms
        if (level.disappearingPlatforms) {
            level.disappearingPlatforms.forEach(dp => {
                if (dp.triggered && !dp.gone) {
                    dp.timer -= 16;
                    if (dp.timer <= 0) {
                        dp.gone = true;
                        dp.respawnTimer = dp.respawn || 3000;
                    }
                }
                // Respawn logic
                if (dp.gone && dp.respawnTimer !== undefined) {
                    dp.respawnTimer -= 16;
                    if (dp.respawnTimer <= 0) {
                        dp.gone = false;
                        dp.triggered = false;
                        dp.timer = dp.delay || 500;
                    }
                }
            });
        }

        // Update crumbling platforms
        if (level.crumblingPlatforms) {
            level.crumblingPlatforms.forEach(cp => {
                if (!cp.active) cp.active = true;
                if (cp.triggered && !cp.gone) {
                    cp.timer -= 16;
                    cp.shaking = true;
                    if (cp.timer <= 0) {
                        cp.gone = true;
                        cp.shaking = false;
                    }
                }
            });
        }

        // Update timed platforms
        if (level.timedPlatforms) {
            level.timedPlatforms.forEach(tp => {
                if (!tp.cycleTimer) tp.cycleTimer = 0;
                tp.cycleTimer += 16;
                const cycleTime = (tp.onTime || 2000) + (tp.offTime || 1000);
                tp.cycleTimer = tp.cycleTimer % cycleTime;
                tp.visible = tp.cycleTimer < (tp.onTime || 2000);
            });
        }

        // Update invisible platforms (reveal near player)
        if (level.invisiblePlatforms) {
            level.invisiblePlatforms.forEach(ip => {
                const dx = player.x - (ip.x + ip.width / 2);
                const dy = player.y - (ip.y + ip.height / 2);
                const dist = Math.sqrt(dx * dx + dy * dy);
                ip.revealed = dist < (ip.revealRadius || 100);
            });
        }

        // Update rising spikes
        if (level.risingSpikes) {
            level.risingSpikes.forEach(rs => {
                if (!rs.originalY) rs.originalY = rs.y;
                if (!rs.riseAmount) rs.riseAmount = 0;

                const dx = player.x - rs.x;
                const dist = Math.abs(dx);

                if (dist < (rs.triggerDistance || 100) && rs.riseAmount < 40) {
                    rs.riseAmount += rs.riseSpeed || 5;
                    rs.y = rs.originalY - rs.riseAmount;
                } else if (dist >= (rs.triggerDistance || 100) && rs.riseAmount > 0) {
                    rs.riseAmount -= 2;
                    rs.y = rs.originalY - rs.riseAmount;
                }
            });
        }

        // Update ceiling crushers
        if (level.ceilingCrushers) {
            level.ceilingCrushers.forEach(cc => {
                if (!cc.originalY) cc.originalY = cc.y;
                if (!cc.state) cc.state = 'waiting';

                const dx = player.x - (cc.x + cc.width / 2);
                const dist = Math.abs(dx);

                if (cc.state === 'waiting' && dist < (cc.triggerDistance || 100)) {
                    cc.state = 'falling';
                } else if (cc.state === 'falling') {
                    cc.y += cc.speed || 10;
                    if (cc.y >= 550 - cc.height) {
                        cc.y = 550 - cc.height;
                        cc.state = 'retracting';
                    }
                } else if (cc.state === 'retracting') {
                    cc.y -= cc.retractSpeed || 2;
                    if (cc.y <= cc.originalY) {
                        cc.y = cc.originalY;
                        cc.state = 'waiting';
                    }
                }
            });
        }

        // Update pattern spikes
        if (level.patternSpikes) {
            level.patternSpikes.forEach(ps => {
                if (!ps.patternIndex) ps.patternIndex = 0;
                if (!ps.patternTimer) ps.patternTimer = 0;

                ps.patternTimer += 16;
                if (ps.patternTimer >= (ps.interval || 1000)) {
                    ps.patternTimer = 0;
                    ps.patternIndex = (ps.patternIndex + 1) % ps.pattern.length;
                }
                ps.active = ps.pattern[ps.patternIndex] === 1;
            });
        }

        // Update falling blocks
        if (level.fallingBlocks) {
            level.fallingBlocks.forEach(fb => {
                if (!fb.originalY) fb.originalY = fb.y;
                if (!fb.state) fb.state = 'waiting';
                if (!fb.vy) fb.vy = 0;

                const dx = player.x - (fb.x + fb.width / 2);
                const dist = Math.abs(dx);

                if (fb.state === 'waiting' && dist < 80) {
                    fb.state = 'warning';
                    fb.warningTimer = fb.fallDelay || 500;
                } else if (fb.state === 'warning') {
                    fb.warningTimer -= 16;
                    fb.shaking = true;
                    if (fb.warningTimer <= 0) {
                        fb.state = 'falling';
                        fb.shaking = false;
                    }
                } else if (fb.state === 'falling') {
                    fb.vy += 0.5;
                    fb.y += fb.vy;
                    if (fb.y > 700) {
                        fb.state = 'respawning';
                        fb.respawnTimer = fb.respawnDelay || 3000;
                    }
                } else if (fb.state === 'respawning') {
                    fb.respawnTimer -= 16;
                    if (fb.respawnTimer <= 0) {
                        fb.y = fb.originalY;
                        fb.vy = 0;
                        fb.state = 'waiting';
                    }
                }
            });
        }

        // Update moving walls
        if (level.movingWalls) {
            level.movingWalls.forEach(mw => {
                if (!mw.direction) mw.direction = 1;
                mw.x += mw.speed * mw.direction;
                if (mw.x >= mw.maxX || mw.x <= mw.minX) {
                    mw.direction *= -1;
                }
            });
        }

        // Update saws
        if (level.saws) {
            level.saws.forEach(saw => {
                if (!saw.startX) saw.startX = saw.x;
                if (!saw.startY) saw.startY = saw.y;
                if (!saw.angle) saw.angle = 0;
                saw.angle += 0.15;

                if (saw.pathType === 'horizontal') {
                    if (!saw.direction) saw.direction = 1;
                    saw.x += saw.speed * saw.direction;
                    if (Math.abs(saw.x - saw.startX) >= saw.pathLength) {
                        saw.direction *= -1;
                    }
                } else if (saw.pathType === 'vertical') {
                    if (!saw.direction) saw.direction = 1;
                    saw.y += saw.speed * saw.direction;
                    if (Math.abs(saw.y - saw.startY) >= saw.pathLength) {
                        saw.direction *= -1;
                    }
                } else if (saw.pathType === 'circular') {
                    saw.x = saw.startX + Math.cos(saw.angle * 0.5) * saw.pathLength;
                    saw.y = saw.startY + Math.sin(saw.angle * 0.5) * saw.pathLength;
                }
            });
        }

        // Update springs
        if (level.springs) {
            level.springs.forEach(sp => {
                if (sp.compressed > 0) sp.compressed--;
            });
        }

        // Update trap springs
        if (level.trapSprings) {
            level.trapSprings.forEach(sp => {
                if (sp.compressed > 0) sp.compressed--;
            });
        }
    }

    render() {
        const ctx = this.ctx;
        const cam = this.camera;
        const shake = this.screenShake;

        ctx.save();
        ctx.translate(shake.x, shake.y);

        // Clear
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        if (this.state === GameState.MENU || !this.level) {
            ctx.restore();
            return;
        }

        // Draw level background
        this.drawBackground();

        // Draw level elements
        this.drawPlatforms();
        this.drawHazards();
        this.drawMechanics();
        this.drawExit();
        this.drawCoins();
        this.drawParticles();
        this.drawPlayer();

        ctx.restore();
    }

    drawBackground() {
        const ctx = this.ctx;
        const level = this.level;

        // Try to use loaded background image
        const bgImg = this.assetLoader.getImage('background');
        if (bgImg) {
            // Parallax scroll effect
            const parallaxX = -this.camera.x * 0.3;
            ctx.drawImage(bgImg, parallaxX, 0, this.canvas.width * 2, this.canvas.height);
        } else {
            // Fallback gradient background
            const gradient = ctx.createLinearGradient(0, 0, 0, this.canvas.height);
            gradient.addColorStop(0, '#0f0f1a');
            gradient.addColorStop(1, '#1a1a2e');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }

        // Subtle grid pattern overlay
        ctx.strokeStyle = 'rgba(255,255,255,0.02)';
        ctx.lineWidth = 1;
        const gridSize = 64;
        for (let x = -this.camera.x % gridSize; x < this.canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, this.canvas.height);
            ctx.stroke();
        }
        for (let y = -this.camera.y % gridSize; y < this.canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(this.canvas.width, y);
            ctx.stroke();
        }
    }

    drawPlatforms() {
        const ctx = this.ctx;
        const cam = this.camera;
        const level = this.level;

        // Regular platforms - use tileset if available
        const tileImg = this.assetLoader.getImage('tileset');
        level.platforms.forEach(p => {
            const drawX = p.x - cam.x;
            const drawY = p.y - cam.y;

            if (tileImg) {
                // Tile the platform with the tileset
                this.assetLoader.drawTiled(ctx, 'tileset', drawX, drawY, p.width, p.height, 64);
            } else {
                // Fallback: Teal platform with gradient
                const gradient = ctx.createLinearGradient(drawX, drawY, drawX, drawY + p.height);
                gradient.addColorStop(0, '#2a9d8f');
                gradient.addColorStop(1, '#208080');
                ctx.fillStyle = gradient;
                ctx.fillRect(drawX, drawY, p.width, p.height);

                // Top highlight
                ctx.fillStyle = '#3dd6c5';
                ctx.fillRect(drawX, drawY, p.width, 3);

                // Bottom shadow
                ctx.fillStyle = '#1a7a70';
                ctx.fillRect(drawX, drawY + p.height - 2, p.width, 2);
            }
        });

        // Disappearing platforms - use door theme
        if (level.disappearingPlatforms) {
            const theme = this.assetLoader.getTheme(this.level.id);
            level.disappearingPlatforms.forEach(dp => {
                if (dp.gone) return;
                const drawX = dp.x - cam.x;
                const drawY = dp.y - cam.y;

                if (dp.triggered) {
                    ctx.fillStyle = theme.trapActive;
                    ctx.globalAlpha = 0.5 + Math.sin(Date.now() * 0.02) * 0.3;
                } else {
                    ctx.fillStyle = theme.platform;
                    ctx.globalAlpha = 1;
                }
                ctx.fillRect(drawX, drawY, dp.width, dp.height);
                ctx.globalAlpha = 1;
            });
        }

        // Cascade platforms (chain collapse) - use door theme
        if (level.cascadePlatforms) {
            const theme = this.assetLoader.getTheme(this.level.id);
            level.cascadePlatforms.forEach(cp => {
                if (cp.fallen) return;
                const drawX = cp.x - cam.x;
                const drawY = cp.y - cam.y;

                if (cp.collapsing) {
                    ctx.fillStyle = theme.trapActive;
                    ctx.globalAlpha = 0.6 + Math.sin(Date.now() * 0.03) * 0.4;
                } else {
                    ctx.fillStyle = theme.platform;
                }
                ctx.fillRect(drawX, drawY, cp.width, cp.height);
                ctx.globalAlpha = 1;
            });
        }

        // Invisible platforms (show shimmer when near)
        if (level.invisiblePlatforms) {
            level.invisiblePlatforms.forEach(ip => {
                const dist = Math.abs(this.player.x - ip.x - ip.width / 2) +
                    Math.abs(this.player.y - ip.y - ip.height / 2);

                if (ip.revealed || dist < 80) {
                    // Show with shimmer effect
                    ctx.fillStyle = 'rgba(255,255,255,0.3)';
                    ctx.globalAlpha = 0.2 + Math.sin(Date.now() * 0.005) * 0.1;
                    ctx.fillRect(ip.x - cam.x, ip.y - cam.y, ip.width, ip.height);
                    ctx.globalAlpha = 1;
                }
            });
        }

        // Fake platforms (look real but aren't solid) - use door theme
        if (level.fakePlatforms) {
            const theme = this.assetLoader.getTheme(this.level.id);
            level.fakePlatforms.forEach(fp => {
                const drawX = fp.x - cam.x;
                const drawY = fp.y - cam.y;
                ctx.fillStyle = theme.platform;
                ctx.fillRect(drawX, drawY, fp.width, fp.height);
            });
        }

        // Moving platforms - use door theme accent
        if (level.movingPlatforms) {
            const theme = this.assetLoader.getTheme(this.level.id);
            level.movingPlatforms.forEach(mp => {
                const drawX = mp.x - cam.x;
                const drawY = mp.y - cam.y;
                ctx.fillStyle = theme.accent;
                ctx.fillRect(drawX, drawY, mp.width, mp.height);
            });
        }
    }

    drawHazards() {
        const ctx = this.ctx;
        const cam = this.camera;
        const level = this.level;

        // Spikes
        if (level.spikes) {
            ctx.fillStyle = '#ff3344';
            level.spikes.forEach(sp => {
                this.drawSpike(sp.x - cam.x, sp.y - cam.y, sp.width, sp.height, sp.direction || 'up');
            });
        }

        // Saws
        if (level.saws) {
            level.saws.forEach(saw => {
                this.drawSaw(saw.x - cam.x, saw.y - cam.y, saw.radius || 25, saw.angle || 0);
            });
        }

        // Moving walls
        if (level.movingWalls) {
            ctx.fillStyle = '#ff4466';
            level.movingWalls.forEach(mw => {
                ctx.fillRect(mw.x - cam.x, mw.y - cam.y, mw.width, mw.height);
            });
        }
    }

    drawSpike(x, y, width, height, direction) {
        const ctx = this.ctx;
        ctx.fillStyle = '#ff3344';
        ctx.beginPath();

        const spikeCount = Math.floor(width / 15);
        const spikeWidth = width / spikeCount;

        for (let i = 0; i < spikeCount; i++) {
            const sx = x + i * spikeWidth;
            if (direction === 'up') {
                ctx.moveTo(sx, y + height);
                ctx.lineTo(sx + spikeWidth / 2, y);
                ctx.lineTo(sx + spikeWidth, y + height);
            } else if (direction === 'down') {
                ctx.moveTo(sx, y);
                ctx.lineTo(sx + spikeWidth / 2, y + height);
                ctx.lineTo(sx + spikeWidth, y);
            }
        }
        ctx.fill();
    }

    drawSaw(x, y, radius, angle) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x + radius, y + radius);
        ctx.rotate(angle);

        // Outer circle
        ctx.fillStyle = '#666666';
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        // Teeth
        ctx.fillStyle = '#444444';
        for (let i = 0; i < 8; i++) {
            ctx.save();
            ctx.rotate(i * Math.PI / 4);
            ctx.beginPath();
            ctx.moveTo(radius * 0.7, -5);
            ctx.lineTo(radius + 8, 0);
            ctx.lineTo(radius * 0.7, 5);
            ctx.fill();
            ctx.restore();
        }

        // Center
        ctx.fillStyle = '#333333';
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    drawMechanics() {
        const ctx = this.ctx;
        const cam = this.camera;
        const level = this.level;

        // Springs with colors based on force
        if (level.springs) {
            level.springs.forEach(sp => {
                const compressed = sp.compressed || 0;
                const height = 20 - compressed * 5;

                // Color based on spring color property
                const colors = {
                    green: { main: '#3182F6', coil: '#60A5FA' }, // Changed to blue
                    yellow: { main: '#ffcc00', coil: '#ffdd44' },
                    red: { main: '#ff4444', coil: '#ff6666' },
                    purple: { main: '#aa44ff', coil: '#bb66ff' },
                    cyan: { main: '#06B6D4', coil: '#22D3EE' }
                };
                const color = colors[sp.color] || colors.cyan; // Default to cyan

                ctx.fillStyle = color.main;
                ctx.fillRect(sp.x - cam.x, sp.y - cam.y + (20 - height), sp.width, height);

                // Spring coils
                ctx.strokeStyle = color.coil;
                ctx.lineWidth = 2;
                ctx.beginPath();
                for (let i = 0; i < 3; i++) {
                    const coilY = sp.y - cam.y + (20 - height) + (height / 4) * (i + 0.5);
                    ctx.moveTo(sp.x - cam.x + 5, coilY);
                    ctx.lineTo(sp.x - cam.x + sp.width - 5, coilY);
                }
                ctx.stroke();

                // Force indicator
                if (sp.force > 20) {
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '10px Arial';
                    ctx.fillText('!', sp.x - cam.x + sp.width / 2 - 3, sp.y - cam.y - 5);
                }
            });
        }

        // Trap springs (purple - dangerous!)
        if (level.trapSprings) {
            level.trapSprings.forEach(sp => {
                ctx.fillStyle = '#aa44ff';
                ctx.fillRect(sp.x - cam.x, sp.y - cam.y, sp.width, 20);

                // Skull icon
                ctx.fillStyle = '#ffffff';
                ctx.font = '12px Arial';
                ctx.fillText('☠', sp.x - cam.x + sp.width / 2 - 6, sp.y - cam.y + 14);
            });
        }

        // Push blocks
        if (level.pushBlocks) {
            level.pushBlocks.forEach(pb => {
                ctx.fillStyle = '#8866cc';
                ctx.fillRect(pb.x - cam.x, pb.y - cam.y, pb.width, pb.height);

                // Arrow indicators
                ctx.fillStyle = '#ffffff';
                ctx.font = '16px Arial';
                ctx.fillText('⇔', pb.x - cam.x + pb.width / 2 - 8, pb.y - cam.y + pb.height / 2 + 6);
            });
        }

        // Trap blocks (look like push blocks but explode)
        if (level.trapBlocks) {
            level.trapBlocks.forEach(tb => {
                ctx.fillStyle = '#8866cc'; // Same color - deceptive!
                ctx.fillRect(tb.x - cam.x, tb.y - cam.y, tb.width, tb.height);
                ctx.fillStyle = '#ffffff';
                ctx.font = '16px Arial';
                ctx.fillText('⇔', tb.x - cam.x + tb.width / 2 - 8, tb.y - cam.y + tb.height / 2 + 6);
            });
        }

        // Pressure plates
        if (level.pressurePlates) {
            level.pressurePlates.forEach(pp => {
                ctx.fillStyle = pp.activated ? '#ffcc00' : '#888888';
                ctx.fillRect(pp.x - cam.x, pp.y - cam.y, pp.width, pp.height);
            });
        }

        // Hidden spikes (appear when player is near)
        if (level.hiddenSpikes) {
            level.hiddenSpikes.forEach(hs => {
                const dist = this.player ?
                    Math.abs(this.player.x - hs.x) + Math.abs(this.player.y - hs.y) : 999;

                if (dist < (hs.triggerDistance || 80)) {
                    hs.revealed = true;
                }

                if (hs.revealed) {
                    this.drawSpike(hs.x - cam.x, hs.y - cam.y, hs.width, hs.height, 'up');
                }
            });
        }

        // Pattern spikes (timed on/off)
        if (level.patternSpikes) {
            const time = Date.now();
            level.patternSpikes.forEach(ps => {
                const cycleTime = (ps.onTime || 1000) + (ps.offTime || 1000);
                const cyclePos = ((time + (ps.phase || 0)) % cycleTime);
                ps.active = cyclePos < (ps.onTime || 1000);

                if (ps.active) {
                    this.drawSpike(ps.x - cam.x, ps.y - cam.y, ps.width, ps.height, 'up');
                } else {
                    // Retracted - show base
                    ctx.fillStyle = '#553333';
                    ctx.fillRect(ps.x - cam.x, ps.y - cam.y + ps.height - 5, ps.width, 5);
                }
            });
        }

        // Floating platforms (same as regular but different color)
        if (level.floatingPlatforms) {
            ctx.fillStyle = '#44aa88';
            level.floatingPlatforms.forEach(fp => {
                ctx.fillRect(fp.x - cam.x, fp.y - cam.y, fp.width, fp.height);
            });
        }

        // Portals
        if (level.portals) {
            level.portals.forEach(portal => {
                // Entry portal (blue)
                ctx.fillStyle = '#4488ff';
                ctx.globalAlpha = 0.7 + Math.sin(Date.now() * 0.005) * 0.3;
                ctx.beginPath();
                ctx.ellipse(portal.entry.x - cam.x + 20, portal.entry.y - cam.y + 30, 20, 30, 0, 0, Math.PI * 2);
                ctx.fill();

                // Exit portal (orange)
                ctx.fillStyle = portal.trap ? '#ff4444' : '#ff8844';
                ctx.beginPath();
                ctx.ellipse(portal.exit.x - cam.x + 20, portal.exit.y - cam.y + 30, 20, 30, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            });
        }

        // Saws (with rotation)
        if (level.saws) {
            level.saws.forEach(saw => {
                saw.angle = (saw.angle || 0) + 0.1;
                this.drawSaw(saw.x - cam.x, saw.y - cam.y, saw.radius || 25, saw.angle);
            });
        }

        // Ceiling crush zones
        if (level.ceilingCrush) {
            level.ceilingCrush.forEach(cc => {
                ctx.fillStyle = '#ff4466';
                ctx.fillRect(cc.x - cam.x, cc.y - cam.y, cc.width, cc.height);
            });
        }
    }

    drawPortal(x, y, color, label) {
        const ctx = this.ctx;
        const time = Date.now() * 0.003;

        // Glow
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.3 + Math.sin(time) * 0.1;
        ctx.beginPath();
        ctx.ellipse(x + 20, y + 30, 30, 40, 0, 0, Math.PI * 2);
        ctx.fill();

        // Portal
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.ellipse(x + 20, y + 30, 20, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        // Inner
        ctx.fillStyle = '#000033';
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.ellipse(x + 20, y + 30, 12, 20, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawExit() {
        const ctx = this.ctx;
        const cam = this.camera;
        const exit = this.level.exit;
        const time = Date.now() * 0.002;

        // Door frame
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(exit.x - cam.x - 5, exit.y - cam.y - 5, 50, 70);

        // Door - Gold/Yellow theme
        ctx.fillStyle = '#FFD700';
        ctx.globalAlpha = 0.8 + Math.sin(time) * 0.2;
        ctx.fillRect(exit.x - cam.x, exit.y - cam.y, 40, 60);
        ctx.globalAlpha = 1;

        // Glow - Cyan
        ctx.shadowColor = '#00D4FF';
        ctx.shadowBlur = 20;
        ctx.fillRect(exit.x - cam.x, exit.y - cam.y, 40, 60);
        ctx.shadowBlur = 0;
    }

    drawCoins() {
        const ctx = this.ctx;
        const cam = this.camera;
        const level = this.level;

        if (!level.coins) return;

        level.coins.forEach(coin => {
            if (coin.collected) return;

            const time = Date.now() * 0.005;
            const bobY = Math.sin(time + coin.x) * 3;

            ctx.fillStyle = '#ffdd00';
            ctx.beginPath();
            ctx.arc(coin.x - cam.x + 10, coin.y - cam.y + bobY + 10, 10, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffaa00';
            ctx.beginPath();
            ctx.arc(coin.x - cam.x + 8, coin.y - cam.y + bobY + 8, 3, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    drawPlayer() {
        console.log('[game.js] drawPlayer() called');
        if (!this.player || this.state === GameState.DEAD) return;

        const ctx = this.ctx;
        const cam = this.camera;
        const p = this.player;

        // Draw position
        const x = p.x - cam.x;
        const y = p.y - cam.y;
        const width = p.width;
        const height = p.height;
        const facingRight = p.facingRight;

        // Determine animation state
        let animState = 'idle';
        if (p.vy < -2) animState = 'jump';
        else if (p.vy > 2) animState = 'fall';
        else if (Math.abs(p.vx) > 0.5) animState = 'run';

        ctx.save();

        // ========== COLORFUL WARRIOR DRAWING ==========

        // Motion trail for running
        if (animState === 'run' && Math.abs(p.vx) > 2) {
            ctx.globalAlpha = 0.3;
            const trailOffset = facingRight ? 8 : -8;
            this.drawWarriorShape(ctx, x + trailOffset, y, width, height, facingRight, animState);
            ctx.globalAlpha = 1;
        }

        // Draw main warrior
        this.drawWarriorShape(ctx, x, y, width, height, facingRight, animState);

        ctx.restore();
    }

    drawWarriorShape(ctx, x, y, width, height, facingRight, animState) {
        // Body gradient - orange/red armor
        const bodyGradient = ctx.createLinearGradient(x, y, x, y + height);
        bodyGradient.addColorStop(0, '#FF6B35');
        bodyGradient.addColorStop(0.5, '#D63031');
        bodyGradient.addColorStop(1, '#C0392B');

        ctx.fillStyle = bodyGradient;

        // Draw body based on state
        if (animState === 'jump') {
            // Jump pose - stretched up
            ctx.fillRect(x + 4, y, width - 8, height - 5);
            // Arms up
            ctx.fillRect(x, y + 5, 6, 15);
            ctx.fillRect(x + width - 6, y + 5, 6, 15);
        } else if (animState === 'fall') {
            // Fall pose - arms out
            ctx.fillRect(x + 4, y + 5, width - 8, height - 5);
            ctx.fillRect(x - 4, y + 10, 10, 6);
            ctx.fillRect(x + width - 6, y + 10, 10, 6);
        } else if (animState === 'run') {
            // Running - dynamic pose
            const legOffset = Math.sin(Date.now() / 50) * 3;
            ctx.fillRect(x + 4, y, width - 8, height - 8);
            // Legs
            ctx.fillRect(x + 6, y + height - 10, 6, 10 + legOffset);
            ctx.fillRect(x + width - 12, y + height - 10, 6, 10 - legOffset);
        } else {
            // Idle stance
            ctx.fillRect(x + 4, y + 2, width - 8, height - 4);
        }

        // Golden helmet
        ctx.fillStyle = '#F39C12';
        ctx.beginPath();
        ctx.arc(x + width / 2, y + 8, 10, 0, Math.PI * 2);
        ctx.fill();

        // Blue plume
        ctx.fillStyle = '#3498DB';
        ctx.fillRect(x + width / 2 - 2, y - 5, 4, 10);

        // Cyan energy glow from hands
        ctx.fillStyle = '#00D4FF';
        ctx.shadowColor = '#00D4FF';
        ctx.shadowBlur = 8;
        const handY = animState === 'jump' ? y + 10 : y + height / 2;
        ctx.beginPath();
        ctx.arc(facingRight ? x + width - 2 : x + 2, handY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#FFFFFF';
        const eyeOffset = facingRight ? 3 : -3;
        ctx.fillRect(x + width / 2 - 4 + eyeOffset, y + 6, 3, 3);
        ctx.fillRect(x + width / 2 + 2 + eyeOffset, y + 6, 3, 3);
    }
}

// Player Class
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 40;
        this.vx = 0;
        this.vy = 0;
        this.grounded = false;
        this.facingRight = true;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.gravityMultiplier = 1;
        this.controlsInverted = false;
        this.powerUp = false;
    }

    update(keys, level, game) {
        // Check zones
        this.checkZones(level);

        // Input
        let moveDir = 0;
        const left = keys['KeyA'] || keys['ArrowLeft'];
        const right = keys['KeyD'] || keys['ArrowRight'];
        const jump = keys['KeyW'] || keys['ArrowUp'] || keys['Space'];

        if (left) moveDir = this.controlsInverted ? 1 : -1;
        if (right) moveDir = this.controlsInverted ? -1 : 1;

        if (moveDir !== 0) this.facingRight = moveDir > 0;

        // Movement
        this.vx = moveDir * CONFIG.playerSpeed;

        // Gravity
        this.vy += CONFIG.gravity * this.gravityMultiplier;
        if (Math.abs(this.vy) > CONFIG.maxFallSpeed) {
            this.vy = CONFIG.maxFallSpeed * Math.sign(this.vy);
        }

        // Jump buffer
        if (jump) {
            this.jumpBufferTimer = CONFIG.jumpBufferTime;
        } else {
            this.jumpBufferTimer -= 16;
        }

        // Coyote time
        if (this.grounded) {
            this.coyoteTimer = CONFIG.coyoteTime;
        } else {
            this.coyoteTimer -= 16;
        }

        // Jump
        if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
            this.vy = CONFIG.jumpForce * this.gravityMultiplier;
            this.coyoteTimer = 0;
            this.jumpBufferTimer = 0;
        }

        // Apply velocity
        this.x += this.vx;
        this.handleCollisionsX(level);

        this.y += this.vy;
        this.grounded = false;
        this.handleCollisionsY(level, game);

        // Check hazards
        this.checkHazards(level, game);

        // Check exit
        this.checkExit(level, game);

        // Check coins
        this.checkCoins(level, game);

        // Check bounds
        if (this.y > level.height + 100) {
            game.playerDeath("FELL INTO THE VOID");
        }
    }

    checkZones(level) {
        this.gravityMultiplier = 1;
        this.controlsInverted = false;

        // Gravity zones
        if (level.gravityZones) {
            level.gravityZones.forEach(gz => {
                if (this.intersects(gz)) {
                    this.gravityMultiplier = gz.direction === 'up' ? -1 : 1;
                }
            });
        }

        // Control zones
        if (level.controlZones) {
            level.controlZones.forEach(cz => {
                if (this.intersects(cz)) {
                    this.controlsInverted = true;
                }
            });
        }
    }

    handleCollisionsX(level) {
        const platforms = this.getAllPlatforms(level);

        platforms.forEach(p => {
            if (this.intersects(p)) {
                if (this.vx > 0) {
                    this.x = p.x - this.width;
                } else if (this.vx < 0) {
                    this.x = p.x + p.width;
                }
                this.vx = 0;
            }
        });
    }

    handleCollisionsY(level, game) {
        const platforms = this.getAllPlatforms(level);
        const goingDown = this.vy * this.gravityMultiplier > 0;

        platforms.forEach(p => {
            if (this.intersects(p)) {
                if (goingDown) {
                    if (this.gravityMultiplier > 0) {
                        this.y = p.y - this.height;
                    } else {
                        this.y = p.y + p.height;
                    }
                    this.grounded = true;
                    this.vy = 0;

                    // Check if it's a disappearing platform
                    if (p.disappearing && !p.triggered) {
                        p.triggered = true;
                        p.timer = p.delay || 1500;
                    }
                } else {
                    if (this.gravityMultiplier > 0) {
                        this.y = p.y + p.height;
                    } else {
                        this.y = p.y - this.height;
                    }
                    this.vy = 0;
                }
            }
        });

        // Moving platforms - stick to them
        if (level.movingPlatforms && this.grounded) {
            level.movingPlatforms.forEach(mp => {
                if (this.standingOn(mp)) {
                    this.x += mp.speed * mp.direction;
                }
            });
        }

        // Springs
        if (level.springs) {
            level.springs.forEach(sp => {
                const springBox = { x: sp.x, y: sp.y, width: sp.width, height: 20 };
                if (this.intersects(springBox) && this.vy > 0) {
                    this.vy = -(sp.force || 18);
                    sp.compressed = 3;

                    if (sp.trap) {
                        // Super spring - too high!
                        this.vy = -25;
                    }
                }
            });
        }

        // Portals
        if (level.portals) {
            level.portals.forEach(portal => {
                const entryBox = { x: portal.entry.x, y: portal.entry.y, width: 40, height: 60 };
                if (this.intersects(entryBox)) {
                    this.x = portal.exit.x;
                    this.y = portal.exit.y;

                    if (portal.trap) {
                        // Trap portal - leads to death
                        game.playerDeath("PORTAL BETRAYAL");
                    }
                }
            });
        }
    }

    getAllPlatforms(level) {
        let platforms = [...level.platforms];

        if (level.disappearingPlatforms) {
            level.disappearingPlatforms.forEach(dp => {
                if (!dp.gone) {
                    platforms.push({ ...dp, disappearing: true });
                }
            });
        }

        // Cascade platforms (collapse in sequence)
        if (level.cascadePlatforms) {
            level.cascadePlatforms.forEach(cp => {
                if (!cp.fallen) {
                    platforms.push({ ...cp, cascade: true });
                }
            });
        }

        // Invisible platforms (always solid, just not visible)
        if (level.invisiblePlatforms) {
            level.invisiblePlatforms.forEach(ip => {
                platforms.push({ ...ip });
            });
        }

        if (level.movingPlatforms) {
            platforms = platforms.concat(level.movingPlatforms);
        }

        // Note: fake platforms are NOT added - player falls through

        return platforms;
    }

    checkHazards(level, game) {
        // Spikes
        if (level.spikes) {
            level.spikes.forEach(sp => {
                if (this.intersects(sp)) {
                    game.playerDeath("IMPALED BY SPIKES");
                }
            });
        }

        // Saws
        if (level.saws) {
            level.saws.forEach(saw => {
                const sawBox = {
                    x: saw.x,
                    y: saw.y,
                    width: (saw.radius || 25) * 2,
                    height: (saw.radius || 25) * 2
                };
                if (this.intersects(sawBox)) {
                    game.playerDeath("SLICED BY SAW");
                }
            });
        }

        // Moving walls
        if (level.movingWalls) {
            level.movingWalls.forEach(mw => {
                if (this.intersects(mw)) {
                    game.playerDeath("CRUSHED BY WALL");
                }
            });
        }

        // Ceiling spikes (when gravity inverted)
        if (level.ceilingSpikes && this.gravityMultiplier < 0) {
            level.ceilingSpikes.forEach(sp => {
                if (this.intersects(sp)) {
                    game.playerDeath("CEILING SPIKES");
                }
            });
        }
    }

    checkExit(level, game) {
        const exit = level.exit;
        const exitBox = { x: exit.x, y: exit.y, width: 40, height: 60 };

        if (this.intersects(exitBox)) {
            game.levelComplete();
        }
    }

    checkCoins(level, game) {
        if (!level.coins) return;

        level.coins.forEach(coin => {
            if (coin.collected) return;

            const coinBox = { x: coin.x, y: coin.y, width: 20, height: 20 };
            if (this.intersects(coinBox)) {
                coin.collected = true;

                if (coin.trap) {
                    game.playerDeath("CURSED COIN");
                }
            }
        });
    }

    intersects(rect) {
        return this.x < rect.x + rect.width &&
            this.x + this.width > rect.x &&
            this.y < rect.y + rect.height &&
            this.y + this.height > rect.y;
    }

    standingOn(platform) {
        return this.x < platform.x + platform.width &&
            this.x + this.width > platform.x &&
            Math.abs((this.y + this.height) - platform.y) < 5;
    }
}

// Initialize Game when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new LevelDevil();
});
