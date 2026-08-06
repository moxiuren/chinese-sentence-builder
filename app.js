// Primary Chinese Sentence Builder - Main Application JS
document.addEventListener('DOMContentLoaded', () => {
  // --- 1. State Management ---
  const state = {
    currentTab: 0,
    soundEnabled: true,
    fontSizeLevel: 1, // 1: normal, 2: large, 3: extra large
    answers: {
      1: "", // Question 1 fill-in
      2: "", // Question 2 fill-in
      3: ""  // Question 3 fill-in
    },
    questionPrefixes: {
      1: "下雨了，我真希望",
      2: "看到妈妈回来了，我",
      3: "星期天早上，妈妈"
    },
    // Progress for each question (all rules passed)
    validStatus: {
      1: false,
      2: false,
      3: false
    },
    sandboxSlots: {
      0: null, // time
      1: null, // subject
      2: null, // place
      3: null  // action
    },
    sandboxCorrectOrder: ["一大清早", "我们", "到公园", "做早操"]
  };

  // --- 2. Examples Data ---
  const examplesData = {
    1: {
      basic: {
        text: "雨能快点停。",
        explanation: "这是最基础的愿望。表达清晰，但字数较少，缺少生动的修饰语。"
      },
      advanced: {
        text: "天空能快点放晴，这样我们就可以去公园玩滑板车了。",
        explanation: "这个句子不仅写出了愿望（放晴），还写出了原因和具体的户外活动（玩滑板车），句子更丰富！"
      },
      creative: {
        text: "自己能变成一条自由自在的小鱼，在清凉的雨水里欢快地游泳。",
        explanation: "运用了想象力！把自己比作小鱼，并加上了“自由自在”、“清凉”、“欢快”等非常优美的修饰词，棒极了！"
      }
    },
    2: {
      basic: {
        text: "感到非常高兴。",
        explanation: "写出了自己看到妈妈回来时的心情，是一句通顺的句子，但稍微有些平淡。"
      },
      advanced: {
        text: "立刻跑去开门，并主动帮她把沉重的提包接了过来。",
        explanation: "加入了连续动作（跑去开门、接提包），还有修饰词（立刻、主动、沉重），体现了对妈妈的体贴。"
      },
      creative: {
        text: "像一只快乐的小鸟一样飞快地扑进她的怀里，甜甜地对她说一声“妈妈辛苦了”。",
        explanation: "非常生动！运用了比喻句（像小鸟一样），加入了神态和语言描写（甜甜地说话），读起来温暖又感人！"
      }
    },
    3: {
      basic: {
        text: "在客厅里看书。",
        explanation: "结构完整的主谓宾结构。写出了妈妈的活动，但可以增加细节让画面更生动。"
      },
      advanced: {
        text: "在厨房里精心准备了一桌丰盛又美味的爱心早餐。",
        explanation: "增加了地点（在厨房）、细节修饰（精心准备、丰盛又美味、爱心早餐），把日常生活写得很诱人。"
      },
      creative: {
        text: "在花园里耐心地给那些五颜六色的花儿浇水，脸上挂着温柔的笑容。",
        explanation: "画面感十足！不仅写了动作，还写出了花的特征（五颜六色）和妈妈的神态（温柔的笑容），像一幅画一样美。"
      }
    }
  };

  // --- 3. Syntactic Formulas Config ---
  const formulas = {
    0: {
      title: "时间状语双动作句",
      html: `
        <div class="formula-box">
          <span class="formula-part">时间</span> + 
          <span class="formula-part">主语</span> + 
          <span class="formula-part">去哪(动作1)</span> + 
          <span class="formula-part">干什么(动作2)</span>
        </div>
        <p><strong>例句拆解：</strong></p>
        <p>一大清早 <span class="text-secondary">(时间)</span>，我们 <span class="text-secondary">(主语)</span> 到公园 <span class="text-secondary">(到某处)</span> 做早操 <span class="text-secondary">(做某事)</span>。</p>
      `
    },
    1: {
      title: "条件/状态主观愿望句",
      html: `
        <div class="formula-box">
          <span class="formula-part">状态/环境</span>，
          <span class="formula-part">主语</span> + 真希望 + 
          <span class="formula-part">愿望内容</span>
        </div>
        <p><strong>造句要点：</strong></p>
        <p>前半句是既定环境“下雨了”，后半句要围绕下雨带来的<strong>不便</strong>（希望停雨）或下雨带来的<strong>乐趣</strong>（希望玩水/在家休息）来写。</p>
      `
    },
    2: {
      title: "瞬时触发反应句",
      html: `
        <div class="formula-box">
          <span class="formula-part">触发事件</span>，
          <span class="formula-part">主语</span> + 
          <span class="formula-part">反应(动作/心情/语言)</span>
        </div>
        <p><strong>造句要点：</strong></p>
        <p>“妈妈回来”是触发事件，后半句要写出你在看到妈妈那一刻的<strong>瞬间举动</strong>或<strong>情绪变化</strong>。建议加上“立刻”、“赶紧”等副词。</p>
      `
    },
    3: {
      title: "特定时间状语主谓结构",
      html: `
        <div class="formula-box">
          <span class="formula-part">具体时间</span>，
          <span class="formula-part">人物</span> + 
          <span class="formula-part">地点/修饰语 + 活动</span>
        </div>
        <p><strong>造句要点：</strong></p>
        <p>“星期天早上”是周末时光，妈妈的活动应当符合这个时间场景，如家务劳动、休息娱乐、陪伴孩子等，加入地点状语（如“在厨房”）会让句子更清晰。</p>
      `
    }
  };

  // --- 4. Web Audio API Sound Synthesizer ---
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      initAudio();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === 'click') {
        // Pop sound
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.1);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'success') {
        // Double ding chime
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.12); // E5
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'complete') {
        // Funfare major triad arpeggio
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        frequencies.forEach((freq, idx) => {
          const oscNode = audioCtx.createOscillator();
          const gainNode = audioCtx.createGain();
          oscNode.connect(gainNode);
          gainNode.connect(audioCtx.destination);
          
          oscNode.type = 'sine';
          oscNode.frequency.setValueAtTime(freq, now + idx * 0.08);
          gainNode.gain.setValueAtTime(0.08, now + idx * 0.08);
          gainNode.gain.linearRampToValueAtTime(0.01, now + idx * 0.08 + 0.25);
          
          oscNode.start(now + idx * 0.08);
          oscNode.stop(now + idx * 0.08 + 0.25);
        });
      } else if (type === 'clear') {
        // Slide down buzz
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(80, now + 0.25);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      console.warn("Audio Context error:", e);
    }
  }

  // --- 5. Speech Synthesis (TTS) helper ---
  function speak(text) {
    if (!('speechSynthesis' in window)) {
      alert("您的浏览器不支持语音朗读功能。");
      return;
    }
    // Cancel ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.85; // A bit slower for students to follow
    utterance.pitch = 1.1; // Friendly higher pitch
    
    // Choose Chinese voice if available
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(v => v.lang.includes('zh') || v.lang.includes('ZH') || v.name.includes('Chinese'));
    if (zhVoice) {
      utterance.voice = zhVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  }

  // Bind system voices update to catch loaded voices
  if (typeof speechSynthesis !== 'undefined' && speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = () => {};
  }

  // --- 6. Particles Background Canvas ---
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 4 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.color = Math.random() > 0.5 ? 'rgba(59, 130, 246, 0.08)' : 'rgba(16, 185, 129, 0.08)';
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Repel from mouse
      if (mouse.x && mouse.y) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          const force = (100 - dist) / 100;
          this.x += (dx / dist) * force * 2;
          this.y += (dy / dist) * force * 2;
        }
      }
      
      // Boundary check
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }
  initParticles();

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // --- 7. Example Sandbox (Tab 0) Logic ---
  const puzzleCards = document.querySelectorAll('#puzzle-pool .puzzle-card');
  const puzzleSlots = document.querySelectorAll('#puzzle-slots .slot');
  const sandboxFeedback = document.getElementById('sandbox-feedback');
  const btnResetSandbox = document.getElementById('btn-reset-sandbox');

  // Interactive Click Placement
  puzzleCards.forEach(card => {
    card.addEventListener('click', () => {
      playSound('click');
      const val = card.getAttribute('data-val');
      const expectedSlotIdx = parseInt(card.getAttribute('data-slot-id'));
      
      // Find the corresponding slot and place it
      const slot = document.querySelector(`.slot[data-slot="${expectedSlotIdx}"]`);
      const slotContent = slot.querySelector('.slot-content');
      
      if (!slotContent.innerText) {
        slotContent.innerText = val;
        slot.classList.add('filled');
        card.classList.add('slotted');
        state.sandboxSlots[expectedSlotIdx] = val;
        
        checkSandboxResult();
      }
    });
  });

  puzzleSlots.forEach(slot => {
    const slotIdx = parseInt(slot.getAttribute('data-slot'));
    const slotContent = slot.querySelector('.slot-content');
    
    slotContent.addEventListener('click', () => {
      if (slotContent.innerText) {
        playSound('clear');
        const val = slotContent.innerText;
        slotContent.innerText = "";
        slot.classList.remove('filled');
        state.sandboxSlots[slotIdx] = null;
        
        // Reactivate card in pool
        const card = Array.from(puzzleCards).find(c => c.getAttribute('data-val') === val);
        if (card) {
          card.classList.remove('slotted');
        }
        
        checkSandboxResult();
      }
    });
  });

  btnResetSandbox.addEventListener('click', () => {
    playSound('clear');
    puzzleSlots.forEach(slot => {
      slot.querySelector('.slot-content').innerText = "";
      slot.classList.remove('filled');
    });
    puzzleCards.forEach(card => {
      card.classList.remove('slotted');
    });
    for (let k in state.sandboxSlots) {
      state.sandboxSlots[k] = null;
    }
    sandboxFeedback.classList.add('hidden');
  });

  function checkSandboxResult() {
    const allFilled = Object.values(state.sandboxSlots).every(v => v !== null);
    if (!allFilled) {
      sandboxFeedback.classList.add('hidden');
      return;
    }

    // Verify order
    let isCorrect = true;
    for (let i = 0; i < 4; i++) {
      if (state.sandboxSlots[i] !== state.sandboxCorrectOrder[i]) {
        isCorrect = false;
        break;
      }
    }

    if (isCorrect) {
      playSound('success');
      sandboxFeedback.classList.remove('hidden');
      updateHelperText("🎉 太棒啦！你成功拼出了句子！‘一大清早’是时间，‘我们’是主语，‘到公园做早操’是行动。我们继续去练习下一关吧！");
    } else {
      sandboxFeedback.innerText = "❌ 好像有些词语摆错位置了，再检查一下顺序吧！";
      sandboxFeedback.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
      sandboxFeedback.style.color = "var(--accent-red)";
      sandboxFeedback.classList.remove('hidden');
    }
  }

  // --- 8. Tab Navigation Logic ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const formulaContent = document.getElementById('formula-content');

  function switchTab(tabIdx) {
    state.currentTab = tabIdx;
    
    // Toggle active tab buttons
    tabButtons.forEach(btn => {
      const idx = parseInt(btn.getAttribute('data-tab'));
      if (idx === tabIdx) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Toggle active content divs
    tabContents.forEach((content, idx) => {
      if (idx === tabIdx) {
        content.classList.add('active-content');
      } else {
        content.classList.remove('active-content');
      }
    });

    // Load sidebar formula
    const formula = formulas[tabIdx];
    const formulaCard = document.querySelector('.formula-card');
    if (formula) {
      formulaCard.querySelector('h4').innerText = `📐 ${formula.title}`;
      formulaContent.innerHTML = formula.html;
    }

    // Update avatar guidelines
    updateHelperForTab(tabIdx);

    // Refresh checkers if on question tabs
    if (tabIdx > 0) {
      const input = document.getElementById(`sentence-input-${tabIdx}`);
      validateSentence(tabIdx, input.value);
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('click');
      const tabIdx = parseInt(btn.getAttribute('data-tab'));
      switchTab(tabIdx);
    });
  });

  // Init formula for Tab 0
  switchTab(0);

  function updateHelperForTab(tabIdx) {
    if (tabIdx === 0) {
      updateHelperText("例题展示了最经典的‘时间+人物+地点+动作’句式。点击下方卡片，把它拼装完整吧！");
    } else if (tabIdx === 1) {
      updateHelperText("第一题：‘下雨了，我真希望...’ 这是一个写愿望的句子。雨天会让你想到什么？想出去玩？还是希望雨能快点停？点击词语泡泡找点灵感！");
    } else if (tabIdx === 2) {
      updateHelperText("第二题：‘看到妈妈回来了，我...’ 这是一个描写动作和情绪的句子。妈妈回来了，你会开心得扑过去，还是递水、或是关电视写作业呢？");
    } else if (tabIdx === 3) {
      updateHelperText("第三题：‘星期天早上，妈妈...’ 这是一个写日常活动的句子。周末的早晨，妈妈是在做早餐、洗衣服，还是在花园里浇花呢？");
    }
  }

  function updateHelperText(text) {
    document.getElementById('helper-text').innerText = text;
  }

  // --- 9. Bubble Words Clicks ---
  const bubbleGroups = document.querySelectorAll('.bubble-group');
  bubbleGroups.forEach(group => {
    const bubbles = group.querySelectorAll('.word-bubble');
    bubbles.forEach(bubble => {
      bubble.addEventListener('click', () => {
        playSound('click');
        const val = bubble.getAttribute('data-val');
        
        // Speak bubble word
        speak(val);

        // Find active input
        const currentTabIdx = state.currentTab;
        if (currentTabIdx > 0) {
          const input = document.getElementById(`sentence-input-${currentTabIdx}`);
          
          // Append to input. If input is empty, just place it. Else, append with proper commas if needed.
          if (!input.value) {
            input.value = val;
          } else {
            // Check if ends with punctuation, remove it, then append
            let cleanVal = input.value.trim();
            if (cleanVal.endsWith('。') || cleanVal.endsWith('，')) {
              cleanVal = cleanVal.slice(0, -1);
            }
            input.value = cleanVal + "，" + val;
          }
          
          // Add period at the end if not present
          if (!input.value.endsWith('。')) {
            input.value = input.value + '。';
          }

          // Trigger input verification
          validateSentence(currentTabIdx, input.value);
          
          // Focus input
          input.focus();
        }
      });
    });
  });

  // --- 10. Sentence Input and Live Checker ---
  const inputFields = [
    document.getElementById('sentence-input-1'),
    document.getElementById('sentence-input-2'),
    document.getElementById('sentence-input-3')
  ];

  inputFields.forEach((input, idx) => {
    const qNum = idx + 1;
    
    input.addEventListener('input', (e) => {
      validateSentence(qNum, e.target.value);
    });

    input.addEventListener('focus', () => {
      // Light up empty fill part
      const fillSpan = document.getElementById(`input-fill-${qNum}`);
      fillSpan.classList.add('active-fill');
    });

    input.addEventListener('blur', () => {
      const fillSpan = document.getElementById(`input-fill-${qNum}`);
      fillSpan.classList.remove('active-fill');
    });
  });

  // Clear button binding
  const btnClears = document.querySelectorAll('.btn-clear');
  btnClears.forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('clear');
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      input.value = "";
      const qNum = parseInt(targetId.slice(-1));
      validateSentence(qNum, "");
      input.focus();
    });
  });

  // Validation Logic
  function validateSentence(qNum, text) {
    text = text.trim();
    
    const fillSpan = document.getElementById(`input-fill-${qNum}`);
    const summarySpan = document.getElementById(`summary-line-${qNum}`);
    const statusText = document.getElementById(`status-${qNum}`);
    const prefix = state.questionPrefixes[qNum];
    
    // Check checklist items elements
    const rulePrefix = document.getElementById('rule-prefix');
    const ruleLength = document.getElementById('rule-length');
    const ruleAdjective = document.getElementById('rule-adjective');
    const rulePeriod = document.getElementById('rule-period');

    if (!text) {
      fillSpan.innerText = "＿＿＿＿＿＿＿＿＿＿＿＿。";
      fillSpan.classList.add('empty-fill');
      summarySpan.innerText = "＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿";
      summarySpan.classList.add('empty-underline');
      
      statusText.innerText = "👉 期待你的精彩回答";
      statusText.style.color = "var(--accent-color)";
      
      rulePrefix.className = "rule-item pending";
      ruleLength.className = "rule-item pending";
      ruleAdjective.className = "rule-item pending";
      rulePeriod.className = "rule-item pending";
      
      state.answers[qNum] = "";
      state.validStatus[qNum] = false;
      updateDigitalWorksheetStatus();
      return;
    }

    // Initialize rules status
    let hasPrefix = true; // We append prefix automatically or handle both cases
    let fillText = text;

    // If student typed the prefix, strip it for clean display in worksheet
    if (text.startsWith(prefix)) {
      fillText = text.slice(prefix.length).trim();
    }
    
    // Rule checks
    // 1. Check if prefix exists (if they typed the whole sentence, we are good. If they didn't, we automatically prepend it)
    let fullSentence = text.startsWith(prefix) ? text : prefix + text;
    
    // 2. Length check: fill-in part should be >= 4 characters
    // Strip trailing period if present for character counting
    let countText = fillText.endsWith('。') ? fillText.slice(0, -1) : fillText;
    const isLengthOk = countText.length >= 4;

    // 3. Modifier/Adjective/Detail check: check if contains typical descriptive words
    const detailsDict = {
      1: ["太阳", "彩虹", "停", "滑板", "水坑", "雨鞋", "听雨", "被窝", "温暖", "家里", "小鱼", "游泳", "放晴", "雨伞"],
      2: ["开门", "递", "杯", "水", "倒水", "接", "包", "捶背", "高兴", "开心", "怀里", "小鸟", "电视", "作业", "零食", "写书", "抱住"],
      3: ["做", "准备", "早餐", "洗衣服", "打扫", "干净", "阳台", "厨房", "公园", "风筝", "图书馆", "绘本", "浇花", "看书", "喝茶", "瑜伽"]
    };
    // General modifiers that improve quality
    const generalModifiers = ["立刻", "赶紧", "飞快", "悄悄", "静静", "耐心地", "快乐", "美丽", "丰盛", "用心", "急忙", "高兴地", "开心地"];
    
    let hasDetails = false;
    const targetWords = detailsDict[qNum].concat(generalModifiers);
    for (let word of targetWords) {
      if (fillText.includes(word)) {
        hasDetails = true;
        break;
      }
    }

    // 4. Period check: must end with Chinese period
    const endsWithPeriod = text.endsWith('。');

    // Update Checklist UI
    rulePrefix.className = "rule-item success"; // Always checked off because we prepend/handle it
    ruleLength.className = isLengthOk ? "rule-item success" : "rule-item pending";
    ruleAdjective.className = hasDetails ? "rule-item success" : "rule-item pending";
    rulePeriod.className = endsWithPeriod ? "rule-item success" : "rule-item pending";

    // Update Editable displays
    fillSpan.innerText = fillText;
    fillSpan.classList.remove('empty-fill');
    summarySpan.innerText = fillText;
    summarySpan.classList.remove('empty-underline');
    
    state.answers[qNum] = fillText;

    // Assess quality
    const passCount = (hasPrefix?1:0) + (isLengthOk?1:0) + (hasDetails?1:0) + (endsWithPeriod?1:0);
    
    if (passCount === 4) {
      if (!state.validStatus[qNum]) {
        playSound('success'); // Play chime once when achieving 100%
      }
      state.validStatus[qNum] = true;
      statusText.innerText = "💚 完美的造句！棒极了！";
      statusText.style.color = "var(--success-color)";
    } else {
      state.validStatus[qNum] = false;
      if (passCount >= 2) {
        statusText.innerText = "💛 句子很通顺，加上修饰语和正确的标点会更好看哦！";
        statusText.style.color = "var(--warn-color)";
      } else {
        statusText.innerText = "✍️ 正在写... 请对照右侧清单补充完整";
        statusText.style.color = "var(--text-tertiary)";
      }
    }

    updateDigitalWorksheetStatus();
  }

  // Update final digital report status
  const teacherStamp = document.querySelector('.evaluation-stamp');
  const teacherCommentText = document.getElementById('teacher-comment-text');

  function updateDigitalWorksheetStatus() {
    const totalAnswered = Object.values(state.answers).filter(v => v !== "").length;
    const totalValid = Object.values(state.validStatus).filter(v => v === true).length;

    if (totalAnswered === 0) {
      teacherStamp.innerText = "未完成";
      teacherStamp.className = "evaluation-stamp";
      teacherCommentText.innerText = "请补充完整前方的三道造句练习，完成后我将在这里为你写下评语并盖上专属印章！";
    } else if (totalAnswered < 3) {
      teacherStamp.innerText = "批改中";
      teacherStamp.className = "evaluation-stamp";
      teacherCommentText.innerText = `你已经完成了 ${totalAnswered} 道题，加油把剩下的也写完吧！写完后点击“朗读”可以听听句子是不是通顺。`;
    } else {
      // All 3 answered
      if (totalValid === 3) {
        teacherStamp.innerText = "甲＋ 优秀";
        teacherStamp.className = "evaluation-stamp stamp-gold";
        teacherCommentText.innerHTML = "<strong>太赞了！</strong> 你的三句话都非常通顺、完整，而且加入了十分生动的动作、情绪和细节描写，标点符号使用完全正确。继续保持！";
      } else {
        teacherStamp.innerText = "已批改";
        teacherStamp.className = "evaluation-stamp";
        teacherCommentText.innerHTML = "<strong>很不错的尝试！</strong> 三道题都已经写完啦。你可以试着对照‘好句子检查清单’，给句子加上一些好词好句，或者检查末尾是不是写了句号，争取拿到【甲+】的评价哦！";
      }
    }
  }

  // --- 11. Load and Switch Carousel Examples ---
  function loadCarouselExample(qNum, level) {
    const container = document.getElementById(`carousel-content-${qNum}`);
    if (!container) return;

    const data = examplesData[qNum][level];
    
    // Build and animate transition
    container.style.opacity = 0;
    setTimeout(() => {
      container.innerHTML = `
        <div class="example-card">
          <div class="example-sentence">
            ${state.questionPrefixes[qNum]}<span class="underline-target">${data.text}</span>
          </div>
          <div class="example-explanation">
            💡 <strong>兔老师点评：</strong> ${data.explanation}
          </div>
          <button class="btn btn-sm btn-tts" style="margin-top: 6px; align-self: flex-start;" data-speech="${state.questionPrefixes[qNum]}${data.text}">🔊 朗读范例</button>
        </div>
      `;
      container.style.opacity = 1;
      
      // Bind TTS to newly rendered button
      container.querySelector('.btn-tts').addEventListener('click', (e) => {
        speak(e.target.getAttribute('data-speech'));
      });
    }, 150);
  }

  // Bind Carousel tabs click
  const carouselTabs = document.querySelectorAll('.btn-carousel-tab');
  carouselTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      playSound('click');
      const qNum = parseInt(tab.getAttribute('data-question'));
      const level = tab.getAttribute('data-level');
      
      // Toggle active states in this question's nav
      const groupTabs = document.querySelectorAll(`.btn-carousel-tab[data-question="${qNum}"]`);
      groupTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      loadCarouselExample(qNum, level);
    });
  });

  // Initial load of first level for all questions
  loadCarouselExample(1, 'basic');
  loadCarouselExample(2, 'basic');
  loadCarouselExample(3, 'basic');

  // --- 12. General TTS Button Binds ---
  document.querySelectorAll('.btn-tts').forEach(btn => {
    btn.addEventListener('click', () => {
      speak(btn.getAttribute('data-speech'));
    });
  });

  // Input TTS buttons
  document.querySelectorAll('.btn-tts-input').forEach(btn => {
    btn.addEventListener('click', () => {
      const inputId = btn.getAttribute('data-input-id');
      const prefix = btn.getAttribute('data-prefix');
      const fillVal = document.getElementById(inputId).value.trim();
      
      if (fillVal) {
        speak(prefix + fillVal);
      } else {
        speak(prefix + "什么什么。你要先写点内容哦！");
      }
    });
  });

  // --- 13. Accessibility Settings & Theme Toggling ---
  const btnSound = document.getElementById('btn-toggle-sound');
  const btnSize = document.getElementById('btn-toggle-size');
  const btnTheme = document.getElementById('btn-toggle-theme');

  btnSound.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    btnSound.querySelector('.icon').innerText = state.soundEnabled ? "🔊" : "🔇";
    if (state.soundEnabled) {
      playSound('click');
    }
  });

  btnSize.addEventListener('click', () => {
    playSound('click');
    state.fontSizeLevel = (state.fontSizeLevel % 3) + 1;
    const body = document.body;
    
    // Clear existing size classes
    body.classList.remove('text-large', 'text-xlarge');
    btnSize.querySelector('.icon').innerText = "大";
    
    if (state.fontSizeLevel === 2) {
      body.classList.add('text-large');
      btnSize.querySelector('.icon').innerText = "特大";
    } else if (state.fontSizeLevel === 3) {
      body.classList.add('text-xlarge');
      btnSize.querySelector('.icon').innerText = "中";
    }
  });

  // Setup initial theme
  document.body.className = "theme-light";

  btnTheme.addEventListener('click', () => {
    playSound('click');
    const body = document.body;
    const sunIcon = btnTheme.querySelector('.icon-sun');
    const moonIcon = btnTheme.querySelector('.icon-moon');
    
    if (body.classList.contains('theme-light')) {
      body.classList.replace('theme-light', 'theme-dark');
      sunIcon.style.display = "none";
      moonIcon.style.display = "inline-block";
    } else {
      body.classList.replace('theme-dark', 'theme-light');
      sunIcon.style.display = "inline-block";
      moonIcon.style.display = "none";
    }
    initParticles();
  });

  // --- 14. Canvas Sharing Card Export ---
  const btnGenerateCard = document.getElementById('btn-generate-card');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const cardCanvas = document.getElementById('card-canvas');
  const btnSaveCanvas = document.getElementById('btn-save-canvas');
  const btnPrint = document.getElementById('btn-print');

  btnGenerateCard.addEventListener('click', () => {
    // Check if any question is answered
    const totalAnswered = Object.values(state.answers).filter(v => v !== "").length;
    if (totalAnswered === 0) {
      alert("请至少补充完整一道题目后再生成卡片哦！");
      return;
    }
    
    playSound('complete');
    renderWorksheetCanvas();
    modalBackdrop.classList.remove('hidden');
  });

  btnCloseModal.addEventListener('click', () => {
    playSound('click');
    modalBackdrop.classList.add('hidden');
  });

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.add('hidden');
    }
  });

  btnPrint.addEventListener('click', () => {
    playSound('click');
    window.print();
  });

  btnSaveCanvas.addEventListener('click', () => {
    playSound('success');
    const link = document.createElement('a');
    link.download = '我的语文造句练习卡片.png';
    link.href = cardCanvas.toDataURL('image/png');
    link.click();
  });

  // Drawing handwriting sheet on Canvas
  function renderWorksheetCanvas() {
    const ctx = cardCanvas.getContext('2d');
    const isDark = document.body.classList.contains('theme-dark');
    
    // Background and Paper color setup
    const paperColor = "#fefcf3"; // Vintage soft cream paper
    const lineRed = "rgba(239, 68, 68, 0.25)";
    const textColor = "#1e293b";
    const highlightColor = "#2563eb";
    const stampColor = "rgba(239, 68, 68, 0.85)";

    // Clean canvas
    ctx.fillStyle = paperColor;
    ctx.fillRect(0, 0, cardCanvas.width, cardCanvas.height);

    // Draw red margin lines (Workbook border style)
    ctx.strokeStyle = lineRed;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(35, 0);
    ctx.lineTo(35, cardCanvas.height);
    ctx.stroke();

    // Draw header border
    ctx.strokeStyle = lineRed;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 85);
    ctx.lineTo(cardCanvas.width, 85);
    ctx.stroke();

    // Draw Page Header Info
    ctx.fillStyle = "#64748b";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText("语文专项拓展作业本", 50, 40);
    
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
    ctx.fillText(`日期: ${dateStr}`, cardCanvas.width - 150, 40);

    // Draw Worksheet Main Title
    ctx.fillStyle = textColor;
    ctx.font = "bold 26px 'ZCOOL KuaiLe', 'Noto Sans SC', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("乙组：完成句子。", cardCanvas.width / 2, 130);
    
    // Start drawing rows
    ctx.textAlign = "left";
    let currentY = 195;
    const lineSpacing = 65;
    
    // 1. Draw Example
    ctx.font = "bold 16px 'Noto Sans SC', sans-serif";
    ctx.fillStyle = "#475569";
    ctx.fillText("例：", 55, currentY);
    ctx.font = "18px 'Ma Shan Zheng', 'Noto Sans SC', cursive";
    ctx.fillText("一大清早，我们到公园做早操。", 90, currentY);
    
    // Draw underline for example answer
    ctx.strokeStyle = lineRed;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(195, currentY + 6);
    ctx.lineTo(340, currentY + 6);
    ctx.stroke();

    // Reset styles for question rows
    const questions = [
      { num: "(一)", prefix: "下雨了，我真希望", fill: state.answers[1] || "＿＿＿＿＿＿＿＿＿＿＿＿" },
      { num: "(二)", prefix: "看到妈妈回来了，我", fill: state.answers[2] || "＿＿＿＿＿＿＿＿＿＿＿＿" },
      { num: "(三)", prefix: "星期天早上，妈妈", fill: state.answers[3] || "＿＿＿＿＿＿＿＿＿＿＿＿" }
    ];

    questions.forEach((q, idx) => {
      currentY += lineSpacing;
      
      // Draw line background for realism
      ctx.strokeStyle = "rgba(0, 0, 0, 0.04)";
      ctx.beginPath();
      ctx.moveTo(35, currentY + 12);
      ctx.lineTo(cardCanvas.width - 25, currentY + 12);
      ctx.stroke();

      // Draw question index
      ctx.fillStyle = "#475569";
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(q.num, 50, currentY);

      // Draw prefix
      ctx.fillStyle = textColor;
      ctx.font = "18px 'Ma Shan Zheng', 'Noto Sans SC', cursive";
      ctx.fillText(q.prefix, 90, currentY);

      const prefixWidth = ctx.measureText(q.prefix).width;

      // Draw completed text or empty dashes
      const isAnswered = state.answers[idx + 1] !== "";
      ctx.fillStyle = isAnswered ? highlightColor : "#94a3b8";
      ctx.font = isAnswered ? "20px 'Ma Shan Zheng', cursive" : "16px monospace";
      
      const fillX = 90 + prefixWidth + 5;
      ctx.fillText(q.fill, fillX, currentY);

      // Draw underline under the answer
      ctx.strokeStyle = lineRed;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(fillX - 2, currentY + 6);
      ctx.lineTo(cardCanvas.width - 35, currentY + 6);
      ctx.stroke();
    });

    // Draw evaluation section divider line
    currentY += 90;
    ctx.strokeStyle = lineRed;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(50, currentY);
    ctx.lineTo(cardCanvas.width - 50, currentY);
    ctx.stroke();

    // Draw Teacher Evaluation comment box
    currentY += 40;
    ctx.fillStyle = textColor;
    ctx.font = "bold 15px 'Noto Sans SC', sans-serif";
    ctx.fillText("💡 兔老师评语：", 65, currentY);
    
    // Draw Comment Text (Word wrapping)
    ctx.font = "16px 'Ma Shan Zheng', 'Noto Sans SC', cursive";
    ctx.fillStyle = "#475569";
    
    let commentText = "";
    let stampText = "未完成";
    const totalAnswered = Object.values(state.answers).filter(v => v !== "").length;
    const totalValid = Object.values(state.validStatus).filter(v => v === true).length;
    
    if (totalAnswered === 0) {
      commentText = "请补充完整前方的三道造句练习，完成后我将在这里为你写下评语并盖上专属印章！";
    } else if (totalAnswered < 3) {
      commentText = `你已经完成了 ${totalAnswered} 道题，加油把剩下的也写完吧！写完后点击“朗读”可以听听句子是不是通顺。`;
      stampText = "批改中";
    } else {
      if (totalValid === 3) {
        commentText = "太赞了！你的三句话都非常通顺、完整，而且加入了十分生动的动作、情绪和细节描写，标点符号使用完全正确。继续保持！";
        stampText = "甲＋ 优秀";
      } else {
        commentText = "很不错的尝试！三道题都已经写完啦。你可以试着对照‘好句子检查清单’，给句子加上一些好词好句，争取拿到【甲+】的评价哦！";
        stampText = "已批改";
      }
    }

    // Simple wrap text drawer
    const maxWrapWidth = cardCanvas.width - 150;
    wrapText(ctx, commentText, 65, currentY + 28, maxWrapWidth, 26);

    // Draw Teacher Stamp (Red Circle badge)
    ctx.save();
    ctx.translate(cardCanvas.width - 120, currentY + 40);
    ctx.rotate(-15 * Math.PI / 180);
    
    // Circle path
    ctx.strokeStyle = stampColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.stroke();
    
    // Inner thin border
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 38, 0, Math.PI * 2);
    ctx.stroke();

    // Stamp text
    ctx.fillStyle = stampColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    if (stampText.length > 3) {
      ctx.font = "bold 13px sans-serif";
      // Split into two lines for long stamps
      ctx.fillText(stampText.slice(0, 2), 0, -8);
      ctx.fillText(stampText.slice(2), 0, 10);
    } else {
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(stampText, 0, 0);
    }
    
    ctx.restore();
  }

  // Helper text wrap function for canvas
  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split('');
    let line = '';
    
    for (let n = 0; n < words.length; n++) {
      let testLine = line + words[n];
      let metrics = ctx.measureText(testLine);
      let testWidth = metrics.width;
      
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, y);
        line = words[n];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, y);
  }
});
