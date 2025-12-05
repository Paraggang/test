// ============================================
// LEVEL DEVIL - ENHANCED ASSET LOADER
// VERSION: 2025-12-05-v5 - COMPLETE UPGRADE
// ============================================
console.log('[assets.js] VERSION 2025-12-05-v5 LOADED - Enhanced');

class AssetLoader {
    constructor() {
        this.assets = {};
        this.images = {};
        this.loaded = false;
        this.loadProgress = 0;
        this.totalAssets = 0;
        this.loadedAssets = 0;
        this.failedAssets = [];

        // Connectivity manager
        this.online = navigator.onLine;
        this.setupConnectivity();

        // All available assets with categories
        this.assetPaths = {
            // Door themes
            door1Theme: 'assets/door1_theme.png',
            door2Theme: 'assets/door2_theme.png',
            door3Theme: 'assets/door3_theme.png',
            door4Theme: 'assets/door4_theme.png',

            // Doors
            door1: 'assets/door1.png',
            door2: 'assets/door2.png',

            // Player sprites
            player: 'assets/sprites/player.png',
            playerSheet: 'assets/sprites/player_sheet.png',
            warrior: 'assets/sprites/warrior.png',

            // Tiles and environment
            tileset: 'assets/tileset.png',
            tiles: 'assets/tiles.png',
            traps: 'assets/traps_sheet.png',

            // Boss and effects
            boss: 'assets/demon king boss.png',
            particles: 'assets/particle effect.png',

            // Backgrounds
            background: 'assets/backgrounds/background.png'
        };

        // Door theme colors
        this.doorThemes = {
            1: { // PITS - Dark dungeon
                platform: '#4A5568',
                accent: '#9333EA',
                trap: '#7C3AED',
                trapActive: '#A855F7',
                background: '#1a1a2e',
                glow: '#8B5CF6'
            },
            2: { // SPIKES - Danger red
                platform: '#4A5568',
                accent: '#EF4444',
                trap: '#DC2626',
                trapActive: '#F87171',
                background: '#1f1f1f',
                glow: '#FF6B6B'
            },
            3: { // PUSH - Industrial
                platform: '#78716C',
                accent: '#78350F',
                trap: '#92400E',
                trapActive: '#B45309',
                background: '#292524',
                glow: '#F59E0B'
            },
            4: { // SPRINGS - Mechanical blue
                platform: '#475569',
                accent: '#3B82F6',
                trap: '#1D4ED8',
                trapActive: '#60A5FA',
                background: '#0f172a',
                glow: '#38BDF8'
            }
        };
    }

    // ========================================
    // CONNECTIVITY MANAGER
    // ========================================
    setupConnectivity() {
        window.addEventListener('online', () => {
            this.online = true;
            this.showNotification('Connection restored!', 'success');
            this.reloadFailedAssets();
        });

        window.addEventListener('offline', () => {
            this.online = false;
            this.showNotification('You are offline. Some features may not work.', 'warning');
        });
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `game-notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 12px 24px;
            border-radius: 8px;
            font-family: 'Press Start 2P', monospace;
            font-size: 12px;
            z-index: 10000;
            animation: slideDown 0.3s ease;
            ${type === 'success' ? 'background: #22C55E; color: white;' : ''}
            ${type === 'warning' ? 'background: #F59E0B; color: black;' : ''}
            ${type === 'error' ? 'background: #EF4444; color: white;' : ''}
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    async reloadFailedAssets() {
        if (this.failedAssets.length === 0) return;

        console.log('[assets.js] Reloading failed assets...');
        const toReload = [...this.failedAssets];
        this.failedAssets = [];

        for (const asset of toReload) {
            await this.preloadImage(asset.key, asset.path);
        }
    }

    isOnline() {
        return this.online;
    }

    // ========================================
    // ASSET LOADING WITH ERROR HANDLING
    // ========================================
    preloadImage(key, path) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                this.images[key] = img;
                this.assets[key] = img;
                this.loadedAssets++;
                console.log(`[assets.js] ✓ Loaded: ${key}`);
                resolve(img);
            };
            img.onerror = () => {
                console.warn(`[assets.js] ✗ Failed: ${key} (${path})`);
                // Create magenta placeholder
                const placeholder = this.createPlaceholder(key);
                this.images[key] = placeholder;
                this.assets[key] = placeholder;
                this.loadedAssets++;
                this.failedAssets.push({ key, path });
                resolve(placeholder);
            };
            img.src = path;
        });
    }

    createPlaceholder(key = 'unknown') {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');

        // Magenta/black checkerboard (missing texture indicator)
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                ctx.fillStyle = (x + y) % 2 === 0 ? '#FF00FF' : '#000000';
                ctx.fillRect(x * 8, y * 8, 8, 8);
            }
        }

        // Add text
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '8px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('MISSING', 32, 36);

        return canvas;
    }

    async loadAll(progressCallback) {
        const paths = Object.entries(this.assetPaths);
        this.totalAssets = paths.length;
        this.loadedAssets = 0;

        console.log(`[assets.js] Loading ${this.totalAssets} assets...`);

        const promises = paths.map(([name, path]) => {
            return this.preloadImage(name, path).then(() => {
                this.loadProgress = this.loadedAssets / this.totalAssets;
                if (progressCallback) progressCallback(this.loadProgress);
            });
        });

        await Promise.all(promises);
        this.loaded = true;

        if (this.failedAssets.length > 0) {
            console.warn(`[assets.js] ${this.failedAssets.length} assets failed to load`);
        }
        console.log('[assets.js] All assets loaded!');
    }

    getImage(name) {
        return this.images[name] || this.createPlaceholder(name);
    }

    getAsset(name) {
        return this.assets[name] || this.createPlaceholder(name);
    }

    getProgress() {
        return this.totalAssets > 0 ? (this.loadedAssets / this.totalAssets) * 100 : 0;
    }

    getTheme(levelId) {
        const doorNum = typeof levelId === 'string'
            ? parseInt(levelId.split('-')[0])
            : Math.ceil(levelId / 5);
        return this.doorThemes[doorNum] || this.doorThemes[1];
    }

    // ========================================
    // COLORFUL WARRIOR PLAYER
    // ========================================
    drawPlayer(ctx, x, y, width, height, facingRight = true, state = {}) {
        const { vx = 0, vy = 0, isGrounded = true, powerUp = false } = state;

        let animState = 'idle';
        if (vy < -2) animState = 'jump';
        else if (vy > 2) animState = 'fall';
        else if (Math.abs(vx) > 0.5) animState = 'run';

        ctx.save();

        // Motion trail for running
        if (animState === 'run' && Math.abs(vx) > 2) {
            ctx.globalAlpha = 0.3;
            const trailOffset = facingRight ? 8 : -8;
            this.drawWarriorBody(ctx, x + trailOffset, y, width, height, facingRight, animState, false);
            ctx.globalAlpha = 1;
        }

        this.drawWarriorBody(ctx, x, y, width, height, facingRight, animState, powerUp);
        ctx.restore();
        return true;
    }

    drawWarriorBody(ctx, x, y, width, height, facingRight, animState, powerUp) {
        // Power-up golden glow
        if (powerUp) {
            ctx.shadowColor = '#FFD700';
            ctx.shadowBlur = 20;
        }

        // Body gradient - orange/red armor
        const bodyGradient = ctx.createLinearGradient(x, y, x, y + height);
        bodyGradient.addColorStop(0, '#FF6B35');
        bodyGradient.addColorStop(0.5, '#D63031');
        bodyGradient.addColorStop(1, '#C0392B');

        ctx.fillStyle = bodyGradient;

        // Draw body based on animation state
        if (animState === 'jump') {
            ctx.fillRect(x + 4, y, width - 8, height - 5);
            ctx.fillRect(x, y + 5, 6, 15);
            ctx.fillRect(x + width - 6, y + 5, 6, 15);
        } else if (animState === 'fall') {
            ctx.fillRect(x + 4, y + 5, width - 8, height - 5);
            ctx.fillRect(x - 4, y + 10, 10, 6);
            ctx.fillRect(x + width - 6, y + 10, 10, 6);
        } else if (animState === 'run') {
            const legOffset = Math.sin(Date.now() / 50) * 3;
            ctx.fillRect(x + 4, y, width - 8, height - 8);
            ctx.fillRect(x + 6, y + height - 10, 6, 10 + legOffset);
            ctx.fillRect(x + width - 12, y + height - 10, 6, 10 - legOffset);
        } else {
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

        // Cyan energy glow
        ctx.fillStyle = '#00D4FF';
        ctx.shadowColor = '#00D4FF';
        ctx.shadowBlur = 8;
        const handY = animState === 'jump' ? y + 10 : y + height / 2;
        ctx.beginPath();
        ctx.arc(facingRight ? x + width - 2 : x + 2, handY, 4, 0, Math.PI * 2);
        ctx.fill();

        // White eyes
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#FFFFFF';
        const eyeOffset = facingRight ? 3 : -3;
        ctx.fillRect(x + width / 2 - 4 + eyeOffset, y + 6, 3, 3);
        ctx.fillRect(x + width / 2 + 2 + eyeOffset, y + 6, 3, 3);
    }

    // ========================================
    // TILE DRAWING
    // ========================================
    drawTiled(ctx, imageName, x, y, width, height, tileSize = 64) {
        const img = this.getImage(imageName);
        if (!img) return false;

        const tilesX = Math.ceil(width / tileSize);
        const tilesY = Math.ceil(height / tileSize);

        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, width, height);
        ctx.clip();

        for (let ty = 0; ty < tilesY; ty++) {
            for (let tx = 0; tx < tilesX; tx++) {
                ctx.drawImage(img,
                    0, 0, Math.min(64, img.width || 64), Math.min(64, img.height || 64),
                    x + tx * tileSize, y + ty * tileSize, tileSize, tileSize
                );
            }
        }

        ctx.restore();
        return true;
    }

    // ========================================
    // HAZARD DRAWING
    // ========================================
    drawSpike(ctx, x, y, width, height, theme) {
        ctx.fillStyle = theme.trap;
        ctx.beginPath();
        ctx.moveTo(x, y + height);
        ctx.lineTo(x + width / 2, y);
        ctx.lineTo(x + width, y + height);
        ctx.closePath();
        ctx.fill();

        ctx.shadowColor = theme.trapActive;
        ctx.shadowBlur = 5;
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    drawSaw(ctx, x, y, size, rotation, theme) {
        ctx.save();
        ctx.translate(x + size / 2, y + size / 2);
        ctx.rotate(rotation);

        ctx.fillStyle = theme.trap;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const r = i % 2 === 0 ? size / 2 : size / 3;
            const px = Math.cos(angle) * r;
            const py = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = theme.trapActive;
        ctx.beginPath();
        ctx.arc(0, 0, size / 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    drawTrap(ctx, x, y, width, height, active, theme) {
        ctx.fillStyle = active ? theme.trapActive : theme.trap;
        ctx.fillRect(x, y, width, height);

        if (active) {
            ctx.shadowColor = theme.trapActive;
            ctx.shadowBlur = 10;
            ctx.fillRect(x, y, width, height);
            ctx.shadowBlur = 0;
        }
    }

    drawExit(ctx, x, y, width, height, theme) {
        const time = Date.now() * 0.002;

        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(x - 5, y - 5, width + 10, height + 10);

        ctx.fillStyle = '#FFD700';
        ctx.globalAlpha = 0.8 + Math.sin(time) * 0.2;
        ctx.fillRect(x, y, width, height);
        ctx.globalAlpha = 1;

        ctx.shadowColor = '#00D4FF';
        ctx.shadowBlur = 20;
        ctx.fillRect(x, y, width, height);
        ctx.shadowBlur = 0;
    }

    drawSpring(ctx, x, y, width, height, compressed, theme) {
        const springHeight = height - (compressed * 5);

        ctx.fillStyle = theme.accent;
        ctx.fillRect(x, y + height - 5, width, 5);

        ctx.fillStyle = theme.trapActive;
        ctx.fillRect(x + 5, y + (height - springHeight), width - 10, springHeight - 5);

        ctx.fillStyle = theme.accent;
        ctx.fillRect(x, y + (height - springHeight) - 3, width, 5);
    }
}

// ========================================
// POWER-UP MANAGER
// ========================================
class PowerUpManager {
    constructor() {
        this.definitions = {
            shield: {
                duration: 5000,
                effect: (player) => { player.invulnerable = true; },
                onEnd: (player) => { player.invulnerable = false; }
            },
            speed: {
                duration: 8000,
                multiplier: 1.5,
                effect: (player) => { player.speedMultiplier = 1.5; },
                onEnd: (player) => { player.speedMultiplier = 1; }
            },
            double_jump: {
                duration: 10000,
                effect: (player) => { player.maxJumps = 2; },
                onEnd: (player) => { player.maxJumps = 1; }
            }
        };
    }

    activate(type, player) {
        const def = this.definitions[type];
        if (!def) return;

        const powerup = {
            type: type,
            duration: def.duration,
            remaining: def.duration,
            definition: def
        };

        def.effect(player);
        player.activePowerup = powerup;
    }

    update(deltaTime, player) {
        if (player.activePowerup) {
            player.activePowerup.remaining -= deltaTime;

            if (player.activePowerup.remaining <= 0) {
                player.activePowerup.definition.onEnd(player);
                player.activePowerup = null;
            }
        }
    }
}

// ========================================
// AUDIO MANAGER
// ========================================
class AudioManager {
    constructor() {
        this.sounds = {};
        this.music = {};
        this.musicVolume = 0.5;
        this.sfxVolume = 0.7;
        this.currentMusic = null;
        this.muted = false;
    }

    loadSound(key, path) {
        const audio = new Audio(path);
        audio.preload = 'auto';
        this.sounds[key] = audio;
    }

    loadMusic(key, path) {
        const audio = new Audio(path);
        audio.preload = 'auto';
        audio.loop = true;
        this.music[key] = audio;
    }

    playSound(key, volume = 1) {
        if (this.muted) return;
        const sound = this.sounds[key];
        if (!sound) return;

        const instance = sound.cloneNode();
        instance.volume = this.sfxVolume * volume;
        instance.play().catch(() => { });
    }

    playMusic(key) {
        if (this.muted) return;
        const music = this.music[key];
        if (!music || this.currentMusic === music) return;

        if (this.currentMusic) {
            this.currentMusic.pause();
            this.currentMusic.currentTime = 0;
        }

        this.currentMusic = music;
        music.volume = this.musicVolume;
        music.play().catch(() => { });
    }

    stopMusic() {
        if (this.currentMusic) {
            this.currentMusic.pause();
            this.currentMusic.currentTime = 0;
            this.currentMusic = null;
        }
    }

    setMusicVolume(volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        if (this.currentMusic) {
            this.currentMusic.volume = this.musicVolume;
        }
    }

    setSFXVolume(volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    }

    toggleMute() {
        this.muted = !this.muted;
        if (this.muted && this.currentMusic) {
            this.currentMusic.pause();
        } else if (!this.muted && this.currentMusic) {
            this.currentMusic.play().catch(() => { });
        }
    }
}

// Create global instances
const assetLoader = new AssetLoader();
const powerUpManager = new PowerUpManager();
const audioManager = new AudioManager();

console.log('[assets.js] All managers initialized');
