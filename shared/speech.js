/* ==========================================================================
   雙語語音引擎 (Web Speech API + 防連點排隊 + 支援真人錄音覆蓋)
   ========================================================================== */

(function (global) {
  const synth = global.speechSynthesis;
  let voices = [];
  let lastSpeakAt = 0;
  let activeAudio = null;
  let sequenceToken = 0;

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
    // 優先選自然/本地語音
    const preferred = exact.find((v) => /natural|google|mei-jia|samantha|victoria|karen|tingting/i.test(v.name));
    return preferred || exact[0];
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
   * 依序朗讀多段語音（支援每段 onStart 回呼與靜音/無語音安全解鎖）
   * @param {Array<{text: string, lang?: string, rate?: number, pitch?: number, onStart?: Function}>} segments
   * @param {Function} [onDone]
   */
  function speakSequence(segments, onDone) {
    const Rewards = global.PupPad && global.PupPad.Rewards;
    const isMuted = Rewards && Rewards.getState().soundMuted;

    const list = segments.filter((s) => s && s.text);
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

    function clearWatchdog() {
      if (segWatchdog) {
        clearTimeout(segWatchdog);
        segWatchdog = null;
      }
    }

    function next() {
      clearWatchdog();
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
      u.pitch = seg.pitch || 1.08;
      const v = pickVoice(lang.slice(0, 2));
      if (v) u.voice = v;

      let finished = false;
      const advance = () => {
        if (finished) return;
        finished = true;
        clearWatchdog();
        next();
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
    const segs = [{ text: enText, lang: "en-US", rate: 0.82 }];
    if (bilingual && zhText) {
      segs.push({ text: zhText, lang: "zh-TW", rate: 0.94 });
    }
    speakSequence(segs, onDone);
  }

  /** 專為單一英文字母修正發音（避免 "A" 被唸成冠詞 "uh"） */
  function speakLetter(letter, anchorEn, anchorZh, bilingual = true) {
    const upper = String(letter).toUpperCase();
    // 利用 Phonetic 拼寫或 "Letter A" 確保讀音清晰
    const letterSpeech = upper === "A" ? "Letter A!" : `${upper}!`;
    const segs = [{ text: letterSpeech, lang: "en-US", rate: 0.78 }];
    if (anchorEn) {
      segs.push({ text: `${upper} is for ${anchorEn}.`, lang: "en-US", rate: 0.84 });
    }
    if (bilingual && anchorZh) {
      segs.push({ text: anchorZh, lang: "zh-TW", rate: 0.94 });
    }
    speakSequence(segs);
  }

  /** 唸出包含小朋友姓名的稱讚 */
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
      segs.push({ text: customEn, lang: "en-US", rate: 0.88 });
    } else if (enName) {
      segs.push({ text: `Good job, ${enName}!`, lang: "en-US", rate: 0.9 });
    }
    segs.push({ text: praiseZh, lang: "zh-TW", rate: 0.95, pitch: 1.12 });
    speakSequence(segs);
  }

  /** 朗讀故事段落（中文溫暖說故事語速） */
  function speakStory(text, onDone) {
    speakSequence([{ text, lang: "zh-TW", rate: 0.9, pitch: 1.06 }], onDone);
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Speech = {
    stopAll,
    speakSequence,
    speakWord,
    speakLetter,
    speakPraise,
    speakStory
  };
})(window);
