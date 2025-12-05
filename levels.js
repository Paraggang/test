// ============================================
// LEVEL DEVIL - 20 EXPANDED LEVELS
// Canvas: 7200x600 (6x original size)
// ============================================

const LEVELS = [
    // ========== DOOR 1: PITS (Levels 1-5) ==========
    {
        id: '1-1',
        name: 'First Blood',
        width: 7200,
        height: 600,
        spawn: { x: 100, y: 450 },
        exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            // Section 1: Tutorial (0-1200)
            { x: 0, y: 550, width: 400, height: 50 },
            { x: 500, y: 550, width: 200, height: 50 },
            { x: 800, y: 500, width: 150, height: 50 },
            { x: 1050, y: 450, width: 150, height: 50 },
            // Section 2: First gaps (1200-2400)
            { x: 1300, y: 500, width: 200, height: 50 },
            { x: 1600, y: 550, width: 300, height: 50 },
            { x: 2000, y: 500, width: 150, height: 50 },
            { x: 2250, y: 450, width: 150, height: 50 },
            // Section 3: Disappearing intro (2400-3600)
            { x: 2500, y: 550, width: 200, height: 50 },
            { x: 2800, y: 500, width: 150, height: 50 },
            { x: 3100, y: 450, width: 200, height: 50 },
            { x: 3400, y: 500, width: 200, height: 50 },
            // Section 4: Platforming (3600-4800)
            { x: 3700, y: 550, width: 300, height: 50 },
            { x: 4100, y: 500, width: 150, height: 50 },
            { x: 4350, y: 450, width: 150, height: 50 },
            { x: 4550, y: 400, width: 200, height: 50 },
            // Section 5: Challenge (4800-6000)
            { x: 4850, y: 550, width: 200, height: 50 },
            { x: 5150, y: 500, width: 150, height: 50 },
            { x: 5400, y: 450, width: 150, height: 50 },
            { x: 5650, y: 400, width: 200, height: 50 },
            { x: 5950, y: 450, width: 150, height: 50 },
            // Section 6: Final run (6000-7200)
            { x: 6200, y: 500, width: 200, height: 50 },
            { x: 6500, y: 550, width: 200, height: 50 },
            { x: 6800, y: 550, width: 400, height: 50 }
        ],
        disappearingPlatforms: [
            { x: 2900, y: 450, width: 100, height: 30, delay: 800, respawn: 3000 },
            { x: 3200, y: 400, width: 100, height: 30, delay: 600, respawn: 2500 }
        ],
        fakePlatforms: [
            { x: 5550, y: 500, width: 80, height: 30 }
        ]
    },
    {
        id: '1-2',
        name: 'Trust Issues',
        width: 7200,
        height: 600,
        spawn: { x: 100, y: 450 },
        exit: { x: 7050, y: 480, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 300, height: 50 },
            { x: 400, y: 500, width: 150, height: 50 },
            { x: 650, y: 450, width: 150, height: 50 },
            { x: 900, y: 500, width: 200, height: 50 },
            { x: 1200, y: 550, width: 250, height: 50 },
            { x: 1550, y: 500, width: 150, height: 50 },
            { x: 1800, y: 450, width: 150, height: 50 },
            { x: 2050, y: 400, width: 200, height: 50 },
            { x: 2350, y: 450, width: 150, height: 50 },
            { x: 2600, y: 500, width: 200, height: 50 },
            { x: 2900, y: 550, width: 300, height: 50 },
            { x: 3300, y: 500, width: 150, height: 50 },
            { x: 3550, y: 450, width: 150, height: 50 },
            { x: 3800, y: 400, width: 200, height: 50 },
            { x: 4100, y: 450, width: 150, height: 50 },
            { x: 4350, y: 500, width: 200, height: 50 },
            { x: 4650, y: 550, width: 250, height: 50 },
            { x: 5000, y: 500, width: 150, height: 50 },
            { x: 5250, y: 450, width: 150, height: 50 },
            { x: 5500, y: 500, width: 200, height: 50 },
            { x: 5800, y: 550, width: 300, height: 50 },
            { x: 6200, y: 500, width: 150, height: 50 },
            { x: 6450, y: 550, width: 200, height: 50 },
            { x: 6750, y: 550, width: 450, height: 50 }
        ],
        disappearingPlatforms: [
            { x: 1100, y: 450, width: 100, height: 30, delay: 500, respawn: 2000 },
            { x: 1700, y: 400, width: 100, height: 30, delay: 400, respawn: 1800 },
            { x: 2250, y: 350, width: 100, height: 30, delay: 300, respawn: 1500 },
            { x: 4250, y: 400, width: 100, height: 30, delay: 500, respawn: 2000 },
            { x: 5100, y: 400, width: 100, height: 30, delay: 400, respawn: 1800 }
        ],
        fakePlatforms: [
            { x: 1450, y: 500, width: 80, height: 30 },
            { x: 3450, y: 450, width: 80, height: 30 },
            { x: 6100, y: 500, width: 80, height: 30 }
        ],
        crumblingPlatforms: [
            { x: 2500, y: 450, width: 100, height: 30, crumbleTime: 1000 }
        ]
    },
    {
        id: '1-3',
        name: 'Vanishing Act',
        width: 7200,
        height: 600,
        spawn: { x: 100, y: 450 },
        exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 300, height: 50 },
            { x: 500, y: 500, width: 200, height: 50 },
            { x: 900, y: 450, width: 200, height: 50 },
            { x: 1300, y: 500, width: 250, height: 50 },
            { x: 1750, y: 550, width: 300, height: 50 },
            { x: 2250, y: 500, width: 200, height: 50 },
            { x: 2650, y: 450, width: 200, height: 50 },
            { x: 3050, y: 500, width: 250, height: 50 },
            { x: 3500, y: 550, width: 300, height: 50 },
            { x: 4000, y: 500, width: 200, height: 50 },
            { x: 4400, y: 450, width: 200, height: 50 },
            { x: 4800, y: 500, width: 250, height: 50 },
            { x: 5250, y: 550, width: 300, height: 50 },
            { x: 5750, y: 500, width: 200, height: 50 },
            { x: 6150, y: 450, width: 200, height: 50 },
            { x: 6550, y: 500, width: 200, height: 50 },
            { x: 6850, y: 550, width: 350, height: 50 }
        ],
        disappearingPlatforms: [
            { x: 400, y: 450, width: 80, height: 30, delay: 300, respawn: 1500 },
            { x: 800, y: 400, width: 80, height: 30, delay: 300, respawn: 1500 },
            { x: 1200, y: 450, width: 80, height: 30, delay: 300, respawn: 1500 },
            { x: 2150, y: 450, width: 80, height: 30, delay: 300, respawn: 1500 },
            { x: 2550, y: 400, width: 80, height: 30, delay: 300, respawn: 1500 },
            { x: 3900, y: 450, width: 80, height: 30, delay: 300, respawn: 1500 },
            { x: 5650, y: 450, width: 80, height: 30, delay: 300, respawn: 1500 }
        ],
        timedPlatforms: [
            { x: 1600, y: 450, width: 120, height: 30, onTime: 2000, offTime: 1500 },
            { x: 2950, y: 400, width: 120, height: 30, onTime: 2000, offTime: 1500 },
            { x: 4300, y: 400, width: 120, height: 30, onTime: 2000, offTime: 1500 }
        ],
        invisiblePlatforms: [
            { x: 3400, y: 450, width: 80, height: 30, revealRadius: 100 },
            { x: 5150, y: 450, width: 80, height: 30, revealRadius: 100 }
        ]
    },
    {
        id: '1-4',
        name: 'Floor is Lava',
        width: 7200,
        height: 600,
        spawn: { x: 100, y: 400 },
        exit: { x: 7050, y: 400, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 500, width: 250, height: 100 },
            { x: 400, y: 450, width: 150, height: 50 },
            { x: 700, y: 400, width: 150, height: 50 },
            { x: 1000, y: 350, width: 150, height: 50 },
            { x: 1300, y: 400, width: 200, height: 50 },
            { x: 1650, y: 450, width: 200, height: 50 },
            { x: 2000, y: 500, width: 250, height: 100 },
            { x: 2400, y: 450, width: 150, height: 50 },
            { x: 2700, y: 400, width: 150, height: 50 },
            { x: 3000, y: 350, width: 150, height: 50 },
            { x: 3300, y: 400, width: 200, height: 50 },
            { x: 3650, y: 450, width: 200, height: 50 },
            { x: 4000, y: 500, width: 250, height: 100 },
            { x: 4400, y: 450, width: 150, height: 50 },
            { x: 4700, y: 400, width: 150, height: 50 },
            { x: 5000, y: 350, width: 150, height: 50 },
            { x: 5300, y: 400, width: 200, height: 50 },
            { x: 5650, y: 450, width: 200, height: 50 },
            { x: 6000, y: 500, width: 250, height: 100 },
            { x: 6400, y: 450, width: 150, height: 50 },
            { x: 6700, y: 500, width: 500, height: 100 }
        ],
        disappearingPlatforms: [
            { x: 550, y: 400, width: 100, height: 30, delay: 400, respawn: 2000 },
            { x: 850, y: 350, width: 100, height: 30, delay: 400, respawn: 2000 },
            { x: 1150, y: 300, width: 100, height: 30, delay: 400, respawn: 2000 },
            { x: 2550, y: 400, width: 100, height: 30, delay: 400, respawn: 2000 },
            { x: 4550, y: 400, width: 100, height: 30, delay: 400, respawn: 2000 }
        ],
        crumblingPlatforms: [
            { x: 1500, y: 350, width: 120, height: 30, crumbleTime: 800 },
            { x: 3500, y: 350, width: 120, height: 30, crumbleTime: 800 },
            { x: 5500, y: 350, width: 120, height: 30, crumbleTime: 800 }
        ],
        fakePlatforms: [
            { x: 1800, y: 400, width: 80, height: 30 },
            { x: 3800, y: 400, width: 80, height: 30 },
            { x: 5800, y: 400, width: 80, height: 30 }
        ]
    },
    {
        id: '1-5',
        name: 'Pit Boss Gauntlet',
        width: 7200,
        height: 600,
        spawn: { x: 100, y: 400 },
        exit: { x: 7050, y: 350, width: 60, height: 80 },
        isBoss: true,
        platforms: [
            { x: 0, y: 500, width: 300, height: 100 },
            { x: 450, y: 450, width: 120, height: 40 },
            { x: 720, y: 400, width: 120, height: 40 },
            { x: 990, y: 350, width: 120, height: 40 },
            { x: 1260, y: 400, width: 150, height: 40 },
            { x: 1560, y: 450, width: 150, height: 40 },
            { x: 1860, y: 500, width: 200, height: 100 },
            { x: 2200, y: 450, width: 120, height: 40 },
            { x: 2470, y: 400, width: 120, height: 40 },
            { x: 2740, y: 350, width: 120, height: 40 },
            { x: 3010, y: 300, width: 120, height: 40 },
            { x: 3280, y: 350, width: 150, height: 40 },
            { x: 3580, y: 400, width: 150, height: 40 },
            { x: 3880, y: 450, width: 200, height: 50 },
            { x: 4230, y: 400, width: 120, height: 40 },
            { x: 4500, y: 350, width: 120, height: 40 },
            { x: 4770, y: 300, width: 120, height: 40 },
            { x: 5040, y: 350, width: 150, height: 40 },
            { x: 5340, y: 400, width: 150, height: 40 },
            { x: 5640, y: 450, width: 200, height: 50 },
            { x: 5990, y: 400, width: 120, height: 40 },
            { x: 6260, y: 350, width: 120, height: 40 },
            { x: 6530, y: 400, width: 150, height: 40 },
            { x: 6830, y: 450, width: 370, height: 150 }
        ],
        disappearingPlatforms: [
            { x: 580, y: 400, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 850, y: 350, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 1120, y: 300, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 2330, y: 400, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 2600, y: 350, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 4360, y: 350, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 4630, y: 300, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 6120, y: 350, width: 80, height: 25, delay: 200, respawn: 1200 },
            { x: 6390, y: 300, width: 80, height: 25, delay: 200, respawn: 1200 }
        ],
        crumblingPlatforms: [
            { x: 1410, y: 350, width: 100, height: 25, crumbleTime: 500 },
            { x: 3430, y: 350, width: 100, height: 25, crumbleTime: 500 },
            { x: 5190, y: 300, width: 100, height: 25, crumbleTime: 500 },
            { x: 6680, y: 350, width: 100, height: 25, crumbleTime: 500 }
        ],
        timedPlatforms: [
            { x: 1710, y: 400, width: 100, height: 25, onTime: 1500, offTime: 1000 },
            { x: 3730, y: 350, width: 100, height: 25, onTime: 1500, offTime: 1000 },
            { x: 5490, y: 350, width: 100, height: 25, onTime: 1500, offTime: 1000 }
        ],
        invisiblePlatforms: [
            { x: 2060, y: 400, width: 80, height: 25, revealRadius: 80 },
            { x: 3140, y: 250, width: 80, height: 25, revealRadius: 80 },
            { x: 4900, y: 250, width: 80, height: 25, revealRadius: 80 }
        ],
        fakePlatforms: [
            { x: 1860, y: 400, width: 60, height: 25 },
            { x: 4080, y: 350, width: 60, height: 25 },
            { x: 5840, y: 400, width: 60, height: 25 }
        ]
    },
    // ========== DOOR 2: SPIKES (Levels 6-10) ==========
    {
        id: '2-1', name: 'Spike Introduction', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 400, height: 50 },
            { x: 600, y: 550, width: 300, height: 50 },
            { x: 1100, y: 550, width: 300, height: 50 },
            { x: 1600, y: 550, width: 400, height: 50 },
            { x: 2200, y: 550, width: 300, height: 50 },
            { x: 2700, y: 550, width: 300, height: 50 },
            { x: 3200, y: 550, width: 400, height: 50 },
            { x: 3800, y: 550, width: 300, height: 50 },
            { x: 4300, y: 550, width: 300, height: 50 },
            { x: 4800, y: 550, width: 400, height: 50 },
            { x: 5400, y: 550, width: 300, height: 50 },
            { x: 5900, y: 550, width: 300, height: 50 },
            { x: 6400, y: 550, width: 300, height: 50 },
            { x: 6900, y: 550, width: 300, height: 50 }
        ],
        spikes: [
            { x: 450, y: 520, width: 100, height: 30 },
            { x: 950, y: 520, width: 100, height: 30 },
            { x: 1450, y: 520, width: 100, height: 30 },
            { x: 2050, y: 520, width: 100, height: 30 },
            { x: 2550, y: 520, width: 100, height: 30 },
            { x: 3050, y: 520, width: 100, height: 30 },
            { x: 3650, y: 520, width: 100, height: 30 },
            { x: 4150, y: 520, width: 100, height: 30 },
            { x: 4650, y: 520, width: 100, height: 30 },
            { x: 5250, y: 520, width: 100, height: 30 },
            { x: 5750, y: 520, width: 100, height: 30 },
            { x: 6250, y: 520, width: 100, height: 30 },
            { x: 6750, y: 520, width: 100, height: 30 }
        ],
        risingSpikes: [
            { x: 1800, y: 550, width: 80, height: 40, triggerDistance: 150, riseSpeed: 8 },
            { x: 3400, y: 550, width: 80, height: 40, triggerDistance: 150, riseSpeed: 8 },
            { x: 5100, y: 550, width: 80, height: 40, triggerDistance: 150, riseSpeed: 8 }
        ]
    },
    {
        id: '2-2', name: 'Saw Blades', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 500, height: 50 },
            { x: 700, y: 500, width: 200, height: 50 },
            { x: 1100, y: 450, width: 200, height: 50 },
            { x: 1500, y: 500, width: 300, height: 50 },
            { x: 2000, y: 550, width: 400, height: 50 },
            { x: 2600, y: 500, width: 200, height: 50 },
            { x: 3000, y: 450, width: 200, height: 50 },
            { x: 3400, y: 500, width: 300, height: 50 },
            { x: 3900, y: 550, width: 400, height: 50 },
            { x: 4500, y: 500, width: 200, height: 50 },
            { x: 4900, y: 450, width: 200, height: 50 },
            { x: 5300, y: 500, width: 300, height: 50 },
            { x: 5800, y: 550, width: 400, height: 50 },
            { x: 6400, y: 500, width: 200, height: 50 },
            { x: 6800, y: 550, width: 400, height: 50 }
        ],
        saws: [
            { x: 550, y: 450, radius: 30, speed: 2, pathType: 'vertical', pathLength: 100 },
            { x: 1000, y: 400, radius: 30, speed: 2, pathType: 'vertical', pathLength: 100 },
            { x: 2500, y: 450, radius: 30, speed: 2, pathType: 'vertical', pathLength: 100 },
            { x: 3850, y: 400, radius: 30, speed: 3, pathType: 'horizontal', pathLength: 150 },
            { x: 5700, y: 400, radius: 30, speed: 3, pathType: 'horizontal', pathLength: 150 }
        ],
        spikes: [
            { x: 1900, y: 520, width: 80, height: 30 },
            { x: 4400, y: 470, width: 80, height: 30 },
            { x: 6300, y: 470, width: 80, height: 30 }
        ]
    },
    {
        id: '2-3', name: 'Ceiling Crushers', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 7200, height: 50 }
        ],
        ceilingCrushers: [
            { x: 400, y: 0, width: 150, height: 200, triggerDistance: 100, speed: 12, retractSpeed: 2 },
            { x: 800, y: 0, width: 150, height: 200, triggerDistance: 100, speed: 12, retractSpeed: 2 },
            { x: 1400, y: 0, width: 200, height: 250, triggerDistance: 120, speed: 15, retractSpeed: 2 },
            { x: 2000, y: 0, width: 150, height: 200, triggerDistance: 100, speed: 12, retractSpeed: 2 },
            { x: 2600, y: 0, width: 200, height: 250, triggerDistance: 120, speed: 15, retractSpeed: 2 },
            { x: 3200, y: 0, width: 150, height: 200, triggerDistance: 100, speed: 12, retractSpeed: 2 },
            { x: 3800, y: 0, width: 200, height: 250, triggerDistance: 120, speed: 15, retractSpeed: 2 },
            { x: 4400, y: 0, width: 150, height: 200, triggerDistance: 100, speed: 12, retractSpeed: 2 },
            { x: 5000, y: 0, width: 200, height: 250, triggerDistance: 120, speed: 15, retractSpeed: 2 },
            { x: 5600, y: 0, width: 150, height: 200, triggerDistance: 100, speed: 12, retractSpeed: 2 },
            { x: 6200, y: 0, width: 200, height: 250, triggerDistance: 120, speed: 15, retractSpeed: 2 }
        ],
        spikes: [
            { x: 1200, y: 520, width: 150, height: 30 },
            { x: 2400, y: 520, width: 150, height: 30 },
            { x: 3600, y: 520, width: 150, height: 30 },
            { x: 4800, y: 520, width: 150, height: 30 },
            { x: 6000, y: 520, width: 150, height: 30 }
        ]
    },
    {
        id: '2-4', name: 'Pattern Spikes', width: 7200, height: 600,
        spawn: { x: 100, y: 400 }, exit: { x: 7050, y: 400, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 500, width: 300, height: 100 },
            { x: 500, y: 500, width: 400, height: 100 },
            { x: 1100, y: 500, width: 400, height: 100 },
            { x: 1700, y: 500, width: 400, height: 100 },
            { x: 2300, y: 500, width: 400, height: 100 },
            { x: 2900, y: 500, width: 400, height: 100 },
            { x: 3500, y: 500, width: 400, height: 100 },
            { x: 4100, y: 500, width: 400, height: 100 },
            { x: 4700, y: 500, width: 400, height: 100 },
            { x: 5300, y: 500, width: 400, height: 100 },
            { x: 5900, y: 500, width: 400, height: 100 },
            { x: 6500, y: 500, width: 700, height: 100 }
        ],
        patternSpikes: [
            { x: 350, y: 470, width: 100, height: 30, pattern: [1, 0, 1, 0], interval: 1000 },
            { x: 950, y: 470, width: 100, height: 30, pattern: [0, 1, 0, 1], interval: 1000 },
            { x: 1550, y: 470, width: 100, height: 30, pattern: [1, 1, 0, 0], interval: 800 },
            { x: 2150, y: 470, width: 100, height: 30, pattern: [0, 0, 1, 1], interval: 800 },
            { x: 2750, y: 470, width: 100, height: 30, pattern: [1, 0, 0, 1], interval: 600 },
            { x: 3350, y: 470, width: 100, height: 30, pattern: [0, 1, 1, 0], interval: 600 },
            { x: 3950, y: 470, width: 100, height: 30, pattern: [1, 0, 1, 0], interval: 500 },
            { x: 4550, y: 470, width: 100, height: 30, pattern: [0, 1, 0, 1], interval: 500 },
            { x: 5150, y: 470, width: 100, height: 30, pattern: [1, 1, 0, 0], interval: 400 },
            { x: 5750, y: 470, width: 100, height: 30, pattern: [0, 0, 1, 1], interval: 400 }
        ],
        saws: [
            { x: 6350, y: 400, radius: 35, speed: 3, pathType: 'circular', pathLength: 80 }
        ]
    },
    {
        id: '2-5', name: 'Spike Boss Arena', width: 7200, height: 600,
        spawn: { x: 100, y: 400 }, exit: { x: 7050, y: 350, width: 60, height: 80 },
        isBoss: true,
        platforms: [
            { x: 0, y: 500, width: 250, height: 100 },
            { x: 400, y: 450, width: 150, height: 40 },
            { x: 700, y: 400, width: 150, height: 40 },
            { x: 1000, y: 350, width: 150, height: 40 },
            { x: 1300, y: 400, width: 200, height: 40 },
            { x: 1650, y: 450, width: 200, height: 40 },
            { x: 2000, y: 500, width: 300, height: 100 },
            { x: 2500, y: 450, width: 150, height: 40 },
            { x: 2800, y: 400, width: 150, height: 40 },
            { x: 3100, y: 350, width: 150, height: 40 },
            { x: 3400, y: 300, width: 150, height: 40 },
            { x: 3700, y: 350, width: 200, height: 40 },
            { x: 4050, y: 400, width: 200, height: 40 },
            { x: 4400, y: 450, width: 300, height: 50 },
            { x: 4900, y: 400, width: 150, height: 40 },
            { x: 5200, y: 350, width: 150, height: 40 },
            { x: 5500, y: 300, width: 150, height: 40 },
            { x: 5800, y: 350, width: 200, height: 40 },
            { x: 6150, y: 400, width: 200, height: 40 },
            { x: 6500, y: 450, width: 200, height: 40 },
            { x: 6850, y: 450, width: 350, height: 150 }
        ],
        spikes: [
            { x: 300, y: 470, width: 80, height: 30 },
            { x: 1550, y: 420, width: 80, height: 30 },
            { x: 2400, y: 470, width: 80, height: 30 },
            { x: 3600, y: 320, width: 80, height: 30 },
            { x: 5700, y: 320, width: 80, height: 30 }
        ],
        saws: [
            { x: 600, y: 350, radius: 25, speed: 3, pathType: 'vertical', pathLength: 80 },
            { x: 1200, y: 300, radius: 25, speed: 3, pathType: 'vertical', pathLength: 80 },
            { x: 2700, y: 350, radius: 30, speed: 4, pathType: 'horizontal', pathLength: 100 },
            { x: 4800, y: 350, radius: 30, speed: 4, pathType: 'horizontal', pathLength: 100 },
            { x: 6050, y: 350, radius: 25, speed: 3, pathType: 'circular', pathLength: 60 }
        ],
        ceilingCrushers: [
            { x: 1850, y: 0, width: 120, height: 180, triggerDistance: 80, speed: 15, retractSpeed: 3 },
            { x: 4300, y: 0, width: 120, height: 180, triggerDistance: 80, speed: 15, retractSpeed: 3 },
            { x: 6400, y: 0, width: 120, height: 180, triggerDistance: 80, speed: 15, retractSpeed: 3 }
        ],
        risingSpikes: [
            { x: 900, y: 400, width: 60, height: 35, triggerDistance: 100, riseSpeed: 10 },
            { x: 3000, y: 400, width: 60, height: 35, triggerDistance: 100, riseSpeed: 10 },
            { x: 5100, y: 350, width: 60, height: 35, triggerDistance: 100, riseSpeed: 10 }
        ]
    },
    // ========== DOOR 3: PUSH BLOCKS (Levels 11-15) ==========
    {
        id: '3-1', name: 'Block Basics', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 600, height: 50 },
            { x: 800, y: 550, width: 400, height: 50 },
            { x: 1400, y: 550, width: 600, height: 50 },
            { x: 2200, y: 550, width: 400, height: 50 },
            { x: 2800, y: 550, width: 600, height: 50 },
            { x: 3600, y: 550, width: 400, height: 50 },
            { x: 4200, y: 550, width: 600, height: 50 },
            { x: 5000, y: 550, width: 400, height: 50 },
            { x: 5600, y: 550, width: 600, height: 50 },
            { x: 6400, y: 550, width: 800, height: 50 }
        ],
        pushBlocks: [
            { x: 500, y: 510, width: 40, height: 40 },
            { x: 1100, y: 510, width: 40, height: 40 },
            { x: 1900, y: 510, width: 40, height: 40 },
            { x: 2500, y: 510, width: 40, height: 40 },
            { x: 3200, y: 510, width: 40, height: 40 },
            { x: 3900, y: 510, width: 40, height: 40 },
            { x: 4700, y: 510, width: 40, height: 40 },
            { x: 5300, y: 510, width: 40, height: 40 },
            { x: 6100, y: 510, width: 40, height: 40 }
        ],
        gaps: [
            { x: 600, y: 550, width: 200 },
            { x: 1200, y: 550, width: 200 },
            { x: 2000, y: 550, width: 200 },
            { x: 2600, y: 550, width: 200 },
            { x: 3400, y: 550, width: 200 },
            { x: 4000, y: 550, width: 200 },
            { x: 4800, y: 550, width: 200 },
            { x: 5400, y: 550, width: 200 },
            { x: 6200, y: 550, width: 200 }
        ]
    },
    {
        id: '3-2', name: 'Pressure Plates', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 500, height: 50 },
            { x: 700, y: 550, width: 400, height: 50 },
            { x: 1300, y: 550, width: 500, height: 50 },
            { x: 2000, y: 550, width: 400, height: 50 },
            { x: 2600, y: 550, width: 500, height: 50 },
            { x: 3300, y: 550, width: 400, height: 50 },
            { x: 3900, y: 550, width: 500, height: 50 },
            { x: 4600, y: 550, width: 400, height: 50 },
            { x: 5200, y: 550, width: 500, height: 50 },
            { x: 5900, y: 550, width: 400, height: 50 },
            { x: 6500, y: 550, width: 700, height: 50 }
        ],
        pressurePlates: [
            { x: 400, y: 540, width: 60, height: 10, targetDoor: 0 },
            { x: 1000, y: 540, width: 60, height: 10, targetDoor: 1 },
            { x: 1700, y: 540, width: 60, height: 10, targetDoor: 2 },
            { x: 2300, y: 540, width: 60, height: 10, targetDoor: 3 },
            { x: 3000, y: 540, width: 60, height: 10, targetDoor: 4 },
            { x: 3600, y: 540, width: 60, height: 10, targetDoor: 5 },
            { x: 4300, y: 540, width: 60, height: 10, targetDoor: 6 },
            { x: 4900, y: 540, width: 60, height: 10, targetDoor: 7 },
            { x: 5600, y: 540, width: 60, height: 10, targetDoor: 8 }
        ],
        doors: [
            { x: 550, y: 400, width: 30, height: 150, open: false },
            { x: 1150, y: 400, width: 30, height: 150, open: false },
            { x: 1850, y: 400, width: 30, height: 150, open: false },
            { x: 2450, y: 400, width: 30, height: 150, open: false },
            { x: 3150, y: 400, width: 30, height: 150, open: false },
            { x: 3750, y: 400, width: 30, height: 150, open: false },
            { x: 4450, y: 400, width: 30, height: 150, open: false },
            { x: 5050, y: 400, width: 30, height: 150, open: false },
            { x: 5750, y: 400, width: 30, height: 150, open: false }
        ]
    },
    {
        id: '3-3', name: 'Falling Blocks', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 7200, height: 50 }
        ],
        fallingBlocks: [
            { x: 300, y: 0, width: 80, height: 80, fallDelay: 500, respawnDelay: 3000 },
            { x: 600, y: 0, width: 80, height: 80, fallDelay: 700, respawnDelay: 3000 },
            { x: 900, y: 0, width: 80, height: 80, fallDelay: 500, respawnDelay: 3000 },
            { x: 1200, y: 0, width: 80, height: 80, fallDelay: 600, respawnDelay: 3000 },
            { x: 1500, y: 0, width: 80, height: 80, fallDelay: 400, respawnDelay: 3000 },
            { x: 1800, y: 0, width: 80, height: 80, fallDelay: 500, respawnDelay: 3000 },
            { x: 2100, y: 0, width: 100, height: 100, fallDelay: 300, respawnDelay: 2500 },
            { x: 2500, y: 0, width: 100, height: 100, fallDelay: 400, respawnDelay: 2500 },
            { x: 2900, y: 0, width: 100, height: 100, fallDelay: 300, respawnDelay: 2500 },
            { x: 3300, y: 0, width: 100, height: 100, fallDelay: 350, respawnDelay: 2500 },
            { x: 3700, y: 0, width: 100, height: 100, fallDelay: 300, respawnDelay: 2500 },
            { x: 4100, y: 0, width: 120, height: 120, fallDelay: 250, respawnDelay: 2000 },
            { x: 4500, y: 0, width: 120, height: 120, fallDelay: 300, respawnDelay: 2000 },
            { x: 4900, y: 0, width: 120, height: 120, fallDelay: 250, respawnDelay: 2000 },
            { x: 5300, y: 0, width: 120, height: 120, fallDelay: 200, respawnDelay: 2000 },
            { x: 5700, y: 0, width: 120, height: 120, fallDelay: 250, respawnDelay: 2000 },
            { x: 6100, y: 0, width: 120, height: 120, fallDelay: 200, respawnDelay: 2000 },
            { x: 6500, y: 0, width: 120, height: 120, fallDelay: 150, respawnDelay: 2000 }
        ]
    },
    {
        id: '3-4', name: 'Moving Walls', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 7200, height: 50 }
        ],
        movingWalls: [
            { x: 200, y: 100, width: 50, height: 400, speed: 2, direction: 1, minX: 200, maxX: 500 },
            { x: 800, y: 100, width: 50, height: 400, speed: 3, direction: -1, minX: 700, maxX: 1000 },
            { x: 1400, y: 100, width: 50, height: 400, speed: 2, direction: 1, minX: 1400, maxX: 1700 },
            { x: 2100, y: 100, width: 50, height: 400, speed: 3, direction: -1, minX: 1900, maxX: 2200 },
            { x: 2700, y: 100, width: 50, height: 400, speed: 4, direction: 1, minX: 2700, maxX: 3000 },
            { x: 3400, y: 100, width: 50, height: 400, speed: 4, direction: -1, minX: 3200, maxX: 3500 },
            { x: 4000, y: 100, width: 50, height: 400, speed: 5, direction: 1, minX: 4000, maxX: 4300 },
            { x: 4700, y: 100, width: 50, height: 400, speed: 5, direction: -1, minX: 4500, maxX: 4800 },
            { x: 5300, y: 100, width: 50, height: 400, speed: 6, direction: 1, minX: 5300, maxX: 5600 },
            { x: 6000, y: 100, width: 50, height: 400, speed: 6, direction: -1, minX: 5800, maxX: 6100 },
            { x: 6600, y: 100, width: 50, height: 400, speed: 7, direction: 1, minX: 6600, maxX: 6900 }
        ]
    },
    {
        id: '3-5', name: 'Block Boss Puzzle', width: 7200, height: 600,
        spawn: { x: 100, y: 400 }, exit: { x: 7050, y: 350, width: 60, height: 80 },
        isBoss: true,
        platforms: [
            { x: 0, y: 500, width: 400, height: 100 },
            { x: 600, y: 500, width: 300, height: 100 },
            { x: 1100, y: 500, width: 300, height: 100 },
            { x: 1600, y: 500, width: 300, height: 100 },
            { x: 2100, y: 500, width: 300, height: 100 },
            { x: 2600, y: 500, width: 300, height: 100 },
            { x: 3100, y: 500, width: 300, height: 100 },
            { x: 3600, y: 500, width: 300, height: 100 },
            { x: 4100, y: 500, width: 300, height: 100 },
            { x: 4600, y: 500, width: 300, height: 100 },
            { x: 5100, y: 500, width: 300, height: 100 },
            { x: 5600, y: 500, width: 300, height: 100 },
            { x: 6100, y: 500, width: 300, height: 100 },
            { x: 6600, y: 500, width: 600, height: 100 }
        ],
        pushBlocks: [
            { x: 300, y: 460, width: 40, height: 40 },
            { x: 1000, y: 460, width: 40, height: 40 },
            { x: 1800, y: 460, width: 40, height: 40 },
            { x: 2900, y: 460, width: 40, height: 40 },
            { x: 3900, y: 460, width: 40, height: 40 },
            { x: 5000, y: 460, width: 40, height: 40 }
        ],
        fallingBlocks: [
            { x: 700, y: 0, width: 90, height: 90, fallDelay: 400, respawnDelay: 2500 },
            { x: 1300, y: 0, width: 90, height: 90, fallDelay: 350, respawnDelay: 2500 },
            { x: 2300, y: 0, width: 90, height: 90, fallDelay: 300, respawnDelay: 2500 },
            { x: 3300, y: 0, width: 90, height: 90, fallDelay: 250, respawnDelay: 2000 },
            { x: 4300, y: 0, width: 90, height: 90, fallDelay: 200, respawnDelay: 2000 },
            { x: 5300, y: 0, width: 90, height: 90, fallDelay: 150, respawnDelay: 2000 }
        ],
        movingWalls: [
            { x: 500, y: 100, width: 40, height: 350, speed: 4, direction: 1, minX: 450, maxX: 550 },
            { x: 1500, y: 100, width: 40, height: 350, speed: 5, direction: -1, minX: 1450, maxX: 1550 },
            { x: 2500, y: 100, width: 40, height: 350, speed: 5, direction: 1, minX: 2450, maxX: 2550 },
            { x: 3500, y: 100, width: 40, height: 350, speed: 6, direction: -1, minX: 3450, maxX: 3550 },
            { x: 4500, y: 100, width: 40, height: 350, speed: 6, direction: 1, minX: 4450, maxX: 4550 },
            { x: 5500, y: 100, width: 40, height: 350, speed: 7, direction: -1, minX: 5450, maxX: 5550 }
        ]
    },
    // ========== DOOR 4: SPRINGS (Levels 16-20) ==========
    {
        id: '4-1', name: 'Spring Basics', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 200, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 400, height: 50 },
            { x: 600, y: 550, width: 200, height: 50 },
            { x: 1000, y: 400, width: 200, height: 50 },
            { x: 1400, y: 550, width: 200, height: 50 },
            { x: 1800, y: 350, width: 200, height: 50 },
            { x: 2200, y: 550, width: 200, height: 50 },
            { x: 2600, y: 300, width: 200, height: 50 },
            { x: 3000, y: 550, width: 200, height: 50 },
            { x: 3400, y: 250, width: 200, height: 50 },
            { x: 3800, y: 550, width: 200, height: 50 },
            { x: 4200, y: 200, width: 200, height: 50 },
            { x: 4600, y: 550, width: 200, height: 50 },
            { x: 5000, y: 300, width: 200, height: 50 },
            { x: 5400, y: 550, width: 200, height: 50 },
            { x: 5800, y: 250, width: 200, height: 50 },
            { x: 6200, y: 550, width: 200, height: 50 },
            { x: 6600, y: 350, width: 200, height: 50 },
            { x: 6900, y: 300, width: 300, height: 50 }
        ],
        springs: [
            { x: 500, y: 520, width: 60, height: 30, power: 18, type: 'green' },
            { x: 900, y: 520, width: 60, height: 30, power: 18, type: 'green' },
            { x: 1300, y: 520, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 1700, y: 520, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 2100, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 2500, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 2900, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 3300, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 3700, y: 520, width: 60, height: 30, power: 26, type: 'red' },
            { x: 4100, y: 520, width: 60, height: 30, power: 26, type: 'red' },
            { x: 4500, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 5300, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 6100, y: 520, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 6500, y: 520, width: 60, height: 30, power: 18, type: 'green' }
        ]
    },
    {
        id: '4-2', name: 'Chain Bounces', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 150, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 300, height: 50 },
            // Floor sections with springs
            { x: 400, y: 550, width: 200, height: 50 },
            { x: 700, y: 550, width: 200, height: 50 },
            { x: 1000, y: 550, width: 150, height: 50 },
            { x: 1200, y: 400, width: 150, height: 40 },
            { x: 1500, y: 550, width: 200, height: 50 },
            { x: 1800, y: 550, width: 200, height: 50 },
            { x: 2100, y: 550, width: 150, height: 50 },
            { x: 2400, y: 300, width: 150, height: 40 },
            { x: 2700, y: 550, width: 200, height: 50 },
            { x: 3000, y: 550, width: 200, height: 50 },
            { x: 3300, y: 550, width: 200, height: 50 },
            { x: 3600, y: 200, width: 150, height: 40 },
            { x: 3900, y: 550, width: 200, height: 50 },
            { x: 4200, y: 550, width: 200, height: 50 },
            { x: 4500, y: 550, width: 200, height: 50 },
            { x: 4800, y: 300, width: 150, height: 40 },
            { x: 5100, y: 550, width: 200, height: 50 },
            { x: 5400, y: 550, width: 200, height: 50 },
            { x: 5700, y: 550, width: 200, height: 50 },
            { x: 6000, y: 400, width: 150, height: 40 },
            { x: 6300, y: 550, width: 200, height: 50 },
            { x: 6600, y: 550, width: 200, height: 50 },
            { x: 6900, y: 250, width: 300, height: 50 }
        ],
        springs: [
            { x: 200, y: 520, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 500, y: 550, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 800, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 1350, y: 370, width: 50, height: 25, power: 20, type: 'yellow' },
            { x: 1700, y: 450, width: 60, height: 30, power: 24, type: 'red' },
            { x: 2100, y: 400, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 2550, y: 270, width: 50, height: 25, power: 20, type: 'yellow' },
            { x: 2900, y: 350, width: 60, height: 30, power: 24, type: 'red' },
            { x: 3300, y: 300, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 3750, y: 170, width: 50, height: 25, power: 18, type: 'green' },
            { x: 4100, y: 250, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 4500, y: 350, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 4950, y: 270, width: 50, height: 25, power: 18, type: 'green' },
            { x: 5300, y: 350, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 5700, y: 450, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 6150, y: 370, width: 50, height: 25, power: 18, type: 'green' },
            { x: 6500, y: 450, width: 60, height: 30, power: 22, type: 'yellow' }
        ]
    },
    {
        id: '4-3', name: 'Trap Springs', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 450, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 500, height: 50 },
            { x: 700, y: 550, width: 300, height: 50 },
            { x: 1200, y: 550, width: 300, height: 50 },
            { x: 1700, y: 550, width: 300, height: 50 },
            { x: 2200, y: 550, width: 300, height: 50 },
            { x: 2700, y: 550, width: 300, height: 50 },
            { x: 3200, y: 550, width: 300, height: 50 },
            { x: 3700, y: 550, width: 300, height: 50 },
            { x: 4200, y: 550, width: 300, height: 50 },
            { x: 4700, y: 550, width: 300, height: 50 },
            { x: 5200, y: 550, width: 300, height: 50 },
            { x: 5700, y: 550, width: 300, height: 50 },
            { x: 6200, y: 550, width: 300, height: 50 },
            { x: 6700, y: 550, width: 500, height: 50 }
        ],
        springs: [
            { x: 400, y: 520, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 850, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 1350, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 1850, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 2350, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 2850, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 3350, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 3850, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 4350, y: 520, width: 60, height: 30, power: 24, type: 'red' },
            { x: 4850, y: 520, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 5350, y: 520, width: 60, height: 30, power: 20, type: 'yellow' },
            { x: 5850, y: 520, width: 60, height: 30, power: 18, type: 'green' },
            { x: 6350, y: 520, width: 60, height: 30, power: 16, type: 'green' }
        ],
        trapSprings: [
            { x: 600, y: 520, width: 60, height: 30, power: 30, type: 'purple', targetSpike: true },
            { x: 1100, y: 520, width: 60, height: 30, power: 30, type: 'purple', targetSpike: true },
            { x: 1600, y: 520, width: 60, height: 30, power: 30, type: 'purple', targetSpike: true },
            { x: 2100, y: 520, width: 60, height: 30, power: 30, type: 'purple', targetSpike: true },
            { x: 2600, y: 520, width: 60, height: 30, power: 30, type: 'purple', targetSpike: true }
        ],
        ceilingSpikes: [
            { x: 550, y: 0, width: 120, height: 40 },
            { x: 1050, y: 0, width: 120, height: 40 },
            { x: 1550, y: 0, width: 120, height: 40 },
            { x: 2050, y: 0, width: 120, height: 40 },
            { x: 2550, y: 0, width: 120, height: 40 }
        ]
    },
    {
        id: '4-4', name: 'Gravity Flip', width: 7200, height: 600,
        spawn: { x: 100, y: 450 }, exit: { x: 7050, y: 100, width: 60, height: 80 },
        platforms: [
            { x: 0, y: 550, width: 400, height: 50 },
            { x: 600, y: 550, width: 200, height: 50 },
            { x: 1000, y: 50, width: 200, height: 50 },
            { x: 1400, y: 550, width: 200, height: 50 },
            { x: 1800, y: 50, width: 200, height: 50 },
            { x: 2200, y: 550, width: 200, height: 50 },
            { x: 2600, y: 50, width: 200, height: 50 },
            { x: 3000, y: 550, width: 200, height: 50 },
            { x: 3400, y: 50, width: 200, height: 50 },
            { x: 3800, y: 550, width: 200, height: 50 },
            { x: 4200, y: 50, width: 200, height: 50 },
            { x: 4600, y: 550, width: 200, height: 50 },
            { x: 5000, y: 50, width: 200, height: 50 },
            { x: 5400, y: 550, width: 200, height: 50 },
            { x: 5800, y: 50, width: 200, height: 50 },
            { x: 6200, y: 550, width: 200, height: 50 },
            { x: 6600, y: 50, width: 200, height: 50 },
            { x: 6900, y: 200, width: 300, height: 50 }
        ],
        springs: [
            { x: 300, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 700, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 1100, y: 80, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 1500, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 1900, y: 80, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 2300, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 2700, y: 80, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 3100, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 3500, y: 80, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 3900, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 4300, y: 80, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 4700, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 5100, y: 80, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 5500, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 5900, y: 80, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 6300, y: 520, width: 60, height: 30, power: 20, type: 'purple', gravityFlip: true },
            { x: 6700, y: 80, width: 60, height: 30, power: 18, type: 'green' }
        ]
    },
    {
        id: '4-5', name: 'Spring Boss Gauntlet', width: 7200, height: 600,
        spawn: { x: 100, y: 400 }, exit: { x: 7050, y: 150, width: 60, height: 80 },
        isBoss: true,
        platforms: [
            { x: 0, y: 500, width: 250, height: 100 },
            // Floor sections between elevated platforms
            { x: 350, y: 550, width: 200, height: 50 },
            { x: 600, y: 550, width: 150, height: 50 },
            { x: 800, y: 400, width: 150, height: 40 },
            { x: 1000, y: 550, width: 200, height: 50 },
            { x: 1250, y: 550, width: 200, height: 50 },
            { x: 1500, y: 300, width: 150, height: 40 },
            { x: 1700, y: 550, width: 200, height: 50 },
            { x: 1950, y: 550, width: 200, height: 50 },
            { x: 2200, y: 200, width: 150, height: 40 },
            { x: 2400, y: 550, width: 200, height: 50 },
            { x: 2650, y: 550, width: 200, height: 50 },
            { x: 2900, y: 300, width: 150, height: 40 },
            { x: 3100, y: 550, width: 200, height: 50 },
            { x: 3350, y: 550, width: 200, height: 50 },
            { x: 3600, y: 400, width: 150, height: 40 },
            { x: 3800, y: 550, width: 200, height: 50 },
            { x: 4050, y: 550, width: 200, height: 50 },
            { x: 4300, y: 300, width: 150, height: 40 },
            { x: 4500, y: 550, width: 200, height: 50 },
            { x: 4750, y: 550, width: 200, height: 50 },
            { x: 5000, y: 200, width: 150, height: 40 },
            { x: 5200, y: 550, width: 200, height: 50 },
            { x: 5450, y: 550, width: 200, height: 50 },
            { x: 5700, y: 300, width: 150, height: 40 },
            { x: 5900, y: 550, width: 200, height: 50 },
            { x: 6150, y: 550, width: 200, height: 50 },
            { x: 6400, y: 400, width: 150, height: 40 },
            { x: 6600, y: 550, width: 200, height: 50 },
            { x: 6900, y: 250, width: 300, height: 50 }
        ],
        springs: [
            { x: 150, y: 470, width: 50, height: 25, power: 22, type: 'yellow' },
            { x: 400, y: 550, width: 60, height: 30, power: 24, type: 'red' },
            { x: 650, y: 500, width: 50, height: 25, power: 20, type: 'yellow' },
            { x: 950, y: 370, width: 50, height: 25, power: 22, type: 'yellow' },
            { x: 1200, y: 450, width: 60, height: 30, power: 26, type: 'red' },
            { x: 1650, y: 270, width: 50, height: 25, power: 20, type: 'yellow' },
            { x: 1900, y: 350, width: 60, height: 30, power: 24, type: 'red' },
            { x: 2350, y: 170, width: 50, height: 25, power: 18, type: 'green' },
            { x: 2600, y: 250, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 3050, y: 270, width: 50, height: 25, power: 20, type: 'yellow' },
            { x: 3300, y: 350, width: 60, height: 30, power: 24, type: 'red' },
            { x: 3750, y: 370, width: 50, height: 25, power: 22, type: 'yellow' },
            { x: 4000, y: 450, width: 60, height: 30, power: 26, type: 'red' },
            { x: 4450, y: 270, width: 50, height: 25, power: 20, type: 'yellow' },
            { x: 4700, y: 350, width: 60, height: 30, power: 24, type: 'red' },
            { x: 5150, y: 170, width: 50, height: 25, power: 18, type: 'green' },
            { x: 5400, y: 250, width: 60, height: 30, power: 22, type: 'yellow' },
            { x: 5850, y: 270, width: 50, height: 25, power: 20, type: 'yellow' },
            { x: 6100, y: 350, width: 60, height: 30, power: 24, type: 'red' },
            { x: 6550, y: 370, width: 50, height: 25, power: 22, type: 'yellow' }
        ],
        trapSprings: [
            { x: 550, y: 550, width: 50, height: 25, power: 35, type: 'purple', targetSpike: true },
            { x: 1050, y: 420, width: 50, height: 25, power: 30, type: 'purple', targetSpike: true },
            { x: 2050, y: 300, width: 50, height: 25, power: 28, type: 'purple', targetSpike: true },
            { x: 3450, y: 420, width: 50, height: 25, power: 30, type: 'purple', targetSpike: true },
            { x: 4150, y: 300, width: 50, height: 25, power: 28, type: 'purple', targetSpike: true },
            { x: 5550, y: 320, width: 50, height: 25, power: 30, type: 'purple', targetSpike: true }
        ],
        ceilingSpikes: [
            { x: 500, y: 0, width: 100, height: 35 },
            { x: 1000, y: 0, width: 100, height: 35 },
            { x: 2000, y: 0, width: 100, height: 35 },
            { x: 3400, y: 0, width: 100, height: 35 },
            { x: 4100, y: 0, width: 100, height: 35 },
            { x: 5500, y: 0, width: 100, height: 35 }
        ],
        saws: [
            { x: 1350, y: 350, radius: 25, speed: 3, pathType: 'vertical', pathLength: 80 },
            { x: 2750, y: 250, radius: 25, speed: 3, pathType: 'vertical', pathLength: 80 },
            { x: 4850, y: 250, radius: 25, speed: 3, pathType: 'vertical', pathLength: 80 },
            { x: 6250, y: 350, radius: 25, speed: 3, pathType: 'vertical', pathLength: 80 }
        ]
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = LEVELS;
}
