// Bu dosya YouTube sayfasının kendi dünyasında çalışır (oynatıcıya erişmek için gerekli).
(() => {
  if (window.__ozgunMain) return;
  window.__ozgunMain = true;

  const RANK = { tiny: 144, small: 240, medium: 360, large: 480, hd720: 720, hd1080: 1080, hd1440: 1440, hd2160: 2160, hd2880: 2880, highres: 4320 };
  let target = 0;
  let wasLocked = false;
  const fixes = [];

  let subCfg = { enabled: false, lang: "", autoEnable: true };
  let lastSubKey = "";
  let lastSubAt = 0;
  let menuBusy = false;

  const getPlayer = () => document.getElementById("movie_player");
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  function pickLevel(levels) {
    let best = null, bestR = 0, lowest = null, lowestR = 1e9;
    for (const l of levels) {
      const r = RANK[l];
      if (!r) continue;
      if (r <= target && r > bestR) { best = l; bestR = r; }
      if (r < lowestR) { lowest = l; lowestR = r; }
    }
    return best || lowest;
  }

  function applyQuality() {
    const p = getPlayer();
    if (!p || typeof p.getAvailableQualityLevels !== "function") return false;
    if (p.classList.contains("ad-showing")) return false;
    if (!target) {
      if (wasLocked) {
        try { p.setPlaybackQualityRange("tiny", "highres"); } catch (e) {}
        wasLocked = false;
      }
      return true;
    }
    let levels = [];
    try { levels = p.getAvailableQualityLevels() || []; } catch (e) {}
    if (!levels.length) return false;
    const best = pickLevel(levels);
    if (!best) return false;
    try {
      if (typeof p.setPlaybackQualityRange === "function") p.setPlaybackQualityRange(best, best);
      if (typeof p.setPlaybackQuality === "function") p.setPlaybackQuality(best);
      wasLocked = true;
    } catch (e) { return false; }
    return true;
  }

  // Dil kodu -> YouTube menüsünde aratılacak anahtar kelimeler (Türkçe & İngilizce)
  const LANG_ALIASES = {
    tr: ["türkçe", "turkish"],
    en: ["ingilizce", "english"],
    de: ["almanca", "german", "deutsch"],
    ru: ["rusça", "russian", "русский"],
    es: ["ispanyolca", "spanish", "español"],
    fr: ["fransızca", "french", "français"],
    it: ["italyanca", "italian", "italiano"],
    pt: ["portekizce", "portuguese", "português"],
    "pt-BR": ["portekizce", "portuguese", "brasil", "brezilya"],
    nl: ["hollandaca", "felemenkçe", "dutch", "nederlands"],
    pl: ["lehçe", "polish", "polski"],
    uk: ["ukraynaca", "ukrainian", "українська"],
    ar: ["arapça", "arabic", "العربية"],
    fa: ["farsça", "persian", "farsi", "فارسی"],
    az: ["azerbaycanca", "azerbaijani", "azərbaycanca"],
    ja: ["japonca", "japanese", "日本語"],
    ko: ["korece", "korean", "한국어"],
    "zh-Hans": ["çince (basitleştirilmiş)", "basitleştirilmiş çince", "chinese (simplified)", "简体中文"],
    "zh-Hant": ["çince (geleneksel)", "geleneksel çince", "chinese (traditional)", "繁體中文"],
    hi: ["hintçe", "hindi", "हिन्दी"],
    id: ["endonezce", "indonesian", "bahasa indonesia"],
    ms: ["malayca", "malay", "bahasa melayu"],
    vi: ["vietnamca", "vietnamese", "tiếng việt"],
    th: ["tayca", "thai", "ไทย"],
    sv: ["isveççe", "swedish", "svenska"],
    no: ["norveççe", "norwegian", "norsk"],
    da: ["danca", "danish", "dansk"],
    fi: ["fince", "finnish", "suomi"],
    cs: ["çekçe", "czech", "čeština"],
    el: ["yunanca", "greek", "ελληνικά"],
    he: ["ibranice", "hebrew", "עברית"],
    ro: ["rumence", "romanian", "română"],
    hu: ["macarca", "hungarian", "magyar"],
    bg: ["bulgarca", "bulgarian", "български"],
    sr: ["sırpça", "serbian", "српски"],
    hr: ["hırvatça", "croatian", "hrvatski"],
    sk: ["slovakça", "slovak", "slovenčina"],
    fil: ["filipince", "filipino"],
    bn: ["bengalce", "bengali", "বাংলা"]
  };

  function getSearchTerms(code) {
    const base = String(code || "").split("-")[0];
    const list = LANG_ALIASES[code] || LANG_ALIASES[base] || [];
    return [...new Set([...list, String(code || "").toLowerCase(), base.toLowerCase()].filter(Boolean))];
  }

  function findMenuItemByText(keywords) {
    const items = [...document.querySelectorAll(".ytp-panel-menu .ytp-menuitem, .ytp-settings-menu .ytp-menuitem")];
    for (const kw of keywords) {
      const hit = items.find(el => (el.textContent || "").toLowerCase().includes(kw));
      if (hit) return hit;
    }
    return null;
  }

  // Oynatıcının Ayarlar -> Altyazılar -> Otomatik çevir menüsünü doğrudan tıklar
  async function clickAutoTranslateMenu(p, targetLang) {
    if (menuBusy) return false;
    menuBusy = true;
    const settingsBtn = p.querySelector(".ytp-settings-button");
    if (!settingsBtn) { menuBusy = false; return false; }

    const menu = p.querySelector(".ytp-settings-menu");
    const wasOpen = menu && getComputedStyle(menu).display !== "none";

    // Menüyü sessizce aç (görsel sıçrama olmasın)
    const origOpacity = menu ? menu.style.opacity : "";
    if (menu && !wasOpen) menu.style.opacity = "0";

    try {
      if (!wasOpen) {
        settingsBtn.click();
        await sleep(160);
      }

      // 1) "Altyazılar" / "Subtitles"
      const subItem = findMenuItemByText(["altyazı", "subtitle", "captions", "cc"]);
      if (!subItem) return false;
      subItem.click();
      await sleep(160);

      // 2) "Otomatik çevir" / "Auto-translate"
      const autoTransItem = findMenuItemByText(["otomatik çevir", "auto-translate", "automatisch übersetzen", "перевести"]);
      if (!autoTransItem) return false;
      autoTransItem.click();
      await sleep(220);

      // 3) Hedef dil
      const terms = getSearchTerms(targetLang);
      const langItem = findMenuItemByText(terms);
      if (langItem) {
        langItem.click();
        await sleep(120);
        return true;
      }
      return false;
    } catch (e) {
      return false;
    } finally {
      // Menüyü kapat ve görünürlüğü eski haline getir
      const m2 = p.querySelector(".ytp-settings-menu");
      if (m2 && getComputedStyle(m2).display !== "none" && !wasOpen) {
        settingsBtn.click();
      }
      if (m2) m2.style.opacity = origOpacity;
      menuBusy = false;
    }
  }

  async function applySubtitles(force) {
    const p = getPlayer();
    if (!p || p.classList.contains("ad-showing")) return;
    if (!subCfg.enabled || !subCfg.lang) return;

    const targetLang = String(subCfg.lang).trim();
    const key = location.pathname + location.search + "|" + targetLang;
    const now = Date.now();
    if (!force && key === lastSubKey && now - lastSubAt < 6000) return;

    // Altyazı (CC) kapalıysa önce aç
    if (subCfg.autoEnable) {
      const ccBtn = p.querySelector(".ytp-subtitles-button");
      if (ccBtn && ccBtn.getAttribute("aria-pressed") === "false") {
        ccBtn.click();
        await sleep(250);
      }
    }

    // 1. Yöntem: YouTube'un kendi "Ayarlar -> Altyazılar -> Otomatik çevir -> Dil" menüsünü tıkla
    const ok = await clickAutoTranslateMenu(p, targetLang);
    if (ok) {
      lastSubKey = key;
      lastSubAt = now;
      return;
    }

    // 2. Yedek: API üzerinden setOption
    try {
      const tracks = p.getOption("captions", "tracklist") || [];
      if (Array.isArray(tracks) && tracks.length) {
        const src = tracks.find(tr => tr && tr.kind === "asr") || tracks[0];
        if (src) {
          p.setOption("captions", "track", src);
          p.setOption("captions", "translationLanguage", {
            languageCode: targetLang,
            languageName: targetLang
          });
          lastSubKey = key;
          lastSubAt = now;
        }
      }
    } catch (e) {}
  }

  let timers = [];
  function schedule() {
    timers.forEach(clearTimeout);
    timers = [600, 1800, 3500].map(ms => setTimeout(() => {
      applyQuality();
      applySubtitles(false);
    }, ms));
    hookQualityEvent();
  }

  function hookQualityEvent() {
    const p = getPlayer();
    if (!p || p.__ozgunHooked || typeof p.addEventListener !== "function") return;
    p.__ozgunHooked = true;
    try {
      p.addEventListener("onPlaybackQualityChange", () => {
        if (!target) return;
        const now = Date.now();
        while (fixes.length && now - fixes[0] > 10000) fixes.shift();
        if (fixes.length >= 6) return;
        fixes.push(now);
        setTimeout(applyQuality, 100);
      });
    } catch (e) {}
  }

  window.addEventListener("message", (e) => {
    if (e.source !== window || !e.data) return;
    if (e.data.__ozgun === "q") {
      target = Number(e.data.value) || 0;
      schedule();
    } else if (e.data.__ozgun === "sub") {
      subCfg = {
        enabled: !!e.data.enabled,
        lang: String(e.data.lang || ""),
        autoEnable: e.data.autoEnable !== false
      };
      lastSubKey = "";
      setTimeout(() => applySubtitles(true), 250);
    }
  });

  ["yt-navigate-finish", "yt-page-data-updated", "yt-player-updated"].forEach(ev => document.addEventListener(ev, () => {
    lastSubKey = "";
    schedule();
  }));


  window.postMessage({ __ozgun: "ready" }, "*");
})();
