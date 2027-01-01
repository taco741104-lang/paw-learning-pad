/* ==========================================================================
   原創 SVG 致敬圖騰與可愛小狗徽章 (零版權風險、全解析度銳利)
   ========================================================================== */

(function (global) {
  const PUPS = {
    chase: {
      id: "chase",
      nameZh: "阿奇",
      nameEn: "Chase",
      roleZh: "警長小隊長",
      colorName: "Blue",
      colorZh: "藍色",
      primary: "#2563eb",
      accent: "#facc15",
      coat: "#92400e",
      muzzle: "#fde68a",
      catchphraseZh: "阿奇準備好了，汪汪出動！",
      catchphraseEn: "Chase is on the case!"
    },
    marshall: {
      id: "marshall",
      nameZh: "毛毛",
      nameEn: "Marshall",
      roleZh: "消防小隊長",
      colorName: "Red",
      colorZh: "紅色",
      primary: "#ef4444",
      accent: "#fde047",
      coat: "#f8fafc",
      muzzle: "#ffffff",
      catchphraseZh: "毛毛火力全開！",
      catchphraseEn: "I'm fired up!"
    },
    skye: {
      id: "skye",
      nameZh: "天天",
      nameEn: "Skye",
      roleZh: "飛行小隊長",
      colorName: "Pink",
      colorZh: "粉紅色",
      primary: "#ec4899",
      accent: "#ffffff",
      coat: "#d97706",
      muzzle: "#fef3c7",
      catchphraseZh: "天天要飛上天空囉！",
      catchphraseEn: "Let's take to the sky!"
    },
    rubble: {
      id: "rubble",
      nameZh: "小礫",
      nameEn: "Rubble",
      roleZh: "工程小隊長",
      colorName: "Yellow",
      colorZh: "黃色",
      primary: "#eab308",
      accent: "#1e293b",
      coat: "#b45309",
      muzzle: "#fef3c7",
      catchphraseZh: "小礫挖土機出發！",
      catchphraseEn: "Rubble on the double!"
    },
    rocky: {
      id: "rocky",
      nameZh: "灰灰",
      nameEn: "Rocky",
      roleZh: "環保小隊長",
      colorName: "Green",
      colorZh: "綠色",
      primary: "#22c55e",
      accent: "#ffffff",
      coat: "#64748b",
      muzzle: "#e2e8f0",
      catchphraseZh: "綠色環保最厲害！",
      catchphraseEn: "Green means go!"
    },
    zuma: {
      id: "zuma",
      nameZh: "路馬",
      nameEn: "Zuma",
      roleZh: "水上小隊長",
      colorName: "Orange",
      colorZh: "橘色",
      primary: "#f97316",
      accent: "#bae6fd",
      coat: "#78350f",
      muzzle: "#d97706",
      catchphraseZh: "準備好衝浪出發了嗎！",
      catchphraseEn: "Let's dive in!"
    }
  };

  /** 產出各角色致敬風徽章 SVG */
  function badgeSvg(pupId, size = 84) {
    const p = PUPS[pupId] || PUPS.chase;
    const symbols = {
      chase: `<polygon points="50,24 57,41 75,41 60,52 66,70 50,59 34,70 40,52 25,41 43,41" fill="${p.accent}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>`,
      marshall: `<path d="M50 22 C60 36 68 43 68 56 A18 18 0 1 1 32 56 C32 45 40 37 44 33 C44 40 49 42 50 22 Z" fill="${p.accent}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>`,
      skye: `<path d="M22 50 C32 36 44 38 50 48 C56 38 68 36 78 50 C67 56 58 58 50 66 C42 58 33 56 22 50 Z" fill="#fff" stroke="#fbcfe8" stroke-width="2.5"/><circle cx="50" cy="48" r="8" fill="#fbcfe8"/>`,
      rubble: `<path d="M35 32 L45 42 L60 27 L68 35 L53 50 L64 61 L55 70 L44 59 L32 71 L24 63 L36 51 L26 41 Z" fill="#fff" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>`,
      rocky: `<path d="M50 24 C66 32 70 52 58 66 C52 72 42 70 36 62 C28 50 36 32 50 24 Z" fill="#fff"/><path d="M50 32 L50 64 M50 48 L60 40 M50 54 L41 46" stroke="${p.primary}" stroke-width="3.5" stroke-linecap="round"/>`,
      zuma: `<path d="M50 25 V64 M37 37 H63 M32 54 C36 66 64 66 68 54" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="25" r="5" fill="#fff"/>`
    };

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="g-${pupId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0.1"/>
          </linearGradient>
        </defs>
        <path d="M50 6 L86 20 V49 C86 72 68 88 50 95 C32 88 14 72 14 49 V20 Z" fill="${p.primary}" stroke="#ffffff" stroke-width="5"/>
        <path d="M50 6 L86 20 V49 C86 72 68 88 50 95 C32 88 14 72 14 49 V20 Z" fill="url(#g-${pupId})"/>
        ${symbols[pupId] || symbols.chase}
      </svg>
    `;
  }

  /** 可愛原創 Q 版狗狗頭像 SVG（含小帽子與大眼睛） */
  function pupAvatarSvg(pupId, size = 96) {
    const p = PUPS[pupId] || PUPS.chase;
    const isSpotty = pupId === "marshall";
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
        <!-- 垂耳朵 -->
        <ellipse cx="25" cy="64" rx="14" ry="24" transform="rotate(14 25 64)" fill="${p.coat}" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="95" cy="64" rx="14" ry="24" transform="rotate(-14 95 64)" fill="${p.coat}" stroke="#1e293b" stroke-width="3.5"/>
        <!-- 臉部 -->
        <circle cx="60" cy="64" r="35" fill="${p.coat}" stroke="#1e293b" stroke-width="3.5"/>
        ${isSpotty ? `<circle cx="41" cy="54" r="6" fill="#1e293b"/><circle cx="79" cy="60" r="5" fill="#1e293b"/>` : ""}
        <!-- 嘴吻區 -->
        <ellipse cx="60" cy="76" rx="22" ry="16" fill="${p.muzzle}"/>
        <!-- 腮紅 -->
        <circle cx="37" cy="72" r="5.5" fill="#fda4af" opacity="0.75"/>
        <circle cx="83" cy="72" r="5.5" fill="#fda4af" opacity="0.75"/>
        <!-- 水汪汪大眼 -->
        <circle cx="46" cy="58" r="6.5" fill="#0f172a"/>
        <circle cx="74" cy="58" r="6.5" fill="#0f172a"/>
        <circle cx="44" cy="55.5" r="2.3" fill="#ffffff"/>
        <circle cx="72" cy="55.5" r="2.3" fill="#ffffff"/>
        <!-- 鼻子與微笑 -->
        <ellipse cx="60" cy="70" rx="6.5" ry="4.5" fill="#0f172a"/>
        <path d="M51 80 Q60 88 69 80" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
        <!-- 任務安全帽 -->
        <path d="M27 45 C29 22 91 22 93 45 Z" fill="${p.primary}" stroke="#1e293b" stroke-width="3.5"/>
        <rect x="23" y="42" width="74" height="10" rx="5" fill="${p.primary}" stroke="#1e293b" stroke-width="3"/>
        <circle cx="60" cy="34" r="7" fill="${p.accent}" stroke="#1e293b" stroke-width="2.5"/>
      </svg>
    `;
  }

  /** 慶祝彩帶與點擊星星噴發特效 */
  function burstConfetti(count = 36) {
    let layer = document.querySelector(".confetti-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "confetti-layer";
      document.body.appendChild(layer);
    }
    const colors = ["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#ec4899", "#f97316"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.top = (-10 - Math.random() * 20) + "px";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (1.3 + Math.random() * 1.1) + "s";
      piece.style.animationDelay = (Math.random() * 0.25) + "s";
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 2600);
    }
  }

  function spawnTapSparks(x, y, emoji = "⭐") {
    const offsets = [
      [-34, -36],
      [34, -34],
      [0, -48],
      [-28, 14],
      [30, 14]
    ];
    offsets.forEach(([dx, dy]) => {
      const el = document.createElement("span");
      el.className = "tap-spark";
      el.textContent = emoji;
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.setProperty("--dx", dx + "px");
      el.style.setProperty("--dy", dy + "px");
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 750);
    });
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Badges = {
    PUPS,
    badgeSvg,
    pupAvatarSvg,
    burstConfetti,
    spawnTapSparks
  };
})(window);
