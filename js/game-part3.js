        function calculateMultipliers() {
            let mults = {energy: 1, darkMatter: 1, quantum: 1, time: 1};
            const s = gameState;
            allUpgrades.forEach(u => {
                const lvl = s.upgrades[u.id] || 0;
                if (lvl === 0) return;
                if (typeof u.mult === 'number') {
                    mults.energy *= Math.pow(u.mult, lvl);
                    if (u.boostsDM) mults.darkMatter *= Math.pow(u.dmMult || u.mult, lvl);
                    if (u.boostsQL) mults.quantum *= Math.pow(u.qlMult || u.mult, lvl);
                    if (u.boostsTime) mults.time *= Math.pow(u.timeMult || u.mult, lvl);
                } else if (typeof u.mult === 'function') {
                    const boost = u.mult(s);
                    if (u.boostsDM || u.alsoBoostsDM && u.alsoBoostsDM(s)) mults.darkMatter *= boost;
                    if (u.boostsQL) mults.quantum *= boost;
                    if (u.boostsTime) mults.time *= boost;
                    if (!u.boostsDM && !u.boostsQL && !u.boostsTime) mults.energy *= boost;
                }
                if (u.untilBest && s.cosmicEnergy >= s.bestCosmicEnergy) mults.energy /= u.mult;
                if (u.afterBest && s.cosmicEnergy >= s.bestCosmicEnergy) mults.energy *= u.mult;
                if (u.givesInstantDust && !s[`received_${u.id}`]) {
                    s.dust += u.givesInstantDust;
                    s[`received_${u.id}`] = true;
                }
            });
            let mCount = s.milestones.filter(m=>m).length;
            if (mCount > 1) mults.energy *= Math.pow(1.5, mCount - 1);
            if (mCount >= 3) mults.darkMatter *= Math.pow(1.2, mCount - 1);
            if (mCount >= 6) mults.darkMatter *= 1.5;
            if (mCount >= 7) mults.quantum *= Math.pow(1.2, mCount - 4);
            if (mCount >= 5) mults.quantum *= 2;
            if (s.upgrades.allInOne) {
                mults.energy *= 1.15; mults.darkMatter *= 1.15; mults.quantum *= 1.15;
                const tBoost = Math.pow(s.universeAge/20000, 0.55)/9+1;
                mults.energy *= tBoost; mults.darkMatter *= tBoost; mults.quantum *= tBoost; mults.time *= tBoost;
                mults.energy *= Math.pow(s.cosmicEnergy, 0.005)+1;
                mults.darkMatter *= Math.pow(s.darkMatter, 0.005)+1;
                mults.quantum *= Math.pow(Math.max(s.quantumLeaps,1), 0.006)+1;
                mults.energy = Math.pow(mults.energy, 1.005);
                mults.darkMatter = Math.pow(mults.darkMatter, 1.005);
                mults.quantum = Math.pow(mults.quantum, 1.005);
                const oomBonus = Math.floor(Math.log10(Math.max(s.cosmicEnergy,1))/2);
                if (oomBonus > 0) { mults.darkMatter *= Math.pow(1.01, oomBonus); mults.quantum *= Math.pow(1.01, oomBonus); }
                mults.energy *= s.cosmicEnergy < s.bestCosmicEnergy ? 1.1 : 1.2;
                const ageOOMs = Math.log10(Math.max(s.universeAge, 1));
                mults.time *= Math.pow(1.03, ageOOMs);
                const ageBoost = Math.pow(s.cosmicEnergy*s.darkMatter*Math.max(s.quantumLeaps,1), 0.001)+1;
                mults.time *= ageBoost;
            }
            // Calmed challenge reward: x2 cosmic energy
            if (s.completedChallenges.calmed) {
                mults.energy *= 2;
            }
            // alot challenge reward: x10 cosmic energy
            if (s.completedChallenges.alot) {
                mults.energy *= 10;
            }
            if (s.upgrades.deserved) mults.energy = Math.pow(mults.energy, 1.03);
            if (s.upgrades.NICE) mults.energy = Math.pow(mults.energy, 1.04);
            if (s.upgrades.deserved2) mults.darkMatter = Math.pow(mults.darkMatter, 1.02);
            if (s.upgrades.awesomeDarkMatter) mults.darkMatter = Math.pow(mults.darkMatter, 1.025);
            if (s.upgrades.amazingQuantumLeaps) mults.quantum = Math.pow(mults.quantum, 1.015);
            // Power upgrades
            // Weak: x1.025 energy per level
            const weakLvl = getPowerLevel('weak');
            if (weakLvl > 0) mults.energy *= Math.pow(1.025, weakLvl);
            // Strong: +0.0025 exponent to energy, DM, quantum per level
            const strongLvl = getPowerLevel('strong');
            if (strongLvl > 0) {
                const exp = 1 + 0.0025 * strongLvl;
                mults.energy = Math.pow(mults.energy, exp);
                mults.darkMatter = Math.pow(mults.darkMatter, exp);
                mults.quantum = Math.pow(mults.quantum, exp);
            }
            // Time Based: (time^0.25) + (0.1 + lvl/10) boost to energy
            const timeLvl = getPowerLevel('timeBased');
            if (timeLvl > 0) {
                const sec = (Date.now() - s.lastResetTime) / 1000;
                let boost = Math.pow(sec, 0.25) + (0.1 + timeLvl / 10);
                // Chaotic challenge reward: Time Based effect ^1.5
                if (s.completedChallenges.chaotic) {
                    boost = Math.pow(boost, 1.5);
                }
                mults.energy *= boost;
            }
            // Scaled: growing DM boost
            const scaledLvl = getPowerLevel('scaled');
            if (scaledLvl > 0) {
                const total = scaledLvl * 0.01 + 0.005 * scaledLvl * (scaledLvl - 1) / 2;
                mults.darkMatter *= (1 + total);
            }
            // Sparkles converted multiplier
            if (s.totalSparklesConverted >= 1) {
                mults.energy *= Math.pow(s.totalSparklesConverted / 100 + 1, 0.85);
            }
            if (s.universeAge >= 1000) mults.time /= Math.pow(Math.pow(s.universeAge, 0.21), 0.95) + 1;
            if (s.universeAge >= 1200) mults.time /= 1.5;
            // Calmed challenge debuff: cosmic energy ^0.33 and dark matter gain /5000 (applied LAST so nothing overrides it)
            if (s.activeChallenge === 'calmed') {
                mults.energy = Math.pow(mults.energy, 0.33);
                mults.darkMatter /= 5000;
            }
            // 1DE reach upgrade: cosmic energy ^1.02
            if (s.upgrades.oneDEReach) mults.energy = Math.pow(mults.energy, 1.02);
            // Degrading challenge: count bought upgrades for debuff/reward math
            const boughtUpgradeCount = Object.values(s.upgrades).filter(v => v > 0).length;
            // Degrading challenge debuff: each bought upgrade de-exponents energy & DM by 0.005
            if (s.activeChallenge === 'degrading') {
                const degradeExp = Math.max(0.01, 1 - 0.005 * boughtUpgradeCount);
                mults.energy = Math.pow(mults.energy, degradeExp);
                mults.darkMatter = Math.pow(mults.darkMatter, degradeExp);
            }
            // Degrading challenge reward: each bought upgrade adds +0.0003 to energy exponent
            if (s.completedChallenges.degrading) {
                const rewardExp = 1 + 0.0003 * boughtUpgradeCount;
                mults.energy = Math.pow(mults.energy, rewardExp);
            }
            return mults;
        }
        function calcDarkMatterGain() {
            const base = Math.pow(gameState.cosmicEnergy, 0.13) / 1.8 + 1;
            return base * calculateMultipliers().darkMatter;
        }
        function calcQuantumLeapGain() {
            const base = Math.pow(gameState.darkMatter, 0.1) + 1;
            return Math.floor(base * calculateMultipliers().quantum);
        }
        function performReset(type) {
            const s = gameState;
            const now = Date.now();
            if (type === 'bigBang') {
                if (now - s.bigBangLastClick > 10000) s.bigBangClicks = 0;
                s.bigBangClicks++;
                s.bigBangLastClick = now;
                if (s.bigBangClicks < 5) return showNotification(`${5-s.bigBangClicks} more clicks needed!`);
                s.bigBangClicks = 0;
                const dustUpgradeIds = dustUpgrades.map(u => u.id);
                const persistentUpgrades = darkMatterUpgrades.filter(u => u.persistent && s.upgrades[u.id]).map(u => u.id);
                const preserved = {};
                dustUpgradeIds.forEach(id => { if (s.upgrades[id]) preserved[id] = s.upgrades[id]; });
                ['df_value','df_spawn','df_greater','df_dustValueTime'].forEach(id => { if (s.upgrades[id]) preserved[id] = s.upgrades[id]; });
                persistentUpgrades.forEach(id => { if (s.upgrades[id]) preserved[id] = s.upgrades[id]; });
                Object.assign(s, {cosmicEnergy:1, energyGeneration:0, universeAge:0, darkMatter:0, quantumLeaps:0, totalQuantumLeaps:0, upgrades:preserved, milestones:[], challengesUnlocked:false, activeChallenge:null, completedChallenges:{}});
                s.lastResetTime = Date.now();
                document.querySelector('[data-tab="dark-matter"]').style.display = 'none';
                document.querySelector('[data-tab="quantum"]').style.display = 'none';
                document.querySelector('[data-tab="power"]').style.display = 'none';
                document.querySelector('[data-tab="challenges"]').style.display = 'none';
                document.getElementById('darkMatterReset').style.display = 'none';
                document.getElementById('quantumLeap').style.display = 'none';
                showNotification('🗑️ Data Reset Complete!');
            }
            if (type === 'darkMatter') {
                if (s.cosmicEnergy < 500000) return showNotification('Need 500K cosmic energy!');
                const gain = calcDarkMatterGain();
                s.darkMatter += gain;
                s.cosmicEnergy = 1; s.energyGeneration = 0; s.universeAge = 0;
                cosmicUpgrades.forEach(u => s.upgrades[u.id] = 0);
                s.lastResetTime = Date.now();
                const sfx = document.getElementById('darkMatterSFX');
                if (sfx) { sfx.currentTime = 0; sfx.play().catch(() => {}); }
                showNotification(` Dark Matter! +${formatNumber(gain)} Dark Matter`);
            }
            if (type === 'quantum') {
                // Entry reset bypasses the 50K requirement; player-initiated quantum leap requires it
                if (s.darkMatter < 50000 && !s.enteringChallenge) return showNotification('Need 50K dark matter!');
                // Calmed challenge: completing via quantum leap (but not during entry)
                const wasInCalmed = s.activeChallenge === 'calmed' && !s.enteringChallenge;
                const gain = (wasInCalmed || s.enteringChallenge) ? 0 : calcQuantumLeapGain();
                s.quantumLeaps += gain;
                s.totalQuantumLeaps += gain;
                s.cosmicEnergy = 1; s.energyGeneration = 0; s.universeAge = 0; s.darkMatter = 0;
                const persistentUpgrades = darkMatterUpgrades.filter(u => u.persistent && s.upgrades[u.id]).map(u => u.id);
                [...cosmicUpgrades, ...darkMatterUpgrades].forEach(u => {
                    if (!u.persistent || !s.upgrades[u.id]) s.upgrades[u.id] = 0;
                });
                s.lastResetTime = Date.now();
                updateMilestones();
                const sfx = document.getElementById('quantumSFX');
                if (sfx) { sfx.currentTime = 0; sfx.play().catch(() => {}); }
                if (wasInCalmed) {
                    s.activeChallenge = null;
                    s.completedChallenges.calmed = true;
                    const music = document.getElementById('challengeMusic');
                    music.pause();
                    music.currentTime = 0;
                    if (gameState.upgrades.awakening) {
                        document.getElementById('bgMusic').play().catch(() => {});
                    }
                    showNotification('🏆 Calmed Challenge COMPLETED! Reward unlocked.');
                    renderChallenges();
                } else {
                    showNotification(`🔮 Quantum Leap! +${formatNumber(gain, true)} QL`);
                }
            }
            updateDisplay();
            renderActiveTab();
        }
        function setFont(fontFamily) {
            gameState.selectedFont = fontFamily;
            document.body.style.fontFamily = fontFamily;
            const sel = document.getElementById('fontSelect');
            if (sel) sel.value = fontFamily;
            saveGame();
        }
        let gameLoopInterval = null;
        function setTickrate(tps) {
            tps = Math.max(1, Math.min(25, tps));
            gameState.tickrate = tps;
            const el = document.getElementById('tickrateValue');
            if (el) el.textContent = tps;
            const slider = document.getElementById('tickrateSlider');
            if (slider) slider.value = tps;
            // Restart the gameLoop interval with the new rate
            if (gameLoopInterval) clearInterval(gameLoopInterval);
            gameLoopInterval = setInterval(gameLoop, Math.round(1000 / tps));
            saveGame();
        }
        function setStarCount(count) {
            gameState.starCount = count;
            const el = document.getElementById('starsValue');
            if (el) el.textContent = count;
            const slider = document.getElementById('starsSlider');
            if (slider) slider.value = count;
            // Regenerate starfield
            const container = document.getElementById('stars');
            if (container) {
                // Remove existing stars + nebulas + shooting stars
                container.innerHTML = '';
                regenerateStars(container, count);
            }
            saveGame();
        }
        function regenerateStars(container, total) {
            // Distribute total across 3 layers proportionally (original: 80/50/25 = 155)
            const farCount = Math.round(total * 80 / 155);
            const midCount = Math.round(total * 50 / 155);
            const nearCount = Math.max(0, total - farCount - midCount);
            const starShapes = [
                '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 3c1 4.5 2.5 6 7 7-4.5 1-6 2.5-7 7-1-4.5-2.5-6-7-7 4.5-1 6-2.5 7-7z"/></svg>',
                '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3 6 6 4-6 4-3 6-3-6-6-4 6-4z"/></svg>',
                '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="12" cy="12" r="2.5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>'
            ];
            const nebulae = [
                {cls:'cyan', size:300, top:'10%', left:'5%', delay:0},
                {cls:'pink', size:250, top:'60%', left:'70%', delay:5},
                {cls:'gold', size:200, top:'40%', left:'40%', delay:10},
                {cls:'cyan', size:180, top:'75%', left:'15%', delay:7},
            ];
            nebulae.forEach(n => {
                const el = document.createElement('div');
                el.className = 'nebula ' + n.cls;
                el.style.width = el.style.height = n.size + 'px';
                el.style.top = n.top; el.style.left = n.left;
                el.style.animationDelay = n.delay + 's';
                container.appendChild(el);
            });
            const layers = [
                {count: farCount,  sizeMin:0.5, sizeMax:1.5, layer:'far',  colors:['white','white','white','cyan','pink','gold'], shapeChance:0},
                {count: midCount,  sizeMin:1.5, sizeMax:2.5, layer:'mid',  colors:['white','white','cyan','pink','gold'],         shapeChance:0},
                {count: nearCount, sizeMin:3,   sizeMax:6,   layer:'near', colors:['white','cyan','pink','gold'],                 shapeChance:0.6},
            ];
            layers.forEach(layer => {
                for (let i = 0; i < layer.count; i++) {
                    const color = layer.colors[Math.floor(Math.random() * layer.colors.length)];
                    const size = Math.random() * (layer.sizeMax - layer.sizeMin) + layer.sizeMin;
                    const useShape = layer.shapeChance > 0 && Math.random() < layer.shapeChance;
                    const star = document.createElement('div');
                    star.className = 'star ' + layer.layer + ' ' + color + (useShape ? ' shaped' : '');
                    star.style.left = Math.random() * 100 + '%';
                    star.style.top = Math.random() * 100 + '%';
                    star.style.animationDelay = Math.random() * 4 + 's';
                    star.style.animationDuration = (Math.random() * 2 + (layer.layer === 'far' ? 3 : layer.layer === 'mid' ? 2.5 : 2)) + 's';
                    if (useShape) {
                        star.innerHTML = starShapes[Math.floor(Math.random() * starShapes.length)];
                    }
                    star.style.width = star.style.height = size + 'px';
                    container.appendChild(star);
                }
            });
        }
        function triggerTheTimeHasComeEffect() {
            const overlay = document.getElementById('timeHasComeOverlay');
            const textEl = document.getElementById('timeHasComeText');
            if (!overlay || !textEl) return;
            // Fade to black
            overlay.classList.add('active');
            // Switch music immediately to Bodyworks
            const bgMusic = document.getElementById('bgMusic');
            const challengeMusic = document.getElementById('challengeMusic');
            const bodyworks = document.getElementById('bodyworksMusic');
            if (!bgMusic.paused) bgMusic.pause();
            if (!challengeMusic.paused) challengeMusic.pause();
            if (bodyworks) {
                bodyworks.volume = gameState.soundVolume;
                bodyworks.play().catch(() => {});
            }
            // Phase 1: 'The time has come.' (1s → 3s)
            setTimeout(() => {
                textEl.textContent = 'The time has come.';
                textEl.classList.add('visible');
            }, 1000);
            setTimeout(() => {
                textEl.classList.remove('visible');
            }, 3000);
            // Phase 2: 'New feature is coming soon so.' (5s → 8s) — 2s gap after phase 1
            setTimeout(() => {
                textEl.textContent = 'New feature is coming soon so.';
                textEl.classList.add('visible');
            }, 5000);
            setTimeout(() => {
                textEl.classList.remove('visible');
            }, 8000);
            // Fade back to normal at 9s
            setTimeout(() => {
                overlay.classList.remove('active');
                overlay.classList.add('fading-back');
                setTimeout(() => overlay.classList.remove('fading-back'), 1000);
            }, 9000);
        }
        function buyUpgrade(upgrade) {
            const s = gameState;
            const lvl = s.upgrades[upgrade.id] || 0;
            if (lvl >= upgrade.maxLevel) return;
            // Safeguard: 'the time has come' cannot be purchased during a challenge
            if (upgrade.id === 'theTimeHasCome' && gameState.activeChallenge) {
                return showNotification('this cannot happen in this state');
            }
            const currency = s[upgrade.costType === 'cosmicEnergy' ? 'cosmicEnergy' : upgrade.costType === 'darkMatter' ? 'darkMatter' : upgrade.costType === 'dust' ? 'dust' : 'quantumLeaps'];
            if (currency < upgrade.cost) return;
            s[upgrade.costType === 'cosmicEnergy' ? 'cosmicEnergy' : upgrade.costType === 'darkMatter' ? 'darkMatter' : upgrade.costType === 'dust' ? 'dust' : 'quantumLeaps'] -= upgrade.cost;
            s.upgrades[upgrade.id] = lvl + 1;
            if (upgrade.startGeneration && lvl === 0) {
                s.energyGeneration = 1;
                startCosmicMusic();
            }
            if (upgrade.id === 'unlockMilestones') updateMilestones();
            if (upgrade.id === 'unlockPower') {
                document.querySelector('[data-tab="power"]').style.display = 'block';
            }
            if (upgrade.id === 'challenging') {
                gameState.challengesUnlocked = true;
                document.querySelector('[data-tab="challenges"]').style.display = 'block';
                showNotification('🏆 The Chaotic challenge is now permanently unlocked!');
            }
            if (upgrade.id === 'theTimeHasCome') {
                triggerTheTimeHasComeEffect();
            }
            showNotification(`✨ Purchased ${upgrade.name}!`);
            updateDisplay();
            renderActiveTab();
        }
        function buyPowerUpgrade(pu) {
            const s = gameState;
            const lvl = getPowerLevel(pu.id);
            if (lvl >= pu.maxLevel) return;
            const cost = getPowerCost(pu, lvl);
            if (s.cosmicEnergy < cost) return;
            s.cosmicEnergy -= cost;
            setPowerLevel(pu.id, lvl + 1);
            showNotification(`⚡ ${pu.name} Level ${lvl + 1}!`);
            updateDisplay();
            renderPowerUpgrades();
        }
        function gameLoop() {
            const s = gameState;
            const tps = gameState.tickrate || 1;
            s.bestCosmicEnergy = Math.max(s.bestCosmicEnergy, s.cosmicEnergy);
            const mults = calculateMultipliers();
            let eventBoost = 1;
            if (s.upgrades.galacticEvents) {
                // 'forgotten' upgrade: 30% chance, x60 boost; otherwise 15% chance, x30 boost
                const geChance = (s.upgrades.forgotten ? 0.30 : 0.15) / tps;
                const geBoost = s.upgrades.forgotten ? 60 : 30;
                if (Math.random() < geChance) {
                    eventBoost = geBoost;
                    // 'forgotten' upgrade: limit to 1 star per second
                    if (s.upgrades.forgotten) {
                        if (!s._lastForgottenStar || Date.now() - s._lastForgottenStar >= 1000) {
                            spawnGalacticStar();
                            s._lastForgottenStar = Date.now();
                        }
                    } else {
                        spawnGalacticStar();
                    }
                }
            }
            // Divide gains by tickrate so per-second rate stays constant
            const energyGain = Math.min(s.energyGeneration * mults.energy * eventBoost / tps, 1e100);
            const ageGain = Math.min(1 * mults.time / tps, 1000);
            s.cosmicEnergy = Math.min(s.cosmicEnergy + energyGain, 1e308);
            s.universeAge = Math.min(s.universeAge + ageGain, 1e100);
            if (s.upgrades.darkMatterGen) {
                const potential = Math.pow(s.cosmicEnergy, 0.13) + 1;
                let genRate = 0.01;
                const mCount = s.milestones.filter(m=>m).length;
                if (mCount >= 1) genRate += 0.02;
                if (s.upgrades.ohItWasSlow) genRate += 0.04;
                if (mCount >= 8) genRate += 0.08;
                s.darkMatter += potential * genRate * mults.darkMatter / tps;
            }
            if (s.upgrades.thisCanBeGenerated) s.dust += 0.001 / tps;
            checkNotifications();
            checkChallengeCompletion();
            updateDisplay();
        }
        function updateDisplay() {
            const s = gameState;
            const mults = calculateMultipliers();
            document.getElementById('cosmicEnergy').textContent = formatNumber(s.cosmicEnergy);
            document.getElementById('energyGeneration').textContent = formatNumber(s.energyGeneration * mults.energy) + '/sec';
            document.getElementById('universeAge').textContent = formatNumber(s.universeAge) + ' eons';
            document.getElementById('ageGeneration').textContent = formatNumber(1 * mults.time) + ' eons/sec';
            document.getElementById('darkMatter').textContent = formatNumber(s.darkMatter);
            document.getElementById('quantumLeaps').textContent = formatNumber(s.quantumLeaps, true);
            document.getElementById('dustAmount').textContent = formatNumber(s.dust);
            document.getElementById('sparklesAmount').textContent = formatNumber(s.sparkles);
            document.getElementById('dustCollections').textContent = s.dustCollections;
            const sparkleMulti = s.totalSparklesConverted >= 1 ? Math.pow(s.totalSparklesConverted / 100 + 1, 0.85) : 1;
            const sparkleMultiEl = document.getElementById('sparkleMultiValue');
            if (sparkleMultiEl) sparkleMultiEl.textContent = 'x' + formatNumber(sparkleMulti);
            const convertToDustBtn = document.getElementById('convertToDust');
            if (convertToDustBtn) convertToDustBtn.textContent = `💫 55 Sparkles → 1 Dust (${Math.floor(s.sparkles/55)}x)`;
            updateDustButton();
            const darkMatterBtn = document.getElementById('darkMatterReset');
            const quantumBtn = document.getElementById('quantumLeap');
            const darkMatterText = darkMatterBtn.querySelector('.reset-text');
            const quantumText = quantumBtn.querySelector('.reset-text');
            if (s.cosmicEnergy >= 1000) {
                darkMatterBtn.style.display = 'flex';
                document.querySelector('[data-tab="dark-matter"]').style.display = 'block';
                const canDarkMatter = s.cosmicEnergy >= 500000;
                darkMatterBtn.disabled = !canDarkMatter;
                darkMatterBtn.classList.toggle('affordable', canDarkMatter);
                darkMatterText.textContent = canDarkMatter ? `Dark Matter (${formatNumber(calcDarkMatterGain())} DM)` : 'Need 500K Energy';
            }
            if (s.darkMatter >= 100 || s.upgrades.unlockQuantumForever) {
                quantumBtn.style.display = 'flex';
                document.querySelector('[data-tab="quantum"]').style.display = 'block';
                const canQuantum = s.darkMatter >= 50000;
                quantumBtn.disabled = !canQuantum;
                quantumBtn.classList.toggle('affordable', canQuantum);
                quantumText.textContent = canQuantum ? `Quantum Leap (${formatNumber(calcQuantumLeapGain(), true)} QL)` : 'Need 50K DM';
            }
        }
        function renderUpgrades(containerId, upgrades) {
            const s = gameState;
            const container = document.getElementById(containerId);
            const currencyMap = {cosmicEnergy: s.cosmicEnergy, darkMatter: s.darkMatter, quantumLeaps: s.quantumLeaps, dust: s.dust};
            const isChaotic = s.activeChallenge === 'chaotic' && (containerId === 'cosmicUpgrades' || containerId === 'darkMatterUpgrades');
            const visibleUpgrades = upgrades.filter((u, i) => i === 0 || (s.upgrades[upgrades[i-1].id] || 0) > 0);
            container.innerHTML = visibleUpgrades.map(u => {
                const lvl = s.upgrades[u.id] || 0;
                const currency = currencyMap[u.costType];
                const canAfford = currency >= u.cost && lvl < u.maxLevel && (u.cost > 0 || u.cost === 0);
                const isMaxed = lvl >= u.maxLevel;
                let boostText = '';
                if (u.showBoost && lvl > 0 && typeof u.mult === 'function') {
                    boostText = ` <span style="color:#4fd3a7">(Current: x${formatNumber(u.mult(s))})</span>`;
                }
                let chaoticStyle = '';
                if (isChaotic) {
                    const pattern = Math.floor(Math.random() * 6) + 1;
                    const duration = (1.2 + Math.random() * 2).toFixed(2);
                    const delay = (Math.random() * duration).toFixed(2);
                    const timing = Math.random() < 0.5 ? 'ease-in-out' : 'linear';
                    chaoticStyle = ` style="animation: chaoticFly${pattern} ${duration}s ${timing} infinite; animation-delay: -${delay}s; transition: none;"`;
                }
                return `<div class="upgrade-card ${canAfford?'affordable':''} ${isMaxed?'maxed':''}" data-id="${u.id}"${chaoticStyle}>
                    <button class="showcase-btn" data-sc-type="upgrade" data-sc-id="${u.id}">🔍 Showcase</button>
                    <span class="upgrade-icon">${u.icon}</span>
                    <div class="upgrade-title">${u.name}${lvl>0?'✓':''}</div>
                    <div class="upgrade-cost">${isMaxed?'OWNED':u.cost===0?'FREE':`${formatNumber(u.cost)} ${u.costType.replace('cosmicEnergy','Energy').replace('darkMatter','DM').replace('quantumLeaps','QL').replace('dust','Dust')}`}</div>
                    <div class="upgrade-description">${u.effect}${boostText}</div>
                </div>`;
            }).join('');
        }
        function renderPowerUpgrades() {
            const s = gameState;
            const container = document.getElementById('powerUpgrades');
            container.innerHTML = powerUpgrades.map(pu => {
                const lvl = getPowerLevel(pu.id);
                const cost = getPowerCost(pu, lvl);
                const canAfford = s.cosmicEnergy >= cost && lvl < pu.maxLevel;
                const isMaxed = lvl >= pu.maxLevel;
                const boost = lvl > 0 ? pu.boostText(lvl) : '';
                return `<div class="power-card ${canAfford?'affordable':''} ${isMaxed?'maxed':''}" data-power-id="${pu.id}">
                    <button class="showcase-btn" data-sc-type="power" data-sc-id="${pu.id}">🔍 Showcase</button>
                    <span class="upgrade-icon">${pu.icon}</span>
                    <div class="upgrade-title">${pu.name}</div>
                    <div class="power-level">Level ${lvl}/${pu.maxLevel}</div>
                    <div class="upgrade-cost">${isMaxed?'MAXED':`${formatNumber(cost)} Energy`}</div>
                    <div class="upgrade-description">${pu.desc}</div>
                    ${boost ? `<div style="color:#4fd3a7;margin-top:8px;font-weight:bold;">${boost}</div>` : ''}
                </div>`;
            }).join('');
        }
        function renderAllUpgrades() {
            renderUpgrades('cosmicUpgrades', cosmicUpgrades);
            renderUpgrades('darkMatterUpgrades', darkMatterUpgrades);
            renderUpgrades('quantumUpgrades', quantumUpgrades);
            renderUpgrades('dustUpgrades', dustUpgrades);
            renderPowerUpgrades();
        }
        // Performance: only render the currently active tab (not all 5 grids).
        // Used by periodic intervals and post-purchase re-renders to avoid
        // rebuilding 109+ DOM elements when only ~20 are visible.
        function getActiveTabId() {
            const active = document.querySelector('.tab-content.active');
            return active ? active.id : null;
        }
        function renderActiveTab() {
            const tabId = getActiveTabId();
            if (!tabId) return;
            switch (tabId) {
                case 'cosmic-research': renderUpgrades('cosmicUpgrades', cosmicUpgrades); break;
                case 'dark-matter':     renderUpgrades('darkMatterUpgrades', darkMatterUpgrades); break;
                case 'quantum':         renderUpgrades('quantumUpgrades', quantumUpgrades); break;
                case 'dust':            renderUpgrades('dustUpgrades', dustUpgrades); break;
                case 'power':           renderPowerUpgrades(); break;
                case 'challenges':      renderChallenges(); break;
                // settings: nothing to render
            }
        }
        function updateMilestones() {
            if (!gameState.upgrades.unlockMilestones) return;
            const container = document.getElementById('milestones');
            const s = gameState;
            container.innerHTML = '<h3 style="color:#64ffda;margin-bottom:20px;text-align:center;">🏆 MILESTONES</h3>' +
                Array.from({length: 20}, (_, i) => {
                    const req = getMilestoneReq(i);
                    const completed = s.totalQuantumLeaps >= req;
                    if (!s.milestones[i]) s.milestones[i] = completed;
                    return `<div class="milestone ${completed?'completed':''}">
                        <div class="milestone-title">Milestone ${i+1} ${completed?'✓':''}</div>
                        <div>Requirement: ${formatNumber(req)} total QL</div>
                        <div>Effect: ${milestoneEffects[i]}</div>
                        <div>Progress: ${formatNumber(s.totalQuantumLeaps)}/${formatNumber(req)}</div>
                    </div>`;
                }).join('');
        }
