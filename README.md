# HtStudio — Windows EXE (Electron)

HtStudio masaüstü (Windows) sürümü. Android APK'daki `assets/index.html` dosyasından türetilmiştir.

**Geliştirici:** Ender Arcane Studio (EAS)  
**İletişim:** enderarcanestudio@gmail.com

## Gereksinimler

- Node.js 18+
- Windows (EXE üretmek için) veya Linux/macOS (sadece geliştirme)

## Kurulum

```bash
cd htstudio-exe
npm install
```

## Çalıştırma (geliştirme)

```bash
npm start
```

## Windows EXE üretme

Windows makinede:

```bash
npm run dist:win
```

Çıktı: `dist/` klasöründe NSIS installer ve portable `.exe` oluşur.

## Mimari

- Electron tabanlı
- Renderer: Android APK'dan alınan `index.html` (tek dosya web uygulaması)
- Ana süreç ile renderer arasında IPC köprüsü için `preload.js` hazır (ileride genişletilebilir)

## Notlar

- Bu sürüm Android WebView uygulamasının doğrudan Electron sarmalamasıdır.
- Compile (APK/AAB/EXE) backend'leri Hugging Face Space üzerinde çalışmaya devam eder.
- "Edit Downloading GUI" ve yükleyici özelleştirme özellikleri henüz eklenmemiştir.

© Ender Arcane Studio
