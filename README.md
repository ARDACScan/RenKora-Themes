# Renkora

**Türkçe** | [English](#english)

Renkora, YouTube'u kendi zevkine göre özelleştirmeni sağlayan açık kaynaklı bir tarayıcı eklentisidir.

> Bu proje YouTube veya Google ile bağlantılı değildir ve onlar tarafından onaylanmamıştır. YouTube, Google LLC'nin ticari markasıdır.

## Özellikler

- **Özel temalar:** Renk seç, fotoğraf veya video arka plan koy. Karartma, bulanıklık ve saydamlık ayarları ile canlı önizleme var.
- **Tema içe / dışa aktarma** (JSON).
- **Kalite kilidi:** Seçtiğin video kalitesi (örn. 1080p) her videoda korunur.
- **Altyazı otomatik çevirisi.**
- **Shorts, yorumlar ve yandaki videoları** gizleme / gösterme.
- **Yerleşim:** Üst çubuğu alta, kenar çubuğunu sağa alma.
- **YouTube dili ve konumu** (YouTube'un kendi tercih çerezi üzerinden).
- Özelleştirilebilir menü, animasyonlar, ses efektleri ve buton konumu.
- Türkçe ve İngilizce arayüz.

## Kurulum (Chrome, Edge, Opera, Brave, Yandex)

1. Bu sayfada **Code > Download ZIP** ile projeyi indir ve bir klasöre çıkar.
2. Tarayıcında eklentiler sayfasını aç (`chrome://extensions`, Opera için `opera://extensions`, Yandex için `browser://extensions`).
3. **Geliştirici modu**'nu aç.
4. **Paketlenmemiş öğe yükle** (Load unpacked) ile `manifest.json` dosyasının bulunduğu klasörü seç.
5. YouTube'u aç ve sayfayı yenile. Sol altta menü butonu görünür.

## Gizlilik

Renkora veri toplamaz, hiçbir sunucuya istek göndermez ve uzak kod çalıştırmaz. Ayarlarının hepsi tarayıcında yerel olarak saklanır. Eklenti yalnızca `storage` iznini kullanır ve yalnızca `youtube.com` sayfalarında çalışır.

## Bilinen sınırlar

- YouTube sayfa yapısını sık değiştirir. Bir özellik bir gün çalışmazsa bir *issue* aç.
- Konum ayarı bir VPN değildir. YouTube'un kendi ülke tercihini değiştirir, ülke kısıtlı videoları açmaz.

## Katkı

Hata bildirimi ve öneriler için *Issues*, kod katkısı için *Pull request* açabilirsin.

## Lisans

[MIT](LICENSE)

---

## English

Renkora is an open-source browser extension that lets you customize YouTube.

> This project is not affiliated with or endorsed by YouTube or Google. YouTube is a trademark of Google LLC.

### Features

- **Custom themes:** pick colors, add a photo or video background, with dim, blur and opacity controls and a live preview.
- **Theme import / export** (JSON).
- **Quality lock:** keeps your chosen video quality (e.g. 1080p) on every video.
- **Auto-translate subtitles.**
- Show / hide **Shorts, comments and related videos**.
- **Layout:** move the top bar to the bottom and the sidebar to the right.
- **YouTube language and location** (via YouTube's own preference cookie).
- Customizable menu, animations, sound effects and button position.
- Turkish and English interface.

### Install (Chrome, Edge, Opera, Brave, Yandex)

1. Click **Code > Download ZIP** on this page and extract it.
2. Open your browser's extensions page (`chrome://extensions`, `opera://extensions`, `browser://extensions` for Yandex).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the folder that contains `manifest.json`.
5. Open YouTube and refresh the page. A menu button appears at the bottom left.

### Privacy

Renkora collects no data, makes no network requests and runs no remote code. All settings are stored locally in your browser. It only uses the `storage` permission and only runs on `youtube.com` pages.

### Known limits

- YouTube changes its page structure often. If a feature stops working, please open an issue.
- The location setting is not a VPN. It changes YouTube's own country preference and does not unlock country-restricted videos.

### Contributing

Use *Issues* for bug reports and suggestions, and *Pull requests* for code contributions.

### License

[MIT](LICENSE)
