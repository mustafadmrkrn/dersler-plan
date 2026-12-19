# Hocaly: iPhone ve iPad uygulaması

Mac'te şunlar gerekir: Xcode (güncel), Node.js 18+, CocoaPods (`brew install cocoapods`).

```bash
git pull
npm install
npm run ios      # web dosyalarını kopyalar, projeyi eşler ve Xcode'u açar
```

Xcode'da:
1. Sol listeden **App** projesine tıkla, **Signing & Capabilities** sekmesinde **Team** olarak kendi Apple Developer hesabını seç.
2. Bundle Identifier: `com.mustafadmrkrn.hocaly` (App Store Connect'te aynısı olmalı; değiştireceksen `capacitor.config.json` ve Xcode'da birlikte değiştir).
3. Üstten bir iPhone simülatörü seç, ▶ ile çalıştır.
4. Mağazaya göndermek için: **Product → Archive → Distribute App → App Store Connect**.

Web tarafında (index.html) bir şey değiştirince tekrar `npm run sync` çalıştır.
