        const quantumRaw = [
            ['unlockPower', 'Unlock Power', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7-2"/></svg>', 1, 'Unlock powerful multi-level upgrades', null],
            ['quantumBoost2', 'Quantum Boost II', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>', 3, 'x1.5 cosmic energy', 1.5],
            ['darkMatterGen', 'Dark Matter Generation', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>', 5, 'Generate 1% DM from reset', null],
            ['unlockMilestones', 'Unlock Milestones', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M9 20h6M10 15v5M14 15v5"/></svg>', 10, 'Unlock milestone system', null],
            ['quantumBoost', 'Quantum Boost', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 6-7 14L5 8zM5 8h14M12 2v20"/></svg>', 20, 'x2 energy & DM', 2, {boostsDM:true}],
            ['quantumSelfBoost', 'Quantum Self-Enhancement', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/></svg>', 40, 'QL boost themselves', s => s.quantumLeaps>0 ? Math.pow(s.quantumLeaps,0.1)*1.4+1 : 1, {showBoost:true, boostsQL:true}],
            ['quantumMechanics', 'Quantum Mechanics', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>', 61, 'x2 DM & energy', 2, {boostsDM:true}],
            ['universalRecover', 'Universal Recover', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19l-3-5 3-2M4 14l3 5h6l1-2M17 5l3 5-3 2M20 10l-3-5h-6l-1 2"/></svg>', 100, 'x10 energy till best record', 10, {untilBest:true}],
            ['energyLeap', 'Energy Leap', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>', 210, 'x3 cosmic energy', 3],
            ['universalBuff', 'Universal Buff', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10c2 0 4 2 4 4l6-1c2 0 4 2 4 4s-2 4-4 4H9c-2 0-4-1-4-3v-8z"/></svg>', 400, 'x3 age & x2 energy', 2, {boostsTime:true, timeMult:3}],
            ['bestRecordResonance', 'Best Record Resonance', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M9 20h6M10 15v5M14 15v5"/></svg>', 500, 'x5 energy after best', 5, {afterBest:true}],
            ['greatOne', 'Great One', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3 7 7 .5-5.5 4.5L18 21l-6-4-6 4 1.5-7L2 9.5 9 9z"/></svg>', 1000, 'x2 energy & DM', 2, {boostsDM:true}],
            ['thisIsPeak', 'This is Peak', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l6-12 4 6 3-4 5 10z"/><path d="M9 8l1.5 2M13 14l1-1"/></svg>', 1300, 'Energy boosts itself', s => Math.pow(s.cosmicEnergy,0.02)+1.2, {showBoost:true}],
            ['ohItWasSlow', 'Oh It Was Slow', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h11a5 5 0 0 0 0-10 6 6 0 0 0-11 1M14 9l5-5M19 4v5h-5"/><circle cx="14" cy="9" r="2"/></svg>', 2000, '7% DM gen & x2 QL', 2, {boostsQL:true}],
            ['youNeedTimewall', 'You Need Timewall', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14h18M9 4v5M15 4v5M6 9v5M12 9v5M18 9v5M9 14v6M15 14v6"/></svg>', 7000, 'x3 DM & energy', 3, {boostsDM:true}],
            ['actualTimewall', 'actual timewall', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14h18M9 4v5M15 4v5M6 9v5M12 9v5M18 9v5M9 14v6M15 14v6"/></svg>', 30000, 'x3 DM & energy', 3, {boostsDM:true}],
            ['wasThatUpgradeTooOp', 'was that upgrade too op?', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1.5-1 2"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>', 60000, 'x2 energy & x1.5 DM', 2, {boostsDM:true, dmMult:1.5}],
            ['improvementAgain', 'improvement again', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 9-1-1-2-2-2-4-2 3-2 5-2 7 0 4 3 7 7 7z"/></svg>', 150000, 'Awesome Boost multiplied', null],
            ['improvableBoost', 'Improvable Boost', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M3 17l5-5 4 4 7-7M16 9h3v3"/></svg>', 400000, 'x3 energy + 2% per upgrade', s => 3 + Object.values(s.upgrades).reduce((a,b)=>a+b,0)*0.02, {showBoost:true}],
            ['dontGotAlotQuantumLeaps', 'dont got alot quantum leaps upgrade?', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1.5-1 2"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>', 2e6, 'x2 energy & DM', 2, {boostsDM:true}],
            ['boostItElse', 'boost it else', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M3 17l5-5 4 4 7-7M16 9h3v3"/></svg>', 2.5e6, '^1.4 unoriginal boost effect', null],
            ['energyFromSupernova', 'Energy from Supernova', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l2.5 2.5M16 16l2.5 2.5M18.5 5.5L16 8M8 16l-2.5 2.5"/></svg>', 3e7, 'x5 cosmic energy', 5],
            ['amazingQuantumLeaps', 'AMAZING!', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 10l-1.5-2-2 1 1.5 2-2 1 2 1-1.5 2 2-1L8 12l1.5 2 2-1-1.5-2 2-1-2-1 1.5-2-2 1zM16 10l-1.5-2-2 1 1.5 2-2 1 2 1-1.5 2 2-1L16 12l1.5 2 2-1-1.5-2 2-1-2-1 1.5-2-2 1z"/></svg>', 1e8, 'Quantum leaps ^1.015', null, {powerBoostQL:1.015}],
            ['someMulti', 'some multi', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5L5 19"/></svg>', 1.5e8, 'x3 cosmic energy', 3],
            ['theTimeHasCome', 'the time has come', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="7"/><path d="M12 14l3-3M9 4h6M12 6V3"/></svg>', 2.5e8, 'x50 cosmic energy, dark matter & quantum leaps.', 50, {boostsDM:true, boostsQL:true, unlocksBodyworks:true}],
            ['completeIt', 'complete it', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M9 20h6M10 15v5M14 15v5"/></svg>', 1.5e10, 'x10 cosmic energy', 10],
            ['oneDEReach', '1DE reach', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3 7 7 .5-5.5 4.5L18 21l-6-4-6 4 1.5-7L2 9.5 9 9z"/></svg>', 4e10, 'Cosmic energy ^1.02', null, {powerBoost:1.02}],
            ['massiveBoost', 'massive boost', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l2.5 2.5M16 16l2.5 2.5M18.5 5.5L16 8M8 16l-2.5 2.5"/></svg>', 1e11, 'x25 cosmic energy', 25],
            ['completeTheChallenge', 'complete the challenge', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M9 20h6M10 15v5M14 15v5"/></svg>', 1.5e11, 'x5 cosmic energy, x25 if in degrading challenge', s => s.activeChallenge === 'degrading' ? 25 : 5, {showBoost:true}],
            ['nowWait', 'now..... wait', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12M7 3c0 4 5 7 5 9s-5 5-5 9M17 3c0 4-5 7-5 9s5 5 5 9"/></svg>', 2e12, 'x8 cosmic energy', 8],
        ];
        const dustRaw = [
            ['boost1', 'Boost I', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>', 8, 'x1.15 cosmic energy', 1.15],
            ['boost2', 'Boost II', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>', 10, 'x1.15 cosmic energy', 1.15],
            ['boost11', 'Boost I.I', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-12-7 6 6 0 0 0 12 7z"/></svg>', 12, 'x1.3 dark matter', 1.3, {boostsDM:true}],
            ['boost3', 'Boost III', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>', 20, 'x1.15 cosmic energy', 1.15],
            ['greatboost1', 'Great Boost I', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 6-7 14L5 8zM5 8h14M12 2v20"/></svg>', 25, 'x1.3 quantum leaps', 1.3, {boostsQL:true}],
            ['improve', 'Improve Collection Time', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>', 30, 'Decrease to 50 min', null],
            ['thisCanBeGenerated', 'this can be generated?', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>', 50, 'Generate 0.001 dust/sec', null]
        ];
        // Power upgrades - multi-level, cost cosmic energy
        const powerUpgrades = [
            {
                id: 'weak', name: 'Weak', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8c0-3-2-5-5-5M12 8c0-3 2-5 5-5M12 8v14M12 14l-3-2M12 16l3-2"/></svg>',
                desc: 'x1.025 cosmic energy per level',
                base: 50, priceScale: 50, priceExponent: 1.2, maxLevel: 999,
                boostText: lvl => `x${formatNumber(Math.pow(1.025, lvl))} energy`
            },
            {
                id: 'strong', name: 'Strong', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10c2 0 4 2 4 4l6-1c2 0 4 2 4 4s-2 4-4 4H9c-2 0-4-1-4-3v-8z"/></svg>',
                desc: '+0.0025 to exponent of energy, DM & quantum per level',
                base: 500, priceScale: 1000, priceExponent: 1.5, maxLevel: 999,
                boostText: lvl => `+${(0.0025*lvl).toFixed(4)} exponent`
            },
            {
                id: 'timeBased', name: 'Time Based', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12M7 3c0 4 5 7 5 9s-5 5-5 9M17 3c0 4-5 7-5 9s5 5 5 9"/></svg>',
                desc: 'Cosmic energy boost based on time since last reset',
                base: 100, priceScale: 50, priceExponent: 1.1, maxLevel: 999,
                boostText: lvl => {
                    const sec = (Date.now() - gameState.lastResetTime) / 1000;
                    let boost = Math.pow(sec, 0.25) + (0.1 + lvl / 10);
                    if (gameState.completedChallenges.chaotic) {
                        boost = Math.pow(boost, 1.5);
                    }
                    return `x${formatNumber(boost)} energy (current)`;
                }
            },
            {
                id: 'scaled', name: 'Scaled', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/></svg>',
                desc: 'Growing dark matter boost per level (+0.005/level to boost)',
                base: 500, priceScale: 150, priceExponent: 1.3, maxLevel: 999,
                boostText: lvl => {
                    if (lvl === 0) return '+0x DM';
                    const total = lvl * 0.01 + 0.005 * lvl * (lvl - 1) / 2;
                    return `+${formatNumber(total)}x DM`;
                }
            }
        ];
        // Super-logarithm (base b) — iterative version of the user-provided recursive function.
        // Used by the 'cheaper' upgrade to root power upgrade prices.
        // Clamped to a minimum of 1 so small inputs don't make prices MORE expensive.
        function slog_b(x, b) {
            let result = 0;
            while (x > 1) {
                result = 1 + result;
                x = Math.log(x) / Math.log(b);
            }
            if (x > 0 && x <= 1) {
                result = result + (x - 1);
            } else if (x <= 0) {
                result = result + (x - 1);
            }
            return Math.max(1, result);
        }
        function getPowerCost(pu, lvl) {
            if (lvl === 0) return pu.base;
            // Compute in LOG10 space to avoid overflow at high levels.
            // log10(cost) = log10(base) + exponent * log10(priceScale)
            // where exponent = (priceExponent^lvl - 1) / (priceExponent - 1)
            const exponent = (Math.pow(pu.priceExponent, lvl) - 1) / (pu.priceExponent - 1);
            let logCost = Math.log10(pu.base) + exponent * Math.log10(pu.priceScale);
            // Chaotic challenge reward: ^0.75 power upgrade prices → logCost *= 0.75
            if (gameState.completedChallenges.chaotic) {
                logCost *= 0.75;
            }
            // Calmed challenge reward: weak power upgrade cost ^0.5 → logCost *= 0.5
            if (gameState.completedChallenges.calmed && pu.id === 'weak') {
                logCost *= 0.5;
            }
            // 'cheaper' upgrade: root cost by (log10(cosmicEnergy)/10)^0.5 + 1
            // cost = cost ^ (1 / rootExp)  →  logCost /= rootExp
            if (gameState.upgrades.cheaper && logCost > 0 && gameState.cosmicEnergy > 1) {
                const rootExp = Math.pow(Math.log10(gameState.cosmicEnergy) / 10, 0.5) + 1;
                if (rootExp > 1) {
                    logCost /= rootExp;
                }
            }
            // Convert back: cost = 10^logCost, capped to avoid Infinity
            let cost;
            if (logCost > 308) {
                cost = Number.MAX_VALUE;
            } else if (logCost < 0) {
                cost = 1;
            } else {
                cost = Math.pow(10, logCost);
            }
            return Math.max(1, cost);
        }
        function getPowerLevel(id) {
            return gameState.upgrades['power_' + id] || 0;
        }
        function setPowerLevel(id, lvl) {
            gameState.upgrades['power_' + id] = lvl;
        }
        const makeUpgrade = (raw, defaults) => raw.map(([id,name,icon,cost,effect,mult,opts={}]) =>
            ({...defaults, id, name, icon, cost, effect, mult, ...opts}));
        const cosmicUpgrades = makeUpgrade(cosmicRaw, upgradeDefaults.cosmic);
        const darkMatterUpgrades = makeUpgrade(darkMatterRaw, upgradeDefaults.dm);
        const quantumUpgrades = makeUpgrade(quantumRaw, upgradeDefaults.q);
        const dustUpgrades = makeUpgrade(dustRaw, upgradeDefaults.dust);
        const allUpgrades = [...cosmicUpgrades, ...darkMatterUpgrades, ...quantumUpgrades, ...dustUpgrades];
        const getMilestoneReq = (i) => {
            const base = [10,100,1e3,1e4,1e5,5e5,2e6,1e7,5e7];
            if (i < 9) return base[i];
            const scaleReduce = gameState.upgrades.scaleReduce;
            return scaleReduce ? (1.5e8 * Math.pow(3, i-9)) / 3 : 5e8 * Math.pow(10, i-9);
        };
        const milestoneEffects = [
            'DM gen improved to 3%', 'x1.5 cosmic energy', 'x1.2 DM per milestone', 'x1.5 cosmic energy',
            'x2 quantum leaps', 'x1.5 dark matter', 'x1.2 QL per milestone', 'DM gen improved to 15%',
            'x1.5 cosmic energy', 'x2 energy & DM', 'x1.3 QL gain', 'x1.5 cosmic energy',
            'x2 dark matter', 'x1.5 all resources', 'x2 cosmic energy', 'x1.4 QL gain',
            'x3 dark matter', 'x2 all resources', 'x5 cosmic energy', 'x10 all resources'
        ];
        const notifications = [
            {key: 'trillion', threshold: 1e12, resource: 'cosmicEnergy', msg: '🌌 First trillion energy!'},
            {key: '100trillion', threshold: 1e14, resource: 'cosmicEnergy', msg: '🔬 100 trillion! Quantum unlocked!'},
            {key: 'scientific', threshold: 1e15, resource: 'cosmicEnergy', msg: '🔬 Scientific notation enabled!'},
            {key: 'ultimate', threshold: 1e40, resource: 'cosmicEnergy', msg: '🌟 ULTIMATE: 1e40 achieved!'},
            {key: 'quantumSci', threshold: 1e15, resource: 'quantumLeaps', msg: '🔬 Quantum scientific notation!'}
        ];
        function formatNumber(num, isQL = false) {
            if (!isFinite(num) || isNaN(num) || num === 0) return isQL ? '0' : '0.00';
            if (num < 0) return '-' + formatNumber(-num, isQL);
            // Scientific notation mode (from start, e.g. 1.00e+3)
            if (gameState.notationMode === 'scientific') {
                if (num < 1000) return isQL ? Math.floor(num).toString() : num.toFixed(2);
                return num.toExponential(2);
            }
            // Default mode: named tiers up to decillion (DE), then scientific
            const tiers = [
                {t:1e36,s:'',sci:true},
                {t:1e33,s:'DE'}, {t:1e30,s:'NO'}, {t:1e27,s:'OC'}, {t:1e24,s:'SP'},
                {t:1e21,s:'SX'}, {t:1e18,s:'QI'}, {t:1e15,s:'QA'},
                {t:1e12,s:'T'}, {t:1e9,s:'B'}, {t:1e6,s:'M'}, {t:1e3,s:'K'}, {t:0,s:''}
            ];
            const tier = tiers.find(t => num >= t.t);
            if (tier.sci) return num.toExponential(2);
            const val = tier.t ? num/tier.t : num;
            return (isQL && num < 1000 ? Math.floor(val) : val.toFixed(2)) + tier.s;
        }
        function setNotation(mode) {
            gameState.notationMode = mode;
            updateNotationButtons();
            updateDisplay();
            renderActiveTab();
            updateMilestones();
            showNotification(`Notation switched to ${mode === 'scientific' ? 'Scientific' : 'Default'}`);
        }
        function applySoundVolume() {
            const vol = gameState.soundVolume;
            ['bgMusic', 'quantumSFX', 'darkMatterSFX', 'challengeMusic', 'bodyworksMusic'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.volume = vol;
            });
        }
        function setSoundVolume(value) {
            gameState.soundVolume = value / 100;
            applySoundVolume();
            const valEl = document.getElementById('soundVolumeValue');
            if (valEl) valEl.textContent = value + '%';
            const slider = document.getElementById('soundVolumeSlider');
            if (slider) slider.value = value;
        }
        function updateNotationButtons() {
            const def = document.getElementById('notationDefault');
            const sci = document.getElementById('notationScientific');
            const cur = document.getElementById('currentNotation');
            if (gameState.notationMode === 'scientific') {
                sci.classList.add('active');
                def.classList.remove('active');
                if (cur) cur.textContent = 'Scientific';
            } else {
                def.classList.add('active');
                sci.classList.remove('active');
                if (cur) cur.textContent = 'Default';
            }
        }
        let showcaseTimer = null;
        function showShowcase(data) {
            const overlay = document.getElementById('showcaseOverlay');
            const modal = document.getElementById('showcaseModal');
            const content = document.getElementById('showcaseContent');
            const bgEmoji = document.getElementById('showcaseBgEmoji');
            bgEmoji.innerHTML = data.icon;
            content.innerHTML = `
                <div class="showcase-big-emoji">${data.icon}</div>
                <div class="showcase-title">${data.title}</div>
                ${data.statusText ? `<div class="showcase-status">${data.statusText}</div>` : ''}
                ${data.costText ? `<div class="showcase-cost">${data.costText}</div>` : ''}
                <div class="showcase-desc">${data.description}</div>
                ${data.boostText ? `<div class="showcase-boost">${data.boostText}</div>` : ''}
            `;
            overlay.classList.add('active');
            modal.style.animation = 'none';
            void modal.offsetHeight;
            modal.style.animation = '';
            const timerBar = document.getElementById('showcaseTimerBar');
            timerBar.style.animation = 'none';
            void timerBar.offsetHeight;
            timerBar.style.animation = '';
            clearTimeout(showcaseTimer);
            showcaseTimer = setTimeout(closeShowcase, 5000);
        }
        function closeShowcase() {
            document.getElementById('showcaseOverlay').classList.remove('active');
            clearTimeout(showcaseTimer);
        }
        function spawnGalacticStar() {
            const stars = ['<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1.5 5.5 4 8 9.5 9.5C16 13 13.5 15.5 12 21c-1.5-5.5-4-8-9.5-9.5C8 10 10.5 7.5 12 2z" stroke="none"/></svg>', '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.8 7.2L22 10l-5.5 5L18 22l-6-3.5L6 22l1.5-7L2 10l7.2-0.8z" stroke="none"/></svg>', '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.5 7h7.5l-6 4.5 2.5 7.5-6.5-4.5-6.5 4.5 2.5-7.5-6-4.5h7.5z" stroke="none"/></svg>', '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2 6 6-2-2 6 6 2-6 2 2 6-6-2-2 6-2-6-6 2 2-6-6-2 6-2-2-6 6 2z" stroke="none"/></svg>', '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21L17 7" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="18" cy="6" r="2.5" stroke="none"/><path d="M16 4l2-2M18 4l2-2M20 6l2 2" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>'];
            const star = document.createElement('div');
            star.className = 'galactic-star';
            star.innerHTML = stars[Math.floor(Math.random() * stars.length)];
            // Random edge: 0=top, 1=right, 2=bottom, 3=left
            const edge = Math.floor(Math.random() * 4);
            let startX, startY, endX, endY;
            const w = window.innerWidth, h = window.innerHeight;
            if (edge === 0) { startX = Math.random() * w; startY = -50; endX = Math.random() * w; endY = h + 50; }
            else if (edge === 1) { startX = w + 50; startY = Math.random() * h; endX = -50; endY = Math.random() * h; }
            else if (edge === 2) { startX = Math.random() * w; startY = h + 50; endX = Math.random() * w; endY = -50; }
            else { startX = -50; startY = Math.random() * h; endX = w + 50; endY = Math.random() * h; }
            star.style.left = startX + 'px';
            star.style.top = startY + 'px';
            document.body.appendChild(star);
            const duration = 1500 + Math.random() * 1000;
            const rotation = (Math.random() - 0.5) * 720;
            const anim = star.animate([
                { transform: `translate(0, 0) rotate(0deg) scale(0.5)`, opacity: 0 },
                { transform: `translate(${(endX-startX)*0.2}px, ${(endY-startY)*0.2}px) rotate(${rotation*0.2}deg) scale(1.2)`, opacity: 1, offset: 0.2 },
                { transform: `translate(${(endX-startX)*0.8}px, ${(endY-startY)*0.8}px) rotate(${rotation*0.8}deg) scale(1)`, opacity: 1, offset: 0.8 },
                { transform: `translate(${endX-startX}px, ${endY-startY}px) rotate(${rotation}deg) scale(0.5)`, opacity: 0 }
            ], { duration, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' });
            anim.onfinish = () => star.remove();
        }
        function showUpgradeShowcase(upgrade) {
            const s = gameState;
            const lvl = s.upgrades[upgrade.id] || 0;
            const isMaxed = lvl >= upgrade.maxLevel;
            const costText = isMaxed ? '✓ OWNED' : (upgrade.cost === 0 ? 'FREE' : `${formatNumber(upgrade.cost)} ${upgrade.costType.replace('cosmicEnergy','Energy').replace('darkMatter','DM').replace('quantumLeaps','QL').replace('dust','Dust')}`);
            let boostText = '';
            if (upgrade.showBoost && lvl > 0 && typeof upgrade.mult === 'function') {
                boostText = `Current Boost: x${formatNumber(upgrade.mult(s))}`;
            }
            showShowcase({
                icon: upgrade.icon,
                title: upgrade.name,
                costText,
                description: upgrade.effect,
                boostText,
                statusText: isMaxed ? '✓ MAXED' : (lvl > 0 ? `Level ${lvl}` : 'Not purchased')
            });
        }
        function showPowerShowcase(pu) {
            const lvl = getPowerLevel(pu.id);
            const cost = getPowerCost(pu, lvl);
            const isMaxed = lvl >= pu.maxLevel;
            const costText = isMaxed ? '✓ MAXED' : `${formatNumber(cost)} Energy`;
            const boostText = lvl > 0 ? pu.boostText(lvl) : '';
            showShowcase({
                icon: pu.icon,
                title: pu.name,
                costText,
                description: pu.desc,
                boostText,
                statusText: `Level ${lvl} / ${pu.maxLevel}`
            });
        }
        const challenges = [
            {
                id: 'chaotic',
                name: 'Chaotic',
                desc: 'Upgrades in Cosmic Upgrades and Dark Matter move randomly on screen. Buy ALL of them to complete the challenge.',
                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/></svg>',
                req: () => {
                    const s = gameState;
                    // Only require upgrades up to and including 'challenging' (cosmic) and 'awesomeDarkMatter' (dark matter)
                    const cosmicEnd = cosmicUpgrades.findIndex(u => u.id === 'challenging');
                    const dmEnd = darkMatterUpgrades.findIndex(u => u.id === 'awesomeDarkMatter');
                    const cosmicAll = cosmicUpgrades.slice(0, cosmicEnd + 1).every(u => (s.upgrades[u.id] || 0) > 0);
                    const dmAll = darkMatterUpgrades.slice(0, dmEnd + 1).every(u => (s.upgrades[u.id] || 0) > 0);
                    return cosmicAll && dmAll;
                },
                rewardText: '^0.75 power upgrade prices after calculation, Time Based power upgrade effect ^1.5'
            },
            {
                id: 'calmed',
                name: 'Calmed',
                desc: 'Cosmic energy is heavily weakened (^0.33) and dark matter gain is divided by 5000. Perform a Quantum Leap reset to complete the challenge.',
                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19M9 3l3 2 3-2M9 21l3-2 3 2M3 9l2 3-2 3M21 9l-2 3 2 3"/></svg>',
                req: () => false, // completed when player performs quantum leap while in challenge
                rewardText: 'Weak power upgrade cost ^0.5 after calculating, x2 cosmic energy'
            },
            {
                id: 'alot',
                name: 'alot',
                desc: 'Reach 1e71 cosmic energy. No debuffs, just a race to the target.',
                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
                req: () => gameState.cosmicEnergy >= 1e71,
                rewardText: 'x10 cosmic energy'
            }
            ,
            {
                id: 'degrading',
                name: 'degrading',
                desc: 'Every bought upgrade de-exponents cosmic energy and dark matter by -^0.005. Reach 1e33 cosmic energy.',
                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l18 10M3 12l18 0M3 17l18-10" stroke-dasharray="2 2"/><path d="M5 5l-2 2 2 2M19 5l2 2-2 2M5 19l-2-2 2-2M19 19l2-2-2-2"/></svg>',
                req: () => gameState.cosmicEnergy >= 1e33,
                rewardText: 'Every bought upgrade adds +0.0003 to cosmic energy exponent'
            }
        ];
        function isChallengeActive(id) { return gameState.activeChallenge === id; }
        function isChallengeCompleted(id) { return !!gameState.completedChallenges[id]; }
        function renderChallenges() {
            const container = document.getElementById('challengesGrid');
            if (!container) return;
            container.innerHTML = challenges.map(ch => {
                const active = isChallengeActive(ch.id);
                const completed = isChallengeCompleted(ch.id);
                let stateClass = '';
                let stateLabel = '';
                let actionBtn = '';
                if (active) {
                    stateClass = 'affordable';
                    stateLabel = 'IN PROGRESS';
                    actionBtn = `<button class="main-button" id="exitChallenge_${ch.id}" style="background:linear-gradient(135deg,#ff6b9d,#ff4757);margin-top:10px;">Exit Challenge</button>`;
                } else if (completed) {
                    stateClass = 'maxed';
                    stateLabel = '✓ COMPLETED';
                    actionBtn = `<button class="main-button" id="enterChallenge_${ch.id}" style="margin-top:10px;">Replay Challenge</button>`;
                } else {
                    stateLabel = 'NOT COMPLETED';
                    actionBtn = `<button class="main-button" id="enterChallenge_${ch.id}" style="margin-top:10px;">Enter Challenge</button>`;
                }
                return `<div class="upgrade-card ${stateClass}" style="cursor:default;">
                    <span class="upgrade-icon">${ch.icon}</span>
                    <div class="upgrade-title">${ch.name}</div>
                    <div class="upgrade-cost">${stateLabel}</div>
                    <div class="upgrade-description">${ch.desc}</div>
                    <div style="margin-top:10px;color:var(--glow-secondary);font-size:0.85rem;font-weight:bold;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M9 20h6M10 15v5M14 15v5"/></svg> Reward: ${ch.rewardText}
                    </div>
                    ${ch.id === 'degrading' && isChallengeCompleted('degrading') ? (() => { const bc = Object.values(gameState.upgrades).filter(v => v > 0).length; const ae = (0.0003 * bc).toFixed(4); return `<div style="margin-top:8px;color:#ff6b9d;font-size:0.8rem;font-weight:bold;">Current bonus: +${ae} energy exponent (${bc} upgrades)</div>`; })() : ''}
                    ${actionBtn}
                </div>`;
            }).join('');
            challenges.forEach(ch => {
                const enterBtn = document.getElementById('enterChallenge_' + ch.id);
                if (enterBtn) enterBtn.onclick = () => enterChallenge(ch.id);
                const exitBtn = document.getElementById('exitChallenge_' + ch.id);
                if (exitBtn) exitBtn.onclick = () => exitChallenge(false);
            });
        }
        function enterChallenge(id) {
            if (gameState.activeChallenge) return showNotification('Already in a challenge!');
            if (id === 'chaotic' && !gameState.challengesUnlocked) {
                return showNotification('Purchase the "challenging" upgrade first!');
            }
            gameState.activeChallenge = id;
            // Force quantum leap reset (mark as entry so it doesn't count as completion)
            gameState.enteringChallenge = true;
            performReset('quantum');
            gameState.enteringChallenge = false;
            // Pause background music AND Bodyworks, play challenge music
            const bgMusic = document.getElementById('bgMusic');
            if (!bgMusic.paused) bgMusic.pause();
            const bodyworksEnter = document.getElementById('bodyworksMusic');
            if (bodyworksEnter && !bodyworksEnter.paused) bodyworksEnter.pause();
            document.getElementById('challengeMusic').play().catch(() => {});
            showNotification('🏆 Challenge entered! Good luck.');
            renderChallenges();
            if (id === 'chaotic') startChaoticMovement();
        }
        function exitChallenge(completed) {
            const id = gameState.activeChallenge;
            if (!id) return;
            const ch = challenges.find(c => c.id === id);
            gameState.activeChallenge = null;
            if (id === 'chaotic') stopChaoticMovement();
            // Stop challenge music
            const music = document.getElementById('challengeMusic');
            music.pause();
            music.currentTime = 0;
            // Resume music: Bodyworks if 'the time has come' is owned, else bgMusic
            if (gameState.upgrades.theTimeHasCome) {
                const bw = document.getElementById('bodyworksMusic');
                if (bw) { bw.volume = gameState.soundVolume; bw.play().catch(() => {}); }
            } else if (gameState.upgrades.awakening) {
                document.getElementById('bgMusic').play().catch(() => {});
            }
            if (completed) {
                gameState.completedChallenges[id] = true;
                showNotification(`🏆 ${ch.name} Challenge COMPLETED! Reward unlocked.`);
            } else {
                showNotification(`Exited ${ch.name} challenge.`);
            }
            renderChallenges();
            updateDisplay();
        }
        function checkChallengeCompletion() {
            if (!gameState.activeChallenge) return;
            const ch = challenges.find(c => c.id === gameState.activeChallenge);
            if (ch && ch.req()) {
                exitChallenge(true);
            }
        }
        // Chaotic challenge: upgrades fly around via CSS animations (applied in renderUpgrades)
        function startChaoticMovement() {
            renderActiveTab();
        }
        function stopChaoticMovement() {
            renderActiveTab();
        }
        function showNotification(msg) {
            const notif = document.getElementById('notification');
            notif.textContent = msg;
            notif.classList.add('show');
            setTimeout(() => notif.classList.remove('show'), 3000);
        }
        function checkNotifications() {
            notifications.forEach(n => {
                if (!gameState.shown[n.key] && gameState[n.resource] >= n.threshold) {
                    gameState.shown[n.key] = true;
                    showNotification(n.msg);
                }
            });
        }
        function getDustTime() {
            const base = gameState.upgrades.improve ? 50*60*1000 : 60*60*1000;
            return base / Math.pow(1.08, gameState.upgrades.df_dustValueTime || 0);
        }
        function getDustGain() { return 10 + Math.floor(gameState.dustCollections/10)*2 + 2 * (gameState.upgrades.df_dustValueTime || 0); }
        function canCollectDust() { return Date.now() - gameState.lastDustCollection >= getDustTime(); }
        function collectDust() {
            if (!canCollectDust()) return showNotification('Dust not ready!');
            const gain = getDustGain();
            gameState.dust += gain;
            gameState.dustCollections++;
            gameState.lastDustCollection = Date.now();
            showNotification(`✨ Collected ${gain} Dust! (#${gameState.dustCollections})`);
            updateDisplay();
        }
        function updateDustButton() {
            const btn = document.getElementById('collectDustBtn');
            if (canCollectDust()) {
                btn.disabled = false;
                btn.textContent = `✨ Collect ${getDustGain()} Dust (Ready!)`;
            } else {
                btn.disabled = true;
                const remaining = getDustTime() - (Date.now() - gameState.lastDustCollection);
                const h = Math.floor(remaining/3600000), m = Math.floor((remaining%3600000)/60000), s = Math.floor((remaining%60000)/1000);
                btn.textContent = ` Collect Dust (${h}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')})`;
            }
        }
