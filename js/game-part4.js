        function saveGame() {
            try {
                localStorage.setItem('cosmicUpgradeTree', JSON.stringify({...gameState, lastSaveTime: Date.now()}));
            } catch(e) {}
        }
        function loadGame() {
            try {
                const saved = localStorage.getItem('cosmicUpgradeTree');
                if (!saved) return;
                const savedState = JSON.parse(saved);
                const offlineTime = Date.now() - (savedState.lastSaveTime || Date.now());
                gameState = {...gameState, ...savedState};
                if (gameState.lastDustCollection === 0) gameState.lastDustCollection = Date.now() - getDustTime();
                if (!gameState.lastResetTime) gameState.lastResetTime = Date.now();
                if (!gameState.lastRespec) gameState.lastRespec = 0;
                // Show power tab if unlocked
                if (gameState.upgrades.unlockPower) {
                    document.querySelector('[data-tab="power"]').style.display = 'block';
                }
                // Show challenges tab if permanently unlocked or currently in a challenge
                if (gameState.challengesUnlocked || gameState.activeChallenge) {
                    document.querySelector('[data-tab="challenges"]').style.display = 'block';
                }
                // Apply saved sound volume
                applySoundVolume();
                setSoundVolume(Math.round(gameState.soundVolume * 100));
                    if (offlineTime > 5000) {
                    const offlineSec = offlineTime / 1000;
                    const mults = calculateMultipliers();
                    // Offline progress at 2x normal rate (was /5 at 10x/sec, now ×2 at 1x/sec)
                    const offlineEnergy = gameState.energyGeneration * mults.energy * offlineSec * 2;
                    const offlineAge = offlineSec * mults.time * 2;
                    gameState.cosmicEnergy += offlineEnergy;
                    gameState.universeAge += offlineAge;
                    if (gameState.upgrades.darkMatterGen) {
                        const potential = Math.pow(gameState.cosmicEnergy, 0.13) + 1;
                        let genRate = 0.01;
                        const mCount = gameState.milestones.filter(m=>m).length;
                        if (mCount >= 1) genRate += 0.02;
                        if (gameState.upgrades.ohItWasSlow) genRate += 0.04;
                        if (mCount >= 8) genRate += 0.08;
                        gameState.darkMatter += (potential * genRate * mults.darkMatter * offlineSec) / 5;
                    }
                    if (gameState.upgrades.thisCanBeGenerated) gameState.dust += 0.001 * offlineSec;
                    const hrs = Math.floor(offlineTime/3600000), mins = Math.floor((offlineTime%3600000)/60000);
                    showNotification(`Welcome back! Offline ${hrs}h ${mins}m. Gained ${formatNumber(offlineEnergy)} Energy`);
                }
                updateDisplay();
                renderActiveTab();
                updateMilestones();
                updateNotationButtons();
                updateRespecButton();
                renderChallenges();
            } catch(e) {}
        }
        let cosmicMusicStarted = false;
        function startCosmicMusic() {
            if (cosmicMusicStarted) return;
            // Don't start background music while in a challenge
            if (gameState.activeChallenge) return;
            // Don't start bgMusic if 'the time has come' is owned (Bodyworks replaces it)
            if (gameState.upgrades.theTimeHasCome) return;
            const bgMusic = document.getElementById('bgMusic');
            bgMusic.volume = gameState.soundVolume;
            const tryPlay = () => {
                cosmicMusicStarted = true;
                bgMusic.play().catch(() => {
                    cosmicMusicStarted = false;
                });
            };
            if (bgMusic.readyState >= 2) {
                tryPlay();
            } else {
                bgMusic.addEventListener('canplay', tryPlay, { once: true });
                bgMusic.load();
            }
        }
        function checkMusicState() {
            // If Bodyworks ('the time has come') is unlocked, manage it + challenge music
            if (gameState.upgrades.theTimeHasCome) {
                const bodyworks = document.getElementById('bodyworksMusic');
                const challengeMusic = document.getElementById('challengeMusic');
                const bgMusicC = document.getElementById('bgMusic');
                // Always ensure bgMusic is NOT playing when Bodyworks is active
                if (bgMusicC && !bgMusicC.paused) bgMusicC.pause();
                if (gameState.activeChallenge) {
                    // In a challenge: pause Bodyworks, ensure challenge music plays
                    if (bodyworks && !bodyworks.paused) bodyworks.pause();
                    if (challengeMusic && challengeMusic.paused) {
                        challengeMusic.volume = gameState.soundVolume;
                        challengeMusic.play().catch(() => {});
                    }
                } else {
                    // Not in a challenge: pause challenge music, ensure Bodyworks plays
                    if (challengeMusic && !challengeMusic.paused) challengeMusic.pause();
                    if (bodyworks && bodyworks.paused) {
                        bodyworks.volume = gameState.soundVolume;
                        bodyworks.play().catch(() => {});
                    }
                }
                return; // Don't run normal bgMusic checks while Bodyworks is active
            }

            // If in a challenge, ensure challenge music is playing (browser may have paused it)
            if (gameState.activeChallenge) {
                const challengeMusic = document.getElementById('challengeMusic');
                if (challengeMusic.paused) {
                    challengeMusic.play().catch(() => {});
                }
                return;
            }
            // Not in challenge — ensure background music is playing if awakening was bought
            const bgMusic = document.getElementById('bgMusic');
            if (gameState.upgrades.awakening && bgMusic.paused) {
                bgMusic.play().catch(() => {});
            }
        }
        function init() {
                        const starsContainer = document.getElementById('stars');
            // Apply saved colors + regenerate stars with saved count
            if (gameState.starCount !== undefined) {
                const ssSlider = document.getElementById('starsSlider');
                if (ssSlider) ssSlider.value = gameState.starCount;
                const ssVal = document.getElementById('starsValue');
                if (ssVal) ssVal.textContent = gameState.starCount;
            }
            // Star shape SVGs (same family as dust field, minus the plus/cross)
            // Filled so they glow as solid shapes; inherit color via currentColor.
            const starShapes = [
                '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 3c1 4.5 2.5 6 7 7-4.5 1-6 2.5-7 7-1-4.5-2.5-6-7-7 4.5-1 6-2.5 7-7z"/></svg>',
                '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3 6 6 4-6 4-3 6-3-6-6-4 6-4z"/></svg>',
                '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="12" cy="12" r="2.5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>'
            ];
            // Soft nebula clouds (3 colors, drifting slowly)
            const nebulae = [
                {cls: 'cyan', size: 300, top: '10%',  left: '5%',   delay: 0},
                {cls: 'pink', size: 250, top: '60%',  left: '70%',  delay: 5},
                {cls: 'gold', size: 200, top: '40%',  left: '40%',  delay: 10},
                {cls: 'cyan', size: 180, top: '75%',  left: '15%',  delay: 7},
            ];
            nebulae.forEach(n => {
                const el = document.createElement('div');
                el.className = 'nebula ' + n.cls;
                el.style.width = el.style.height = n.size + 'px';
                el.style.top = n.top;
                el.style.left = n.left;
                el.style.animationDelay = n.delay + 's';
                starsContainer.appendChild(el);
            });
            // Multi-layer parallax starfield
            // Layer configs: [count, sizeRange, layerClass, colorWeights, shapeChance]
            //   shapeChance = probability a star gets an SVG shape (only near layer, since
            //   shapes are invisible at far/mid sizes).
            const layers = [
                {count: Math.round((gameState.starCount !== undefined ? gameState.starCount : 155) * 80 / 155),  sizeMin: 0.5, sizeMax: 1.5, layer: 'far',  colors: ['white','white','white','cyan','pink','gold'], shapeChance: 0},
                {count: Math.round((gameState.starCount !== undefined ? gameState.starCount : 155) * 50 / 155),  sizeMin: 1.5, sizeMax: 2.5, layer: 'mid',  colors: ['white','white','cyan','pink','gold'],         shapeChance: 0},
                {count: Math.max(0, (gameState.starCount !== undefined ? gameState.starCount : 155) - Math.round((gameState.starCount !== undefined ? gameState.starCount : 155) * 80 / 155) - Math.round((gameState.starCount !== undefined ? gameState.starCount : 155) * 50 / 155)),  sizeMin: 3,   sizeMax: 6,   layer: 'near', colors: ['white','cyan','pink','gold'],                 shapeChance: 0.6},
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
                        // SVG shape — sized in px so the shape detail is visible
                        star.innerHTML = starShapes[Math.floor(Math.random() * starShapes.length)];
                        star.style.width = star.style.height = size + 'px';
                    } else {
                        // Plain circle dot
                        star.style.width = star.style.height = size + 'px';
                    }
                    starsContainer.appendChild(star);
                }
            });
            // Periodic shooting stars
            function spawnShootingStar() {
                const ss = document.createElement('div');
                ss.className = 'shooting-star';
                ss.style.left = Math.random() * 60 + '%';
                ss.style.top = Math.random() * 40 + '%';
                const duration = 1.2 + Math.random() * 0.8;
                ss.style.animation = `shoot ${duration}s ease-out forwards`;
                starsContainer.appendChild(ss);
                setTimeout(() => ss.remove(), duration * 1000 + 100);
                // Schedule the next one (random 4-12 seconds)
                setTimeout(spawnShootingStar, 4000 + Math.random() * 8000);
            }
            setTimeout(spawnShootingStar, 3000 + Math.random() * 4000);
            document.getElementById('dataReset').onclick = () => performReset('bigBang');
            document.getElementById('darkMatterReset').onclick = () => performReset('darkMatter');
            document.getElementById('notationDefault').onclick = () => setNotation('default');
            document.getElementById('notationScientific').onclick = () => setNotation('scientific');
            document.getElementById('soundVolumeSlider').oninput = (e) => setSoundVolume(parseInt(e.target.value));
            // Wire up stars slider
            const starsSliderEl = document.getElementById('starsSlider');
            if (starsSliderEl) starsSliderEl.oninput = (e) => setStarCount(parseInt(e.target.value));
            // Wire up tickrate slider
            const tickrateSliderEl = document.getElementById('tickrateSlider');
            if (tickrateSliderEl) tickrateSliderEl.oninput = (e) => setTickrate(parseInt(e.target.value));
            if (tickrateSliderEl) tickrateSliderEl.value = gameState.tickrate || 1;
            const tickrateValEl = document.getElementById('tickrateValue');
            if (tickrateValEl) tickrateValEl.textContent = gameState.tickrate || 1;
            // Wire up font dropdown
            const fontSelectEl = document.getElementById('fontSelect');
            if (fontSelectEl) {
                fontSelectEl.onchange = (e) => setFont(e.target.value);
                if (gameState.selectedFont) fontSelectEl.value = gameState.selectedFont;
            }
            // Apply saved font
            if (gameState.selectedFont) document.body.style.fontFamily = gameState.selectedFont;


            document.getElementById('quantumLeap').onclick = () => performReset('quantum');
            document.getElementById('collectDustBtn').onclick = collectDust;
            function showDustFieldShowcase(dfu) {
                const lvl = getDFLevel(dfu.id);
                const cost = getDFCost(dfu);
                const isMaxed = lvl >= dfu.maxLevel;
                showShowcase({
                    icon: dfu.icon,
                    title: dfu.name,
                    costText: isMaxed ? '✓ MAXED' : `${formatNumber(cost)} Sparkles`,
                    description: dfu.desc,
                    statusText: `Level ${lvl} / ${dfu.maxLevel}`
                });
            }
            function handleShowcaseClick(e) {
                const scBtn = e.target.closest('.showcase-btn');
                if (!scBtn) return false;
                const type = scBtn.dataset.scType;
                const id = scBtn.dataset.scId;
                if (type === 'upgrade') {
                    const upgrade = allUpgrades.find(u => u.id === id);
                    if (upgrade) showUpgradeShowcase(upgrade);
                } else if (type === 'power') {
                    const pu = powerUpgrades.find(p => p.id === id);
                    if (pu) showPowerShowcase(pu);
                } else if (type === 'dustfield') {
                    const dfu = dustFieldUpgrades.find(d => d.id === id);
                    if (dfu) showDustFieldShowcase(dfu);
                }
                return true;
            }
            document.getElementById('showcaseClose').onclick = closeShowcase;
            document.getElementById('showcaseOverlay').onclick = (e) => {
                if (e.target === e.currentTarget) closeShowcase();
            };
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeShowcase();
            });
            document.querySelectorAll('.tab').forEach(tab => {
                tab.onclick = () => {
                    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
                    tab.classList.add('active');
                    document.getElementById(tab.dataset.tab).classList.add('active');
                    // Re-render the newly active tab so its upgrades are up to date
                    renderActiveTab();
                };
            });
            document.querySelectorAll('.upgrades-grid').forEach(grid => {
                grid.onclick = (e) => {
                    if (handleShowcaseClick(e)) return;
                    const card = e.target.closest('.upgrade-card');
                    if (!card || card.classList.contains('maxed')) return;
                    const upgrade = allUpgrades.find(u => u.id === card.dataset.id);
                    if (upgrade) buyUpgrade(upgrade);
                    const powerId = card.dataset.powerId || card.closest('[data-power-id]')?.dataset.powerId;
                };
            });
            // Power upgrade click handler
            document.getElementById('powerUpgrades').onclick = (e) => {
                if (handleShowcaseClick(e)) return;
                const card = e.target.closest('.power-card');
                if (!card || card.classList.contains('maxed')) return;
                const pu = powerUpgrades.find(p => p.id === card.dataset.powerId);
                if (pu) buyPowerUpgrade(pu);
            };
            // Dust field minigame
            const dustField = document.getElementById('dustField');
            const dustFieldUpgrades = [
                {id: 'df_value', name: 'Value', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9zM3 9h18M9 3l-3 6 6 12 6-12-3-6"/></svg>', desc: '+0.2 sparkles per click per level', base: 72, priceScale: 1.6, maxLevel: 10},
                {id: 'df_spawn', name: 'Spawn Time', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 13l4-4M9 3h6"/></svg>', desc: '/1.12 spawn time per level', base: 48, priceScale: 1.5, maxLevel: 8},
                {id: 'df_greater', name: 'Greater', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M3 17l5-5 4 4 7-7M16 9h3v3"/></svg>', desc: 'x1.2 sparkle size & +1 max sparkles per level', base: 84, priceScale: 1.8, maxLevel: 7},
                {id: 'df_dustValueTime', name: 'Dust Value & Time', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>', desc: '+2 dust on collect & /1.08 collect time per level', base: 120, priceScale: 1.4, maxLevel: 10}
            ];
            function getDFLevel(id) { return gameState.upgrades[id] || 0; }
            function getDFCost(dfu) { return Math.floor(dfu.base * Math.pow(dfu.priceScale, getDFLevel(dfu.id))); }
            function getSparkleValue() { return 1 + 0.2 * getDFLevel('df_value'); }
            function getDustSpawnInterval() { return 2000 / Math.pow(1.12, getDFLevel('df_spawn')); }
            function getDustMaxSparkles() { return 10 + getDFLevel('df_greater'); }
            function getDustSparkleSize() { return 1 + 0.2 * getDFLevel('df_greater'); }
            function updateDustFieldText() {
                const el = document.getElementById('dustFieldValue');
                if (el) el.textContent = getSparkleValue().toFixed(2);
            }
            function renderDustFieldUpgrades() {
                const container = document.getElementById('dustFieldUpgrades');
                container.innerHTML = dustFieldUpgrades.map(dfu => {
                    const lvl = getDFLevel(dfu.id);
                    const cost = getDFCost(dfu);
                    const canAfford = gameState.sparkles >= cost && lvl < dfu.maxLevel;
                    const isMaxed = lvl >= dfu.maxLevel;
                    return `<div class="power-card ${canAfford?'affordable':''} ${isMaxed?'maxed':''}" data-df-id="${dfu.id}">
                        <button class="showcase-btn" data-sc-type="dustfield" data-sc-id="${dfu.id}">🔍 Showcase</button>
                        <span class="upgrade-icon">${dfu.icon}</span>
                        <div class="upgrade-title">${dfu.name}</div>
                        <div class="power-level">Level ${lvl}/${dfu.maxLevel}</div>
                        <div class="upgrade-cost">${isMaxed?'MAXED':`${formatNumber(cost)} Sparkles`}</div>
                        <div class="upgrade-description">${dfu.desc}</div>
                    </div>`;
                }).join('');
            }
            document.getElementById('dustFieldUpgrades').onclick = (e) => {
                if (handleShowcaseClick(e)) return;
                const card = e.target.closest('.power-card');
                if (!card || card.classList.contains('maxed')) return;
                const dfu = dustFieldUpgrades.find(d => d.id === card.dataset.dfId);
                if (!dfu) return;
                const lvl = getDFLevel(dfu.id);
                const cost = getDFCost(dfu);
                if (gameState.sparkles < cost || lvl >= dfu.maxLevel) return;
                gameState.sparkles -= cost;
                gameState.upgrades[dfu.id] = lvl + 1;
                showNotification(`💎 ${dfu.name} Level ${lvl + 1}!`);
                // Restart spawn timer with new interval
                clearInterval(spawnTimer);
                spawnTimer = setInterval(spawnSparkle, getDustSpawnInterval());
                updateDisplay();
                renderDustFieldUpgrades();
                updateDustFieldText();
            };
                        const dustSparkleIcons = ['<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1 4.5 2.5 6 7 7-4.5 1-6 2.5-7 7-1-4.5-2.5-6-7-7 4.5-1 6-2.5 7-7z" stroke="none"/></svg>', '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3 6 6 4-6 4-3 6-3-6-6-4 6-4z" stroke="none"/></svg>', '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8z" stroke="none"/></svg>', '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5" stroke="none"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>'];
            function spawnSparkle() {
                const sparkles = dustField.querySelectorAll('.dust-sparkle:not(.pop)');
                if (sparkles.length >= getDustMaxSparkles()) return;
                const el = document.createElement('div');
                el.className = 'dust-sparkle';
                el.innerHTML = dustSparkleIcons[Math.floor(Math.random() * dustSparkleIcons.length)];
                const size = getDustSparkleSize();
                el.style.fontSize = (1.5 * size) + 'rem';
                el.style.left = (5 + Math.random() * 85) + '%';
                el.style.top = (5 + Math.random() * 85) + '%';
                el.onclick = (e) => {
                    e.stopPropagation();
                    gameState.sparkles += getSparkleValue();
                    el.classList.add('pop');
                    setTimeout(() => el.remove(), 200);
                    updateDisplay();
                };
                dustField.appendChild(el);
            }
            let spawnTimer = setInterval(spawnSparkle, getDustSpawnInterval());
            spawnSparkle();
            renderDustFieldUpgrades();
            updateDustFieldText();
            // Converter buttons
            document.getElementById('convertToDust').onclick = () => {
                if (gameState.sparkles < 55) return showNotification('Need 55 Sparkles!');
                const converts = Math.floor(gameState.sparkles / 55);
                gameState.sparkles -= converts * 55;
                gameState.dust += converts;
                showNotification(`💫 Converted ${converts * 55} Sparkles to ${converts} Dust!`);
                updateDisplay();
            };
            document.getElementById('convertToMulti').onclick = () => {
                if (gameState.sparkles < 1) return showNotification('Need at least 1 Sparkle!');
                const amount = Math.floor(gameState.sparkles);
                gameState.sparkles -= amount;
                gameState.totalSparklesConverted += amount;
                const multi = Math.pow(gameState.totalSparklesConverted / 100 + 1, 0.85);
                showNotification(`🔥 Converted ${amount} Sparkles to Multi! (x${formatNumber(multi)} energy)`);
                updateDisplay();
            };
            function canRespec() {
                return Date.now() - gameState.lastRespec >= 60000;
            }
            function updateRespecButton() {
                const btn = document.getElementById('respecBtn');
                if (canRespec()) {
                    btn.disabled = false;
                    btn.textContent = '🔄 Respec';
                } else {
                    const remaining = Math.ceil((60000 - (Date.now() - gameState.lastRespec)) / 1000);
                    btn.disabled = true;
                    btn.textContent = `🔄 Respec (${remaining}s)`;
                }
            }
            function performRespec() {
                if (!canRespec()) return showNotification('Respec on cooldown!');
                const s = gameState;
                let refundedSparkles = 0;
                let refundedDust = 0;
                // 1. Refund dust upgrades (cost dust only — skip cosmic-energy-cost ones like 'challenging')
                dustUpgrades.forEach(u => {
                    if (u.costType !== 'dust') return;
                    const lvl = s.upgrades[u.id] || 0;
                    if (lvl > 0) {
                        refundedDust += u.cost * lvl;
                        s.upgrades[u.id] = 0;
                    }
                });
                // 2. Refund dust field upgrades (cost sparkles, scale with level)
                dustFieldUpgrades.forEach(dfu => {
                    const lvl = s.upgrades[dfu.id] || 0;
                    for (let i = 0; i < lvl; i++) {
                        refundedSparkles += Math.floor(dfu.base * Math.pow(dfu.priceScale, i));
                    }
                    s.upgrades[dfu.id] = 0;
                });
                // 3. Refund sparkles converted to CS multi
                refundedSparkles += s.totalSparklesConverted;
                s.totalSparklesConverted = 0;
                // Apply refunds
                s.sparkles += refundedSparkles;
                s.dust += refundedDust;
                s.lastRespec = Date.now();
                showNotification(`🔄 Respec complete! +${formatNumber(refundedSparkles)} Sparkles, +${formatNumber(refundedDust)} Dust`);
                updateDisplay();
                renderActiveTab();
                renderDustFieldUpgrades();
                updateDustFieldText();
                updateRespecButton();
            }
            document.getElementById('respecBtn').onclick = performRespec;
            // ===== Test tab: single-currency reset buttons (upgrades, milestones and stats are kept) =====
            function testResetCurrency(key, label, initial) {
                gameState[key] = initial;
                saveGame();
                updateDisplay();
                showNotification(`Test: ${label} reset!`);
            }
            document.getElementById('testResetAge').onclick = () => testResetCurrency('universeAge', 'Universe Age', 0);
            document.getElementById('testResetEnergy').onclick = () => testResetCurrency('cosmicEnergy', 'Cosmic Energy', 1);
            document.getElementById('testResetDarkMatter').onclick = () => testResetCurrency('darkMatter', 'Dark Matter', 0);
            document.getElementById('testResetQuantum').onclick = () => testResetCurrency('quantumLeaps', 'Quantum Leap', 0);
            loadGame();
            // Restart spawn timer with saved upgrade levels
            clearInterval(spawnTimer);
            spawnTimer = setInterval(spawnSparkle, getDustSpawnInterval());
            renderDustFieldUpgrades();
            updateDustFieldText();
            if (gameState.upgrades.awakening || gameState.activeChallenge) {
                document.addEventListener('click', function resumeAudio() {
                    // Play the correct audio based on challenge state
                    if (gameState.activeChallenge) {
                        const bgMusic = document.getElementById('bgMusic');
                        if (!bgMusic.paused) bgMusic.pause();
                        const bwInit = document.getElementById('bodyworksMusic');
                        if (bwInit && !bwInit.paused) bwInit.pause();
                        document.getElementById('challengeMusic').play().catch(() => {});
                    } else if (gameState.upgrades.theTimeHasCome) {
                        const bwInit = document.getElementById('bodyworksMusic');
                        if (bwInit) { bwInit.volume = gameState.soundVolume; bwInit.play().catch(() => {}); }
                    } else {
                        startCosmicMusic();
                    }
                    document.removeEventListener('click', resumeAudio);
                }, {once: true});
            }
            renderActiveTab();
            updateDisplay();
            updateMilestones();
            updateNotationButtons();
            renderChallenges();
            // Resume active challenge on reload
            if (gameState.activeChallenge === 'chaotic') {
                startChaoticMovement();
                // Challenge music will be started by the click listener or checkMusicState
                const bgMusic = document.getElementById('bgMusic');
                if (!bgMusic.paused) bgMusic.pause();
            }
            // Start game loop with saved tickrate (default 1x/sec)
            setTickrate(gameState.tickrate || 1);
            setInterval(renderActiveTab, 5000);
            setInterval(saveGame, 10000);
            setInterval(checkMusicState, 5000);
            setInterval(updateRespecButton, 1000);
            setInterval(function() { if (getActiveTabId() === 'challenges') renderChallenges(); }, 5000);
        }
        window.onload = init;