// ============================================
// LEVEL DEVIL - ANALYTICS SYSTEM
// Local tracking for player behavior
// ============================================

class GameAnalytics {
    constructor() {
        this.sessionId = this.generateSessionId();
        this.sessionStart = Date.now();
        this.data = this.loadData();
    }

    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    loadData() {
        try {
            const saved = localStorage.getItem('levelDevil_analytics');
            return saved ? JSON.parse(saved) : this.getDefaultData();
        } catch (e) {
            return this.getDefaultData();
        }
    }

    getDefaultData() {
        return {
            totalPlayTime: 0,
            totalDeaths: 0,
            totalLevelsCompleted: 0,
            sessionsPlayed: 0,
            firstPlayDate: Date.now(),
            lastPlayDate: Date.now(),
            levelStats: {},
            deathHeatmap: {},
            achievements: [],
            dailyStreak: 0,
            lastDailyLogin: null,
            averageDeathsPerLevel: 0,
            fastestLevelTimes: {},
            mechanicDeaths: {
                spikes: 0,
                pits: 0,
                saws: 0,
                crushers: 0,
                trapBlocks: 0,
                trapSprings: 0
            }
        };
    }

    saveData() {
        try {
            localStorage.setItem('levelDevil_analytics', JSON.stringify(this.data));
        } catch (e) {
            console.warn('Analytics save failed:', e);
        }
    }

    // ==========================================
    // SESSION TRACKING
    // ==========================================

    startSession() {
        this.sessionStart = Date.now();
        this.data.sessionsPlayed++;
        this.data.lastPlayDate = Date.now();

        // Check daily streak
        this.updateDailyStreak();

        this.saveData();
    }

    endSession() {
        const sessionTime = Date.now() - this.sessionStart;
        this.data.totalPlayTime += sessionTime;
        this.saveData();
    }

    updateDailyStreak() {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

        if (this.data.lastDailyLogin) {
            const lastLogin = new Date(this.data.lastDailyLogin);
            const yesterday = today - 86400000; // 24 hours in ms

            if (this.data.lastDailyLogin >= today) {
                // Already logged in today
                return;
            } else if (this.data.lastDailyLogin >= yesterday) {
                // Logged in yesterday, continue streak
                this.data.dailyStreak++;
            } else {
                // Missed a day, reset streak
                this.data.dailyStreak = 1;
            }
        } else {
            this.data.dailyStreak = 1;
        }

        this.data.lastDailyLogin = today;
    }

    // ==========================================
    // DEATH TRACKING
    // ==========================================

    trackDeath(levelId, x, y, cause = 'unknown') {
        this.data.totalDeaths++;

        // Level-specific stats
        if (!this.data.levelStats[levelId]) {
            this.data.levelStats[levelId] = {
                attempts: 0,
                deaths: 0,
                completions: 0,
                bestTime: null,
                totalTime: 0
            };
        }
        this.data.levelStats[levelId].deaths++;
        this.data.levelStats[levelId].attempts++;

        // Death heatmap (grid-based)
        const gridX = Math.floor(x / 50);
        const gridY = Math.floor(y / 50);
        const key = `${levelId}_${gridX}_${gridY}`;

        if (!this.data.deathHeatmap[key]) {
            this.data.deathHeatmap[key] = { count: 0, causes: {} };
        }
        this.data.deathHeatmap[key].count++;

        // Track death cause
        if (!this.data.deathHeatmap[key].causes[cause]) {
            this.data.deathHeatmap[key].causes[cause] = 0;
        }
        this.data.deathHeatmap[key].causes[cause]++;

        // Mechanic-specific deaths
        if (this.data.mechanicDeaths[cause] !== undefined) {
            this.data.mechanicDeaths[cause]++;
        }

        // Update average deaths per level
        this.updateAverages();

        this.saveData();
    }

    // ==========================================
    // LEVEL COMPLETION
    // ==========================================

    trackLevelComplete(levelId, time, deaths) {
        this.data.totalLevelsCompleted++;

        if (!this.data.levelStats[levelId]) {
            this.data.levelStats[levelId] = {
                attempts: 0,
                deaths: 0,
                completions: 0,
                bestTime: null,
                totalTime: 0
            };
        }

        const stats = this.data.levelStats[levelId];
        stats.completions++;
        stats.totalTime += time;

        // Track best time
        if (stats.bestTime === null || time < stats.bestTime) {
            stats.bestTime = time;
            this.data.fastestLevelTimes[levelId] = time;
        }

        // Check for achievements
        this.checkAchievements(levelId, time, deaths);

        this.updateAverages();
        this.saveData();
    }

    // ==========================================
    // ACHIEVEMENTS
    // ==========================================

    checkAchievements(levelId, time, deaths) {
        const newAchievements = [];

        // First Level
        if (levelId === '1-1' && !this.hasAchievement('first_blood')) {
            newAchievements.push({
                id: 'first_blood',
                name: 'First Blood',
                description: 'Complete your first level',
                icon: '🩸',
                unlockedAt: Date.now()
            });
        }

        // Speedrunner (under 10 seconds)
        if (time < 10 && !this.hasAchievement('speedrunner')) {
            newAchievements.push({
                id: 'speedrunner',
                name: 'Speedrunner',
                description: 'Complete any level in under 10 seconds',
                icon: '⚡',
                unlockedAt: Date.now()
            });
        }

        // Deathless
        if (deaths === 0 && !this.hasAchievement('deathless_' + levelId)) {
            newAchievements.push({
                id: 'deathless_' + levelId,
                name: 'Deathless: ' + levelId,
                description: 'Complete ' + levelId + ' without dying',
                icon: '👻',
                unlockedAt: Date.now()
            });
        }

        // Persistent (100 deaths)
        if (this.data.totalDeaths >= 100 && !this.hasAchievement('persistent')) {
            newAchievements.push({
                id: 'persistent',
                name: 'Persistent',
                description: 'Die 100 times (and keep trying!)',
                icon: '💪',
                unlockedAt: Date.now()
            });
        }

        // Week Warrior (7 day streak)
        if (this.data.dailyStreak >= 7 && !this.hasAchievement('week_warrior')) {
            newAchievements.push({
                id: 'week_warrior',
                name: 'Week Warrior',
                description: 'Maintain a 7-day play streak',
                icon: '🔥',
                unlockedAt: Date.now()
            });
        }

        // Add new achievements
        this.data.achievements.push(...newAchievements);

        return newAchievements;
    }

    hasAchievement(id) {
        return this.data.achievements.some(a => a.id === id);
    }

    // ==========================================
    // STATISTICS
    // ==========================================

    updateAverages() {
        const levels = Object.values(this.data.levelStats);
        if (levels.length > 0) {
            const totalDeaths = levels.reduce((sum, l) => sum + l.deaths, 0);
            const totalCompletions = levels.reduce((sum, l) => sum + l.completions, 0);
            this.data.averageDeathsPerLevel = totalCompletions > 0
                ? (totalDeaths / totalCompletions).toFixed(1)
                : 0;
        }
    }

    getStats() {
        return {
            playTime: this.formatTime(this.data.totalPlayTime),
            deaths: this.data.totalDeaths,
            levelsCompleted: this.data.totalLevelsCompleted,
            sessions: this.data.sessionsPlayed,
            streak: this.data.dailyStreak,
            avgDeaths: this.data.averageDeathsPerLevel,
            achievements: this.data.achievements.length,
            topKiller: this.getTopKiller()
        };
    }

    getTopKiller() {
        const kills = this.data.mechanicDeaths;
        let top = { name: 'none', count: 0 };

        for (const [cause, count] of Object.entries(kills)) {
            if (count > top.count) {
                top = { name: cause, count };
            }
        }

        return top;
    }

    formatTime(ms) {
        const hours = Math.floor(ms / 3600000);
        const mins = Math.floor((ms % 3600000) / 60000);
        return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    }

    // ==========================================
    // DEBUG / EXPORT
    // ==========================================

    exportData() {
        return JSON.stringify(this.data, null, 2);
    }

    reset() {
        this.data = this.getDefaultData();
        this.saveData();
    }
}

// Export globally
window.GameAnalytics = GameAnalytics;
