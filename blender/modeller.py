"""Oyun için lift platformu ve bekleme koltuğu üretir (models/lift.glb, models/koltuk.glb).
Kullanım:  blender -b -P modeller.py
DİKKAT: açık Blender sahnesini temizler."""
import bpy, math, os, sys
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from ortak import KOK, argumanlar
klasor, = argumanlar(os.path.join(KOK, 'models'))

def malzeme(ad, hex_, metal=0.0, puruz=0.5):
    m = bpy.data.materials.new(ad)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    dogrusal = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    b.inputs['Base Color'].default_value = (*[dogrusal(int(hex_[i:i+2], 16) / 255) for i in (0, 2, 4)], 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = puruz
    return m

def kutu(ad, boyut, yer, m, pah=.02, donus=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=yer, rotation=donus)
    o = bpy.context.object
    o.name = ad
    o.scale = boyut
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(m)
    if pah:
        b = o.modifiers.new('pah', 'BEVEL'); b.width = pah; b.segments = 3
        bpy.ops.object.shade_smooth()
    return o

def silindir(ad, r, h, yer, m, donus=(0, 0, 0), kenar=24):
    bpy.ops.mesh.primitive_cylinder_add(vertices=kenar, radius=r, depth=h, location=yer, rotation=donus)
    o = bpy.context.object; o.name = ad; o.data.materials.append(m)
    return o

def yaz(dosya):
    yol = os.path.join(klasor, dosya)
    bpy.ops.export_scene.gltf(filepath=yol, export_format='GLB', export_yup=True, export_apply=True)
    print('YAZILDI', yol)

def lift():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    celik = malzeme('celik', '3a6ea8', .7, .35)
    koyu = malzeme('koyu', '2a2f38', .6, .5)
    sari = malzeme('sari', 'f5c838', .1, .45)
    lastik = malzeme('lastik', '15161a', 0, .9)
    for y in (-.85, .85):
        kutu('yol', (4.8, .72, .14), (0, y, .10), celik)
        for i in range(24):  # kaymaz dişler
            kutu('dis', (.07, .56, .025), (-2.2 + i * .19, y, .178), koyu, .008)
        for k in (-.38, .38):
            kutu('kenar', (4.8, .06, .11), (0, y + k, .20), sari, .012)
        for yon in (-1, 1):  # rampalar
            kutu('rampa', (.46, .72, .05), (yon * 2.6, y, .085), koyu, .01, (0, yon * math.radians(14), 0))
            silindir('mentese', .045, .74, (yon * 2.39, y, .14), sari, (math.pi / 2, 0, 0))
    for x in (-1.3, 1.3):
        kutu('travers', (.28, 1.1, .08), (x, 0, .08), koyu)
        silindir('piston', .11, .09, (x, 0, .14), lastik)
    yaz('lift.glb')

def koltuk():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    deri = malzeme('deri', '8a4f28', 0, .42)
    dikis = malzeme('deri_koyu', '5e3418', 0, .55)
    krom = malzeme('krom', 'd5d9e0', 1, .18)
    # ön yüz Blender'da -Y (dışa aktarınca oyunda +Z)
    kutu('taban', (3.16, 1.06, .22), (0, 0, .27), dikis, .06)
    for i in (-1, 0, 1):
        kutu('minder', (.92, .92, .2), (i * .94, -.06, .47), deri, .08)
        kutu('sirt', (.92, .28, .66), (i * .94, .38, .86), deri, .12, (math.radians(-8), 0, 0))
        for k in (-.22, .22):
            silindir('dugme', .032, .03, (i * .94 + k, .215, .92), dikis, (math.radians(82), 0, 0), 14)
    for x in (-1.56, 1.56):
        kutu('kolcak', (.3, 1.14, .56), (x, 0, .55), deri, .13)
    kutu('arka', (3.2, .2, .78), (0, .54, .62), dikis, .07)
    for x in (-1.45, 1.45):
        for y in (-.42, .42):
            silindir('ayak', .045, .17, (x, y, .085), krom)
    yaz('koltuk.glb')

lift()
koltuk()
