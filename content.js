(() => {
  if (window.__ozgunYT || window !== window.top) return;
  window.__ozgunYT = true;

  const APP_NAME = "Renkora";
  let APP_VERSION = "1.7.25";

  if (typeof window.renkoraApplyAnimState !== "function") {
    window.renkoraApplyAnimState = function() {
      try {
        const root = (typeof host !== "undefined" && host && host.shadowRoot) ? host.shadowRoot : null;
        if (!root) return;
        let st = root.querySelector("style.renkora-anim-style");
        if (!st) {
          st = document.createElement("style");
          st.className = "renkora-anim-style";
          root.appendChild(st);
        }
        st.textContent = `
          @keyframes rBoxOpen {
            0% { opacity: .65; transform: scale(.94) translateY(8px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          @keyframes rSlideIn {
            0% { opacity: 0; transform: translateX(-34px); filter: blur(2px); }
            100% { opacity: 1; transform: translateX(0); filter: blur(0); }
          }
          @keyframes rNeonIn {
            0% { opacity: 0; transform: translateX(-18px); box-shadow: 0 0 0 transparent; }
            50% { opacity: 1; transform: translateX(0); box-shadow: 0 0 24px var(--accent, #22d3ee), inset 0 0 12px var(--accent, #22d3ee); }
            100% { opacity: 1; transform: translateX(0); box-shadow: 0 0 0 transparent; }
          }
          @keyframes rZoomIn {
            0% { opacity: 0; transform: scale(.78); }
            70% { opacity: 1; transform: scale(1.03); }
            100% { opacity: 1; transform: scale(1); }
          }
          @keyframes rBounceIn {
            0% { opacity: 0; transform: translateX(-24px) scale(.9); }
            65% { opacity: 1; transform: translateX(6px) scale(1.03); }
            100% { opacity: 1; transform: translateX(0) scale(1); }
          }
          @keyframes rGlowSweep {
            0% { opacity: 0; transform: translateX(-26px); border-left: 3px solid var(--accent, #22d3ee); }
            60% { opacity: 1; transform: translateX(2px); border-left: 3px solid var(--accent, #22d3ee); }
            100% { opacity: 1; transform: translateX(0); border-left: 0 solid transparent; }
          }
          @keyframes rGlitchIn {
            0% { opacity: 0; transform: translateX(-16px) skewX(-8deg); }
            35% { opacity: 1; transform: translateX(6px) skewX(5deg); }
            70% { transform: translateX(-3px) skewX(-2deg); }
            100% { opacity: 1; transform: translateX(0) skewX(0); }
          }
          .box.open[class*="anim-"] { animation: rBoxOpen .28s cubic-bezier(.22,1,.36,1) both; }
          .box.open.anim-slide .content .item, .box.open.anim-slide .content .back, .box.open.anim-slide .content .title {
            animation: rSlideIn .36s cubic-bezier(.22,1,.36,1) both;
          }
          .box.open.anim-neon .content .item, .box.open.anim-neon .content .back, .box.open.anim-neon .content .title {
            animation: rNeonIn .56s ease both;
          }
          .box.open.anim-zoom .content .item, .box.open.anim-zoom .content .back, .box.open.anim-zoom .content .title {
            animation: rZoomIn .34s cubic-bezier(.22,1,.36,1) both;
          }
          .box.open.anim-bounce .content .item, .box.open.anim-bounce .content .back, .box.open.anim-bounce .content .title {
            animation: rBounceIn .46s cubic-bezier(.22,1,.36,1) both;
          }
          .box.open.anim-glow .content .item, .box.open.anim-glow .content .back, .box.open.anim-glow .content .title {
            animation: rGlowSweep .42s ease both;
          }
          .box.open.anim-glitch .content .item, .box.open.anim-glitch .content .back, .box.open.anim-glitch .content .title {
            animation: rGlitchIn .38s steps(5, end) both;
          }
          .box.open .content > *:nth-child(1) { animation-delay: .02s; }
          .box.open .content > *:nth-child(2) { animation-delay: .055s; }
          .box.open .content > *:nth-child(3) { animation-delay: .09s; }
          .box.open .content > *:nth-child(4) { animation-delay: .125s; }
          .box.open .content > *:nth-child(5) { animation-delay: .16s; }
          .box.open .content > *:nth-child(6) { animation-delay: .195s; }
          .box.open .content > *:nth-child(7) { animation-delay: .23s; }
          .box.open .content > *:nth-child(8) { animation-delay: .265s; }
          .box.open .content > *:nth-child(9) { animation-delay: .30s; }
          .box.open .content > *:nth-child(10) { animation-delay: .335s; }
        `;
        const boxEl = root.querySelector("#box, .box");
        if (!boxEl) return;
        ["anim-slide", "anim-neon", "anim-zoom", "anim-bounce", "anim-glow", "anim-glitch"].forEach(c => boxEl.classList.remove(c));
        const mode = (typeof state !== "undefined" && state.menuAnim) ? state.menuAnim : "slide";
        if (typeof state !== "undefined" && state.open && mode && mode !== "none") {
          void boxEl.offsetWidth;
          boxEl.classList.add("anim-" + mode);
        }
      } catch (e) {}
    };
  }
  if (typeof window.renkoraKeepFabAlive !== "function") {
    window.renkoraKeepFabAlive = function() {
      try {
        const root = (typeof host !== "undefined" && host && host.shadowRoot) ? host.shadowRoot : null;
        if (!root) return;
        const dup = root.querySelector("button.renkora-fab-btn");
        if (dup) dup.remove();
        const boxEl = root.querySelector("#box, .box");
        if (!boxEl) return;
        const pos = (typeof state !== "undefined" && state.btnPos) ? state.btnPos : "bottom-left";
        const isBottomBar = (typeof state !== "undefined" && state.header === "bottom");
        boxEl.style.top = "auto";
        boxEl.style.bottom = "auto";
        boxEl.style.left = "auto";
        boxEl.style.right = "auto";
        boxEl.style.transform = "";
        if (pos === "top-right") { boxEl.style.top = "68px"; boxEl.style.right = "20px"; }
        else if (pos === "top-left") { boxEl.style.top = "68px"; boxEl.style.left = "20px"; }
        else if (pos === "bottom-right") { boxEl.style.bottom = isBottomBar ? "76px" : "20px"; boxEl.style.right = "20px"; }
        else if (pos === "mid-right") { boxEl.style.top = "50%"; boxEl.style.right = "20px"; boxEl.style.transform = "translateY(-50%)"; }
        else if (pos === "mid-left") { boxEl.style.top = "50%"; boxEl.style.left = "20px"; boxEl.style.transform = "translateY(-50%)"; }
        else { boxEl.style.bottom = isBottomBar ? "76px" : "20px"; boxEl.style.left = "20px"; }
      } catch (e) {}
    };
  }
  
  

  try { APP_VERSION = chrome.runtime.getManifest().version; } catch (e) {}

  const BUILTIN = [
    { id: "b0", name: "Gece Mavisi", bg: "#0f172a", raised: "#1e293b", fg: "#e2e8f0", fg2: "#94a3b8", accent: "#38bdf8" },
    { id: "b1", name: "Gün Batımı", bg: "#2b1620", raised: "#3b1f2b", fg: "#ffe8d6", fg2: "#d9a98f", accent: "#ff7b54" },
    { id: "b2", name: "Orman", bg: "#0b1f14", raised: "#10261a", fg: "#e6f4ea", fg2: "#8fb59c", accent: "#4ade80" },
    { id: "b3", name: "Mor Rüya", bg: "#1a0f2a", raised: "#241437", fg: "#f3e8ff", fg2: "#b79bd6", accent: "#c084fc" },
    { id: "b4", name: "Okyanus", bg: "#042530", raised: "#06303a", fg: "#dff7fb", fg2: "#7fc3cf", accent: "#22d3ee" },
    { id: "b5", name: "Kömür", bg: "#0c0c0e", raised: "#18181b", fg: "#fafafa", fg2: "#a1a1aa", accent: "#facc15" },
    { id: "b6", name: "Gül", bg: "#2a0d17", raised: "#3a1220", fg: "#ffe4ec", fg2: "#d99aae", accent: "#fb7185" },
    { id: "b7", name: "Açık Gün", bg: "#f8fafc", raised: "#e2e8f0", fg: "#0f172a", fg2: "#475569", accent: "#2563eb" }
  ];

  // Eklenti arayüz dili (yurt dışı için çoklu dil)
  const UI_I18N = {
    tr: {
      themes: "Temalar", shorts: "Shorts'lar", quality: "Video kalitesi",
      extras: "Yorumlar ve öneriler", layout: "Yerleşim", subtitles: "Alt yazı", settings: "Ayarlar", reloadPage: "Sayfayı yenile", customizeMenu: "Menüyü özelleştir", menuHidden: "Gizli", menuMoveUp: "Yukarı", menuMoveDown: "Aşağı", menuReset: "Sıfırla", themeExport: "Tema JSON dışa aktar", themeImport: "Tema JSON içe aktar", speedLabel: "Oynatma hızı", abLoop: "A-B Tekrar (Döngü)", sfxEnabled: "Tıklama ve kapanma sesleri", btnPosLabel: "Buton konumu", posTopRight: "Sağ üst (hesap altı)", posTopLeft: "Sol üst", posBottomRight: "Sağ alt", posBottomLeft: "Sol alt", posMidRight: "Sağ orta", posMidLeft: "Sol orta", menuAnimLabel: "Menü açılış animasyonu", animSlide: "Soldan sağa kayma", animNeon: "Neon yanıp sönme", animZoom: "Yumuşak büyüme", animBounce: "Zıplayarak gelme", animGlow: "Neon tarama", animGlitch: "Hafif sarsıntı", animNone: "Kapalı", cardAnimLabel: "Video kartı tıklama/üzerine gelme animasyonu", cardAnimOn: "Açık (5 animasyon stili)", cardAnimStyle: "Video animasyon stili", cAnimZoom: "Büyüme + parlama", cAnimNeon: "Neon çerçeve", cAnimLift: "Yukarı kalkma", cAnimPulse: "Nabız darbesi", cAnimTilt: "Hafif eğilme", cAnimTilt3d: "3D eğilme (imleci takip eder)", cAnimDepth: "Derinlik (diğerleri geriye gider)", cAnimSpotlight: "Spot ışığı (imleci takip eder)", cAnimParallax: "Parallax (resim kayar)", cAnimMagnet: "Mıknatıs (imlece çekilir)", cAnimRainbow: "Gökkuşağı çerçeve", cAnimFlip: "Yan dönme", cAnimSwing: "Sallanma", cAnimJelly: "Jöle", cAnimFloat: "Havada süzülme", cardIntensity: "Şiddet", cardSpeed: "Hız", cardColor: "Animasyon rengi", cardColorReset: "Tema rengi", cardPreviewHint: "Önizleme (aynı animasyon)", menuAuto: "Otomatik tema", menuTools: "Araçlar", autoTitle: "Otomatik gündüz / gece teması", autoOn: "Saate göre temayı otomatik değiştir", autoDay: "Gündüz teması", autoNight: "Gece teması", autoDayStart: "Gündüz başlangıcı", autoNightStart: "Gece başlangıcı", autoHint: "Saat sınırına gelince tema kendiliğinden değişir. Arada elle seçtiğin tema bir sonraki sınıra kadar kalır.", autoDefault: "YouTube Varsayılan", toolsPlayer: "Oynatıcı araçları (izleme sayfasında sağ altta görünür)", tbSpeed: "Hız düğmeleri", tbLoop: "A-B döngü", tbShot: "Ekran görüntüsü", tbBoost: "Ses yükseltme", tbPip: "Küçük pencere (PiP)", toolsHome: "Ana sayfa", focusMode: "Odak modu (ana sayfa önerilerini gizle)", toolsLook: "Görünüm", scrollTheme: "Kaydırma ve yükleme çubuğunu tema rengine boya", toolsBreak: "Mola", breakRemind: "Mola hatırlatıcısı", breakEvery: "Kaç dakikada bir hatırlatsın", watchToday: "Bugün izlenen", colsTitle: "Ana sayfa sütun sayısı", colsAuto: "Oto", fontTitle: "Yazı tipi", fontDefault: "Varsayılan", fontSerif: "Klasik", fontMono: "Daktilo", fontRound: "Yuvarlak", breakMsg: "dakikadır izliyorsun, biraz mola ver", okBtn: "Tamam", toolFail: "Bu video için kullanılamadı", hrShort: "sa", minShort: "dk",
      back: "← Geri", close: "Kapat", searchPlaceholder: "Ara...",
      subEnable: "Otomatik alt yazı çevirisi", subAutoCc: "Videoda alt yazıyı otomatik aç",
      subTarget: "Çeviri dili", subHint: "YouTube'un kendi alt yazı sistemini kullanır; seçtiğin dile çevirmeyi dener.",
      ytLang: "YouTube dili", ytRegion: "YouTube konumu (ülke)", appLang: "Eklenti dili",
      resetConfirm: "Tüm ayarlar varsayılana dönecek. Özel temaların silinmez. Emin misin?",
      resetYes: "Evet, sıfırla", resetNo: "Vazgeç", restart: "Yeniden başlat",
      topBar: "Üst çubuk", top: "Üstte", bottom: "Altta", sidebar: "Kenar çubuğu", left: "Solda", right: "Sağda",
      livePreview: "Canlı Önizleme", bgPauseOnPlay: "Video oynarken arka planı duraklat", saveApply: "Kaydet ve uygula", cancel: "İptal", delete: "Sil",
      customThemes: "Benim temalarım", newTheme: "Yeni tema", editTheme: "Temayı düzenle",
      noResults: "Sonuç yok", defaultName: "Varsayılan", autoQuality: "Otomatik",
      comments: "Yorumları göster", related: "Yandaki videoları göster",
      extrasHint: "Açık = gösterilir, kapalı = gizlenir. Video izleme sayfasında geçerli.",
      shortsHome: "Ana sayfada Shorts", shortsWatch: "Video izlerken yanda Shorts",
      shortsHint: "Açık = gösterilir, kapalı = gizlenir.",
      qualityHint: "Seçtiğin kalite her videoda korunur. Video o kalitede yoksa en yakın düşük kalite seçilir.",
      lblName: "Tema adı", lblColors: "Renkler", lblBg: "Arka plan", lblBox: "Kutular", lblText: "Yazı", lblAccent: "Vurgu",
      lblMedia: "Arka plan türü", mediaNone: "Sadece renk", mediaImage: "Fotoğraf", mediaVideo: "Video",
      lblFile: "Dosya seç", lblUrl: "Bağlantı (URL)", lblDim: "Karartma", lblBlur: "Bulanıklık",
      lblMediaOp: "Medya görünürlüğü", lblSurfaceOp: "Kutu opaklığı", lblBarOp: "Üst çubuk opaklığı"
    },
    en: {
      themes: "Themes", shorts: "Shorts", quality: "Video quality",
      extras: "Comments & suggestions", layout: "Layout", subtitles: "Subtitles", settings: "Settings", reloadPage: "Reload page", customizeMenu: "Customize menu", menuHidden: "Hidden", menuMoveUp: "Up", menuMoveDown: "Down", menuReset: "Reset", themeExport: "Export theme JSON", themeImport: "Import theme JSON", speedLabel: "Playback speed", abLoop: "A-B Loop", sfxEnabled: "Click & close sounds", btnPosLabel: "Button position", posTopRight: "Top right (below account)", posTopLeft: "Top left", posBottomRight: "Bottom right", posBottomLeft: "Bottom left", posMidRight: "Middle right", posMidLeft: "Middle left", menuAnimLabel: "Menu open animation", animSlide: "Slide left to right", animNeon: "Neon pulse", animZoom: "Smooth zoom", animBounce: "Bounce in", animNone: "Off", cardAnimLabel: "Video card click/hover animation", cardAnimOn: "On (5 animation styles)", cardAnimStyle: "Video animation style", cAnimZoom: "Zoom + glow", cAnimNeon: "Neon border", cAnimLift: "Lift up", cAnimPulse: "Pulse", cAnimTilt: "Subtle tilt", cAnimTilt3d: "3D tilt (follows cursor)", cAnimDepth: "Depth (others recede)", cAnimSpotlight: "Spotlight (follows cursor)", cAnimParallax: "Parallax (image shifts)", cAnimMagnet: "Magnet (pulls to cursor)", cAnimRainbow: "Rainbow border", cAnimFlip: "Side flip", cAnimSwing: "Swing", cAnimJelly: "Jelly", cAnimFloat: "Floating", cardIntensity: "Intensity", cardSpeed: "Speed", cardColor: "Animation color", cardColorReset: "Theme color", cardPreviewHint: "Preview (same animation)", menuAuto: "Auto theme", menuTools: "Tools", autoTitle: "Automatic day / night theme", autoOn: "Switch theme automatically by time", autoDay: "Day theme", autoNight: "Night theme", autoDayStart: "Day starts at", autoNightStart: "Night starts at", autoHint: "The theme changes by itself at the time limits. A theme you pick by hand stays until the next limit.", autoDefault: "YouTube Default", toolsPlayer: "Player tools (shown bottom right on watch pages)", tbSpeed: "Speed buttons", tbLoop: "A-B loop", tbShot: "Screenshot", tbBoost: "Volume boost", tbPip: "Picture-in-picture", toolsHome: "Home page", focusMode: "Focus mode (hide home recommendations)", toolsLook: "Look", scrollTheme: "Color scrollbar and loading bar with theme", toolsBreak: "Break", breakRemind: "Break reminder", breakEvery: "Remind every (minutes)", watchToday: "Watched today", colsTitle: "Home page columns", colsAuto: "Auto", fontTitle: "Font", fontDefault: "Default", fontSerif: "Serif", fontMono: "Mono", fontRound: "Rounded", breakMsg: "minutes of watching, take a short break", okBtn: "OK", toolFail: "Not available for this video", hrShort: "h", minShort: "m",
      back: "← Back", close: "Close", searchPlaceholder: "Search...",
      subEnable: "Auto-translate subtitles", subAutoCc: "Auto-enable captions on videos",
      subTarget: "Translation language", subHint: "Uses YouTube's built-in captions system and switches to your selected language.",
      ytLang: "YouTube language", ytRegion: "YouTube location (country)", appLang: "Extension language",
      resetConfirm: "All settings will reset to default. Custom themes are kept. Are you sure?",
      resetYes: "Yes, reset", resetNo: "Cancel", restart: "Restart",
      topBar: "Top bar", top: "Top", bottom: "Bottom", sidebar: "Sidebar", left: "Left", right: "Right",
      livePreview: "Live Preview", bgPauseOnPlay: "Pause background while playing", saveApply: "Save & apply", cancel: "Cancel", delete: "Delete",
      customThemes: "My themes", newTheme: "New theme", editTheme: "Edit theme",
      noResults: "No results", defaultName: "Default", autoQuality: "Auto",
      comments: "Show comments", related: "Show related videos",
      extrasHint: "On = shown, off = hidden on watch pages.",
      shortsHome: "Shorts on home", shortsWatch: "Shorts on watch",
      shortsHint: "On = shown, off = hidden.",
      qualityHint: "Keeps your chosen quality across videos when available.",
      lblName: "Theme name", lblColors: "Colors", lblBg: "BG", lblBox: "Box", lblText: "Text", lblAccent: "Accent",
      lblMedia: "Media", mediaNone: "None", mediaImage: "Image", mediaVideo: "Video",
      lblFile: "File", lblUrl: "URL", lblDim: "Dim", lblBlur: "Blur",
      lblMediaOp: "Media opacity", lblSurfaceOp: "Surface opacity", lblBarOp: "Top bar opacity"
    }
  };

  // YouTube'un desteklediği geniş dil / altyazı çeviri listesi
  const SUB_LANGS = [
    ["tr", "Türkçe (Turkish)"], ["en", "English (İngilizce)"], ["de", "Deutsch (Almanca)"],
    ["ru", "Русский (Rusça)"], ["es", "Español (İspanyolca)"], ["fr", "Français (Fransızca)"],
    ["it", "Italiano (İtalyanca)"], ["pt", "Português (Portekizce)"], ["pt-BR", "Português - Brasil"],
    ["nl", "Nederlands (Hollandaca)"], ["pl", "Polski (Lehçe)"], ["uk", "Українська (Ukraynaca)"],
    ["ar", "العربية (Arapça)"], ["fa", "فارسی (Farsça)"], ["az", "Azərbaycanca (Azerbaycan)"],
    ["ja", "日本語 (Japonca)"], ["ko", "한국어 (Korece)"], ["zh-Hans", "简体中文 (Çince Basit)"],
    ["zh-Hant", "繁體中文 (Çince Geleneksel)"], ["hi", "हिन्दी (Hintçe)"], ["id", "Bahasa Indonesia"],
    ["ms", "Bahasa Melayu"], ["vi", "Tiếng Việt"], ["th", "ไทย (Tayca)"], ["sv", "Svenska (İsveççe)"],
    ["no", "Norsk (Norveççe)"], ["da", "Dansk (Danca)"], ["fi", "Suomi (Fince)"], ["cs", "Čeština (Çekçe)"],
    ["el", "Ελληνικά (Yunanca)"], ["he", "עברית (İbranice)"], ["ro", "Română (Rumence)"],
    ["hu", "Magyar (Macarca)"], ["bg", "Български (Bulgarca)"], ["sr", "Српски (Sırpça)"],
    ["hr", "Hrvatski (Hırvatça)"], ["sk", "Slovenčina (Slovakça)"], ["fil", "Filipino"], ["bn", "বাংলা (Bengalce)"]
  ];

  // YouTube konum / ülke listesi (geniş kapsamlı)
  const REGIONS = [
    ["", "Varsayılan / Default"], ["TR", "Türkiye"], ["US", "Amerika Birleşik Devletleri (ABD)"],
    ["DE", "Almanya"], ["GB", "Birleşik Krallık (İngiltere)"], ["FR", "Fransa"], ["ES", "İspanya"],
    ["IT", "İtalya"], ["NL", "Hollanda"], ["BE", "Belçika"], ["CH", "İsviçre"], ["AT", "Avusturya"],
    ["SE", "İsveç"], ["NO", "Norveç"], ["DK", "Danimarka"], ["FI", "Finlandiya"], ["PL", "Polonya"],
    ["UA", "Ukrayna"], ["RU", "Rusya"], ["AZ", "Azerbaycan"], ["GE", "Gürcistan"], ["GR", "Yunanistan"],
    ["BG", "Bulgaristan"], ["RO", "Romanya"], ["HU", "Macaristan"], ["CZ", "Çekya"], ["SK", "Slovakya"],
    ["PT", "Portekiz"], ["IE", "İrlanda"], ["CA", "Kanada"], ["MX", "Meksika"], ["BR", "Brezilya"],
    ["AR", "Arjantin"], ["CL", "Şili"], ["CO", "Kolombiya"], ["PE", "Peru"], ["AU", "Avustralya"],
    ["NZ", "Yeni Zelanda"], ["JP", "Japonya"], ["KR", "Güney Kore"], ["TW", "Tayvan"], ["HK", "Hong Kong"],
    ["SG", "Singapur"], ["MY", "Malezya"], ["ID", "Endonezya"], ["TH", "Tayland"], ["VN", "Vietnam"],
    ["PH", "Filipinler"], ["IN", "Hindistan"], ["PK", "Pakistan"], ["BD", "Bangladeş"], ["SA", "Suudi Arabistan"],
    ["AE", "Birleşik Arap Emirlikleri"], ["QA", "Katar"], ["KW", "Kuveyt"], ["EG", "Mısır"], ["MA", "Fas"],
    ["DZ", "Cezayir"], ["TN", "Tunus"], ["JO", "Ürdün"], ["LB", "Lübnan"], ["IQ", "Irak"], ["IL", "İsrail"],
    ["ZA", "Güney Afrika"], ["NG", "Nijerya"], ["KE", "Kenya"]
  ];

  const LANGS = [["", "Varsayılan / Default"]].concat(SUB_LANGS);
  const APP_LANGS = [
    ["tr", "Türkçe"], ["en", "English"]
  ];


  const DEFAULT_MENU_ORDER = [
    "themes", "reload", "shorts", "quality", "extras", "layout", "subtitles", "auto", "tools", "settings"
  ];
  const MENU_META = {
    themes:    { icon: "🎨", open: "themes",   labelKey: "themes",    isThemes: true },
    reload:    { icon: "🔄", act: "reload", labelKey: "reloadPage" },
    shorts:    { icon: "🎞️", go: "shorts",     labelKey: "shorts" },
    quality:   { icon: "🎚️", go: "quality",    labelKey: "quality" },
    extras:    { icon: "💬", go: "extras",     labelKey: "extras" },
    layout:    { icon: "🧩", go: "layout",     labelKey: "layout" },
    subtitles: { icon: "💬", go: "subtitles",  labelKey: "subtitles" },
    auto:      { icon: "🌓", go: "auto",      labelKey: "menuAuto" },
    tools:     { icon: "🧰", go: "tools",     labelKey: "menuTools" },
    settings:  { icon: "⚙️", open: "settings", labelKey: "settings" }
  };

  const state = {
    open: false, view: "menu", modal: null, pickerMode: null, pickerQuery: "",
    filter: "", draft: null, prevTheme: null,
    livePreview: true, bgPauseOnPlay: true, sfxEnabled: true, btnPos: "bottom-left", menuAnim: "slide", cardAnimEnabled: true, cardAnimStyle: "neon", sfxEnabled: true, btnPos: "bottom-left", menuAnim: "slide", cardAnimEnabled: true, cardAnimStyle: "neon", menuOrder: DEFAULT_MENU_ORDER.slice(), hiddenMenu: [],
    appLang: "tr",
    subEnabled: false, subAutoCc: true, subLang: "tr",
    theme: "default", custom: [],
    shortsHome: true, shortsWatch: true,
    quality: "auto",
    sfxEnabled: true, btnPos: "bottom-left", menuAnim: "slide", cardAnimEnabled: true, cardAnimStyle: "neon", cardAnimIntensity: 100, cardAnimSpeed: 100, cardAnimColor: "",
    comments: true, related: true,
    lang: "", region: "", confirmReset: false,
    header: "top", guide: "left",
    autoTheme: false, autoDayTheme: "default", autoNightTheme: "b0", autoDayStart: 7, autoNightStart: 19, tbSpeed: false, tbLoop: false, tbShot: false, tbBoost: false, tbPip: false, gridCols: 0, focusMode: false, fontStyle: "default", scrollTheme: false, breakRemind: false, breakMin: 45, autoLast: "", watchToday: { d: "", s: 0 }
  };

  const PERSIST = ["theme", "custom", "shortsHome", "shortsWatch", "quality",
    "comments", "related", "lang", "region", "header", "guide", "livePreview", "bgPauseOnPlay", "sfxEnabled", "btnPos", "menuAnim", "cardAnimEnabled", "cardAnimStyle", "cardAnimIntensity", "cardAnimSpeed", "cardAnimColor", "autoTheme", "autoDayTheme", "autoNightTheme", "autoDayStart", "autoNightStart", "autoLast", "tbSpeed", "tbLoop", "tbShot", "tbBoost", "tbPip", "gridCols", "focusMode", "fontStyle", "scrollTheme", "breakRemind", "breakMin", "watchToday", "appLang", "subEnabled", "subAutoCc", "subLang", "menuOrder", "hiddenMenu"];
  const DEFAULTS = { theme: "default", shortsHome: true, shortsWatch: true, quality: "auto",
    comments: true, related: true, lang: "", region: "", header: "top", guide: "left",
    livePreview: true, bgPauseOnPlay: true, cardAnimIntensity: 100, cardAnimSpeed: 100, cardAnimColor: "", autoTheme: false, autoDayTheme: "default", autoNightTheme: "b0", autoDayStart: 7, autoNightStart: 19, tbSpeed: false, tbLoop: false, tbShot: false, tbBoost: false, tbPip: false, gridCols: 0, focusMode: false, fontStyle: "default", scrollTheme: false, breakRemind: false, breakMin: 45, appLang: "tr", subEnabled: false, subAutoCc: true, subLang: "tr", menuOrder: DEFAULT_MENU_ORDER.slice(), hiddenMenu: [] };

  const tUi = (k) => (UI_I18N[state.appLang] || UI_I18N.tr)[k] || UI_I18N.tr[k] || k;
  const hexA = (h, a) => { const n = parseInt(String(h || "#000000").slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const allThemes = () => BUILTIN.concat(state.custom);
  const MEDIA_DEFAULTS = { dim: 0.3, blur: 0, mediaOpacity: 1, surface: 0.7 };

  function labelForCode(list, code) {
    const hit = list.find(([v]) => v === code);
    return hit ? hit[1] : (code || tUi("defaultName"));
  }

  function getTheme(id) {
    let t = allThemes().find(x => x.id === id);
    if (!t) return null;
    t = { ...MEDIA_DEFAULTS, ...t };
    if (t.bar === undefined) t.bar = t.media ? t.surface : 1;
    const d = state.draft;
    if (d && d.id === id && state.livePreview) {
      t = { ...t, bg: d.bg, raised: d.raised, fg: d.fg, accent: d.accent,
        dim: d.dim / 100, blur: d.blur, mediaOpacity: d.opacity / 100, surface: d.surface / 100, bar: d.bar / 100 };
    }
    return { ...t, fg2: t.fg2 || hexA(t.fg, 0.65) };
  }

  /* ---------- IndexedDB (fotoğraf / video dosyaları) ---------- */
  let idbConn = null;
  const idb = () => {
    if (idbConn) return idbConn;
    idbConn = new Promise((res, rej) => {
      const r = indexedDB.open("ozgunYT-media", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("m");
      r.onsuccess = () => {
        const db = r.result;
        db.onclose = () => { idbConn = null; };
        db.onversionchange = () => { try { db.close(); } catch (e) {} idbConn = null; };
        res(db);
      };
      r.onerror = () => { idbConn = null; rej(r.error); };
      r.onblocked = () => { idbConn = null; };
    });
    return idbConn;
  };
  async function idbRetry(fn) {
    let last;
    for (let i = 0; i < 3; i++) {
      try { return await fn(await idb()); }
      catch (e) { last = e; idbConn = null; await new Promise(r => setTimeout(r, 150 * (i + 1))); }
    }
    throw last;
  }
  async function idbPut(k, b) { return idbRetry((d) => new Promise((res, rej) => { const tx = d.transaction("m", "readwrite"); tx.objectStore("m").put(b, k); tx.oncomplete = res; tx.onerror = () => rej(tx.error); })); }
  async function idbGet(k) { return idbRetry((d) => new Promise((res, rej) => { const q = d.transaction("m").objectStore("m").get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); })); }
  async function idbDel(k) { return idbRetry((d) => new Promise((res) => { const tx = d.transaction("m", "readwrite"); tx.objectStore("m").delete(k); tx.oncomplete = res; tx.onerror = res; })); }

  /* ---------- Sayfaya uygulanan CSS ---------- */
  const pageStyle = document.createElement("style");
  pageStyle.id = "ozgun-yt-style";
  document.documentElement.appendChild(pageStyle);

  const CARD_SEL = ["ytd-rich-item-renderer", "ytd-video-renderer", "ytd-compact-video-renderer", "ytd-grid-video-renderer", "ytm-rich-item-renderer", "ytm-video-with-context-renderer"].join(", ");
  const CARD_CONT = "ytd-rich-grid-renderer, ytd-item-section-renderer, ytd-watch-next-secondary-results-renderer, ytd-grid-renderer, ytd-section-list-renderer";
  const TRACK_STYLES = ["tilt3d", "spotlight", "parallax", "magnet"];
  const NEW_ANIMS = ["tilt3d", "depth", "spotlight", "parallax", "magnet", "rainbow", "flip", "swing", "jelly", "float"];
  function animAcc() { const th = getTheme(state.theme); return state.cardAnimColor || (th && th.accent) || "#22d3ee"; }

  function cardStyleCSS(st, sel, acc, ctx) {
    let css = "";
    const A = `:is(${sel})`;
    const HV = `${A}:hover, ${A}:focus-within`;
      if (st === "zoom") {
        css += `
        :is(${sel}):hover, :is(${sel}):focus-within {
          transform: scale(1.045) !important;
          box-shadow: 0 14px 32px rgba(0,0,0,.62), 0 0 18px ${acc}66 !important;
          z-index: 20 !important;
          position: relative !important;
        }
        :is(${sel}):active { transform: scale(.96) !important; }`;
      } else if (st === "neon") {
        css += `
        :is(${sel}):hover, :is(${sel}):focus-within {
          transform: translateY(-3px) !important;
          animation: rNeonBorderSweep 1.1s ease-in-out infinite alternate !important;
          z-index: 20 !important;
          position: relative !important;
        }
        :is(${sel}):active { transform: scale(.97) !important; }`;
      } else if (st === "lift") {
        css += `
        :is(${sel}):hover, :is(${sel}):focus-within {
          transform: translateY(-10px) !important;
          box-shadow: 0 20px 38px rgba(0,0,0,.72), 0 0 14px ${acc}33 !important;
          z-index: 20 !important;
          position: relative !important;
        }
        :is(${sel}):active { transform: translateY(-2px) scale(.97) !important; }`;
      } else if (st === "pulse") {
        css += `
        :is(${sel}):hover, :is(${sel}):focus-within {
          animation: rCardPulse .65s ease !important;
          box-shadow: 0 0 0 2px ${acc}aa, 0 0 18px ${acc}55 !important;
          z-index: 20 !important;
          position: relative !important;
        }
        :is(${sel}):active { transform: scale(.95) !important; }`;
      } else if (st === "tilt") {
        css += `
        :is(${sel}):hover, :is(${sel}):focus-within {
          transform: perspective(750px) rotateX(5deg) rotateY(-6deg) scale(1.025) !important;
          box-shadow: 0 16px 32px rgba(0,0,0,.62), 0 0 16px ${acc}44 !important;
          z-index: 20 !important;
          position: relative !important;
        }
        :is(${sel}):active { transform: scale(.96) !important; }`;
      }
      else if (st === "tilt3d") {
        css += `
        ${HV} {
          transform: perspective(800px) rotateX(calc(var(--ny, 0) * -10deg * var(--ai, 1))) rotateY(calc(var(--nx, 0) * 12deg * var(--ai, 1))) scale(calc(1 + .03 * var(--ai, 1))) !important;
          box-shadow: 0 18px 36px rgba(0,0,0,.6), 0 0 16px ${acc}44 !important;
          transition: transform .09s linear, box-shadow .2s ease !important;
          z-index: 20 !important; position: relative !important;
        }
        ${A}:active { transform: scale(.96) !important; }`;
      } else if (st === "depth") {
        css += `
        ${HV} {
          transform: scale(calc(1 + .07 * var(--ai, 1))) !important;
          box-shadow: 0 24px 48px rgba(0,0,0,.7), 0 0 18px ${acc}44 !important;
          z-index: 20 !important; position: relative !important;
        }
        ${ctx.others} {
          transform: scale(calc(1 - .04 * var(--ai, 1))) !important;
          filter: blur(calc(.8px * var(--ai, 1))) brightness(calc(1 - .3 * var(--ai, 1))) saturate(.8) !important;
        }`;
      } else if (st === "spotlight") {
        css += `
        ${HV} {
          background-image: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), ${acc}66, transparent calc(45% + 20% * var(--ai, 1))) !important;
          transform: translateY(-4px) !important;
          box-shadow: 0 14px 30px rgba(0,0,0,.55), 0 0 14px ${acc}44 !important;
          z-index: 20 !important; position: relative !important;
        }`;
      } else if (st === "parallax") {
        css += `
        ${HV} {
          transform: perspective(900px) translateY(-4px) rotateY(calc(var(--nx, 0) * 4deg * var(--ai, 1))) !important;
          box-shadow: 0 16px 34px rgba(0,0,0,.6) !important;
          z-index: 20 !important; position: relative !important;
        }
        ${A}:hover ${ctx.thumb} {
          transform: translate(calc(var(--nx, 0) * -9px * var(--ai, 1)), calc(var(--ny, 0) * -6px * var(--ai, 1))) scale(1.1) !important;
          transition: transform .1s linear !important;
        }`;
      } else if (st === "magnet") {
        css += `
        ${HV} {
          transform: translate(calc(var(--nx, 0) * 12px * var(--ai, 1)), calc(var(--ny, 0) * 9px * var(--ai, 1) - 3px)) scale(1.03) !important;
          transition: transform .12s ease-out, box-shadow .2s ease !important;
          box-shadow: 0 16px 32px rgba(0,0,0,.55), 0 0 16px ${acc}44 !important;
          z-index: 20 !important; position: relative !important;
        }`;
      } else if (st === "rainbow") {
        css += `
        @keyframes rRainbow {
          0% { box-shadow: 0 0 0 2px #ff3b3b, 0 0 20px #ff3b3b; }
          17% { box-shadow: 0 0 0 2px #ffd23b, 0 0 20px #ffd23b; }
          33% { box-shadow: 0 0 0 2px #3bff6a, 0 0 20px #3bff6a; }
          50% { box-shadow: 0 0 0 2px #3be8ff, 0 0 20px #3be8ff; }
          67% { box-shadow: 0 0 0 2px #3b5bff, 0 0 20px #3b5bff; }
          83% { box-shadow: 0 0 0 2px #d13bff, 0 0 20px #d13bff; }
          100% { box-shadow: 0 0 0 2px #ff3b3b, 0 0 20px #ff3b3b; }
        }
        ${HV} {
          transform: translateY(-3px) !important;
          animation: rRainbow calc(3s / var(--as, 1)) linear infinite !important;
          z-index: 20 !important; position: relative !important;
        }`;
      } else if (st === "flip") {
        css += `
        @keyframes rFlip {
          0% { transform: perspective(800px) rotateY(0deg); }
          25% { transform: perspective(800px) rotateY(calc(-14deg * var(--ai, 1))); }
          75% { transform: perspective(800px) rotateY(calc(14deg * var(--ai, 1))); }
          100% { transform: perspective(800px) rotateY(0deg); }
        }
        ${HV} {
          animation: rFlip calc(1.6s / var(--as, 1)) ease-in-out infinite !important;
          box-shadow: 0 16px 32px rgba(0,0,0,.55), 0 0 14px ${acc}44 !important;
          z-index: 20 !important; position: relative !important;
        }`;
      } else if (st === "swing") {
        css += `
        @keyframes rSwing {
          0% { transform: rotate(0deg); }
          25% { transform: rotate(calc(2.5deg * var(--ai, 1))); }
          75% { transform: rotate(calc(-2.5deg * var(--ai, 1))); }
          100% { transform: rotate(0deg); }
        }
        ${HV} {
          transform-origin: 50% 0 !important;
          animation: rSwing calc(1.3s / var(--as, 1)) ease-in-out infinite !important;
          box-shadow: 0 14px 28px rgba(0,0,0,.5) !important;
          z-index: 20 !important; position: relative !important;
        }`;
      } else if (st === "jelly") {
        css += `
        @keyframes rJelly {
          0% { transform: scale(1, 1); }
          30% { transform: scale(calc(1 + .09 * var(--ai, 1)), calc(1 - .09 * var(--ai, 1))); }
          50% { transform: scale(calc(1 - .05 * var(--ai, 1)), calc(1 + .06 * var(--ai, 1))); }
          70% { transform: scale(calc(1 + .03 * var(--ai, 1)), calc(1 - .03 * var(--ai, 1))); }
          100% { transform: scale(1.03, 1.03); }
        }
        ${HV} {
          animation: rJelly calc(.75s / var(--as, 1)) ease both !important;
          box-shadow: 0 14px 30px rgba(0,0,0,.55), 0 0 14px ${acc}44 !important;
          z-index: 20 !important; position: relative !important;
        }`;
      } else if (st === "float") {
        css += `
        @keyframes rFloat {
          0%, 100% { transform: translateY(calc(-4px * var(--ai, 1))); box-shadow: 0 10px 20px rgba(0,0,0,.45), 0 0 10px ${acc}33; }
          50% { transform: translateY(calc(-13px * var(--ai, 1))); box-shadow: 0 26px 36px rgba(0,0,0,.35), 0 0 18px ${acc}55; }
        }
        ${HV} {
          animation: rFloat calc(2.2s / var(--as, 1)) ease-in-out infinite !important;
          z-index: 20 !important; position: relative !important;
        }`;
      }
    return css;
  }

  /* imleci takip eden animasyonlar için */
  let trkLast = null, trkRaf = 0, trkX = 0, trkY = 0;
  function setTrack(el, nx, ny) {
    el.style.setProperty("--nx", nx.toFixed(3)); el.style.setProperty("--ny", ny.toFixed(3));
    el.style.setProperty("--mx", ((nx + 1) * 50).toFixed(1) + "%"); el.style.setProperty("--my", ((ny + 1) * 50).toFixed(1) + "%");
  }
  function clearTrack(el) { ["--nx", "--ny", "--mx", "--my"].forEach(k => el.style.removeProperty(k)); }
  document.addEventListener("pointermove", (e) => {
    if (!state.cardAnimEnabled || !TRACK_STYLES.includes(state.cardAnimStyle) || e.pointerType === "touch") return;
    const c = e.target && e.target.closest ? e.target.closest(CARD_SEL) : null;
    if (trkLast && trkLast !== c) { clearTrack(trkLast); trkLast = null; }
    if (!c) return;
    trkLast = c; trkX = e.clientX; trkY = e.clientY;
    if (trkRaf) return;
    trkRaf = requestAnimationFrame(() => {
      trkRaf = 0;
      if (!trkLast) return;
      const r = trkLast.getBoundingClientRect();
      if (!r.width || !r.height) return;
      setTrack(trkLast, Math.max(-1, Math.min(1, ((trkX - r.left) / r.width - .5) * 2)), Math.max(-1, Math.min(1, ((trkY - r.top) / r.height - .5) * 2)));
    });
  }, { passive: true });

  /* ayarlardaki canlı önizleme */
  let pvTimer = 0;
  function updatePreviewCSS() {
    const stEl = modal.querySelector("#pvcss");
    if (!stEl) return;
    const st = state.cardAnimStyle || "neon", acc = animAcc();
    const ai = (state.cardAnimIntensity || 100) / 100, as = (state.cardAnimSpeed || 100) / 100;
    let c = `.pvgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px;padding:14px 12px;border-radius:12px;background:rgba(128,128,128,.12);--ai:${ai};--as:${as};}
      .pvcard{border-radius:12px;padding:6px;transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s ease,filter .22s ease;}
      .pvth{height:46px;border-radius:10px;background:linear-gradient(135deg,${acc},#6366f1);}
      .pvl{height:7px;border-radius:4px;background:rgba(128,128,128,.45);margin-top:6px;} .pvl.s{width:60%;}`;
    if (state.cardAnimEnabled) c += cardStyleCSS(st, ".pvcard", acc, { others: ".pvgrid.act .pvcard:not(.hov)", thumb: ".pvth" }).replace(/:hover/g, ":is(:hover,.hov)");
    stEl.textContent = c;
  }
  function startPreviewLoop() {
    clearInterval(pvTimer);
    const grid = modal.querySelector("#pvgrid");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(".pvcard"));
    pvTimer = setInterval(() => {
      if (!grid.isConnected) { clearInterval(pvTimer); return; }
      if (!state.cardAnimEnabled) { grid.classList.remove("act"); cards.forEach(c => { c.classList.remove("hov"); clearTrack(c); }); return; }
      const now = Date.now(), k = Math.floor(now / 2600) % cards.length, a = now / 650;
      grid.classList.add("act");
      cards.forEach((c, i) => { c.classList.toggle("hov", i === k); if (i !== k) clearTrack(c); });
      setTrack(cards[k], Math.cos(a) * .85, Math.sin(a * 1.3) * .85);
    }, 60);
  }

  function buildPageCSS() {
    let css = "";
    const t = getTheme(state.theme);
    if (t) {
      const m = !!t.media;
      const a = m ? t.surface : 1;
      const ar = m ? Math.min(1, a + 0.1) : 1;
      css += `
      html.ozgun-theme, html.ozgun-theme[dark], html.ozgun-theme:not([dark]) {
        --yt-spec-base-background: ${hexA(t.bg, a)} !important;
        --yt-spec-raised-background: ${hexA(t.raised, ar)} !important;
        --yt-spec-menu-background: ${t.raised} !important;
        --yt-spec-general-background-a: ${hexA(t.bg, a)} !important;
        --yt-spec-general-background-b: ${hexA(t.raised, ar)} !important;
        --yt-spec-general-background-c: ${hexA(t.raised, ar)} !important;
        --yt-spec-text-primary: ${t.fg} !important;
        --yt-spec-text-secondary: ${t.fg2} !important;
        --yt-spec-call-to-action: ${(t && t.accent) || "#22d3ee"} !important;
        --yt-spec-themed-blue: ${(t && t.accent) || "#22d3ee"} !important;
        --yt-spec-static-brand-red: ${(t && t.accent) || "#22d3ee"} !important;
        --yt-spec-icon-active-other: ${t.fg} !important;
        --yt-spec-icon-inactive: ${t.fg2} !important;
        --yt-spec-text-primary-inverse: ${t.bg} !important;
        --yt-spec-inverted-background: ${t.fg} !important;
        --yt-spec-badge-chip-background: ${hexA(t.fg, 0.12)} !important;
        --yt-spec-10-percent-layer: ${hexA(t.fg, 0.12)} !important;
        --yt-spec-5-percent-layer: ${hexA(t.fg, 0.07)} !important;
      }
      html.ozgun-theme { background: ${t.bg} !important; }
      html.ozgun-theme body, html.ozgun-theme ytd-app { background: ${m ? "transparent" : t.bg} !important; color: ${t.fg} !important; }
      html.ozgun-theme ytd-masthead, html.ozgun-theme ytd-masthead #container, html.ozgun-theme ytd-masthead #background,
      html.ozgun-theme #masthead-container, html.ozgun-theme ytd-feed-filter-chip-bar-renderer,
      html.ozgun-theme ytd-feed-filter-chip-bar-renderer #chips-wrapper, html.ozgun-theme #chips-wrapper {
        background: ${hexA(t.bg, t.bar)} !important; }
      html.ozgun-theme ytd-feed-filter-chip-bar-renderer #left-arrow, html.ozgun-theme ytd-feed-filter-chip-bar-renderer #right-arrow {
        background: transparent !important; }
      html.ozgun-theme ytd-feed-filter-chip-bar-renderer #left-arrow::before, html.ozgun-theme ytd-feed-filter-chip-bar-renderer #left-arrow::after,
      html.ozgun-theme ytd-feed-filter-chip-bar-renderer #right-arrow::before, html.ozgun-theme ytd-feed-filter-chip-bar-renderer #right-arrow::after {
        display: none !important; }
      html.ozgun-theme #movie_player,
      html.ozgun-theme .html5-video-player,
      html.ozgun-theme .html5-video-container,
      html.ozgun-theme ytd-player,
      html.ozgun-theme #player-container-outer,
      html.ozgun-theme #player-container-inner,
      html.ozgun-theme #player-container,
      html.ozgun-theme #ytd-player,
      html.ozgun-theme video.html5-main-video {
        background: #000 !important;
        opacity: 1 !important;
      }`;
    }
    if (state.header === "bottom") {
      css += `
      html { --ytd-masthead-height: 0px !important; }
      ytd-masthead, #masthead-container { top: auto !important; bottom: 0 !important; }
      ytd-app { padding-bottom: 56px !important; }
      #masthead-container.ytd-app { position: fixed !important; }`;
    }
    if (state.guide === "right") {
      css += `
      tp-yt-app-drawer#guide, ytd-mini-guide-renderer { left: auto !important; right: 0 !important; }
      ytd-app[mini-guide-visible] #page-manager { margin-left: 0 !important; margin-right: 72px !important; }
      ytd-app[guide-persistent-and-visible] #page-manager { margin-left: 0 !important; margin-right: 240px !important; }`;
    }
    if (!state.shortsHome) {
      css += `
      ytd-browse ytd-reel-shelf-renderer,
      ytd-browse ytd-rich-shelf-renderer[is-shorts],
      ytd-browse ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
      ytd-browse ytd-rich-section-renderer:has(ytd-reel-shelf-renderer),
      ytd-guide-entry-renderer:has(a[title="Shorts"]),
      ytd-mini-guide-entry-renderer[aria-label="Shorts"] { display: none !important; }`;
    }
    if (!state.shortsWatch) {
      css += `
      ytd-watch-flexy ytd-reel-shelf-renderer,
      ytd-watch-flexy ytd-rich-shelf-renderer[is-shorts],
      ytd-watch-flexy #related ytd-item-section-renderer:has(ytd-reel-shelf-renderer),
      ytd-watch-flexy ytd-compact-video-renderer:has(a[href^="/shorts/"]) { display: none !important; }`;
    }
    if (state.cardAnimEnabled) {
      const sel = [
        "ytd-rich-item-renderer",
        "ytd-video-renderer",
        "ytd-compact-video-renderer",
        "ytd-grid-video-renderer",
        "ytm-rich-item-renderer",
        "ytm-video-with-context-renderer"
      ].join(", ");
      const st = state.cardAnimStyle || "neon";
      const acc = state.cardAnimColor || ((typeof t !== "undefined" && t && t.accent) ? t.accent : "#22d3ee");
      css += `:root { --ai: ${(state.cardAnimIntensity || 100) / 100}; --as: ${(state.cardAnimSpeed || 100) / 100}; }
`;
      css += `
        @keyframes rCardPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.045); }
          100% { transform: scale(1); }
        }
        @keyframes rNeonBorderSweep {
          0% { box-shadow: 0 0 0 1px ${acc}66, 0 0 8px ${acc}44; }
          50% { box-shadow: 0 0 0 2px ${acc}, 0 0 24px ${acc}; }
          100% { box-shadow: 0 0 0 1px ${acc}88, 0 0 14px ${acc}66; }
        }
        :is(${sel}) {
          border-radius: 12px !important;
          transition: transform .22s cubic-bezier(.22,1,.36,1), box-shadow .22s ease, filter .22s ease !important;
        }
        :is(${sel}) :is(ytd-thumbnail, ytm-thumbnail-cover, .yt-core-image) {
          border-radius: 12px !important;
          transition: transform .24s cubic-bezier(.22,1,.36,1) !important;
        }
      `;
      css += cardStyleCSS(st, sel, acc, { others: `:is(${CARD_CONT}):has(:is(${sel}):hover) :is(${sel}):not(:hover)`, thumb: ":is(ytd-thumbnail, ytm-thumbnail-cover) :is(yt-image, img)" });
    }
    if (state.gridCols > 0) css += `ytd-rich-grid-renderer { --ytd-rich-grid-items-per-row: ${state.gridCols} !important; --ytd-rich-grid-posts-per-row: ${state.gridCols} !important; }`;
    if (state.focusMode) css += `ytd-browse[page-subtype="home"] ytd-rich-grid-renderer > #contents, ytd-browse[page-subtype="home"] ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer { display: none !important; }`;
    if (state.fontStyle && state.fontStyle !== "default") {
      const FF = { serif: 'Georgia, "Times New Roman", serif', mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', round: 'ui-rounded, "Varela Round", "Trebuchet MS", system-ui, sans-serif' }[state.fontStyle];
      if (FF) css += `body, body *:not(svg):not(path):not(use):not(.material-icons) { font-family: ${FF} !important; }`;
    }
    if (state.scrollTheme) {
      const sa = (t && t.accent) || "#ff4e45";
      css += `html { scrollbar-color: ${sa} transparent; scrollbar-width: thin; } yt-page-navigation-progress #progress, #progress.yt-page-navigation-progress { background: ${sa} !important; }`;
    }
    if (!state.comments) css += `ytd-watch-flexy ytd-comments#comments, ytd-watch-flexy #comments { display: none !important; }`;
    if (!state.related) css += `ytd-watch-flexy #related { display: none !important; }`;
    return css;
  }

  const isDark = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) < 140; };
  let darkForced = false, darkOrig = false;
  function setDark(v) {
    const h = document.documentElement;
    if (v) h.setAttribute("dark", ""); else h.removeAttribute("dark");
  }
  function syncDarkAttr() {
    const h = document.documentElement;
    const t = getTheme(state.theme);
    if (t) {
      if (!darkForced) { darkOrig = h.hasAttribute("dark"); darkForced = true; }
      const want = isDark(t.bg);
      if (h.hasAttribute("dark") !== want) setDark(want);
    } else if (darkForced) {
      darkForced = false;
      setDark(darkOrig);
    }
  }
  try {
    new MutationObserver(() => { if (darkForced) syncDarkAttr(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["dark"] });
  } catch (e) {}

  /* ---------- Arka plan fotoğrafı / videosu ---------- */
  let bgEl = null, bgUrl = null, bgToken = 0;
  async function applyMedia() {
    const token = ++bgToken;
    if (bgEl) { bgEl.remove(); bgEl = null; }
    if (bgUrl) { URL.revokeObjectURL(bgUrl); bgUrl = null; }
    const t = getTheme(state.theme);
    if (!t || !t.media) return;
    let src = t.media.url;
    try {
      if (t.media.key) {
        const blob = await idbGet(t.media.key);
        if (!blob || token !== bgToken) return;
        bgUrl = URL.createObjectURL(blob);
        src = bgUrl;
      }
    } catch (e) { return; }
    if (!src || token !== bgToken) return;
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;";
    const isVideo = t.media.type === "video";
    const el = document.createElement(isVideo ? "video" : "img");
    el.src = src;
    if (isVideo) { el.autoplay = true; el.muted = true; el.loop = true; el.playsInline = true; }
    el.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;";
    const shade = document.createElement("div");
    shade.style.cssText = "position:absolute;inset:0;";
    wrap.appendChild(el);
    wrap.appendChild(shade);
    document.documentElement.appendChild(wrap);
    bgEl = wrap;
    updateBgStyle();
    if (isVideo) el.play().catch(() => {});
  }

  function updateBgStyle() {
    if (!bgEl) return;
    const t = getTheme(state.theme);
    if (!t) return;
    const el = bgEl.firstChild, shade = bgEl.lastChild;
    el.style.opacity = String(t.mediaOpacity);
    el.style.filter = t.blur > 0 ? `blur(${t.blur}px)` : "none";
    el.style.transform = t.blur > 0 ? "scale(1.12)" : "none";
    shade.style.background = `rgba(0,0,0,${t.dim})`;
  }

  const deletedIds = new Set();
  function save() {
    try {
      chrome.storage.local.get("ozgunYT2", (r) => {
        try {
          const cur = (r && r.ozgunYT2) || {};
          const o = {};
          PERSIST.forEach(k => o[k] = state[k]);
          // merge themes with what other tabs saved, so nothing gets lost
          const map = new Map();
          (Array.isArray(cur.custom) ? cur.custom : []).forEach(t => { if (t && t.id && !deletedIds.has(t.id)) map.set(t.id, t); });
          (Array.isArray(state.custom) ? state.custom : []).forEach(t => { if (t && t.id) map.set(t.id, t); });
          o.custom = Array.from(map.values());
          state.custom = o.custom;
          chrome.storage.local.set({ ozgunYT2: o }, () => {
            if (chrome.runtime && chrome.runtime.lastError) { try { console.warn("Renkora: kaydedilemedi", chrome.runtime.lastError.message); } catch (e) {} }
          });
        } catch (e) {}
      });
    } catch (e) {}
  }
  try {
    chrome.storage.onChanged.addListener((ch, area) => {
      if (area !== "local" || !ch.ozgunYT2 || !ch.ozgunYT2.newValue) return;
      const nv = ch.ozgunYT2.newValue;
      if (Array.isArray(nv.custom)) {
        const a = JSON.stringify((state.custom || []).map(t => t.id));
        const b = JSON.stringify(nv.custom.map(t => t.id));
        if (a !== b) { state.custom = nv.custom; try { render(); if (state.modal === "themes") renderModal(); } catch (e) {} }
      }
    });
  } catch (e) {}

  function applyPage() {
    const t = getTheme(state.theme);
    if (!t) state.theme = "default";
    document.documentElement.classList.toggle("ozgun-theme", !!t);
    syncDarkAttr();
    pageStyle.textContent = buildPageCSS();
    applyPanelColors();
    updateBgStyle();
  }

  /* ---------- Panel + Tema penceresi (Shadow DOM) ---------- */
  const host = document.createElement("div");
  host.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;";
  ["keydown", "keyup", "keypress"].forEach(ev => host.addEventListener(ev, e => e.stopPropagation()));
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `
  <style>
    * { box-sizing: border-box; font-family: system-ui, "Segoe UI", sans-serif; }
    .ui { --bg:#212121; --fg:#f1f1f1; --accent:#ff4e45; }
    .box {
      position: fixed; bottom: 20px; left: 20px; width: 52px; height: 52px; border-radius: 26px;
      background: var(--bg); color: var(--fg); box-shadow: 0 8px 28px rgba(0,0,0,.45);
      overflow: hidden; pointer-events: auto;
      transition: width .45s cubic-bezier(.7,0,.2,1), height .45s cubic-bezier(.7,0,.2,1),
                  border-radius .45s cubic-bezier(.7,0,.2,1), background .3s, color .3s;
    }
    .box.open { width: 316px; height: min(570px, 89vh); border-radius: 18px; }
    .burger { position: absolute; top: 0; left: 0; width: 52px; height: 52px; border: 0; background: transparent;
      cursor: pointer; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 5px; }
    .burger span { display: block; width: 22px; height: 3px; border-radius: 2px; background: var(--fg);
      transition: transform .4s, opacity .3s, width .4s; }
    .box.open .burger span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
    .box.open .burger span:nth-child(2) { opacity: 0; width: 0; }
    .box.open .burger span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }
    .head { position: absolute; top: 0; left: 56px; right: 10px; height: 52px; display: flex; align-items: center; gap: 8px;
      opacity: 0; pointer-events: none; transition: opacity .25s; white-space: nowrap; }
    .box.open .head { opacity: 1; pointer-events: auto; transition-delay: .25s; }
    .head b { font-size: 15px; }
    .head .ver { font-size: 12px; opacity: .6; }
    .head .sq { margin-left: auto; width: 32px; height: 32px; border: 0; border-radius: 8px; cursor: pointer; font-size: 16px;
      background: color-mix(in srgb, var(--fg) 12%, transparent); color: var(--fg); }
    .head .sq:hover { background: color-mix(in srgb, var(--accent) 35%, transparent); }
    .content { position: absolute; top: 56px; left: 0; right: 0; bottom: 0; padding: 8px 14px 14px;
      opacity: 0; pointer-events: none; overflow-y: auto; transition: opacity .25s; }
    .box.open .content { opacity: 1; pointer-events: auto; transition-delay: .25s; }
    .item { display: flex; align-items: center; gap: 12px; width: 100%; padding: 11px 14px; margin-bottom: 9px;
      border: 0; border-radius: 12px; background: color-mix(in srgb, var(--fg) 10%, transparent);
      color: var(--fg); font-size: 15px; cursor: pointer; text-align: left; }
    .item:hover { background: color-mix(in srgb, var(--accent) 30%, transparent); }
    .item .arrow { margin-left: auto; opacity: .6; }
    .ico { display: inline-block; font-size: 22px; line-height: 1; }
    .spiral { animation: ccw 2s linear infinite; display: inline-block; }
    *:hover > .spiral, .spiral:hover { animation-play-state: paused; }
    @keyframes ccw { to { transform: rotate(-360deg); } }
    .globe { position: relative; width: 28px; height: 28px; flex: none; }
    .globe span { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      font-size: 22px; opacity: 0; animation: gl 2.4s steps(1) infinite; }
    .globe span:nth-child(2) { animation-delay: .8s; }
    .globe span:nth-child(3) { animation-delay: 1.6s; }
    @keyframes gl { 0% { opacity: 1; } 33.3% { opacity: 0; } 100% { opacity: 0; } }
    *:hover > .globe span, .globe:hover span { animation-play-state: paused; }
    .title { font-size: 14px; opacity: .8; margin: 8px 2px 8px; }
    .row { display: flex; gap: 8px; margin-bottom: 8px; }
    .row button, .back { flex: 1; padding: 9px; border-radius: 10px; border: 0; cursor: pointer; font-size: 14px;
      background: color-mix(in srgb, var(--fg) 12%, transparent); color: var(--fg); }
    .row button.on { background: var(--accent); color: var(--bg); }
    .back { flex: none; margin-bottom: 10px; padding: 6px 12px; }
    .tog { justify-content: space-between; }
    .tog .sw { width: 38px; height: 22px; border-radius: 11px; background: color-mix(in srgb, var(--fg) 25%, transparent);
      position: relative; transition: background .2s; flex: none; }
    .tog .sw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%;
      background: var(--fg); transition: transform .2s; }
    .tog.on .sw { background: var(--accent); }
    .tog.on .sw::after { transform: translateX(16px); }
    .hint { font-size: 12px; opacity: .65; margin: -2px 2px 10px; line-height: 1.35; }
    .chips { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 10px; }
    .chips button { padding: 11px 4px; border: 0; border-radius: 10px; cursor: pointer; font-size: 14px;
      background: color-mix(in srgb, var(--fg) 12%, transparent); color: var(--fg); }
    .chips button:hover { background: color-mix(in srgb, var(--accent) 30%, transparent); }
    .chips button.on { background: var(--accent); color: var(--bg); font-weight: 600; }

    .picker-btn { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%;
      padding: 11px 12px; border-radius: 10px; border: 1px solid color-mix(in srgb, var(--fg) 24%, transparent);
      background: color-mix(in srgb, var(--fg) 8%, transparent); color: var(--fg); font-size: 14px; cursor: pointer; text-align: left; }
    .picker-btn:hover { border-color: var(--accent); }
    .picker-list { max-height: 290px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; margin-top: 10px; padding-right: 4px; }
    .picker-opt { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 10px 12px;
      border: 0; border-radius: 10px; background: color-mix(in srgb, var(--fg) 9%, transparent); color: var(--fg);
      font-size: 14px; cursor: pointer; text-align: left; }
    .picker-opt:hover { background: color-mix(in srgb, var(--accent) 26%, transparent); }
    .picker-opt.on { background: var(--accent); color: var(--bg); font-weight: 600; }

    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.55); display: none; align-items: center; justify-content: center; pointer-events: auto; }
    .overlay.show { display: flex; }
    .overlay.edit { background: rgba(0,0,0,.22); justify-content: center; padding: 14px; }
    .overlay.edit .modal { width: min(390px, 52vw); flex-shrink: 0; }
    .overlay.show .modal, .overlay.show .live-pane { animation: pop .3s cubic-bezier(.2,.9,.3,1.15); }
    @keyframes pop { from { transform: scale(.88); opacity: 0; } to { transform: none; opacity: 1; } }
    .modal.small { width: min(460px, 94vw); }
    .actions .icon { flex: none; width: 52px; padding: 10px 0; font-size: 20px; }
    .confirm { margin-top: 14px; padding: 12px; border-radius: 12px; font-size: 14px;
      background: color-mix(in srgb, #b3261e 28%, transparent); }
    .confirm .actions { margin-top: 10px; }

    .edit-shell { display: flex; gap: 12px; align-items: stretch; max-width: min(820px, 96vw); width: 100%; max-height: 88vh; }
    .live-pane {
      width: min(340px, 42vw); border-radius: 20px; padding: 14px;
      background: var(--bg); color: var(--fg); box-shadow: 0 20px 60px rgba(0,0,0,.6);
      display: flex; flex-direction: column; gap: 10px; flex-shrink: 0;
    }
    .live-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .live-head b { font-size: 14px; }
    .live-sw { width: 42px; height: 24px; border-radius: 12px; border: 0; cursor: pointer; position: relative;
      background: color-mix(in srgb, var(--fg) 25%, transparent); transition: background .2s; flex: none; }
    .live-sw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%;
      background: var(--fg); transition: transform .2s; }
    .live-sw.on { background: var(--accent); }
    .live-sw.on::after { transform: translateX(18px); }
    .live-stage {
      position: relative; flex: 1; min-height: 220px; border-radius: 12px; overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--fg) 18%, transparent);
    }
    .live-stage.off { opacity: .45; filter: grayscale(.6); }
    .live-media, .live-shade { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
    .live-ui { position: relative; z-index: 2; height: 100%; display: flex; flex-direction: column; padding: 8px; gap: 8px; }
    .live-bar { display: flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: 8px; }
    .live-dot { width: 16px; height: 10px; border-radius: 3px; }
    .live-search { flex: 1; height: 10px; border-radius: 5px; opacity: .35; }
    .live-chips { display: flex; gap: 5px; padding: 4px 6px; border-radius: 8px; font-size: 10px; }
    .live-chips span { padding: 3px 7px; border-radius: 6px; }
    .live-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex: 1; align-content: start; }
    .live-card { border-radius: 8px; padding: 6px; display: flex; flex-direction: column; gap: 5px; }
    .live-thumb { height: 54px; border-radius: 6px; opacity: .85; }
    .live-line { height: 5px; border-radius: 3px; }
    .live-line.s { width: 65%; opacity: .65; }
    .live-note { font-size: 11px; opacity: .7; line-height: 1.35; }

    .modal { width: min(680px, 94vw); max-height: 84vh; overflow-y: auto; border-radius: 20px; padding: 18px;
      background: var(--bg); color: var(--fg); box-shadow: 0 20px 60px rgba(0,0,0,.6); }
    .mhead { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
    .mhead h2 { margin: 0; font-size: 18px; flex: 1; }
    .x { border: 0; border-radius: 8px; width: 32px; height: 32px; cursor: pointer; font-size: 16px;
      background: color-mix(in srgb, var(--fg) 12%, transparent); color: var(--fg); }
    .srch { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
    input[type=text], input[type=url], select {
      width: 100%; padding: 10px 12px; border-radius: 10px; outline: none; font-size: 15px;
      border: 1px solid color-mix(in srgb, var(--fg) 30%, transparent); background: transparent; color: var(--fg); }
    select option { color: #000; }
    input:focus, select:focus { border-color: var(--accent); }
    .sec { display: flex; align-items: center; gap: 10px; font-size: 15px; margin: 14px 0 10px; font-weight: 600; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; }
    .card { position: relative; border-radius: 14px; padding: 8px; cursor: pointer; border: 2px solid transparent;
      background: color-mix(in srgb, var(--fg) 8%, transparent); text-align: left; color: var(--fg); font-size: 13px; }
    .card:hover { background: color-mix(in srgb, var(--accent) 22%, transparent); }
    .card.sel { border-color: var(--accent); }
    .card .pv { height: 60px; border-radius: 10px; margin-bottom: 6px; display: flex; align-items: flex-end; justify-content: flex-end;
      padding: 4px; font-size: 14px; }
    .card .edit { position: absolute; top: 12px; left: 12px; border: 0; border-radius: 6px; width: 24px; height: 24px;
      cursor: pointer; background: rgba(0,0,0,.55); color: #fff; font-size: 12px; }
    .card.add { display: flex; align-items: center; justify-content: center; min-height: 100px; font-size: 14px;
      border: 2px dashed color-mix(in srgb, var(--fg) 35%, transparent); background: transparent; }
    .empty { opacity: .6; font-size: 13px; margin: 4px 2px; }
    .form label { display: block; font-size: 13px; opacity: .8; margin: 12px 0 6px; }
    .colors { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .colors div { text-align: center; font-size: 12px; }
    .colors input.hex { width: 100%; box-sizing: border-box; margin: 4px 0; padding: 4px 2px; text-align: center; font: 12px monospace; border-radius: 6px; border: 1px solid rgba(128,128,128,.4); background: rgba(128,128,128,.12); color: inherit; text-transform: lowercase; }
    .colors input.hex.bad { border-color: #ef4444; }
    .card .pv { background-size: cover; background-position: center; position: relative; overflow: hidden; }
    .card .pv video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .card .pv .mi { position: relative; text-shadow: 0 1px 3px #000; }
    input[type=color] { width: 100%; height: 38px; border: 0; border-radius: 8px; padding: 0; background: none; cursor: pointer; }
    input[type=range] { width: 100%; }
    input[type=file] { width: 100%; font-size: 13px; color: var(--fg); }
    .actions { display: flex; gap: 8px; margin-top: 18px; }
    .actions button { padding: 10px 16px; border: 0; border-radius: 10px; cursor: pointer; font-size: 14px;
      background: color-mix(in srgb, var(--fg) 12%, transparent); color: var(--fg); }
    .actions .primary { background: var(--accent); color: var(--bg); flex: 1; font-weight: 600; }
    .actions .danger { margin-left: auto; background: #b3261e; color: #fff; }
  </style>
  <div class="ui" id="ui">
    <div class="box" id="box">
      <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
      <div class="head"><b>${APP_NAME}</b><span class="ver">v${APP_VERSION}</span><button class="sq" id="sq" title="Close">🔳</button></div>
      <div class="content" id="content"></div>
    </div>
    <div class="overlay" id="overlay"><div class="modal" id="modal"></div></div>
  </div>`;

  const ui = root.getElementById("ui");
  const box = root.getElementById("box");
  const content = root.getElementById("content");
  const overlay = root.getElementById("overlay");
  let modal = root.getElementById("modal");

  function applyPanelColors() {
    const t = getTheme(state.theme) || { bg: "#212121", raised: "#212121", fg: "#f1f1f1", accent: "#ff4e45" };
    ui.style.setProperty("--bg", t.raised || t.bg);
    ui.style.setProperty("--fg", t.fg);
    ui.style.setProperty("--accent", t.accent);
    box.style.bottom = state.header === "bottom" ? "76px" : "20px";
    box.style.left = state.guide === "right" ? "auto" : "20px";
    box.style.right = state.guide === "right" ? "20px" : "auto";
  }

  const tog = (key, label) => `<button class="item tog ${state[key] ? "on" : ""}" data-tog="${key}">${label}<span class="sw"></span></button>`;

  function getMenuOrder() {
    const raw = Array.isArray(state.menuOrder) ? state.menuOrder : [];
    const valid = raw.filter(k => MENU_META[k]);
    for (const k of DEFAULT_MENU_ORDER) {
      if (valid.includes(k)) continue;
      const ti = valid.indexOf("themes");
      const si = valid.indexOf("settings");
      if (k === "reload" && ti >= 0) valid.splice(ti + 1, 0, k);
      else if ((k === "auto" || k === "tools") && si >= 0) valid.splice(si, 0, k);
      else valid.push(k);
    }
    return valid;
  }
  function isMenuHidden(key) {
    return Array.isArray(state.hiddenMenu) && state.hiddenMenu.includes(key);
  }

  function renkoraApplyAnimState() {
    if (typeof window.renkoraApplyAnimState === "function") return window.renkoraApplyAnimState();
  }
  function render() { setTimeout(() => window.renkoraApplyAnimState && window.renkoraApplyAnimState && window.renkoraApplyAnimState(), 0);
    if (state.view === "menu") {
      const order = getMenuOrder().filter(k => !isMenuHidden(k));
      const itemsHtml = order.map(k => {
        const m = MENU_META[k];
        const attr = m.act ? `data-act="${m.act}"` : m.open ? `data-open="${m.open}"` : `data-go="${m.go}"`;
        const ico = m.isThemes
          ? `<span style="width:28px;display:inline-flex;align-items:center;justify-content:center;font-size:18px;flex:none;">${m.icon}</span>`
          : `<span class="ico">${m.icon}</span>`;
        return `<button class="item" ${attr}>${ico}${tUi(m.labelKey)}<span class="arrow">›</span></button>`;
      }).join("");
      content.innerHTML = `
        ${itemsHtml}
        <button class="item" data-go="menu_custom" style="margin-top:8px;opacity:.85;"><span class="ico">✏️</span>${tUi("customizeMenu")}<span class="arrow">›</span></button>`;
    } else if (state.view === "subtitles") {
      content.innerHTML = `
        <button class="back" data-go="menu">${tUi("back")}</button>
        <div class="title">${tUi("subtitles")}</div>
        ${tog("subEnabled", tUi("subEnable"))}
        ${tog("subAutoCc", tUi("subAutoCc"))}
        <div class="title">${tUi("subTarget")}</div>
        <button type="button" class="picker-btn" data-picker="subLang">
          <span>${esc(labelForCode(SUB_LANGS, state.subLang))}</span>
          <span>🔍 ▾</span>
        </button>
        <div class="hint">${tUi("subHint")}</div>`;
    } else if (state.view === "quality") {
      const Q = [["auto", tUi("autoQuality")], ["144", "144p"], ["240", "240p"], ["360", "360p"], ["480", "480p"],
        ["720", "720p"], ["1080", "1080p"], ["1440", "1440p"], ["2160", "4K"]];
      content.innerHTML = `<button class="back" data-go="menu">${tUi("back")}</button>
        <div class="title">${tUi("quality")}</div>
        <div class="chips">${Q.map(([v, l]) => `<button data-q="${v}" class="${state.quality === v ? "on" : ""}">${l}</button>`).join("")}</div>
        <div class="hint">${tUi("qualityHint")}</div>`;
    } else if (state.view === "extras") {
      content.innerHTML = `<button class="back" data-go="menu">${tUi("back")}</button>
        ${tog("comments", tUi("comments"))}
        ${tog("related", tUi("related"))}
        ${tog("bgPauseOnPlay", tUi("bgPauseOnPlay"))}
        <div class="hint">${tUi("extrasHint")}</div>`;
    } else if (state.view === "menu_custom") {
      const order = getMenuOrder();
      const rows = order.map((k, idx) => {
        const m = MENU_META[k];
        const hidden = isMenuHidden(k);
        return `<div class="item" style="display:flex;align-items:center;gap:8px;cursor:default;">
          <span class="ico">${m.icon}</span>
          <span style="flex:1;opacity:${hidden ? ".45" : "1"};">${tUi(m.labelKey)}</span>
          <button type="button" data-menu-up="${k}" ${idx === 0 ? "disabled" : ""} style="padding:4px 8px;border-radius:8px;border:1px solid var(--bd);background:transparent;color:inherit;cursor:pointer;">↑</button>
          <button type="button" data-menu-dn="${k}" ${idx === order.length - 1 ? "disabled" : ""} style="padding:4px 8px;border-radius:8px;border:1px solid var(--bd);background:transparent;color:inherit;cursor:pointer;">↓</button>
          <button type="button" data-menu-toggle="${k}" style="padding:4px 10px;border-radius:8px;border:1px solid var(--bd);background:${hidden ? "rgba(255,255,255,.06)" : "var(--ac)"};color:${hidden ? "inherit" : "#000"};cursor:pointer;font-size:12px;">${hidden ? tUi("menuHidden") : "✓"}</button>
        </div>`;
      }).join("");
      content.innerHTML = `<button class="back" data-go="menu">${tUi("back")}</button>
        <div class="title">${tUi("customizeMenu")}</div>
        ${rows}
        <button type="button" data-menu-reset="1" style="margin-top:10px;width:100%;padding:9px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:inherit;cursor:pointer;">♻️ ${tUi("menuReset")}</button>`;
    } else if (state.view === "auto") {
      const themeOpts = (cur) => [{ id: "default", name: tUi("autoDefault") }].concat(allThemes().map(t => ({ id: t.id, name: t.name }))).map(o => `<option value="${esc(o.id)}" ${cur === o.id ? "selected" : ""}>${esc(o.name)}</option>`).join("");
      const hourOpts = (cur) => Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${+cur === h ? "selected" : ""}>${String(h).padStart(2, "0")}:00</option>`).join("");
      content.innerHTML = `<button class="back" data-go="menu">${tUi("back")}</button>
        <div class="title">${tUi("autoTitle")}</div>
        ${tog("autoTheme", tUi("autoOn"))}
        <div class="title">☀️ ${tUi("autoDay")}</div>
        <select data-sel="autoDayTheme">${themeOpts(state.autoDayTheme)}</select>
        <div class="title">${tUi("autoDayStart")}</div>
        <select data-sel="autoDayStart" data-num="1">${hourOpts(state.autoDayStart)}</select>
        <div class="title">🌙 ${tUi("autoNight")}</div>
        <select data-sel="autoNightTheme">${themeOpts(state.autoNightTheme)}</select>
        <div class="title">${tUi("autoNightStart")}</div>
        <select data-sel="autoNightStart" data-num="1">${hourOpts(state.autoNightStart)}</select>
        <div class="hint">${tUi("autoHint")}</div>`;
    } else if (state.view === "tools") {
      const ws = (state.watchToday && state.watchToday.s) || 0;
      const wTxt = Math.floor(ws / 3600) + " " + tUi("hrShort") + " " + Math.floor((ws % 3600) / 60) + " " + tUi("minShort");
      content.innerHTML = `<button class="back" data-go="menu">${tUi("back")}</button>
        <div class="title">🧰 ${tUi("menuTools")}</div>
        <div class="hint" style="margin-bottom:6px;">${tUi("toolsPlayer")}</div>
        ${tog("tbSpeed", tUi("tbSpeed"))}
        ${tog("tbLoop", tUi("tbLoop"))}
        ${tog("tbShot", tUi("tbShot"))}
        ${tog("tbBoost", tUi("tbBoost"))}
        ${tog("tbPip", tUi("tbPip"))}
        <div class="title">${tUi("toolsHome")}</div>
        ${tog("focusMode", tUi("focusMode"))}
        <div class="title">${tUi("toolsLook")}</div>
        ${tog("scrollTheme", tUi("scrollTheme"))}
        <div class="title">${tUi("toolsBreak")}</div>
        ${tog("breakRemind", tUi("breakRemind"))}
        <div class="hint" style="margin-bottom:4px;">${tUi("breakEvery")}</div>
        <div class="chips">${[15, 30, 45, 60, 90].map(m => `<button data-bmin="${m}" class="${state.breakMin === m ? "on" : ""}">${m}</button>`).join("")}</div>
        <div class="hint">${tUi("watchToday")}: ${wTxt}</div>`;
    } else if (state.view === "shorts") {
      content.innerHTML = `<button class="back" data-go="menu">${tUi("back")}</button>
        ${tog("shortsHome", tUi("shortsHome"))}
        ${tog("shortsWatch", tUi("shortsWatch"))}
        <div class="hint">${tUi("shortsHint")}</div>`;
    } else if (state.view === "layout") {
      content.innerHTML = `<button class="back" data-go="menu">${tUi("back")}</button>
        <div class="title">${tUi("topBar")}</div>
        <div class="row"><button data-header="top" class="${state.header === "top" ? "on" : ""}">${tUi("top")}</button>
        <button data-header="bottom" class="${state.header === "bottom" ? "on" : ""}">${tUi("bottom")}</button></div>
        <div class="title">${tUi("sidebar")}</div>
        <div class="row"><button data-guide="left" class="${state.guide === "left" ? "on" : ""}">${tUi("left")}</button>
        <button data-guide="right" class="${state.guide === "right" ? "on" : ""}">${tUi("right")}</button></div>
        <div class="title">${tUi("colsTitle")}</div>
        <div class="chips">${[[0, tUi("colsAuto")], [3, "3"], [4, "4"], [5, "5"], [6, "6"]].map(([v, l]) => `<button data-cols="${v}" class="${state.gridCols === v ? "on" : ""}">${l}</button>`).join("")}</div>
        <div class="title">${tUi("fontTitle")}</div>
        <div class="chips">${[["default", "fontDefault"], ["serif", "fontSerif"], ["mono", "fontMono"], ["round", "fontRound"]].map(([v, k]) => `<button data-font="${v}" class="${state.fontStyle === v ? "on" : ""}">${tUi(k)}</button>`).join("")}</div>`;
    }
  }

  content.addEventListener("click", (e) => {
    if (e.target.closest("select, option")) return;
    const go = e.target.closest("[data-go]"), op = e.target.closest("[data-open]");
    const pk = e.target.closest("[data-picker]");
    const tg = e.target.closest("[data-tog]"), hd = e.target.closest("[data-header]"), gd = e.target.closest("[data-guide]");
    if (e.target.closest("[data-act=reload]")) { location.reload(); return; }
    if (go) { state.view = go.dataset.go; render(); return; }
    if (pk) {
      state.pickerMode = pk.dataset.picker;
      state.pickerQuery = "";
      state.modal = "picker";
      renderModal();
      return;
    }
    if (op) {
      if (op.dataset.open === "settings") {
        togglePanel(false);
        setTimeout(() => { state.confirmReset = false; state.modal = "settings"; renderModal(); }, 380);
        return;
      }
      state.modal = op.dataset.open; renderModal(); return;
    }
    const cb = e.target.closest("[data-cols]");
    if (cb) { state.gridCols = +cb.dataset.cols; applyPage(); save(); render(); return; }
    const fb = e.target.closest("[data-font]");
    if (fb) { state.fontStyle = fb.dataset.font; applyPage(); save(); render(); return; }
    const bb = e.target.closest("[data-bmin]");
    if (bb) { state.breakMin = +bb.dataset.bmin; sessSec = 0; save(); render(); return; }
    const qb = e.target.closest("[data-q]");
    if (qb) { state.quality = qb.dataset.q; sendQuality(); save(); render(); return; }
    if (tg) {
      state[tg.dataset.tog] = !state[tg.dataset.tog];
      sendSubtitles();
      if (tg.dataset.tog === "autoTheme") { state.autoLast = ""; autoThemeTick(); }
      if (tg.dataset.tog === "breakRemind") sessSec = 0;
      try { updateToolbar(); } catch (e2) {}
    }
    if (hd) state.header = hd.dataset.header;
    if (gd) state.guide = gd.dataset.guide;
    applyPage(); save(); render();
  });

  content.addEventListener("change", (e) => {
    const sl = e.target.closest("[data-sel]");
    if (!sl) return;
    state[sl.dataset.sel] = sl.dataset.num ? +sl.value : sl.value;
    state.autoLast = ""; autoThemeTick(); save(); render();
  });

  function togglePanel(open) {
    state.open = open;
    box.classList.toggle("open", open);
    if (open) { state.view = "menu"; render(); setTimeout(() => window.renkoraApplyAnimState && window.renkoraApplyAnimState(), 40); }
  }
  root.getElementById("burger").addEventListener("click", () => togglePanel(!state.open));
  root.getElementById("sq").addEventListener("click", () => togglePanel(false));

  /* ----- Canlı önizleme medya önbelleği ----- */
  let draftBlobUrl = null;
  function setDraftPreviewBlob(fileOrBlob) {
    if (draftBlobUrl) { URL.revokeObjectURL(draftBlobUrl); draftBlobUrl = null; }
    if (fileOrBlob) draftBlobUrl = URL.createObjectURL(fileOrBlob);
  }
  async function syncDraftMediaFromKey(key) {
    if (!key) { setDraftPreviewBlob(null); updateLivePreviewPane(); return; }
    try {
      const blob = await idbGet(key);
      if (blob && state.draft && state.draft.mediaKey === key && !state.draft.file) {
        setDraftPreviewBlob(blob);
        updateLivePreviewPane();
      }
    } catch (e) {}
  }

  /* ----- Tema penceresi ----- */
  function cardHTML(t, custom) {
    const pv = `background:linear-gradient(135deg, ${t.bg} 58%, ${(t && t.accent) || "#22d3ee"} 58%)`;
    const mi = t.media ? (t.media.type === "video" ? "🎬" : "🖼️") : "";
    const thStyle = t.thumb ? `;background-image:url(${t.thumb})` : "";
    return `<div class="card ${state.theme === t.id ? "sel" : ""}" data-pick="${t.id}">
      <div class="pv" style="${pv}${thStyle}"${t.thumb ? ' data-th="1"' : ""}${t.media ? ` data-mt="${t.media.type}"${t.media.key ? ` data-mk="${t.media.key}"` : ""}${t.media.url ? ` data-mu="${esc(t.media.url)}"` : ""}` : ""}><span class="mi">${mi}</span></div>${esc(t.name)}${state.theme === t.id ? " ✓" : ""}
      ${custom ? `<button class="edit" data-edit="${t.id}" title="${esc(tUi("editTheme"))}">✎</button>` : ""}</div>`;
  }

  function gridHTML() {
    const f = state.filter.toLowerCase();
    const match = (t) => t.name.toLowerCase().includes(f);
    const def = { id: "default", name: "YouTube " + tUi("defaultName"), bg: "#0f0f0f", accent: "#ff0000" };
    const builtin = [def].concat(BUILTIN).filter(match).map(t => cardHTML(t, false)).join("");
    const mine = state.custom.filter(match).map(t => cardHTML(t, true)).join("");
    return `
      <div class="sec">🎨 ${tUi("themes")}</div>
      <div class="grid">${builtin || `<div class="empty">${tUi("noResults")}</div>`}</div>
      <div class="sec">✨ ${tUi("customThemes")}</div>
      <div class="grid">${mine}<div class="card add" data-new="1">＋ ${tUi("newTheme")}</div></div>`;
  }

  function newDraft(t) {
    if (!t) return { id: null, name: "", bg: "#101820", raised: "#1b2733", fg: "#f1f5f9", accent: "#38bdf8",
      mediaType: "none", mediaKey: null, mediaUrl: "", thumb: "", dim: 30, blur: 0, opacity: 100, surface: 70, bar: 60, file: null, fileName: "" };
    return { id: t.id, name: t.name, bg: t.bg, raised: t.raised, fg: t.fg, accent: t.accent,
      mediaType: t.media ? t.media.type : "none", mediaKey: t.media && t.media.key || null,
      mediaUrl: t.media && t.media.url || "", thumb: t.thumb || "",
      dim: Math.round((t.dim ?? MEDIA_DEFAULTS.dim) * 100), blur: t.blur ?? 0,
      opacity: Math.round((t.mediaOpacity ?? 1) * 100), surface: Math.round((t.surface ?? MEDIA_DEFAULTS.surface) * 100),
      bar: Math.round((t.bar ?? (t.media ? (t.surface ?? MEDIA_DEFAULTS.surface) : 1)) * 100),
      file: null, fileName: t.media && t.media.key ? "(file)" : "" };
  }

  function endEdit() {
    const had = !!state.draft;
    state.draft = null;
    setDraftPreviewBlob(null);
    if (state.prevTheme) { state.theme = state.prevTheme; }
    state.prevTheme = null;
    if (had) { applyPage(); applyMedia(); }
  }
  function liveUpdate() {
    applyPage();
    updateLivePreviewPane();
  }

  function updateLivePreviewPane() {
    const d = state.draft;
    const pane = overlay.querySelector("#live-pane");
    if (!pane || !d) return;
    const stage = pane.querySelector("#live-stage");
    const shade = pane.querySelector("#live-shade");
    const bar = pane.querySelector("#live-bar");
    const chips = pane.querySelector("#live-chips");
    const activeChip = pane.querySelector("#live-chip-active");
    const mediaSlot = pane.querySelector("#live-media-slot");
    const sw = pane.querySelector("#live-sw");
    const cards = pane.querySelectorAll(".live-card");
    const lines = pane.querySelectorAll(".live-line");
    const dot = pane.querySelector("#live-dot");

    if (sw) sw.classList.toggle("on", !!state.livePreview);
    if (stage) stage.classList.toggle("off", !state.livePreview);

    const surfaceA = (d.surface ?? 70) / 100;
    const barA = (d.bar ?? 60) / 100;
    const dimA = (d.dim ?? 30) / 100;
    const blurPx = d.blur ?? 0;
    const mediaA = (d.opacity ?? 100) / 100;

    if (stage) {
      stage.style.backgroundColor = d.bg;
      stage.style.color = d.fg;
    }
    if (shade) shade.style.background = `rgba(0,0,0,${dimA})`;
    if (bar) bar.style.background = hexA(d.bg, barA);
    if (chips) chips.style.background = hexA(d.bg, barA);
    if (activeChip) { activeChip.style.background = d.accent; activeChip.style.color = d.bg; }
    if (dot) dot.style.background = d.accent;
    cards.forEach(c => { c.style.background = hexA(d.raised, Math.min(1, surfaceA + 0.1)); });
    lines.forEach(l => { l.style.background = d.fg; });

    const src = d.file ? draftBlobUrl : (d.mediaType !== "none" ? (d.mediaUrl.trim() || (d.mediaKey ? draftBlobUrl : "")) : "");
    if (!mediaSlot) return;
    if (d.mediaType !== "none" && src) {
      const wantTag = (d.mediaType === "video") ? "VIDEO" : "IMG";
      let el = mediaSlot.firstElementChild;
      if (!el || el.tagName !== wantTag) {
        el = document.createElement(wantTag.toLowerCase());
        el.className = "live-media";
        if (wantTag === "VIDEO") { el.autoplay = true; el.muted = true; el.loop = true; el.playsInline = true; }
        mediaSlot.replaceChildren(el);
      }
      if (el.getAttribute("data-src") !== src) {
        el.setAttribute("data-src", src);
        el.src = src;
        if (wantTag === "VIDEO") el.play().catch(() => {});
      }
      el.style.opacity = String(mediaA);
      el.style.filter = blurPx > 0 ? `blur(${blurPx}px)` : "none";
      el.style.transform = blurPx > 0 ? "scale(1.12)" : "none";
    } else {
      mediaSlot.replaceChildren();
    }
  }

  function pickerItems() {
    if (state.pickerMode === "region") return REGIONS;
    if (state.pickerMode === "lang") return LANGS;
    return SUB_LANGS;
  }

  function renderPickerList() {
    const q = (state.pickerQuery || "").toLowerCase().trim();
    const cur = state.pickerMode === "region" ? state.region : (state.pickerMode === "lang" ? state.lang : state.subLang);
    const items = pickerItems().filter(([v, l]) => !q || v.toLowerCase().includes(q) || l.toLowerCase().includes(q));
    return items.map(([v, l]) =>
      `<button type="button" class="picker-opt ${cur === v ? "on" : ""}" data-pick-val="${esc(v)}"><span>${esc(l)}</span><span>${cur === v ? "✓" : ""}</span></button>`
    ).join("") || `<div class="empty">${tUi("noResults")}</div>`;
  }

  const thumbCache = new Map();
  let thumbQ = Promise.resolve();
  function videoFrame(src) {
    return new Promise((resolve) => {
      const v = document.createElement("video");
      let done = false;
      const fin = (r) => { if (done) return; done = true; try { v.removeAttribute("src"); v.load(); } catch (e) {} resolve(r); };
      const t = setTimeout(() => fin(null), 6000);
      v.muted = true; v.playsInline = true; v.preload = "auto";
      v.addEventListener("error", () => { clearTimeout(t); fin(null); });
      v.addEventListener("loadeddata", () => { try { v.currentTime = Math.min(0.5, (v.duration || 1) / 2); } catch (e) { clearTimeout(t); fin(null); } });
      v.addEventListener("seeked", () => {
        try {
          const w = 240, h = Math.max(1, Math.round(w * (v.videoHeight || 9) / (v.videoWidth || 16)));
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          c.getContext("2d").drawImage(v, 0, 0, w, h);
          clearTimeout(t); fin(c.toDataURL("image/jpeg", 0.65));
        } catch (e) { clearTimeout(t); fin(null); }
      });
      v.src = src;
    });
  }
  function hydrateThumbs() {
    modal.querySelectorAll(".pv[data-mt]").forEach((el) => {
      if (el.dataset.done || el.dataset.th) return; el.dataset.done = "1";
      const ck = el.dataset.mk || el.dataset.mu || "";
      const paint = (u) => { if (u) el.style.backgroundImage = `url("${u}")`; };
      if (thumbCache.has(ck)) { paint(thumbCache.get(ck)); return; }
      thumbQ = thumbQ.then(async () => {
        try {
          if (thumbCache.has(ck)) { paint(thumbCache.get(ck)); return; }
          let src = el.dataset.mu || null, blobUrl = null;
          if (el.dataset.mt === "video" && !el.dataset.mu) return;
          if (!src && el.dataset.mk) { const b = await idbGet(el.dataset.mk); if (b) { blobUrl = src = URL.createObjectURL(b); } }
          if (!src) return;
          if (el.dataset.mt === "video") {
            if (blobUrl) URL.revokeObjectURL(blobUrl);
          } else if (blobUrl) {
            const du = await downscaleImage(blobUrl);
            URL.revokeObjectURL(blobUrl);
            if (du) { thumbCache.set(ck, du); paint(du); }
          } else { thumbCache.set(ck, src); paint(src); }
        } catch (e) {}
      });
    });
  }
  const thumbUrls = [];
  function renderModal() { renderModal0(); try { hydrateThumbs(); } catch (e) {} }
  function renderModal0() {
    overlay.classList.toggle("show", !!state.modal);
    overlay.classList.toggle("edit", state.modal === "edit");

    let shell = overlay.querySelector("#edit-shell");
    if (state.modal !== "edit") {
      if (shell) {
        const m = shell.querySelector("#modal");
        if (m) overlay.appendChild(m);
        shell.remove();
      }
      modal = overlay.querySelector("#modal");
      modal.className = (state.modal === "settings" || state.modal === "picker") ? "modal small" : "modal";
    }

    if (state.modal === "themes") {
      modal.innerHTML = `
        <div class="mhead"><h2>🎨 ${tUi("themes")}</h2><button class="x" data-close="1">✕</button></div>
        <div class="srch"><span class="spiral ico">🌀</span><input type="text" id="q" placeholder="${esc(tUi("searchPlaceholder"))}" autocomplete="off" value="${esc(state.filter)}"></div>
        <div id="grid">${gridHTML()}</div>`;
      const q = modal.querySelector("#q");
      q.addEventListener("input", () => { state.filter = q.value; modal.querySelector("#grid").innerHTML = gridHTML(); hydrateThumbs(); });
    } else if (state.modal === "picker") {
      const titleMap = { region: tUi("ytRegion"), lang: tUi("ytLang"), subLang: tUi("subTarget") };
      modal.innerHTML = `
        <div class="mhead"><h2>${esc(titleMap[state.pickerMode] || "")}</h2><button class="x" data-close="1">✕</button></div>
        <div class="srch"><input type="text" id="pq" placeholder="${esc(tUi("searchPlaceholder"))}" autocomplete="off" value="${esc(state.pickerQuery)}"></div>
        <div class="picker-list" id="plist">${renderPickerList()}</div>`;
      const pq = modal.querySelector("#pq");
      pq.focus();
      pq.addEventListener("input", () => {
        state.pickerQuery = pq.value;
        modal.querySelector("#plist").innerHTML = renderPickerList();
      });
    } else if (state.modal === "edit") {
      const d = state.draft;
      if (!shell) {
        shell = document.createElement("div");
        shell.id = "edit-shell";
        shell.className = "edit-shell";
        const prevModal = overlay.querySelector("#modal");
        overlay.appendChild(shell);
        shell.appendChild(prevModal);
        const pane = document.createElement("div");
        pane.id = "live-pane";
        pane.className = "live-pane";
        shell.appendChild(pane);
      }
      modal = shell.querySelector("#modal");
      modal.className = "modal";
      const pane = shell.querySelector("#live-pane");
      pane.innerHTML = `
        <div class="live-head">
          <b>${tUi("livePreview")}</b>
          <button type="button" id="live-sw" class="live-sw ${state.livePreview ? "on" : ""}" title="${esc(tUi("livePreview"))}"></button>
        </div>
        <div id="live-stage" class="live-stage ${state.livePreview ? "" : "off"}">
          <div id="live-media-slot"></div>
          <div id="live-shade" class="live-shade"></div>
          <div class="live-ui">
            <div id="live-bar" class="live-bar">
              <span id="live-dot" class="live-dot"></span>
              <span class="live-search" style="background:currentColor"></span>
            </div>
            <div id="live-chips" class="live-chips">
              <span id="live-chip-active">All</span>
              <span>Gaming</span>
              <span>Music</span>
            </div>
            <div class="live-grid">
              <div class="live-card"><div class="live-thumb" style="background:currentColor"></div><div class="live-line"></div><div class="live-line s"></div></div>
              <div class="live-card"><div class="live-thumb" style="background:currentColor"></div><div class="live-line"></div><div class="live-line s"></div></div>
              <div class="live-card"><div class="live-thumb" style="background:currentColor"></div><div class="live-line"></div><div class="live-line s"></div></div>
              <div class="live-card"><div class="live-thumb" style="background:currentColor"></div><div class="live-line"></div><div class="live-line s"></div></div>
            </div>
          </div>
        </div>
        <div class="live-note">${tUi("subHint").replace(/YouTube.*/, "")}</div>`;

      modal.innerHTML = `
        <div class="mhead"><h2>${d.id ? tUi("editTheme") : tUi("newTheme")}</h2><button class="x" data-close="1">✕</button></div>
        <div class="form">
          <label>${tUi("lblName")}</label><input type="text" id="f-name" value="${esc(d.name)}">
          <label>${tUi("lblColors")}</label>
          <div class="colors">
            <div><input type="color" id="f-bg" value="${d.bg}"><input type="text" class="hex" id="f-bg-hex" value="${d.bg}" maxlength="7" spellcheck="false">${tUi("lblBg")}</div>
            <div><input type="color" id="f-raised" value="${d.raised}"><input type="text" class="hex" id="f-raised-hex" value="${d.raised}" maxlength="7" spellcheck="false">${tUi("lblBox")}</div>
            <div><input type="color" id="f-fg" value="${d.fg}"><input type="text" class="hex" id="f-fg-hex" value="${d.fg}" maxlength="7" spellcheck="false">${tUi("lblText")}</div>
            <div><input type="color" id="f-accent" value="${d.accent}"><input type="text" class="hex" id="f-accent-hex" value="${d.accent}" maxlength="7" spellcheck="false">${tUi("lblAccent")}</div>
          </div>
          <label>${tUi("lblMedia")}</label>
          <select id="f-type">
            <option value="none" ${d.mediaType === "none" ? "selected" : ""}>${tUi("mediaNone")}</option>
            <option value="image" ${d.mediaType === "image" ? "selected" : ""}>${tUi("mediaImage")}</option>
            <option value="video" ${d.mediaType === "video" ? "selected" : ""}>${tUi("mediaVideo")}</option>
          </select>
          <label>${tUi("lblFile")}</label>
          <input type="file" id="f-file" accept="image/*,video/*">
          <div class="hint" id="f-file-name">${d.fileName ? esc(d.fileName) : ""}</div>
          <label>${tUi("lblDim")}: <span id="f-dimv">${d.dim}</span>%</label>
          <input type="range" id="f-dim" min="0" max="90" value="${d.dim}">
          <label>${tUi("lblBlur")}: <span id="f-blurv">${d.blur}</span> px</label>
          <input type="range" id="f-blur" min="0" max="30" value="${d.blur}">
          <label>${tUi("lblMediaOp")}: <span id="f-opacityv">${d.opacity}</span>%</label>
          <input type="range" id="f-opacity" min="10" max="100" value="${d.opacity}">
          <label>${tUi("lblSurfaceOp")}: <span id="f-surfacev">${d.surface}</span>%</label>
          <input type="range" id="f-surface" min="10" max="100" value="${d.surface}">
          <label>${tUi("lblBarOp")}: <span id="f-barv">${d.bar}</span>%</label>
          <input type="range" id="f-bar" min="0" max="100" value="${d.bar}">
        </div>
        <div class="actions">
          <button class="primary" data-save="1">${tUi("saveApply")}</button>
          <button data-cancel="1">${tUi("cancel")}</button>
          ${d.id ? `<button class="danger" data-del="1">${tUi("delete")}</button>` : ""}
        </div>`;

      const bind = (id, key, fn, live) => modal.querySelector(id).addEventListener("input", (e) => {
        d[key] = fn ? fn(e.target.value) : e.target.value;
        if (live) liveUpdate();
      });
      bind("#f-name", "name"); bind("#f-bg", "bg", null, true); bind("#f-raised", "raised", null, true);
      bind("#f-fg", "fg", null, true); bind("#f-accent", "accent", null, true);
      ["bg", "raised", "fg", "accent"].forEach((k) => {
        const c = modal.querySelector("#f-" + k), h = modal.querySelector("#f-" + k + "-hex");
        c.addEventListener("input", () => { h.value = c.value; h.classList.remove("bad"); });
        h.addEventListener("input", () => {
          let v = h.value.trim();
          if (v && v[0] !== "#") v = "#" + v;
          if (/^#[0-9a-fA-F]{3}$/.test(v)) v = "#" + v.slice(1).split("").map(ch => ch + ch).join("");
          if (/^#[0-9a-fA-F]{6}$/.test(v)) { v = v.toLowerCase(); c.value = v; d[k] = v; h.classList.remove("bad"); liveUpdate(); }
          else h.classList.add("bad");
        });
        h.addEventListener("blur", () => { h.value = c.value; h.classList.remove("bad"); });
      });

      const slider = (id, key, out) => modal.querySelector(id).addEventListener("input", (e) => {
        d[key] = +e.target.value;
        modal.querySelector(out).textContent = e.target.value;
        liveUpdate();
      });
      slider("#f-dim", "dim", "#f-dimv"); slider("#f-blur", "blur", "#f-blurv");
      slider("#f-opacity", "opacity", "#f-opacityv"); slider("#f-surface", "surface", "#f-surfacev");
      slider("#f-bar", "bar", "#f-barv");

      modal.querySelector("#f-type").addEventListener("change", (e) => { d.mediaType = e.target.value; updateLivePreviewPane(); });
      modal.querySelector("#f-file").addEventListener("change", (e) => {
        const f = e.target.files[0];
        if (!f) return;
        d.file = f; d.fileName = f.name;
        d.mediaType = f.type.startsWith("video/") ? "video" : "image";
        setDraftPreviewBlob(f);
        const fn = modal.querySelector("#f-file-name");
        if (fn) fn.textContent = f.name;
        const tp = modal.querySelector("#f-type");
        if (tp) tp.value = d.mediaType;
        updateLivePreviewPane();
      });

      pane.querySelector("#live-sw").addEventListener("click", () => {
        state.livePreview = !state.livePreview;
        save();
        liveUpdate();
      });

      if (!d.file && d.mediaKey) syncDraftMediaFromKey(d.mediaKey);
      updateLivePreviewPane();
    } else if (state.modal === "settings") {
      modal.innerHTML = `
        <div class="mhead"><h2>⚙️ ${tUi("settings")}</h2><button class="x" data-close="1">✕</button></div>
        <div class="form">
          <label>${tUi("ytLang")}</label>
          <button type="button" class="picker-btn" data-picker="lang"><span>${esc(labelForCode(LANGS, state.lang))}</span><span>🔍 ▾</span></button>
          <label>${tUi("ytRegion")}</label>
          <button type="button" class="picker-btn" data-picker="region"><span>${esc(labelForCode(REGIONS, state.region))}</span><span>🔍 ▾</span></button>
          <label>${tUi("appLang")}</label>
          <select id="s-applang">
            ${APP_LANGS.map(([v, l]) => `<option value="${v}" ${state.appLang === v ? "selected" : ""}>${esc(l)}</option>`).join("")}
          </select>
          <label style="margin-top:12px;">${tUi("bgPauseOnPlay")}</label>
          <label class="tog" style="margin:4px 0 0 0;">
            <input type="checkbox" id="s-bgpause" ${state.bgPauseOnPlay ? "checked" : ""}>
            <span>${state.bgPauseOnPlay ? (state.appLang === "en" ? "On (pauses bg video while watching)" : "Açık (video oynarken arka plan durur)") : (state.appLang === "en" ? "Off (keeps playing in background)" : "Kapalı (video oynarken arka plan da oynar)")}</span>
          </label>
          <label style="margin-top:12px;">${tUi("sfxEnabled")}</label>
          <label class="tog" style="margin:4px 0 0 0;">
            <input type="checkbox" id="s-sfx" ${state.sfxEnabled ? "checked" : ""}>
            <span>${state.sfxEnabled ? (state.appLang === "en" ? "On" : "Açık") : (state.appLang === "en" ? "Off" : "Kapalı")}</span>
          </label>
          <label style="margin-top:12px;">${tUi("btnPosLabel")}</label>
          <select id="s-btnpos">
            <option value="top-right" ${state.btnPos === "top-right" ? "selected" : ""}>${tUi("posTopRight")}</option>
            <option value="top-left" ${state.btnPos === "top-left" ? "selected" : ""}>${tUi("posTopLeft")}</option>
            <option value="bottom-right" ${state.btnPos === "bottom-right" ? "selected" : ""}>${tUi("posBottomRight")}</option>
            <option value="bottom-left" ${state.btnPos === "bottom-left" ? "selected" : ""}>${tUi("posBottomLeft")}</option>
            <option value="mid-right" ${state.btnPos === "mid-right" ? "selected" : ""}>${tUi("posMidRight")}</option>
            <option value="mid-left" ${state.btnPos === "mid-left" ? "selected" : ""}>${tUi("posMidLeft")}</option>
          </select>
          <label style="margin-top:12px;">${tUi("menuAnimLabel")}</label>
          <select id="s-menuanim">
            <option value="slide" ${state.menuAnim === "slide" ? "selected" : ""}>${tUi("animSlide")}</option>
            <option value="neon" ${state.menuAnim === "neon" ? "selected" : ""}>${tUi("animNeon")}</option>
            <option value="zoom" ${state.menuAnim === "zoom" ? "selected" : ""}>${tUi("animZoom")}</option>
            <option value="bounce" ${state.menuAnim === "bounce" ? "selected" : ""}>${tUi("animBounce")}</option>
            <option value="glow" ${state.menuAnim === "glow" ? "selected" : ""}>${tUi("animGlow")}</option>
            <option value="glitch" ${state.menuAnim === "glitch" ? "selected" : ""}>${tUi("animGlitch")}</option>
            <option value="none" ${state.menuAnim === "none" ? "selected" : ""}>${tUi("animNone")}</option>
          </select>
          <label style="margin-top:12px;">${tUi("cardAnimLabel")}</label>
          <label class="tog" style="margin:4px 0 0 0;">
            <input type="checkbox" id="s-cardanim" ${state.cardAnimEnabled ? "checked" : ""}>
            <span>${tUi("cardAnimOn")}</span>
          </label>
          <select id="s-cardstyle" style="margin-top:6px;">
            <option value="neon" ${state.cardAnimStyle === "neon" ? "selected" : ""}>${tUi("cAnimNeon")}</option>
            <option value="zoom" ${state.cardAnimStyle === "zoom" ? "selected" : ""}>${tUi("cAnimZoom")}</option>
            <option value="lift" ${state.cardAnimStyle === "lift" ? "selected" : ""}>${tUi("cAnimLift")}</option>
            <option value="pulse" ${state.cardAnimStyle === "pulse" ? "selected" : ""}>${tUi("cAnimPulse")}</option>
            <option value="tilt" ${state.cardAnimStyle === "tilt" ? "selected" : ""}>${tUi("cAnimTilt")}</option>
            <option value="tilt3d" ${state.cardAnimStyle === "tilt3d" ? "selected" : ""}>${tUi("cAnimTilt3d")}</option>
            <option value="depth" ${state.cardAnimStyle === "depth" ? "selected" : ""}>${tUi("cAnimDepth")}</option>
            <option value="spotlight" ${state.cardAnimStyle === "spotlight" ? "selected" : ""}>${tUi("cAnimSpotlight")}</option>
            <option value="parallax" ${state.cardAnimStyle === "parallax" ? "selected" : ""}>${tUi("cAnimParallax")}</option>
            <option value="magnet" ${state.cardAnimStyle === "magnet" ? "selected" : ""}>${tUi("cAnimMagnet")}</option>
            <option value="rainbow" ${state.cardAnimStyle === "rainbow" ? "selected" : ""}>${tUi("cAnimRainbow")}</option>
            <option value="flip" ${state.cardAnimStyle === "flip" ? "selected" : ""}>${tUi("cAnimFlip")}</option>
            <option value="swing" ${state.cardAnimStyle === "swing" ? "selected" : ""}>${tUi("cAnimSwing")}</option>
            <option value="jelly" ${state.cardAnimStyle === "jelly" ? "selected" : ""}>${tUi("cAnimJelly")}</option>
            <option value="float" ${state.cardAnimStyle === "float" ? "selected" : ""}>${tUi("cAnimFloat")}</option>
          </select>
          <div class="hint" style="margin-top:8px;">${tUi("cardPreviewHint")}</div>
          <div class="pvgrid" id="pvgrid"><div class="pvcard"><div class="pvth"></div><div class="pvl"></div><div class="pvl s"></div></div><div class="pvcard"><div class="pvth"></div><div class="pvl"></div><div class="pvl s"></div></div><div class="pvcard"><div class="pvth"></div><div class="pvl"></div><div class="pvl s"></div></div></div>
          <style id="pvcss"></style>
          <label style="margin-top:10px;">${tUi("cardIntensity")}: <span id="s-cardint-v">${state.cardAnimIntensity}</span>%</label>
          <input type="range" id="s-cardint" min="30" max="160" value="${state.cardAnimIntensity}">
          <label>${tUi("cardSpeed")}: <span id="s-cardspd-v">${state.cardAnimSpeed}</span>%</label>
          <input type="range" id="s-cardspd" min="40" max="200" value="${state.cardAnimSpeed}">
          <label>${tUi("cardColor")}</label>
          <div style="display:flex;gap:8px;align-items:center;">
            <input type="color" id="s-cardcolor" value="${state.cardAnimColor || (getTheme(state.theme) && getTheme(state.theme).accent) || "#22d3ee"}">
            <button type="button" id="s-cardcolor-reset" style="padding:6px 10px;border-radius:8px;border:1px solid var(--bd);background:transparent;color:inherit;cursor:pointer;font-size:12px;">${tUi("cardColorReset")}</button>
          </div>
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
            <button type="button" id="s-export-theme" style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:inherit;cursor:pointer;font-size:12px;">📤 ${tUi("themeExport")}</button>
            <button type="button" id="s-import-theme" style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:inherit;cursor:pointer;font-size:12px;">📥 ${tUi("themeImport")}</button>
          </div>
        </div>
        ${state.confirmReset ? `
          <div class="confirm">${tUi("resetConfirm")}
            <div class="actions">
              <button class="primary" data-reset-yes="1">${tUi("resetYes")}</button>
              <button data-reset-no="1">${tUi("resetNo")}</button>
            </div>
          </div>` : `
          <div class="actions">
            <button class="icon" data-reset="1" title="Sıfırla">♻️</button>
            <button class="primary" data-restart="1">🔄 ${tUi("restart")}</button>
          </div>`}`;
      modal.querySelector("#s-applang").addEventListener("change", (e) => {
        state.appLang = e.target.value;
        save();
        render();
        renderModal();
      });
      modal.querySelector("#s-bgpause").addEventListener("change", (e) => {
        state.bgPauseOnPlay = !!e.target.checked;
        save();
        syncBgVideoPlayback();
        render();
        renderModal();
      });
      modal.querySelector("#s-sfx").addEventListener("change", (e) => {
        state.sfxEnabled = !!e.target.checked;
        save();
        if (state.sfxEnabled) playClickSfx();
        renderModal();
      });
      modal.querySelector("#s-btnpos").addEventListener("change", (e) => {
        state.btnPos = e.target.value;
        save();
        playClickSfx();
        window.renkoraKeepFabAlive && window.renkoraKeepFabAlive();
      });
      modal.querySelector("#s-menuanim").addEventListener("change", (e) => {
        state.menuAnim = e.target.value;
        save();
        playClickSfx();
        render();
      });
      modal.querySelector("#s-cardanim").addEventListener("change", (e) => {
        state.cardAnimEnabled = !!e.target.checked;
        save();
        playClickSfx();
        applyPage();
        renderModal();
      });
      modal.querySelector("#s-cardstyle").addEventListener("change", (e) => {
        state.cardAnimStyle = e.target.value;
        save();
        playClickSfx();
        if (typeof applyPage === "function") applyPage();
        if (typeof pageStyle !== "undefined" && typeof buildPageCSS === "function") pageStyle.textContent = buildPageCSS();
      });
      {
        const pvu = () => { try { updatePreviewCSS(); } catch (e) {} };
        modal.querySelector("#s-cardstyle").addEventListener("change", pvu);
        const bindR = (id, key, vid) => {
          const r = modal.querySelector(id), v = modal.querySelector(vid);
          r.addEventListener("input", () => { state[key] = +r.value; v.textContent = r.value; applyPage(); pvu(); });
          r.addEventListener("change", () => { save(); });
        };
        bindR("#s-cardint", "cardAnimIntensity", "#s-cardint-v");
        bindR("#s-cardspd", "cardAnimSpeed", "#s-cardspd-v");
        const cc = modal.querySelector("#s-cardcolor");
        cc.addEventListener("input", () => { state.cardAnimColor = cc.value; applyPage(); pvu(); });
        cc.addEventListener("change", () => { save(); });
        modal.querySelector("#s-cardcolor-reset").addEventListener("click", () => { state.cardAnimColor = ""; save(); applyPage(); renderModal(); });
        pvu(); startPreviewLoop();
      }
      modal.querySelector("#s-export-theme").addEventListener("click", () => {
        try {
          const activeCustom = (state.custom || []).find(c => c.id === state.theme) || (state.custom || [])[0] || { id: state.theme, name: state.theme };
          const payload = JSON.stringify(activeCustom, null, 2);
          const blob = new Blob([payload], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "renkora-theme.json";
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (err) {}
      });
      modal.querySelector("#s-import-theme").addEventListener("click", () => {
        const inp = document.createElement("input");
        inp.type = "file";
        inp.accept = ".json,application/json";
        inp.onchange = () => {
          const f = inp.files && inp.files[0];
          if (!f) return;
          const r = new FileReader();
          r.onload = () => {
            try {
              const obj = JSON.parse(String(r.result || "{}"));
              if (!obj || typeof obj !== "object") return;
              const id = "imp_" + Date.now();
              const item = Object.assign({}, obj, { id, name: obj.name || "Imported Theme" });
              state.custom = Array.isArray(state.custom) ? state.custom.concat([item]) : [item];
              state.theme = id;
              save();
              applyPage();
              applyMedia();
              render();
              renderModal();
            } catch (err) {}
          };
          r.readAsText(f);
        };
        inp.click();
      });
    } else {
      modal.innerHTML = "";
    }
  }

  function downscaleImage(src) {
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => {
        try {
          const w = 240, h = Math.max(1, Math.round(w * im.naturalHeight / Math.max(1, im.naturalWidth)));
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          c.getContext("2d").drawImage(im, 0, 0, w, h);
          res(c.toDataURL("image/jpeg", 0.7));
        } catch (e) { res(""); }
      };
      im.onerror = () => res("");
      im.src = src;
    });
  }
  async function makeThumb(file, type) {
    try {
      if (type === "video") {
        const pv = modal.querySelector("#live-stage video");
        if (pv && pv.readyState >= 2 && pv.videoWidth) {
          const w = 240, h = Math.max(1, Math.round(w * pv.videoHeight / pv.videoWidth));
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          c.getContext("2d").drawImage(pv, 0, 0, w, h);
          return c.toDataURL("image/jpeg", 0.7);
        }
        const u = URL.createObjectURL(file);
        try { return (await videoFrame(u)) || ""; } finally { URL.revokeObjectURL(u); }
      }
      const u = URL.createObjectURL(file);
      try { return await downscaleImage(u); } finally { URL.revokeObjectURL(u); }
    } catch (e) { return ""; }
  }
  async function saveDraft() {
    const d = state.draft;
    const id = d.id || ("c" + Date.now());
    let media = null, thumb = "";
    if (d.mediaType !== "none") {
      if (d.file) {
        try { await idbPut("m" + id, d.file); media = { type: d.mediaType, key: "m" + id }; thumb = await makeThumb(d.file, d.mediaType); } catch (e) {}
      } else if (d.mediaKey) {
        media = { type: d.mediaType, key: d.mediaKey };
        thumb = d.thumb || "";
      }
    } else if (d.mediaKey) { idbDel(d.mediaKey); }
    const th = { id, name: d.name.trim() || tUi("newTheme"), bg: d.bg, raised: d.raised, fg: d.fg, accent: d.accent,
      dim: d.dim / 100, blur: d.blur, mediaOpacity: d.opacity / 100, surface: d.surface / 100, bar: d.bar / 100, media };
    if (thumb) th.thumb = thumb;
    const i = state.custom.findIndex(x => x.id === id);
    if (i >= 0) state.custom[i] = th; else state.custom.push(th);
    state.theme = id; state.modal = "themes"; state.draft = null; state.prevTheme = null;
    setDraftPreviewBlob(null);
    applyPage(); applyMedia(); save(); renderModal();
  }

  overlay.addEventListener("click", (e) => {
    const pickerBtn = e.target.closest("[data-picker]");
    if (pickerBtn) {
      state.pickerMode = pickerBtn.dataset.picker;
      state.pickerQuery = "";
      state.modal = "picker";
      renderModal();
      return;
    }
    const pickVal = e.target.closest("[data-pick-val]");
    if (pickVal) {
      const val = pickVal.dataset.pickVal;
      if (state.pickerMode === "region") {
        state.region = val;
        setLocale("gl", val);
        save();
        state.modal = "settings";
        renderModal();
      } else if (state.pickerMode === "lang") {
        state.lang = val;
        setLocale("hl", val);
        save();
        state.modal = "settings";
        renderModal();
      } else if (state.pickerMode === "subLang") {
        state.subLang = val;
        state.subEnabled = true;
        save();
        sendSubtitles();
        render();
        state.modal = null;
        renderModal();
      }
      return;
    }
    if (e.target === overlay && state.modal === "edit") return;
    if (e.target === overlay || e.target.closest("[data-close]")) {
      if (state.modal === "picker") {
        state.modal = state.pickerMode === "subLang" ? null : "settings";
        renderModal();
        return;
      }
      endEdit(); state.confirmReset = false; state.modal = null; renderModal(); return;
    }
    if (e.target.closest("[data-restart]")) { location.reload(); return; }
    if (e.target.closest("[data-reset]")) { state.confirmReset = true; renderModal(); return; }
    if (e.target.closest("[data-reset-no]")) { state.confirmReset = false; renderModal(); return; }
    if (e.target.closest("[data-reset-yes]")) { resetAll(); state.confirmReset = false; renderModal(); return; }
    const ed = e.target.closest("[data-edit]");
    if (ed) {
      const t = state.custom.find(x => x.id === ed.dataset.edit);
      if (!t) return;
      state.draft = newDraft(t);
      state.prevTheme = state.theme;
      state.theme = t.id;
      applyPage(); applyMedia();
      state.modal = "edit"; renderModal(); return;
    }
    if (e.target.closest("[data-new]")) { state.draft = newDraft(null); state.modal = "edit"; renderModal(); return; }
    const pk = e.target.closest("[data-pick]");
    if (pk) { state.theme = pk.dataset.pick; applyPage(); applyMedia(); save(); modal.querySelector("#grid").innerHTML = gridHTML(); hydrateThumbs(); return; }
    if (e.target.closest("[data-cancel]")) { endEdit(); state.modal = "themes"; renderModal(); return; }
    if (e.target.closest("[data-save]")) { saveDraft(); return; }
    if (e.target.closest("[data-del]")) {
      const d = state.draft;
      const t = state.custom.find(x => x.id === d.id);
      if (t && t.media && t.media.key) idbDel(t.media.key);
      deletedIds.add(d.id);
      state.custom = state.custom.filter(x => x.id !== d.id);
      state.draft = null;
      setDraftPreviewBlob(null);
      state.theme = state.prevTheme && state.prevTheme !== d.id ? state.prevTheme : "default";
      state.prevTheme = null;
      state.modal = "themes";
      applyPage(); applyMedia(); save(); renderModal();
    }
  });

  function readPref() {
    const c = document.cookie.split("; ").find(x => x.startsWith("PREF="));
    const map = new Map();
    (c ? c.slice(5) : "").split("&").forEach(p => {
      if (!p) return;
      const i = p.indexOf("=");
      map.set(i < 0 ? p : p.slice(0, i), i < 0 ? "" : p.slice(i + 1));
    });
    return map;
  }
  function writePref(map) {
    const val = [...map].map(([k, v]) => `${k}=${v}`).join("&");
    const dom = /(^|\.)youtube\.com$/.test(location.hostname) ? "; domain=.youtube.com" : "";
    const sec = location.protocol === "https:" ? "; secure" : "";
    document.cookie = `PREF=${val}${dom}; path=/; max-age=31536000; samesite=lax${sec}`;
  }
  function setLocale(key, value) {
    try { const m = readPref(); if (value) m.set(key, value); else m.delete(key); writePref(m); } catch (e) {}
  }
  function ensureLocale() {
    try {
      const m = readPref(); let changed = false;
      if (state.lang && m.get("hl") !== state.lang) { m.set("hl", state.lang); changed = true; }
      if (state.region && m.get("gl") !== state.region) { m.set("gl", state.region); changed = true; }
      if (changed) writePref(m);
    } catch (e) {}
  }

  function resetAll() {
    if (state.lang) setLocale("hl", "");
    if (state.region) setLocale("gl", "");
    Object.assign(state, DEFAULTS);
    state.draft = null; state.prevTheme = null;
    setDraftPreviewBlob(null);
    sendQuality(); sendSubtitles(); applyPage(); applyMedia(); save(); render();
  }

  function sendQuality() {
    window.postMessage({ __ozgun: "q", value: state.quality === "auto" ? 0 : +state.quality }, "*");
  }
  function sendSubtitles() {
    window.postMessage({
      __ozgun: "sub",
      enabled: !!state.subEnabled,
      lang: state.subLang || "tr",
      autoEnable: !!state.subAutoCc
    }, "*");
  }
  window.addEventListener("message", (e) => {
    if (e.source === window && e.data && e.data.__ozgun === "ready") {
      sendQuality();
      sendSubtitles();
    }
  });

  /* ---------- Arka plan videosu performans kontrolü ---------- */
  
  
  /* ---------- Tıklama & Kapanma Ses Efektleri (Web Audio API) ---------- */
  let _audioCtx = null;
  function getAudioCtx() {
    try {
      if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (_audioCtx.state === "suspended") _audioCtx.resume().catch(() => {});
      return _audioCtx;
    } catch (e) { return null; }
  }
  function playClickSfx() {
    if (!state.sfxEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.055);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.085);
    } catch (e) {}
  }
  function playCloseSfx() {
    if (!state.sfxEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(480, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {}
  }

  /* ---------- Uygulama butonu konumlandırma ---------- */
  function applyBtnPosition() {
    const btn = (typeof fab !== "undefined" && fab) || (shadow && shadow.querySelector(".fab"));
    if (!btn) return;
    const pos = state.btnPos || "bottom-left";
    btn.style.position = "fixed";
    btn.style.zIndex = "2147483647";
    btn.style.top = "auto";
    btn.style.bottom = "auto";
    btn.style.left = "auto";
    btn.style.right = "auto";
    btn.style.transform = "";
    if (pos === "top-right") { btn.style.top = "68px"; btn.style.right = "16px"; }
    else if (pos === "top-left") { btn.style.top = "68px"; btn.style.left = "16px"; }
    else if (pos === "bottom-right") { btn.style.bottom = "20px"; btn.style.right = "16px"; }
    else if (pos === "bottom-left") { btn.style.bottom = "20px"; btn.style.left = "16px"; }
    else if (pos === "mid-right") { btn.style.top = "50%"; btn.style.right = "16px"; btn.style.transform = "translateY(-50%)"; }
    else if (pos === "mid-left") { btn.style.top = "50%"; btn.style.left = "16px"; btn.style.transform = "translateY(-50%)"; }
  }

  function syncBgVideoPlayback() {
    if (!bgEl) return;
    const bgMedia = bgEl.firstChild;
    if (!bgMedia || bgMedia.tagName !== "VIDEO") return;
    if (document.hidden) {
      try { bgMedia.pause(); } catch (e) {}
      return;
    }
    if (state.bgPauseOnPlay) {
      const ytPlayer = document.getElementById("movie_player");
      const ytVideo = ytPlayer && ytPlayer.querySelector("video.html5-main-video");
      const ytPlaying = ytVideo && !ytVideo.paused && !ytVideo.ended && ytVideo.readyState > 1;
      if (ytPlaying) {
        try { bgMedia.pause(); } catch (e) {}
        return;
      }
    }
    if (bgMedia.paused) {
      bgMedia.play().catch(() => {});
    }
  }
  document.addEventListener("visibilitychange", syncBgVideoPlayback);
  setInterval(syncBgVideoPlayback, 600);

  /* tam ekranda Renkora butonunu gizle */
  function syncFullscreenHide() {
    let fs = false;
    try {
      fs = !!(document.fullscreenElement || document.webkitFullscreenElement ||
        document.querySelector("#movie_player.ytp-fullscreen, .html5-video-player.ytp-fullscreen, ytd-watch-flexy[fullscreen]"));
    } catch (e) {}
    try {
      if (fs) { host.style.setProperty("display", "none", "important"); if (state.open) togglePanel(false); }
      else if (host.style.getPropertyPriority("display") === "important") host.style.setProperty("display", "block");
    } catch (e) {}
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, syncFullscreenHide));
  setInterval(syncFullscreenHide, 400);

  
  function ensureFabButton() { return (window.renkoraKeepFabAlive && window.renkoraKeepFabAlive()); }

  /* ---------- Otomatik tema ---------- */
  function autoThemeTick() {
    if (!state.autoTheme) return;
    const h = new Date().getHours(), ds = +state.autoDayStart, ns = +state.autoNightStart;
    const night = ns > ds ? (h >= ns || h < ds) : (h >= ns && h < ds);
    const per = night ? "night" : "day";
    if (state.autoLast === per) return;
    state.autoLast = per;
    const id = night ? state.autoNightTheme : state.autoDayTheme;
    if (id && id !== state.theme) {
      state.theme = id;
      try { applyPage(); applyMedia(); applyPanelColors(); if (state.open) render(); } catch (e) {}
    }
    save();
  }
  setInterval(autoThemeTick, 60000);

  /* ---------- Oynatıcı araçları ---------- */
  const rkStyle = document.createElement("style");
  rkStyle.textContent = `
    #rkn-tb { position: fixed; right: 16px; bottom: 16px; display: none; gap: 6px; flex-wrap: wrap; justify-content: flex-end; max-width: min(92vw, 440px);
      pointer-events: auto; background: rgba(20,20,22,.85); padding: 6px; border-radius: 14px; color: #fff; font: 12px system-ui, sans-serif; z-index: 5; }
    #rkn-tb .g { display: flex; gap: 4px; align-items: center; }
    #rkn-tb button { border: 0; border-radius: 9px; padding: 7px 10px; background: rgba(255,255,255,.14); color: #fff; cursor: pointer; font-size: 12px; }
    #rkn-tb button.on { background: var(--rk-ac, #22d3ee); color: #000; }
    #rkn-toast { position: fixed; left: 50%; bottom: 90px; transform: translateX(-50%); display: none; align-items: center; gap: 10px; pointer-events: auto;
      background: rgba(20,20,22,.92); color: #fff; padding: 10px 14px; border-radius: 12px; font: 14px system-ui, sans-serif; z-index: 6; max-width: 90vw; }
    #rkn-toast button { border: 0; border-radius: 8px; padding: 5px 10px; background: var(--rk-ac, #22d3ee); color: #000; cursor: pointer; }
    .content select { width: 100%; padding: 9px; border-radius: 10px; border: 1px solid rgba(128,128,128,.4); background: rgba(128,128,128,.12); color: inherit; font-size: 14px; margin-bottom: 8px; }
    .content select option { color: #111; background: #fff; }`;
  root.appendChild(rkStyle);
  const tb = document.createElement("div"); tb.id = "rkn-tb"; root.appendChild(tb);
  const toastEl = document.createElement("div"); toastEl.id = "rkn-toast"; root.appendChild(toastEl);
  let toastTimer = 0;
  function showToast(msg, withOk, ms) {
    toastEl.innerHTML = "";
    const sp = document.createElement("span"); sp.textContent = msg; toastEl.appendChild(sp);
    if (withOk) { const b = document.createElement("button"); b.textContent = tUi("okBtn"); b.addEventListener("click", () => { toastEl.style.display = "none"; }); toastEl.appendChild(b); }
    toastEl.style.display = "flex";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.style.display = "none"; }, ms || 3500);
  }
  const getVideo = () => document.querySelector("video.html5-main-video") || document.querySelector("#movie_player video") || document.querySelector("video");
  const fmtT = (x) => { x = Math.max(0, Math.floor(x)); return Math.floor(x / 60) + ":" + String(x % 60).padStart(2, "0"); };
  let loopA = null, loopB = null, loopKey = "", boostPct = 100, actx = null, gainNode = null, boostEl = null, tbSig = "";

  function setBoost(pct) {
    const v = getVideo(); if (!v) return false;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (boostEl !== v) {
        const src = actx.createMediaElementSource(v);
        gainNode = actx.createGain(); src.connect(gainNode); gainNode.connect(actx.destination); boostEl = v;
      }
      gainNode.gain.value = pct / 100;
      if (actx.state === "suspended") actx.resume();
      boostPct = pct; return true;
    } catch (e) { return false; }
  }
  function takeShot() {
    const v = getVideo();
    try {
      if (!v || !v.videoWidth) throw new Error("no frame");
      const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext("2d").drawImage(v, 0, 0);
      c.toBlob((b) => {
        if (!b) { showToast(tUi("toolFail")); return; }
        const a = document.createElement("a"); a.href = URL.createObjectURL(b);
        const d = new Date(); a.download = "renkora-" + d.toTimeString().slice(0, 8).replace(/:/g, "") + ".png";
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }, "image/png");
    } catch (e) { showToast(tUi("toolFail")); }
  }
  tb.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-t]"); if (!b) return;
    const v = getVideo(); if (!v) return;
    const k = b.dataset.t;
    if (k === "rate") v.playbackRate = +b.dataset.v;
    else if (k === "a") { loopA = v.currentTime; if (loopB !== null && loopB <= loopA) loopB = null; }
    else if (k === "b") { if (loopA === null) loopA = 0; if (v.currentTime > loopA) loopB = v.currentTime; }
    else if (k === "x") { loopA = loopB = null; }
    else if (k === "shot") takeShot();
    else if (k === "boost") { const L = [100, 150, 200, 300]; const nx = L[(L.indexOf(boostPct) + 1) % L.length]; if (!setBoost(nx)) showToast(tUi("toolFail")); }
    else if (k === "pip") { try { if (document.pictureInPictureElement) document.exitPictureInPicture(); else v.requestPictureInPicture(); } catch (e2) { showToast(tUi("toolFail")); } }
    tbSig = ""; updateToolbar();
  });
  function updateToolbar() {
    const v = getVideo();
    const on = location.pathname === "/watch" && v && (state.tbSpeed || state.tbLoop || state.tbShot || state.tbBoost || state.tbPip);
    if (!on) { if (tb.style.display !== "none") tb.style.display = "none"; return; }
    const key = location.search;
    if (key !== loopKey) { loopKey = key; loopA = loopB = null; }
    const pipOk = !!document.pictureInPictureEnabled;
    const sig = JSON.stringify([state.tbSpeed, state.tbLoop, state.tbShot, state.tbBoost, state.tbPip && pipOk, Math.round(v.playbackRate * 100), loopA, loopB, boostPct, state.header, !!document.pictureInPictureElement]);
    tb.style.bottom = state.header === "bottom" ? "76px" : "16px";
    tb.style.display = "flex";
    if (sig === tbSig) return;
    tbSig = sig;
    const th = getTheme(state.theme); tb.style.setProperty("--rk-ac", (th && th.accent) || "#22d3ee");
    let h = "";
    if (state.tbSpeed) h += '<div class="g">' + [0.5, 1, 1.5, 2].map(r => `<button data-t="rate" data-v="${r}" class="${Math.abs(v.playbackRate - r) < 0.01 ? "on" : ""}">${r}x</button>`).join("") + "</div>";
    if (state.tbLoop) h += '<div class="g"><button data-t="a" class="' + (loopA !== null ? "on" : "") + '">A' + (loopA !== null ? " " + fmtT(loopA) : "") + '</button><button data-t="b" class="' + (loopB !== null ? "on" : "") + '">B' + (loopB !== null ? " " + fmtT(loopB) : "") + '</button><button data-t="x">✕</button></div>';
    if (state.tbShot) h += '<div class="g"><button data-t="shot">📷</button></div>';
    if (state.tbBoost) h += `<div class="g"><button data-t="boost" class="${boostPct > 100 ? "on" : ""}">🔊 ${boostPct}%</button></div>`;
    if (state.tbPip && pipOk) h += '<div class="g"><button data-t="pip">🗗</button></div>';
    tb.innerHTML = h;
  }
  setInterval(() => {
    try { updateToolbar(); } catch (e) {}
    try {
      const v = getVideo();
      if (state.tbLoop && v && loopA !== null && loopB !== null && v.currentTime >= loopB) v.currentTime = loopA;
    } catch (e) {}
  }, 150);

  /* ---------- İzleme süresi + mola hatırlatıcısı ---------- */
  let sessSec = 0, idleSec = 0, wtDirty = 0;
  setInterval(() => {
    try {
      const v = getVideo();
      const playing = !!(v && !v.paused && !v.ended && v.readyState > 2);
      const today = new Date().toISOString().slice(0, 10);
      if (!state.watchToday || state.watchToday.d !== today) state.watchToday = { d: today, s: 0 };
      if (playing) {
        idleSec = 0; sessSec += 5; state.watchToday.s += 5; wtDirty += 5;
        if (state.breakRemind && sessSec >= state.breakMin * 60) {
          sessSec = 0;
          showToast(state.breakMin + " " + tUi("breakMsg"), true, 12000);
        }
      } else {
        idleSec += 5; if (idleSec >= 600) sessSec = 0;
      }
      if (wtDirty >= 60) { wtDirty = 0; save(); }
    } catch (e) {}
  }, 5000);

function mount() { if (host && host.style) { host.style.display = 'block'; host.style.visibility = 'visible'; } document.documentElement.appendChild(host); window.renkoraKeepFabAlive && window.renkoraKeepFabAlive(); }
  applyPage(); render();
  try {
    chrome.storage.local.get("ozgunYT2", (r) => {
      if (r && r.ozgunYT2) PERSIST.forEach(k => { if (k in r.ozgunYT2) state[k] = r.ozgunYT2[k]; });
      applyPage(); applyMedia(); render(); mount(); sendQuality(); sendSubtitles(); ensureLocale(); autoThemeTick();
    });
  } catch (e) { mount(); sendQuality(); sendSubtitles(); }
})();
