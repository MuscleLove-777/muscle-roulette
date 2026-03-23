// ===== MUSCLE ROULETTE - game.js =====

(function () {
  'use strict';

  // ===== CONFIG =====
  const NUM_SEGMENTS = 10;
  const SEGMENT_ANGLE = (2 * Math.PI) / NUM_SEGMENTS;
  const IMAGES_PATH = 'images/';

  // Segment colors (alternating neon theme)
  const SEGMENT_COLORS = [
    '#ff2d7b', '#1a1a3e',
    '#00e5ff', '#1a1a3e',
    '#b44dff', '#1a1a3e',
    '#ff6b9d', '#1a1a3e',
    '#ffd700', '#1a1a3e',
  ];

  // Rarity by segment index
  const RARITIES = [
    { label: '★ COMMON / コモン', cls: 'common' },
    { label: '★★ UNCOMMON / アンコモン', cls: 'uncommon' },
    { label: '★ COMMON / コモン', cls: 'common' },
    { label: '★★★ RARE / レア', cls: 'rare' },
    { label: '★ COMMON / コモン', cls: 'common' },
    { label: '★★ UNCOMMON / アンコモン', cls: 'uncommon' },
    { label: '★★★★ EPIC / エピック', cls: 'epic' },
    { label: '★ COMMON / コモン', cls: 'common' },
    { label: '★★ UNCOMMON / アンコモン', cls: 'uncommon' },
    { label: '★★★★★ LEGENDARY / レジェンダリー', cls: 'legendary' },
  ];

  // Workout challenges (bilingual)
  const CHALLENGES = [
    { ja: '腕立て20回やれ！', en: 'Do 20 push-ups!' },
    { ja: 'スクワット30回！', en: 'Do 30 squats!' },
    { ja: 'プランク60秒キープ！', en: 'Hold a plank for 60 seconds!' },
    { ja: 'バーピー10回！', en: 'Do 10 burpees!' },
    { ja: 'ジャンピングジャック40回！', en: 'Do 40 jumping jacks!' },
    { ja: '腹筋25回！', en: 'Do 25 sit-ups!' },
    { ja: 'ランジ片足15回ずつ！', en: '15 lunges per leg!' },
    { ja: 'マウンテンクライマー20回！', en: 'Do 20 mountain climbers!' },
    { ja: 'ダイヤモンド腕立て10回！', en: 'Do 10 diamond push-ups!' },
    { ja: 'ウォールシット45秒！', en: 'Wall sit for 45 seconds!' },
    { ja: 'ハイニー30秒！', en: 'High knees for 30 seconds!' },
    { ja: 'トライセップディップ15回！', en: 'Do 15 tricep dips!' },
    { ja: 'カーフレイズ40回！', en: 'Do 40 calf raises!' },
    { ja: 'サイドプランク左右30秒ずつ！', en: 'Side plank 30s each side!' },
    { ja: 'スーパーマンホールド30秒！', en: 'Superman hold for 30 seconds!' },
    { ja: 'グルートブリッジ20回！', en: 'Do 20 glute bridges!' },
    { ja: 'パイクプッシュアップ10回！', en: 'Do 10 pike push-ups!' },
    { ja: '片足スクワット5回ずつ！', en: '5 pistol squats per leg!' },
    { ja: 'インチワーム8回！', en: 'Do 8 inchworms!' },
    { ja: 'ジャンプスクワット15回！', en: 'Do 15 jump squats!' },
    { ja: 'デッドバグ20回！', en: 'Do 20 dead bugs!' },
    { ja: 'ベアクロール30秒！', en: 'Bear crawl for 30 seconds!' },
  ];

  // Muscle facts (bilingual)
  const FACTS = [
    { ja: '人間の体には600以上の筋肉がある！', en: 'The human body has over 600 muscles!' },
    { ja: '舌は体の中で最も柔軟な筋肉の一つ。', en: 'The tongue is one of the most flexible muscles.' },
    { ja: '笑うだけで17の筋肉を使う！', en: 'Smiling uses 17 muscles!' },
    { ja: '大殿筋は体の中で最大の筋肉。', en: 'The gluteus maximus is the largest muscle.' },
    { ja: '心臓は一日に10万回以上拍動する筋肉。', en: 'The heart beats over 100,000 times a day.' },
    { ja: '筋肉は脂肪より1.2倍重い。', en: 'Muscle is 1.2x heavier than fat by volume.' },
    { ja: '赤ちゃんは大人より骨の数が多い！', en: 'Babies have more bones than adults!' },
    { ja: '1時間のウォーキングで約200カロリー消費。', en: '1 hour of walking burns ~200 calories.' },
    { ja: '筋トレ後48時間は筋肉の修復が続く。', en: 'Muscle repair continues for 48h after training.' },
    { ja: '握力が強い人は長生きする傾向がある。', en: 'Strong grip strength correlates with longevity.' },
    { ja: 'あくびをする時に使う筋肉は何と7個！', en: 'Yawning uses 7 muscles!' },
    { ja: '筋肉は使わないと2週間で衰え始める。', en: 'Muscles begin to atrophy in just 2 weeks of inactivity.' },
    { ja: 'まばたき一回で6つの筋肉が動く。', en: 'A single blink activates 6 muscles.' },
    { ja: '最速の筋肉は目を動かす外眼筋。', en: 'The fastest muscles are the extraocular muscles.' },
    { ja: '筋肉の約75%は水分でできている。', en: 'Muscles are about 75% water.' },
    { ja: '咀嚼筋は体重比で最も強い筋肉。', en: 'The masseter is the strongest muscle relative to its size.' },
  ];

  // ===== STATE =====
  let spinCount = 0;
  let isSpinning = false;
  let currentAngle = 0;
  let history = [];
  let segmentImages = [];
  let imagesLoaded = 0;

  // ===== DOM =====
  const canvas = document.getElementById('wheel-canvas');
  const ctx = canvas.getContext('2d');
  const spinBtn = document.getElementById('spin-btn');
  const spinCountEl = document.getElementById('spin-count');
  const resultPanel = document.getElementById('result-panel');
  const resultImage = document.getElementById('result-image');
  const rarityBadge = document.getElementById('rarity-badge');
  const challengeText = document.getElementById('challenge-text');
  const factText = document.getElementById('fact-text');
  const shareBtn = document.getElementById('share-btn');
  const spinAgainBtn = document.getElementById('spin-again-btn');
  const historySection = document.getElementById('history-section');
  const historyList = document.getElementById('history-list');

  // ===== AUDIO (Web Audio API) =====
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }

  function playTick() {
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = 800 + Math.random() * 400;
      gain.gain.value = 0.08;
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) { /* audio not supported */ }
  }

  function playFanfare() {
    try {
      const ctx = getAudioCtx();
      const notes = [523, 659, 784, 1047];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.value = 0.15;
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3 + i * 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.15);
        osc.stop(ctx.currentTime + 0.4 + i * 0.15);
      });
    } catch (e) { /* audio not supported */ }
  }

  // ===== LOAD IMAGES =====
  function loadImages() {
    for (let i = 1; i <= NUM_SEGMENTS; i++) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = IMAGES_PATH + 'img' + i + '.png';
      img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === NUM_SEGMENTS) {
          drawWheel(currentAngle);
        }
      };
      img.onerror = () => {
        imagesLoaded++;
        if (imagesLoaded === NUM_SEGMENTS) {
          drawWheel(currentAngle);
        }
      };
      segmentImages.push(img);
    }
  }

  // ===== DRAW WHEEL =====
  function drawWheel(angle) {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(cx, cy) - 8;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    for (let i = 0; i < NUM_SEGMENTS; i++) {
      const startAngle = i * SEGMENT_ANGLE;
      const endAngle = startAngle + SEGMENT_ANGLE;

      // Draw colored segment
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = SEGMENT_COLORS[i];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw image thumbnail in segment
      const midAngle = startAngle + SEGMENT_ANGLE / 2;
      const imgDist = radius * 0.6;
      const imgX = Math.cos(midAngle) * imgDist;
      const imgY = Math.sin(midAngle) * imgDist;
      const imgSize = radius * 0.3;

      ctx.save();
      ctx.translate(imgX, imgY);
      ctx.rotate(midAngle + Math.PI / 2);

      // Circular clip for image
      ctx.beginPath();
      ctx.arc(0, 0, imgSize / 2, 0, 2 * Math.PI);
      ctx.closePath();
      ctx.clip();

      if (segmentImages[i] && segmentImages[i].complete && segmentImages[i].naturalWidth > 0) {
        ctx.drawImage(segmentImages[i], -imgSize / 2, -imgSize / 2, imgSize, imgSize);
      } else {
        ctx.fillStyle = '#333';
        ctx.fillRect(-imgSize / 2, -imgSize / 2, imgSize, imgSize);
      }

      ctx.restore();

      // Draw segment number
      const numDist = radius * 0.88;
      const numX = Math.cos(midAngle) * numDist;
      const numY = Math.sin(midAngle) * numDist;
      ctx.save();
      ctx.translate(numX, numY);
      ctx.rotate(midAngle + Math.PI / 2);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 4;
      ctx.fillText('#' + (i + 1), 0, 0);
      ctx.restore();
    }

    // Center circle
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.12, 0, 2 * Math.PI);
    ctx.fillStyle = '#1a1a2e';
    ctx.fill();
    ctx.strokeStyle = var_neonPink();
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.06, 0, 2 * Math.PI);
    ctx.fillStyle = var_neonPink();
    ctx.fill();

    ctx.restore();

    // Outer ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255, 45, 123, 0.5)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  function var_neonPink() {
    return '#ff2d7b';
  }

  // ===== GET WINNING SEGMENT =====
  function getWinningSegment(angle) {
    // Pointer is at top (- PI/2). Normalize angle.
    const pointerAngle = -Math.PI / 2;
    let normalizedAngle = (pointerAngle - angle) % (2 * Math.PI);
    if (normalizedAngle < 0) normalizedAngle += 2 * Math.PI;
    const segmentIndex = Math.floor(normalizedAngle / SEGMENT_ANGLE);
    return segmentIndex % NUM_SEGMENTS;
  }

  // ===== SPIN =====
  function spin() {
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.disabled = true;
    resultPanel.classList.add('hidden');

    spinCount++;
    spinCountEl.textContent = spinCount;

    // Random spin: 5-10 full rotations + random offset
    const extraRotations = (5 + Math.random() * 5) * 2 * Math.PI;
    const randomOffset = Math.random() * 2 * Math.PI;
    const targetAngle = currentAngle + extraRotations + randomOffset;
    const duration = 4000 + Math.random() * 1500; // 4-5.5s
    const startAngle = currentAngle;
    const startTime = performance.now();

    let lastTickAngle = startAngle;

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      currentAngle = startAngle + (targetAngle - startAngle) * eased;

      drawWheel(currentAngle);

      // Tick sound on segment crossing
      const angleDiff = Math.abs(currentAngle - lastTickAngle);
      if (angleDiff > SEGMENT_ANGLE * 0.8) {
        playTick();
        lastTickAngle = currentAngle;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Spin complete
        currentAngle = currentAngle % (2 * Math.PI);
        isSpinning = false;
        spinBtn.disabled = false;

        const winnerIdx = getWinningSegment(currentAngle);
        showResult(winnerIdx);
        playFanfare();
      }
    }

    requestAnimationFrame(animate);
  }

  // ===== SHOW RESULT =====
  function showResult(segmentIndex) {
    const imgSrc = IMAGES_PATH + 'img' + (segmentIndex + 1) + '.png';
    const challenge = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
    const fact = FACTS[Math.floor(Math.random() * FACTS.length)];
    const rarity = RARITIES[segmentIndex];

    resultImage.src = imgSrc;
    rarityBadge.textContent = rarity.label;
    rarityBadge.className = 'rarity-badge ' + rarity.cls;
    challengeText.innerHTML = challenge.ja + '<span class="en">' + challenge.en + '</span>';
    factText.innerHTML = '💡 ' + fact.ja + '<span class="en">' + fact.en + '</span>';

    resultPanel.classList.remove('hidden');

    // Update share button
    shareBtn.onclick = function () {
      const text = '【筋肉ルーレット】チャレンジ：' + challenge.ja + ' 💪 #MuscleLove #筋肉ルーレット\nhttps://www.patreon.com/cw/MuscleLove';
      const url = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'width=550,height=420');
    };

    // Update history
    history.unshift({ imgSrc, segmentIndex });
    if (history.length > 5) history.pop();
    renderHistory();
  }

  // ===== RENDER HISTORY =====
  function renderHistory() {
    if (history.length === 0) {
      historySection.classList.add('hidden');
      return;
    }
    historySection.classList.remove('hidden');
    historyList.innerHTML = '';
    history.forEach(function (item) {
      const div = document.createElement('div');
      div.className = 'history-item';
      const img = document.createElement('img');
      img.src = item.imgSrc;
      img.alt = 'Spin result';
      img.loading = 'lazy';
      div.appendChild(img);
      historyList.appendChild(div);
    });
  }

  // ===== EVENT LISTENERS =====
  spinBtn.addEventListener('click', spin);
  spinAgainBtn.addEventListener('click', function () {
    resultPanel.classList.add('hidden');
    spin();
  });

  // ===== INIT =====
  loadImages();
  // Draw initial wheel even before images load
  drawWheel(currentAngle);

})();
