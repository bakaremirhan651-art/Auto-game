"""BMW M3 E30 modelini Blender'da hazırlar:
   görünmez logo düzlemlerini siler, dönük ön tekerlekleri düzeltir, her tekerleği
   kendi merkezli boş nesneye bağlar, 4,35 m'ye ölçekler, lastikleri zemine oturtur.
Kullanım:  blender -b -P bmw_hazirla.py -- giris.glb cikis.glb
DİKKAT: açık Blender sahnesini temizler."""
import bpy, math, os, sys
from mathutils import Matrix, Vector
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from ortak import KOK, argumanlar
giris, cikis = argumanlar(os.path.join(KOK, 'models/cars/FREE_BMW_M3_E30.glb'),
                          os.path.join(KOK, 'models/cars/FREE_BMW_M3_E30_hazir.glb'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=giris)
sahne = bpy.context.scene

meshler = [o for o in sahne.objects if o.type == 'MESH']
malz = lambda o: o.active_material.name if o.active_material else ''
def kose(objeler):
    bpy.context.view_layer.update()
    n = [o.matrix_world @ v.co for o in objeler for v in o.data.vertices]
    return Vector([min(p[i] for p in n) for i in range(3)]), Vector([max(p[i] for p in n) for i in range(3)])
merkez = lambda o: sum(kose([o]), Vector()) / 2

# hiyerarşiyi düzleştir, görünmez düzlemleri sil
dunya = {o: o.matrix_world.copy() for o in meshler}
for o in meshler:
    o.parent = None
    o.matrix_world = dunya[o]
silinecek = [o for o in sahne.objects if o.type != 'MESH' or malz(o).startswith('Logo_Plane')]
meshler = [o for o in meshler if o not in silinecek]
for o in silinecek:
    bpy.data.objects.remove(o)

lastikler = [o for o in meshler if 'TIRE' in malz(o).upper()]
if len(lastikler) != 4:
    raise SystemExit('4 lastik bekleniyordu, bulunan: %d' % len(lastikler))
merkezler = [merkez(o) for o in lastikler]
alt, ust = kose(meshler)
uzun = 0 if ust.x - alt.x > ust.y - alt.y else 1  # aracın uzun ekseni
far = next((o for o in meshler if 'HEADLIGHT' in malz(o).upper()), None)
on_isaret = 1 if far is None or merkez(far)[uzun] > (alt[uzun] + ust[uzun]) / 2 else -1

# tekerlek parçalarını ayır, dönüklüğü sıfırla
gruplar = [[] for _ in merkezler]
for o in meshler:
    if not any(k in malz(o).upper() for k in ('TIRE', '_RIM', 'BRAKE_DISC', 'CALIPER')):
        continue
    c = merkez(o)
    i = min(range(4), key=lambda k: (merkezler[k] - c).length)
    m = o.matrix_world.copy()
    aci = math.atan2(m[1][0], m[0][0])
    if aci > math.pi / 2: aci -= math.pi
    if aci < -math.pi / 2: aci += math.pi
    o.matrix_world = (Matrix.Translation(merkezler[i]) @ Matrix.Rotation(-aci, 4, 'Z')
                      @ Matrix.Translation(-merkezler[i]) @ m)
    gruplar[i].append(o)

def bos(ad, yer, ebeveyn=None):
    e = bpy.data.objects.new(ad, None)
    sahne.collection.objects.link(e)
    e.matrix_world = Matrix.Translation(yer)
    if ebeveyn: bagla(e, ebeveyn)
    return e
def bagla(cocuk, ebeveyn):
    bpy.context.view_layer.update()
    m = cocuk.matrix_world.copy()
    cocuk.parent = ebeveyn
    cocuk.matrix_parent_inverse = Matrix()
    cocuk.matrix_world = m

kok = bos('BMW_E30_M3', Vector())
orta = sum(merkezler, Vector()) / 4
yan = 1 - uzun
for c, grup in zip(merkezler, gruplar):
    on = (c[uzun] - orta[uzun]) * on_isaret > 0
    # sürücünün solu: ileri yönün +90 derece döndürülmüş hali
    ileri = Vector((0, 0, 0)); ileri[uzun] = on_isaret
    sol = (c - orta).dot(Vector((-ileri.y, ileri.x, 0))) > 0
    ad = 'teker_%s_%s' % ('on' if on else 'arka', 'sol' if sol else 'sag')
    e = bos(ad, c, kok)
    for o in grup:
        bagla(o, e)
for o in meshler:
    if not o.parent:
        bagla(o, kok)

alt, ust = kose(meshler)
olcek = 4.35 / (ust[uzun] - alt[uzun])
kok.matrix_world = Matrix.Scale(olcek, 4) @ Matrix.Translation((-(alt.x + ust.x) / 2, -(alt.y + ust.y) / 2, -alt.z))
alt, ust = kose(meshler)
print('BOYUT x y z: %.3f %.3f %.3f  zemin z: %.4f' % (*(ust - alt), alt.z))
bpy.ops.export_scene.gltf(filepath=cikis, export_format='GLB', export_yup=True)
print('YAZILDI', cikis)
