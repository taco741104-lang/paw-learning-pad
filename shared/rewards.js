/* ==========================================================================
   兒童資料設定、星星與金骨頭進度儲存、安全返回控制 (localStorage)
   ========================================================================== */

(function (global) {
  const STORAGE_KEY = "paw_learning_pad_v1";

  const DEFAULT_STATE = {
    name: "",
    enName: "",
    favoritePup: "chase",
    bilingual: true,
    holdToExit: true, // 預設需長按 0.75 秒返回大廳（防幼兒誤觸）；家長可於設定關閉
    stars: 0,
    bones: 0,
    fedCount: 0,
    activeAccessory: "",
    placedStickers: ["🌈", "🦋"],
    storyBadges: [],
    soundMuted: false,
    onboarded: false
  };

  function getState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch (_) {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState(patch) {
    const next = { ...getState(), ...patch };
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (_) {}
    return next;
  }

  function getDisplayName(state) {
    const s = state || getState();
    return (s.name || "").trim() || "小隊長";
  }

  function addStar(amount = 1) {
    const s = getState();
    return saveState({ stars: s.stars + amount });
  }

  function addBone(amount = 1) {
    const s = getState();
    return saveState({ bones: s.bones + amount });
  }

  function unlockStoryBadge(themeId) {
    const s = getState();
    if (!s.storyBadges.includes(themeId)) {
      return saveState({ storyBadges: [...s.storyBadges, themeId], bones: s.bones + 1 });
    }
    return addBone(1);
  }

  function showToast(msg, duration = 2000) {
    let tip = document.getElementById("pup-hold-hint");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "pup-hold-hint";
      tip.style.cssText =
        "position:fixed;top:18px;left:50%;transform:translateX(-50%);background:rgba(15,23,42,0.92);color:#fff;padding:10px 18px;border-radius:999px;font-weight:800;font-size:1rem;z-index:99;box-shadow:0 8px 20px rgba(0,0,0,0.25);text-align:center;max-width:90vw;";
      document.body.appendChild(tip);
    }
    tip.textContent = msg;
    tip.style.display = "block";
    clearTimeout(tip._hideTimer);
    tip._hideTimer = setTimeout(() => { tip.style.display = "none"; }, duration);
  }

  /**
   * 綁定「回大廳」按鈕：預設需長按 0.75 秒返回（防幼兒誤觸），按下去立刻顯示字幕說明
   */
  function bindHomeButton(btnEl, homeUrl = "../index.html") {
    if (!btnEl) return;
    const progressEl = btnEl.querySelector(".hold-progress");
    let timer = null;
    let interval = null;
    let startedAt = 0;
    const HOLD_MS = 750;

    function cancelHold() {
      if (timer) clearTimeout(timer);
      if (interval) clearInterval(interval);
      timer = null;
      interval = null;
      if (progressEl) progressEl.style.width = "0%";
    }

    function goHome() {
      cancelHold();
      if (global.PupPad && global.PupPad.Speech) global.PupPad.Speech.stopAll();
      global.location.href = homeUrl;
    }

    btnEl.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const s = getState();
      if (!s.holdToExit) {
        goHome();
        return;
      }
      showToast("🔒 防誤觸保護：請按住「大廳」0.75 秒返回...", 1800);
      startedAt = Date.now();
      interval = setInterval(() => {
        const pct = Math.min(100, ((Date.now() - startedAt) / HOLD_MS) * 100);
        if (progressEl) progressEl.style.width = pct + "%";
      }, 30);
      timer = setTimeout(goHome, HOLD_MS);
    });

    ["pointerup", "pointercancel"].forEach((evt) => {
      btnEl.addEventListener(evt, () => {
        if (timer && getState().holdToExit) {
          showToast("🔒 請長按「大廳」0.75 秒即可回到主選單", 2200);
        }
        cancelHold();
      });
    });
    btnEl.addEventListener("pointerleave", cancelHold);
  }

  /** 共用過關慶祝視窗 */
  function showCelebration({ title, message, onReplay, homeUrl = "../index.html" }) {
    const state = getState();
    const name = getDisplayName(state);
    const Badges = global.PupPad.Badges;
    const Sfx = global.PupPad.Sfx;
    const Speech = global.PupPad.Speech;

    if (Sfx) Sfx.fanfare();
    if (Badges) Badges.burstConfetti(44);
    if (Speech) {
      Speech.speakSequence([
        { text: "Awesome!", lang: "en-US", rate: 0.9 },
        { text: `${name}太棒了！完成救援任務，獲得一根金骨頭！`, lang: "zh-TW", rate: 0.94, pitch: 1.12 }
      ]);
    }

    let modal = document.getElementById("pup-celebration-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "pup-celebration-modal";
      modal.className = "modal-backdrop";
      document.body.appendChild(modal);
    }

    const pupSvg = Badges ? Badges.pupAvatarSvg(state.favoritePup, 110) : "🐶";
    modal.innerHTML = `
      <div class="modal-card">
        <div>${pupSvg}</div>
        <h2 class="modal-title">${title || `🎉 ${name} 太棒了！`}</h2>
        <p class="modal-desc">${message || `任務大成功！送給 ${name} 一根亮晶晶金骨頭 🦴`}</p>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          <button id="celeb-replay" class="toy-btn btn-green" style="padding:14px 24px; font-size:1.15rem;">🔄 再玩一次</button>
          <button id="celeb-home" class="toy-btn btn-blue" style="padding:14px 24px; font-size:1.15rem;">🏠 回任務平板</button>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");

    modal.querySelector("#celeb-replay").onclick = () => {
      modal.classList.add("hidden");
      if (onReplay) onReplay();
    };
    modal.querySelector("#celeb-home").onclick = () => {
      if (Speech) Speech.stopAll();
      global.location.href = homeUrl;
    };
  }

  /**
   * 動態鷹架提示 (Dynamic Scaffolding)：
   * 若 8 秒無動作，或連續答錯 2 次，自動讓正確選項發光閃動並淡化其他干擾項，維持 3 歲幼兒成就感
   */
  function createHintHelper({ delayMs = 8000, getCorrectEl, getAllEls }) {
    let timer = null;
    let wrongCount = 0;

    function clearVisuals() {
      const all = (getAllEls && getAllEls()) || [];
      all.forEach((el) => {
        el.classList.remove("scaffold-hint", "scaffold-dim");
      });
    }

    function triggerHint() {
      const target = getCorrectEl && getCorrectEl();
      if (!target) return;
      const all = (getAllEls && getAllEls()) || [];
      all.forEach((el) => {
        if (el === target) {
          el.classList.add("scaffold-hint");
          el.classList.remove("scaffold-dim");
        } else {
          el.classList.add("scaffold-dim");
        }
      });
    }

    function reset() {
      if (timer) clearTimeout(timer);
      wrongCount = 0;
      clearVisuals();
      timer = setTimeout(triggerHint, delayMs);
    }

    function stop() {
      if (timer) clearTimeout(timer);
      timer = null;
      clearVisuals();
    }

    function markWrong() {
      wrongCount += 1;
      if (wrongCount >= 2) {
        if (timer) clearTimeout(timer);
        triggerHint();
      }
    }

    return { reset, stop, markWrong, triggerHint };
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Rewards = {
    getState,
    saveState,
    getDisplayName,
    addStar,
    addBone,
    unlockStoryBadge,
    showToast,
    bindHomeButton,
    showCelebration,
    createHintHelper
  };
})(window);
