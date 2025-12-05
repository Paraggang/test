// ============================================
// LEVEL DEVIL - PARTICLE SYSTEM
// Confetti, death particles, and effects
// ============================================

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.confetti = [];
    }

    // ==========================================
    // DEATH PARTICLES
    // ==========================================

    createDeathParticles(x, y, count = 12) {
        const colors = ['#ff3344', '#ff6644', '#ffaa44', '#ff2222'];

        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5;
            const speed = 3 + Math.random() * 5;

            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 4 + Math.random() * 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1.0,
                decay: 0.02 + Math.random() * 0.02,
                gravity: 0.15,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.3
            });
        }
    }

    // ==========================================
    // CONFETTI - VICTORY CELEBRATION
    // ==========================================

    createConfetti(container, count = 100) {
        const colors = [
            '#ff3366', '#00ffcc', '#ffdd00', '#44ff88',
            '#ff6644', '#3388ff', '#ff44aa', '#44ffff'
        ];
        const shapes = ['square', 'rectangle', 'circle'];

        for (let i = 0; i < count; i++) {
            const confettiPiece = document.createElement('div');
            confettiPiece.className = 'confetti-piece';

            const color = colors[Math.floor(Math.random() * colors.length)];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const size = 8 + Math.random() * 8;
            const startX = Math.random() * 100;
            const delay = Math.random() * 2;
            const duration = 2 + Math.random() * 2;

            confettiPiece.style.cssText = `
                position: absolute;
                width: ${shape === 'rectangle' ? size * 2 : size}px;
                height: ${size}px;
                background: ${color};
                left: ${startX}%;
                top: -20px;
                border-radius: ${shape === 'circle' ? '50%' : '2px'};
                animation: confettiFall ${duration}s ease-out ${delay}s forwards;
                transform: rotate(${Math.random() * 360}deg);
                opacity: 0.9;
                z-index: 1000;
            `;

            container.appendChild(confettiPiece);

            // Remove after animation
            setTimeout(() => {
                confettiPiece.remove();
            }, (duration + delay) * 1000 + 500);
        }
    }

    // ==========================================
    // JUMP DUST PARTICLES
    // ==========================================

    createJumpDust(x, y, direction = 0) {
        for (let i = 0; i < 5; i++) {
            this.particles.push({
                x: x + Math.random() * 20 - 10,
                y: y,
                vx: (Math.random() - 0.5) * 2 + direction * 0.5,
                vy: -Math.random() * 2,
                size: 3 + Math.random() * 3,
                color: 'rgba(255, 255, 255, 0.5)',
                life: 1.0,
                decay: 0.05,
                gravity: 0.05,
                rotation: 0,
                rotationSpeed: 0
            });
        }
    }

    // ==========================================
    // LANDING DUST
    // ==========================================

    createLandingDust(x, y) {
        for (let i = 0; i < 8; i++) {
            const angle = Math.PI + (Math.random() - 0.5) * Math.PI;
            this.particles.push({
                x: x + Math.random() * 30 - 15,
                y: y,
                vx: Math.cos(angle) * (1 + Math.random() * 2),
                vy: Math.sin(angle) * (0.5 + Math.random()),
                size: 2 + Math.random() * 3,
                color: 'rgba(200, 200, 200, 0.4)',
                life: 1.0,
                decay: 0.04,
                gravity: 0.02,
                rotation: 0,
                rotationSpeed: 0
            });
        }
    }

    // ==========================================
    // SPIKE HIT SPARKS
    // ==========================================

    createSparkEffect(x, y) {
        const colors = ['#ff0000', '#ff4400', '#ffff00', '#ffffff'];

        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 6;

            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 2 + Math.random() * 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1.0,
                decay: 0.04,
                gravity: 0,
                rotation: 0,
                rotationSpeed: 0,
                shrink: true
            });
        }
    }

    // ==========================================
    // SPRING BOUNCE EFFECT
    // ==========================================

    createSpringEffect(x, y, springColor = 'green') {
        const colorMap = {
            'green': ['#22ff44', '#44ff88', '#88ffaa'],
            'yellow': ['#ffff00', '#ffdd44', '#ffee88'],
            'red': ['#ff4444', '#ff6666', '#ff8888'],
            'purple': ['#aa44ff', '#cc66ff', '#dd88ff']
        };

        const colors = colorMap[springColor] || colorMap['green'];

        for (let i = 0; i < 10; i++) {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.5;
            const speed = 3 + Math.random() * 4;

            this.particles.push({
                x: x + Math.random() * 40 - 20,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 4 + Math.random() * 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1.0,
                decay: 0.03,
                gravity: 0.1,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2
            });
        }
    }

    // ==========================================
    // UPDATE AND RENDER
    // ==========================================

    update() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];

            // Physics
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.rotation += p.rotationSpeed;
            p.life -= p.decay;

            // Shrink effect
            if (p.shrink) {
                p.size *= 0.95;
            }

            // Remove dead particles
            if (p.life <= 0 || p.size < 0.5) {
                this.particles.splice(i, 1);
            }
        }
    }

    render(ctx, cameraX = 0, cameraY = 0) {
        this.particles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.translate(p.x - cameraX, p.y - cameraY);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        });
    }

    clear() {
        this.particles = [];
    }
}

// ============================================
// SCREEN SHAKE SYSTEM
// ============================================

class ScreenShake {
    constructor() {
        this.intensity = 0;
        this.duration = 0;
        this.x = 0;
        this.y = 0;
        this.enabled = true;
    }

    trigger(intensity = 10, duration = 300) {
        if (!this.enabled) return;
        this.intensity = intensity;
        this.duration = duration;
        this.startTime = Date.now();
    }

    update() {
        if (this.duration <= 0) {
            this.x = 0;
            this.y = 0;
            return;
        }

        const elapsed = Date.now() - this.startTime;
        const remaining = Math.max(0, this.duration - elapsed);
        const progress = remaining / this.duration;

        if (remaining > 0) {
            const currentIntensity = this.intensity * progress;
            this.x = (Math.random() - 0.5) * currentIntensity * 2;
            this.y = (Math.random() - 0.5) * currentIntensity * 2;
        } else {
            this.x = 0;
            this.y = 0;
            this.duration = 0;
        }
    }

    // Different shake presets
    death() {
        this.trigger(15, 400);
    }

    spike() {
        this.trigger(8, 200);
    }

    land() {
        this.trigger(3, 100);
    }

    explosion() {
        this.trigger(20, 500);
    }
}

// Export for use in game
window.ParticleSystem = ParticleSystem;
window.ScreenShake = ScreenShake;
