// Tu sinh boi scripts/pwa.mjs, khong sua tay.
const FILES = {"assets/index-BqhuCTdB.css":"cec3855821","assets/index-DmRiXCrO.js":"17ca2d08f2","assets/saira-latin-ext-wdth-normal-3Ba4ICIc.woff2":"b2494ed894","assets/saira-latin-wdth-normal-X2eA-qfZ.woff2":"d5f1ee1ce8","assets/saira-vietnamese-wdth-normal-Dabr_kLY.woff2":"11ba665a57","characters/ban_tia.glb":"8ba7016352","characters/chuong_phong.glb":"8a3028d2f7","characters/cong_binh.glb":"165178e5d0","characters/kiem_vu.glb":"a47bd6edf7","characters/ky_su_dien.glb":"773f87406d","characters/lang_van.glb":"ec595a92e5","characters/loi_chan.glb":"0e9f9b7771","characters/phao_thu.glb":"12746a3560","characters/phao_thu_b.glb":"4086333b7a","characters/pha_quan.glb":"38b6485498","characters/quan_y.glb":"0c0ef7d707","characters/thiet_giap.glb":"dd95054f45","characters/thiet_giap_b.glb":"2fc304389f","characters/trinh_sat.glb":"045d7266fb","characters/trinh_sat_b.glb":"5d1c119e3d","characters/tuyet_anh.glb":"dd944aa488","characters/viem_long.glb":"5b06daa978","characters/xung_kich.glb":"6ddb6d495c","effects/cong_am.glb":"c92d0169c9","effects/cong_tang.glb":"cdbe81bafb","effects/dragon.glb":"1de4fb8f85","effects/hon.webp":"a1df7c05f7","effects/hon_no.webp":"6150bf1725","effects/lua.webp":"5e92dfb8e0","effects/sao.webp":"6963bc6446","effects/xoay.webp":"264ae39bc2","index.html":"b1db2405c2","manifest.webmanifest":"7c1b83566f","maps/hem_bang.glb":"96391f1ec7","maps/lo_dung_nham.glb":"ea73dce005","maps/phao_dai.glb":"66ad9d785f","maps/pho_dem.glb":"0af9599e6a","monsters/bom_lan.glb":"1744b66903","monsters/bo_cao.glb":"15bb9775d7","monsters/cuong_thi.glb":"e4faf62c7f","monsters/hon_ho_phap.glb":"72c0d2b9ff","monsters/hon_soi_thep.glb":"6bfaa3759c","monsters/hon_sua_dien.glb":"feffaed41b","monsters/ho_phap.glb":"efb18c5657","monsters/khien_thep.glb":"534e6cee6f","monsters/lo_chua.glb":"6d35b6c91a","monsters/me_bo.glb":"40b9d2ccb7","monsters/ong_doc.glb":"a65ffb01cc","monsters/soi_thep.glb":"4290745134","monsters/sua_dien.glb":"dcc8cacc0e","monsters/thay_may.glb":"e27969b6bd","monsters/xa_thu.glb":"c235e4e8bb","ui/ban_tia.webp":"631c4c964e","ui/bia.jpg":"1fd957f160","ui/bia_doc.jpg":"f3cdff2f62","ui/chuong_phong.webp":"8daeee1cdd","ui/cong_binh.webp":"32608802b2","ui/icon_180.png":"1944e83801","ui/icon_512.png":"563f8dcad5","ui/kiem_vu.webp":"2d4db761a4","ui/ky_su_dien.webp":"9bacbe8ffd","ui/lang_van.webp":"c09b6354ca","ui/loi_chan.webp":"2d8d69e49a","ui/map_hem_bang.jpg":"7cecdc8a14","ui/map_lo_dung_nham.jpg":"56d21dd19d","ui/map_phao_dai.jpg":"7993e8832b","ui/map_pho_dem.jpg":"d436dd5be2","ui/map_thap.jpg":"cd310221a5","ui/phao_thu.webp":"2c5884baaf","ui/pha_quan.webp":"5d7ea6558b","ui/quan_y.webp":"c6e46aadaa","ui/thiet_giap.webp":"a3e4c5220b","ui/trinh_sat.webp":"fe1362d5a6","ui/tuyet_anh.webp":"f2cdb483ea","ui/viem_long.webp":"ec64eeebea","ui/xung_kich.webp":"1bfddab001"};
const BOX = 'chot-chan-cuoi', HERE = new URL('./', self.location).href;
const key = (n) => HERE + n + '?h=' + FILES[n];
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const box = await caches.open(BOX), need = [];
  for (const n of Object.keys(FILES)) if (!await box.match(key(n))) need.push(n);
  const one = async () => { while (need.length) { const n = need.shift(), r = await fetch(HERE + n, { cache: 'no-cache' }); if (!r.ok) throw new Error(n + ' ' + r.status); await box.put(key(n), r); } };
  await Promise.all([one(), one(), one(), one()]);
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const box = await caches.open(BOX), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await box.keys()) if (!keep.has(r.url)) await box.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.href.startsWith(HERE)) return;
  const n = r.mode === 'navigate' ? 'index.html' : decodeURIComponent(u.href.slice(HERE.length).split(/[?#]/)[0]);
  if (!FILES[n]) return;
  e.respondWith(caches.open(BOX).then((box) => box.match(key(n))).then((hit) => hit || fetch(r)));
});
