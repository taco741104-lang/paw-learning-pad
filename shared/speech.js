/* ==========================================================================
   雙語語音引擎 (Web Speech API + 防連點排隊 + 支援真人錄音覆蓋)
   ========================================================================== */

(function (global) {
  const synth = global.speechSynthesis;
  let voices = [];
  let lastSpeakAt = 0;
  let activeAudio = null;
  let sequenceToken = 0;

  const PUP_PITCH = {
    chase: 1.0,
    marshall: 1.12,
    skye: 1.22,
    rubble: 0.94,
    rocky: 1.06,
    zuma: 1.04
  };

  function clamp(num, min, max) {
    return Math.min(max, Math.max(min, num));
  }

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices() || [];
  }

  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== "undefined") {
      synth.onvoiceschanged = loadVoices;
    }
  }

  function pickVoice(langPrefix) {
    if (!voices.length) loadVoices();
    const lower = langPrefix.toLowerCase();
    const exact = voices.filter((v) => v.lang.toLowerCase().startsWith(lower));
    if (!exact.length) return null;
    // 優先選最自然、有情感的語音（神經網路 / Natural / Online / 台灣高品質語音）
    const tier1 = exact.find((v) => /hsiaochen|yunjhe|mei-jia|meijia|natural|online/i.test(v.name));
    if (tier1) return tier1;
    const tier2 = exact.find((v) => /google|samantha|ava|allison|siri|victoria|karen|tingting/i.test(v.name));
    return tier2 || exact[0];
  }

  function stopAll() {
    sequenceToken += 1;
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
    if (synth) {
      synth.cancel();
    }
  }

  /**
   * 將長段落依標點拆分成短句，並根據驚嘆、提問、緊張警告與對話賦予高低起伏的音調與語速
   */
  function splitExpressiveChunks(text, basePitch = 1.06, lang = "zh-TW") {
    const rawParts = String(text || "")
      .match(/[^！？。…—!?\n]+[！？。…—!?\n]*/g) || [String(text || "")];

    return rawParts
      .map((p) => p.trim())
      .filter(Boolean)
      .map((chunk, i) => {
        let pitch = basePitch + (i % 2 === 0 ? 0.03 : -0.04);
        let rate = lang.startsWith("zh") ? 0.9 : 0.85;
        let pauseAfter = 130;

        if (/危險|不行|糟糕|停下來|怪物|不可以|千萬|哭哭|痛痛|不能|差一點|搶走|撞到/.test(chunk)) {
          pitch = basePitch - 0.16;
          rate = lang.startsWith("zh") ? 0.82 : 0.8;
          pauseAfter = 220;
        } else if (/[？?]|嗎|呢|怎麼辦|哪一個/.test(chunk)) {
          pitch = basePitch + 0.16;
          rate = lang.startsWith("zh") ? 0.88 : 0.84;
          pauseAfter = 210;
        } else if (/[！!]|太棒|耶|好棒|刷刷|喀嚓|叮咚|叮鈴|哇|歡呼|超級|好厲害|大聲|撲通|咚|沙沙|呼呼|噗噗|呱呱|叭嗚|轟隆|滴答|啾啾/.test(chunk)) {
          pitch = basePitch + 0.22;
          rate = lang.startsWith("zh") ? 0.97 : 0.9;
          pauseAfter = 180;
        } else if (/嗨|「|：/.test(chunk)) {
          pitch = basePitch + 0.11;
          rate = lang.startsWith("zh") ? 0.93 : 0.88;
          pauseAfter = 140;
        }

        return {
          text: chunk,
          lang,
          pitch: clamp(Number(pitch.toFixed(2)), 0.78, 1.48),
          rate: clamp(Number(rate.toFixed(2)), 0.75, 1.15),
          pauseAfter
        };
      });
  }

  function expandSegments(segments) {
    const expanded = [];
    for (const seg of segments) {
      if (!seg || !seg.text) continue;
      if (!seg.expressive) {
        expanded.push(seg);
        continue;
      }
      const chunks = splitExpressiveChunks(seg.text, seg.basePitch || seg.pitch || 1.06, seg.lang || "zh-TW");
      chunks.forEach((c, idx) => {
        expanded.push({
          ...c,
          onStart: idx === 0 ? seg.onStart : undefined
        });
      });
    }
    return expanded;
  }

  /**
   * 依序朗讀多段語音（支援每段 onStart 回呼、抑揚頓挫自動分句與靜音安全解鎖）
   * @param {Array<{text: string, lang?: string, rate?: number, pitch?: number, pauseAfter?: number, expressive?: boolean, basePitch?: number, onStart?: Function}>} segments
   * @param {Function} [onDone]
   */
  function speakSequence(segments, onDone) {
    const Rewards = global.PupPad && global.PupPad.Rewards;
    const isMuted = Rewards && Rewards.getState().soundMuted;

    const list = expandSegments(segments);
    if (!synth || isMuted || !list.length) {
      if (onDone) onDone();
      return;
    }

    const token = ++sequenceToken;
    const now = Date.now();
    if (now - lastSpeakAt < 180) {
      synth.cancel();
    }
    lastSpeakAt = now;
    synth.cancel();

    let idx = 0;
    let segWatchdog = null;
    let pauseTimer = null;

    function clearTimers() {
      if (segWatchdog) {
        clearTimeout(segWatchdog);
        segWatchdog = null;
      }
      if (pauseTimer) {
        clearTimeout(pauseTimer);
        pauseTimer = null;
      }
    }

    function next() {
      clearTimers();
      if (token !== sequenceToken) return;
      if (idx >= list.length) {
        if (onDone) onDone();
        return;
      }
      const seg = list[idx++];
      if (typeof seg.onStart === "function") {
        try { seg.onStart(); } catch (_) {}
      }
      const u = new SpeechSynthesisUtterance(seg.text);
      const lang = seg.lang || "en-US";
      u.lang = lang;
      u.rate = seg.rate || (lang.startsWith("zh") ? 0.92 : 0.84);
      u.pitch = seg.pitch || 1.1;
      const v = pickVoice(lang.slice(0, 2));
      if (v) u.voice = v;

      let finished = false;
      const advance = () => {
        if (finished) return;
        finished = true;
        clearTimers();
        if (token !== sequenceToken) return;
        const pause = seg.pauseAfter || 0;
        if (pause > 0 && idx < list.length) {
          pauseTimer = setTimeout(next, pause);
        } else {
          next();
        }
      };

      u.onend = advance;
      u.onerror = advance;
      // 防止少數行動瀏覽器遺失 onend 事件導致畫面鎖死
      const fallbackMs = Math.max(3500, seg.text.length * 380);
      segWatchdog = setTimeout(advance, fallbackMs);

      synth.speak(u);
    }
    next();
  }

  /** 唸英文單字（若開啟雙語模式則接著唸中文） */
  function speakWord(enText, zhText, bilingual = true, onDone) {
    const segs = [{ text: enText, lang: "en-US", rate: 0.82, pitch: 1.16 }];
    if (bilingual && zhText) {
      segs.push({ text: zhText, lang: "zh-TW", rate: 0.94, pitch: 1.12 });
    }
    speakSequence(segs, onDone);
  }

  /** 專為單一英文字母修正發音（避免 "A" 被唸成冠詞 "uh"） */
  function speakLetter(letter, anchorEn, anchorZh, bilingual = true) {
    const upper = String(letter).toUpperCase();
    // 利用 Phonetic 拼寫或 "Letter A" 確保讀音清晰
    const letterSpeech = upper === "A" ? "Letter A!" : `${upper}!`;
    const segs = [{ text: letterSpeech, lang: "en-US", rate: 0.78, pitch: 1.18, pauseAfter: 120 }];
    if (anchorEn) {
      segs.push({ text: `${upper} is for ${anchorEn}.`, lang: "en-US", rate: 0.84, pitch: 1.12 });
    }
    if (bilingual && anchorZh) {
      segs.push({ text: anchorZh, lang: "zh-TW", rate: 0.94, pitch: 1.15 });
    }
    speakSequence(segs);
  }

  /** 唸出包含小朋友姓名的稱讚（音調更加歡呼有起伏） */
  function speakPraise(profile, customEn) {
    const name = (profile && profile.name ? profile.name.trim() : "") || "寶貝";
    const enName = profile && profile.enName ? profile.enName.trim() : "";
    const templatesZh = [
      `太棒了，${name}！`,
      `${name}好聰明喔！`,
      `答對了，${name}最厲害！`,
      `耶！${name}成功囉！`
    ];
    const praiseZh = templatesZh[Math.floor(Math.random() * templatesZh.length)];
    const segs = [];
    if (customEn) {
      segs.push({ text: customEn, lang: "en-US", rate: 0.88, pitch: 1.22, pauseAfter: 100 });
    } else if (enName) {
      segs.push({ text: `Good job, ${enName}!`, lang: "en-US", rate: 0.9, pitch: 1.22, pauseAfter: 100 });
    }
    segs.push({ text: praiseZh, lang: "zh-TW", rate: 0.96, pitch: 1.28 });
    speakSequence(segs);
  }

  /** 朗讀故事段落（自動抑揚頓挫分句） */
  function speakStory(text, onDone, opts = {}) {
    speakSequence(
      [{ text, lang: "zh-TW", expressive: true, basePitch: opts.basePitch || 1.08 }],
      onDone
    );
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Speech = {
    PUP_PITCH,
    stopAll,
    speakSequence,
    speakWord,
    speakLetter,
    speakPraise,
    speakStory
  };
})(window);
