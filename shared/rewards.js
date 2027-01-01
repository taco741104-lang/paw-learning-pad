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
    holdToExit: false, // false = 點一下「大廳」立即返回；家長可自行開啟長按防誤觸
    stars: 0,
    bones: 0,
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

  /**
   * 綁定「回大廳」按鈕：預設點一下立即返回（若家長開啟 holdToExit 則需長按 700ms，並有提示）
   */
  function bindHomeButton(btnEl, homeUrl = "../index.html") {
    if (!btnEl) return;
    const progressEl = btnEl.querySelector(".hold-progress");
    let timer = null;
    let interval = null;
    let startedAt = 0;
    const HOLD_MS = 700;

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

    function showHoldHint() {
      let tip = document.getElementById("hold-home-hint");
      if (!tip) {
        tip = document.createElement("div");
        tip.id = "hold-home-hint";
        tip.style.cssText =
          "position:fixed;top:18px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fff;padding:8px 16px;border-radius:999px;font-weight:800;font-size:0.95rem;z-index:99;box-shadow:0 6px 16px rgba(0,0,0,0.22);";
        document.body.appendChild(tip);
      }
      tip.textContent = "🔒 請長按「大廳」0.7 秒返回";
      tip.style.display = "block";
      clearTimeout(tip._hideTimer);
      tip._hideTimer = setTimeout(() => { tip.style.display = "none"; }, 1600);
    }

    btnEl.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const s = getState();
      if (!s.holdToExit) {
        goHome();
        return;
      }
      startedAt = Date.now();
      interval = setInterval(() => {
        const pct = Math.min(100, ((Date.now() - startedAt) / HOLD_MS) * 100);
        if (progressEl) progressEl.style.width = pct + "%";
      }, 30);
      timer = setTimeout(goHome, HOLD_MS);
    });

    ["pointerup", "pointercancel"].forEach((evt) => {
      btnEl.addEventListener(evt, () => {
        if (timer && getState().holdToExit) showHoldHint();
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

  global.PupPad = global.PupPad || {};
  global.PupPad.Rewards = {
    getState,
    saveState,
    getDisplayName,
    addStar,
    addBone,
    unlockStoryBadge,
    bindHomeButton,
    showCelebration
  };
})(window);
