/* ==========================================================================
   Web Audio API 零外部依賴音效合成器 (確保 3 歲點擊立即有清脆回饋)
   ========================================================================== */

(function (global) {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.12, type = "sine", volume = 0.18, delay = 0) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** 點擊泡泡音效 */
  function pop() {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  /** 答對叮咚和弦 */
  function success() {
    playTone(523.25, 0.13, "triangle", 0.22, 0);    // C5
    playTone(659.25, 0.15, "triangle", 0.22, 0.09); // E5
    playTone(783.99, 0.24, "triangle", 0.24, 0.18); // G5
  }

  /** 過關大歡呼音效 */
  function fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, idx === 3 ? 0.45 : 0.14, "triangle", 0.24, idx * 0.11);
    });
  }

  /** 溫柔「再試試看」提示音（非負面嚇人音） */
  function gentleTry() {
    playTone(330, 0.14, "sine", 0.14, 0);
    playTone(293.66, 0.18, "sine", 0.12, 0.11);
  }

  /** 可愛狗狗兩聲汪汪合成音 */
  function bark() {
    playTone(420, 0.08, "triangle", 0.18, 0);
    playTone(520, 0.09, "triangle", 0.2, 0.14);
  }

  /** 故事開場閃亮音效 */
  function storyIntro() {
    playTone(523.25, 0.11, "sine", 0.16, 0);
    playTone(659.25, 0.11, "sine", 0.16, 0.09);
    playTone(783.99, 0.12, "sine", 0.18, 0.18);
    playTone(1046.5, 0.26, "triangle", 0.18, 0.27);
  }

  /** 疑問好奇轉場音（進入選項前） */
  function curious() {
    playTone(392.0, 0.11, "sine", 0.15, 0);
    playTone(493.88, 0.12, "sine", 0.16, 0.1);
    playTone(587.33, 0.22, "triangle", 0.17, 0.2);
  }

  /** 口訣與星星閃爍音 */
  function sparkle() {
    playTone(783.99, 0.09, "sine", 0.14, 0);
    playTone(987.77, 0.09, "sine", 0.14, 0.08);
    playTone(1174.66, 0.18, "sine", 0.16, 0.16);
  }

  function setMuted(v) {
    muted = !!v;
  }

  function isMuted() {
    return muted;
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Sfx = {
    unlock: ensureContext,
    pop,
    success,
    fanfare,
    gentleTry,
    bark,
    storyIntro,
    curious,
    sparkle,
    setMuted,
    isMuted
  };
})(window);
