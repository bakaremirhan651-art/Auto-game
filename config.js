/* ============================================================
   MODEL_CONFIG: Sketchfab modellerini buradan bağla.
   Dosyayı ./models/ klasörüne koy, adı aşağıdakiyle aynı olsun.
   Dosya yoksa oyun kendi (prosedürel) modelini kullanır.

   uzunluk : modelin en uzun yatay kenarı kaç metre olsun
   donus   : derece. Araba yan ya da ters duruyorsa 90 / 180 / -90 yaz.
             (Oyunda araçların burnu +X yönüne bakar.)
   boya    : (araçlar) rengi değişecek malzemenin adında geçen kelimeler
   ============================================================ */
window.MODEL_CONFIG = {
  klasor: './models/',
  /* Oyuncu aracı: önce glb denenir, olmazsa usdz, o da olmazsa yerleşik yedek */
  oyuncu: { glb: 'cars/FREE_BMW_M3_E30.glb', usdz: 'cars/FREE_BMW_M3_E30.usdz', uzunluk: 4.35 },
  araclar: {
    hatch:   { dosya: 'hatchback.glb', uzunluk: 3.9, donus: 0 },
    sedan:   { dosya: 'sedan.glb',     uzunluk: 4.4, donus: 0 },
    jdm:     { dosya: 'jdm.glb',       uzunluk: 4.4, donus: 0 },
    suv:     { dosya: 'suv.glb',       uzunluk: 4.6, donus: 0 },
    muscle:  { dosya: 'muscle.glb',    uzunluk: 4.9, donus: 0 },
    super:   { dosya: 'supercar.glb',  uzunluk: 4.6, donus: 0 },
    klasik:  { dosya: 'klasik.glb',    uzunluk: 4.3, donus: 0 },
    tosbaga: { dosya: 'beetle.glb',    uzunluk: 4.0, donus: 0 },
    minibus: { dosya: 'minibus.glb',   uzunluk: 4.5, donus: 0 },
    wagon:   { dosya: 'wagon.glb',     uzunluk: 4.6, donus: 0 }
  },
  boya: ['paint', 'body', 'boya', 'karoser', 'carpaint'],
  binalar: {
    servis:   { dosya: 'servis_dukkani.glb', uzunluk: 16, donus: 0 },
    showroom: { dosya: 'showroom.glb',       uzunluk: 24, donus: 0 },
    kulube:   { dosya: 'gise.glb',           uzunluk: 7,  donus: 0 }
  },
  proplar: {
    lift:    { dosya: 'lift.glb',    uzunluk: 5.65, donus: 0 },
    koltuk:  { dosya: 'koltuk.glb',  uzunluk: 3.2, donus: 0 },
    totem:   { dosya: 'totem.glb',   uzunluk: 2.4, donus: 0 },
    agac:    { dosya: 'agac.glb',    uzunluk: 4,   donus: 0 },
    varil:   { dosya: 'varil.glb',   uzunluk: 0.9, donus: 0 }
  }
};
