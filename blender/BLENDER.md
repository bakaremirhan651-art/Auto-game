# Blender rehberi

## Betikleri çalıştırma
Oyun klasöründe, komut satırından (Blender 5.3 modülüyle denendi):

    blender -b -P blender/modeller.py        # models/lift.glb ve models/koltuk.glb
    blender -b -P blender/bmw_hazirla.py     # models/cars/FREE_BMW_M3_E30_hazir.glb

`blender` komutu bulunmazsa Blender'ın tam yolunu yaz
(Windows: "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe").
Betikler açık sahneyi temizler.

## Kendi modelini oyuna eklemek
1. **Ölçü:** metre kullan. Oyun en uzun yatay kenarı config.js'teki `uzunluk` değerine ölçekler.
2. **Yön:** araçların burnu Blender'da **+X** olsun. Koltuk gibi eşyaların ön yüzü **-Y** olsun.
   Yanlışsa Blender'da döndürmek yerine config.js'te `donus` (90, 180, -90) da yazabilirsin.
3. **Uygula:** tümünü seç, `Ctrl+A` > All Transforms.
4. **Malzeme:** Principled BSDF kullan. Boyanacak araç malzemesinin adında
   `paint`, `body`, `boya`, `karoser` ya da `carpaint` geçsin.
5. **Dışa aktar:** File > Export > glTF 2.0; Format: **glTF Binary (.glb)**, **+Y Up** açık,
   Apply Modifiers açık.
6. **Yerleştir:** dosyayı `models/` klasörüne, config.js'teki adla koy
   (ör. `sedan.glb`, `lift.glb`, `koltuk.glb`). Oyunu `baslat.bat` / `baslat.sh` ile aç.

Müşteri araçlarının GLB modellerinde yalnızca boya ve neon değişir; tekerlekler dönmez.
BMW'nin özel bağlantıları malzeme adlarına dayanır (BMW_E30_M3_PAINT, BMW_E30_M3_RIM,
Brembo_Calipers, BMW_E30_M3_TAILLIGHT_REFLECTOR ...); bu adları değiştirme.

BMW modeli: "[FREE] BMW M3 E30", Martin Trafas (Bexxie), CC BY 4.0. Değiştirilmiş kopyayı
paylaşırsan adını an ve değiştirdiğini belirt.
