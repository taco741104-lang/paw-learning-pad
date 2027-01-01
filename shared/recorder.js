/* ==========================================================================
   跟讀錄音互動模組 (PupPad.Recorder)
   讓小朋友跟著唸 → 即時音量跳動 → 說完自動播回自己的聲音 → 獲得名字稱讚與星星！
   ========================================================================== */

(function (global) {
  let activeStream = null;
  let activeRecorder = null;
  let activeAudioCtx = null;
  let activePlayback = null;
  let recordedUrl = null;
  let rafId = null;
  let maxTimer = null;
  let isRecording = false;
  let chunks = [];

  function pickMimeType() {
    if (typeof global.MediaRecorder === "undefined") return "";
    const candidates = [
      "audio/mp4",
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/ogg;codecs=opus"
    ];
    for (const m of candidates) {
      if (typeof global.MediaRecorder.isTypeSupported === "function" && global.MediaRecorder.isTypeSupported(m)) {
        return m;
      }
    }
    return "";
  }

  function cleanupRecordingResources() {
    isRecording = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (maxTimer) clearTimeout(maxTimer);
    maxTimer = null;
    if (activeStream) {
      activeStream.getTracks().forEach((t) => {
        try { t.stop(); } catch (_) {}
      });
      activeStream = null;
    }
    if (activeAudioCtx) {
      try { activeAudioCtx.close(); } catch (_) {}
      activeAudioCtx = null;
    }
    activeRecorder = null;
  }

  function cleanupAll() {
    if (activeRecorder && activeRecorder.state === "recording") {
      try { activeRecorder.stop(); } catch (_) {}
    }
    cleanupRecordingResources();
    if (activePlayback) {
      try {
        activePlayback.pause();
        activePlayback.currentTime = 0;
      } catch (_) {}
      activePlayback = null;
    }
    if (recordedUrl) {
      try { URL.revokeObjectURL(recordedUrl); } catch (_) {}
      recordedUrl = null;
    }
  }

  function ensureModal() {
    let modal = document.getElementById("pup-echo-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "pup-echo-modal";
    modal.className = "modal-backdrop hidden";
    document.body.appendChild(modal);
    return modal;
  }

  /**
   * 打開「跟讀錄音與回放」互動視窗
   * @param {Object} opts
   * @param {string} opts.labelEn 顯示的主題文字（英文或口訣標題）
   * @param {string} [opts.labelZh] 中文說明
   * @param {string} [opts.emoji] 大圖示
   * @param {string} [opts.speakEn] 點「先聽示範」時唸的英文
   * @param {string} [opts.speakZh] 點「先聽示範」時唸的中文
   * @param {string} [opts.pupId] 狗狗頭像 ID
   */
  function openEchoModal(opts = {}) {
    const { Badges, Sfx, Speech, Rewards } = global.PupPad;
    const state = Rewards.getState();
    const childName = Rewards.getDisplayName(state);
    const pupId = opts.pupId || state.favoritePup || "chase";
    const labelEn = opts.labelEn || "Hello!";
    const labelZh = opts.labelZh || "";
    const emoji = opts.emoji || "🎤";

    cleanupAll();
    if (Speech) Speech.stopAll();
    if (Sfx) Sfx.unlock();

    const modal = ensureModal();
    modal.innerHTML = `
      <div class="modal-card" style="border-color:#f472b6; max-width:520px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:8px;">
            ${Badges.pupAvatarSvg(pupId, 52)}
            <span style="font-weight:900; color:#be185d; font-size:1.05rem;">🎤 ${childName} 的跟讀麥克風</span>
          </div>
          <button id="echo-close-x" class="toy-btn small-icon" aria-label="關閉">✖️</button>
        </div>

        <div class="echo-target-box">
          <div style="font-size:3.6rem; line-height:1.1;">${emoji}</div>
          <div style="font-size:2rem; font-weight:900; color:#1e3a8a; line-height:1.25;">${labelEn}</div>
          ${labelZh ? `<div style="font-size:1.15rem; font-weight:800; color:#475569;">${labelZh}</div>` : ""}
          <button id="echo-demo-btn" class="toy-btn small-icon" style="margin-top:6px;">
            🔊 先聽一次示範
          </button>
        </div>

        <div id="echo-status" class="echo-status">按下大麥克風，換 ${childName} 唸唸看喔！</div>

        <div id="echo-meter" class="echo-meter" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
        </div>

        <div id="echo-actions" style="display:flex; flex-direction:column; gap:10px; align-items:center;">
          <button id="echo-record-btn" class="toy-btn btn-pink" style="width:100%; padding:18px 20px; font-size:1.35rem;">
            🎤 按我開始錄音！
          </button>
          <div id="echo-playback-row" style="display:none; width:100%; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button id="echo-replay-btn" class="toy-btn btn-blue" style="flex:1; min-width:145px; padding:14px 16px; font-size:1.1rem;">
              🔁 再聽一次我唸的
            </button>
            <button id="echo-retry-btn" class="toy-btn btn-yellow" style="flex:1; min-width:145px; padding:14px 16px; font-size:1.1rem;">
              🎤 再錄一次
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");

    const statusEl = modal.querySelector("#echo-status");
    const meterBars = Array.from(modal.querySelectorAll("#echo-meter span"));
    const recordBtn = modal.querySelector("#echo-record-btn");
    const playbackRow = modal.querySelector("#echo-playback-row");
    const demoBtn = modal.querySelector("#echo-demo-btn");

    function setBars(level) {
      meterBars.forEach((bar, i) => {
        const factor = 0.65 + (i % 3) * 0.25;
        const h = Math.max(10, Math.min(46, Math.round(10 + level * 42 * factor)));
        bar.style.height = h + "px";
      });
    }

    function playDemo() {
      if (isRecording) return;
      Sfx.unlock();
      Sfx.pop();
      const segs = [];
      if (opts.speakEn) segs.push({ text: opts.speakEn, lang: "en-US", rate: 0.8 });
      if (opts.speakZh && (state.bilingual || !opts.speakEn)) {
        segs.push({ text: opts.speakZh, lang: "zh-TW", rate: 0.9 });
      }
      if (!segs.length) segs.push({ text: labelEn, lang: "en-US", rate: 0.8 });
      Speech.speakSequence(segs);
    }

    function playRecordedVoice(isFirstAutoPlay = false) {
      if (!recordedUrl) return;
      if (activePlayback) {
        activePlayback.pause();
        activePlayback.currentTime = 0;
      }
      Speech.stopAll();
      const audio = new Audio(recordedUrl);
      activePlayback = audio;
      statusEl.textContent = `🔊 聽聽看！這是 ${childName} 剛才說的聲音喔！`;
      statusEl.style.color = "#1d4ed8";

      // 播放時讓音量條可愛地跟著律動
      const anim = setInterval(() => {
        if (audio.paused || audio.ended) {
          clearInterval(anim);
          setBars(0);
          return;
        }
        setBars(0.35 + Math.random() * 0.55);
      }, 90);

      audio.onended = () => {
        clearInterval(anim);
        setBars(0);
        playbackRow.style.display = "flex";
        recordBtn.style.display = "none";
        if (isFirstAutoPlay) {
          Sfx.success();
          Rewards.addStar(1);
          const rect = modal.querySelector(".modal-card").getBoundingClientRect();
          Badges.spawnTapSparks(rect.left + rect.width / 2, rect.top + 120, "⭐");
          statusEl.textContent = `🎉 哇！${childName} 唸得超棒！獲得 1 顆星星 ⭐`;
          statusEl.style.color = "#15803d";
          Speech.speakPraise(state);
        } else {
          statusEl.textContent = `👏 再聽一次還是超可愛！還要再錄嗎，${childName}？`;
        }
      };

      audio.onerror = () => {
        clearInterval(anim);
        setBars(0);
        playbackRow.style.display = "flex";
        recordBtn.style.display = "none";
        statusEl.textContent = "目前裝置無法回放錄音，再試一次看看喔！";
      };

      audio.play().catch(() => {
        clearInterval(anim);
        setBars(0);
        playbackRow.style.display = "flex";
        recordBtn.style.display = "none";
        statusEl.textContent = `點下面「再聽一次我唸的」就能聽見 ${childName} 的聲音囉！`;
      });
    }

    function finishRecording() {
      if (!isRecording) return;
      isRecording = false;
      if (activeRecorder && activeRecorder.state === "recording") {
        try { activeRecorder.stop(); } catch (_) {}
      }
    }

    async function startRecording() {
      if (isRecording) {
        finishRecording();
        return;
      }

      Speech.stopAll();
      if (activePlayback) {
        activePlayback.pause();
        activePlayback = null;
      }
      if (recordedUrl) {
        URL.revokeObjectURL(recordedUrl);
        recordedUrl = null;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof global.MediaRecorder === "undefined") {
        statusEl.textContent = "⚠️ 目前瀏覽器或檔案模式不支援麥克風，請用線上網址開啟喔！";
        statusEl.style.color = "#b45309";
        return;
      }

      try {
        statusEl.textContent = "🎙️ 正在準備麥克風...";
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        activeStream = stream;
        chunks = [];

        const mime = pickMimeType();
        const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        activeRecorder = recorder;

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };

        recorder.onstop = () => {
          const finalMime = recorder.mimeType || mime || "audio/webm";
          cleanupRecordingResources();
          recordBtn.classList.remove("recording-pulse");
          const blob = new Blob(chunks, { type: finalMime });
          if (blob.size < 200) {
            statusEl.textContent = `沒收到聲音喔～再按一次麥克風大聲唸給狗狗聽！`;
            recordBtn.style.display = "inline-flex";
            recordBtn.textContent = "🎤 按我重新錄音！";
            return;
          }
          recordedUrl = URL.createObjectURL(blob);
          playRecordedVoice(true);
        };

        // 連接即時音量分析，做跳動音量條 + 說完自動停（偵測到說話後靜音 1.15 秒自動結束）
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        let hasSpoken = false;
        let lastVoiceAt = Date.now();
        const startedAt = Date.now();

        if (AudioCtx) {
          const aCtx = new AudioCtx();
          activeAudioCtx = aCtx;
          const src = aCtx.createMediaStreamSource(stream);
          const analyser = aCtx.createAnalyser();
          analyser.fftSize = 512;
          src.connect(analyser);
          const buf = new Uint8Array(analyser.fftSize);

          const monitor = () => {
            if (!isRecording) return;
            analyser.getByteTimeDomainData(buf);
            let sum = 0;
            for (let i = 0; i < buf.length; i++) {
              const v = (buf[i] - 128) / 128;
              sum += v * v;
            }
            const rms = Math.sqrt(sum / buf.length);
            const level = Math.min(1, rms * 6.5);
            setBars(level);

            const now = Date.now();
            if (rms > 0.038 && now - startedAt > 180) {
              hasSpoken = true;
              lastVoiceAt = now;
            }
            // 說完靜音超過 1.15 秒（且至少錄了 1.2 秒），自動停止並播放回音！
            if (hasSpoken && now - startedAt > 1200 && now - lastVoiceAt > 1150) {
              finishRecording();
              return;
            }
            rafId = requestAnimationFrame(monitor);
          };
          rafId = requestAnimationFrame(monitor);
        }

        isRecording = true;
        playbackRow.style.display = "none";
        recordBtn.style.display = "inline-flex";
        recordBtn.classList.add("recording-pulse");
        recordBtn.textContent = "⏹️ 講完了！點我馬上聽";
        statusEl.textContent = `👂 狗狗正在聽 ${childName} 說話喔...（說完會自動播放）`;
        statusEl.style.color = "#be185d";

        recorder.start();
        // 最長錄音 5 秒自動收尾，避免忘記按停止
        maxTimer = setTimeout(() => {
          finishRecording();
        }, 5000);
      } catch (err) {
        cleanupRecordingResources();
        statusEl.textContent = "🔒 請先允許使用麥克風權限，就可以錄音囉！";
        statusEl.style.color = "#b45309";
      }
    }

    demoBtn.onclick = playDemo;
    recordBtn.onclick = startRecording;
    modal.querySelector("#echo-replay-btn").onclick = () => {
      Sfx.unlock();
      playRecordedVoice(false);
    };
    modal.querySelector("#echo-retry-btn").onclick = () => {
      Sfx.unlock();
      playbackRow.style.display = "none";
      recordBtn.style.display = "inline-flex";
      startRecording();
    };
    modal.querySelector("#echo-close-x").onclick = () => {
      cleanupAll();
      Speech.stopAll();
      modal.classList.add("hidden");
    };

    // 打開視窗時先示範唸一次，讓小朋友立刻聽完跟著講！
    setTimeout(playDemo, 260);
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Recorder = {
    openEchoModal,
    cleanupAll
  };
})(window);
