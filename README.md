# Usta Otomotiv

**Oyna:** https://bakaremirhan651-art.github.io/auto-game/


## Çalıştırma
- **Modelsiz:** `index.html` dosyasına çift tıkla. İnternet gerekmez.
- **GLB modellerinle:** tarayıcılar `file://` üzerinden model okutmaz; yerel sunucu gerekir.
  - Windows: `baslat.bat` · macOS/Linux: `sh baslat.sh` (Python 3 kurulu olmalı)
  - Sonra http://localhost:8000

## Klasörler
    index.html      sayfa
    config.js       MODEL_CONFIG (model adları, ölçü, yön)
    css/stil.css    arayüz
    js/doku-ses.js  prosedürel dokular, sesler
    js/araclar.js   yerleşik araç modelleri
    js/modeller.js  GLB yükleyici, ölçekleme, yedek sistemi
    js/dunya.js     ışık, mevsim, kamera
    js/sehir.js     galeri kompleksi, şehir, trafik
    js/oyun.js      servis, alım satım, modifiye, arayüz, kayıt
    js/surus.js     sürüş, yarış, ana döngü
    lib/            three.js r147, GLTFLoader, DRACOLoader (MIT)
    js/e30.js       BMW M3 E30 yükleyici ve modifiye bağlantıları
    models/         senin .glb dosyaların
    models/cars/    FREE_BMW_M3_E30.glb (veya .usdz)

## BMW M3 E30 modeli
"[FREE] BMW M3 E30" — Martin Trafas (Bexxie), CC BY 4.0
https://sketchfab.com/3d-models/free-bmw-m3-e30-ac3c7013434e403e8faff87948caf422
Lisans yapımcının adının anılmasını ister; oyunu paylaşırsan bu satırları koru.
Oyun içinde yapılan değişiklikler: ölçek ve hizalama, ön tekerleklerin düzeltilmesi, renk değiştirme.
BMW adı ve amblemi BMW AG'nin markasıdır.
