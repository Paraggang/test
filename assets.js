// ============================================
// LEVEL DEVIL - ASSET LOADER
// VERSION: 2025-12-05-v4 - COMPLETE REBUILD
// ============================================
console.log('[assets.js] VERSION 2025-12-05-v4 LOADED');

class AssetLoader {
    constructor() {
        this.images = {};
        this.loaded = false;
        this.loadProgress = 0;
        this.totalAssets = 0;
        this.loadedAssets = 0;

        // All available assets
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
            particles: 'assets/particle effect.png'
        };

        // Door theme colors
        this.doorThemes = {
            1: { // PITS - Dark dungeon
                platform: '#4A5568',
                accent: '#9333EA',
                trap: '#7C3AED',
                trapActive: '#A855F7',
                background: '#1a1a2e'
            },
            2: { // SPIKES - Danger red
                platform: '#4A5568',
                accent: '#EF4444',
                trap: '#DC2626',
                trapActive: '#F87171',
                background: '#1f1f1f'
            },
            3: { // PUSH - Industrial
                platform: '#78716C',
                accent: '#78350F',
                trap: '#92400E',
                trapActive: '#B45309',
                background: '#292524'
            },
            4: { // SPRINGS - Mechanical blue
                platform: '#475569',
                accent: '#3B82F6',
                trap: '#1D4ED8',
                trapActive: '#60A5FA',
                background: '#0f172a'
            }
        };
    }

    async loadAll(progressCallback) {
        const paths = Object.entries(this.assetPaths);
        this.totalAssets = paths.length;
        this.loadedAssets = 0;

        console.log(`[assets.js] Loading ${this.totalAssets} assets...`);

        const loadPromises = paths.map(([name, path]) => {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    this.images[name] = img;
                    this.loadedAssets++;
                    this.loadProgress = this.loadedAssets / this.totalAssets;
                    if (progressCallback) progressCallback(this.loadProgress);
                    console.log(`[assets.js] Loaded: ${name}`);
                    resolve();
                };
                img.onerror = () => {
                    console.warn(`[assets.js] Failed to load: ${name} (${path})`);
                    this.loadedAssets++;
                    this.loadProgress = this.loadedAssets / this.totalAssets;
                    if (progressCallback) progressCallback(this.loadProgress);
                    resolve();
                };
                img.src = path;
            });
        });

        await Promise.all(loadPromises);
        this.loaded = true;
        console.log('[assets.js] All assets loaded!');
    }

    getImage(name) {
        return this.images[name] || null;
    }

    getTheme(levelId) {
        // Extract door number from level ID (e.g., "1-1" -> door 1)
        const doorNum = typeof levelId === 'string'
            ? parseInt(levelId.split('-')[0])
            : Math.ceil(levelId / 5);
        return this.doorThemes[doorNum] || this.doorThemes[1];
    }

    // ========================================
    // PLAYER DRAWING - COLORFUL WARRIOR
    // ========================================
    drawPlayer(ctx, x, y, width, height, facingRight = true, state = {}) {
        const { vx = 0, vy = 0, isGrounded = true, powerUp = false } = state;

        // Determine animation state
        let animState = 'idle';
        if (vy < -2) animState = 'jump';
        else if (vy > 2) animState = 'fall';
        else if (Math.abs(vx) > 0.5) animState = 'run';

        ctx.save();

        // Motion trail for running
        if (animState === 'run' && Math.abs(vx) > 2) {
            ctx.globalAlpha = 0.3;
            const trailOffset = facingRight ? 8 : -8;
            this.drawWarriorBody(ctx, x + trailOffset, y, width, height, facingRight, animState, powerUp);
            ctx.globalAlpha = 1;
        }

        // Draw main warrior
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
        bodyGradient.addColorStop(0, '#FF6B35');   // Orange top
        bodyGradient.addColorStop(0.5, '#D63031'); // Red middle
        bodyGradient.addColorStop(1, '#C0392B');   // Dark red bottom

        ctx.fillStyle = bodyGradient;

        // Draw body based on animation state
        if (animState === 'jump') {
            // Jump pose - stretched up, arms raised
            ctx.fillRect(x + 4, y, width - 8, height - 5);
            ctx.fillRect(x, y + 5, 6, 15);           // Left arm up
            ctx.fillRect(x + width - 6, y + 5, 6, 15); // Right arm up
        } else if (animState === 'fall') {
            // Fall pose - arms out to sides
            ctx.fillRect(x + 4, y + 5, width - 8, height - 5);
            ctx.fillRect(x - 4, y + 10, 10, 6);      // Left arm out
            ctx.fillRect(x + width - 6, y + 10, 10, 6); // Right arm out
        } else if (animState === 'run') {
            // Running - animated legs
            const legOffset = Math.sin(Date.now() / 50) * 3;
            ctx.fillRect(x + 4, y, width - 8, height - 8);
            ctx.fillRect(x + 6, y + height - 10, 6, 10 + legOffset);
            ctx.fillRect(x + width - 12, y + height - 10, 6, 10 - legOffset);
        } else {
            // Idle stance
            ctx.fillRect(x + 4, y + 2, width - 8, height - 4);
        }

        // Golden helmet (circle)
        ctx.fillStyle = '#F39C12';
        ctx.beginPath();
        ctx.arc(x + width / 2, y + 8, 10, 0, Math.PI * 2);
        ctx.fill();

        // Blue plume on helmet
        ctx.fillStyle = '#3498DB';
        ctx.fillRect(x + width / 2 - 2, y - 5, 4, 10);

        // Cyan energy glow on hands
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
                    0, 0, Math.min(64, img.width), Math.min(64, img.height),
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
        // Triangle spike
        ctx.fillStyle = theme.trap;
        ctx.beginPath();
        ctx.moveTo(x, y + height);
        ctx.lineTo(x + width / 2, y);
        ctx.lineTo(x + width, y + height);
        ctx.closePath();
        ctx.fill();

        // Glow effect
        ctx.shadowColor = theme.trapActive;
        ctx.shadowBlur = 5;
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    drawSaw(ctx, x, y, size, rotation, theme) {
        ctx.save();
        ctx.translate(x + size / 2, y + size / 2);
        ctx.rotate(rotation);

        // Saw blade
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

        // Center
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

    // ========================================
    // EXIT DOOR DRAWING
    // ========================================
    drawExit(ctx, x, y, width, height, theme) {
        const time = Date.now() * 0.002;

        // Door frame
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(x - 5, y - 5, width + 10, height + 10);

        // Door - Gold
        ctx.fillStyle = '#FFD700';
        ctx.globalAlpha = 0.8 + Math.sin(time) * 0.2;
        ctx.fillRect(x, y, width, height);
        ctx.globalAlpha = 1;

        // Glow
        ctx.shadowColor = '#00D4FF';
        ctx.shadowBlur = 20;
        ctx.fillRect(x, y, width, height);
        ctx.shadowBlur = 0;
    }

    // ========================================
    // SPRING DRAWING
    // ========================================
    drawSpring(ctx, x, y, width, height, compressed, theme) {
        const springHeight = height - (compressed * 5);

        // Base
        ctx.fillStyle = theme.accent;
        ctx.fillRect(x, y + height - 5, width, 5);

        // Coil
        ctx.fillStyle = theme.trapActive;
        ctx.fillRect(x + 5, y + (height - springHeight), width - 10, springHeight - 5);

        // Top cap
        ctx.fillStyle = theme.accent;
        ctx.fillRect(x, y + (height - springHeight) - 3, width, 5);
    }
}

// Create global instance
const assetLoader = new AssetLoader();
console.log('[assets.js] AssetLoader instance created');
