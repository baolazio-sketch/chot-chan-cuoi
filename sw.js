// Tu sinh boi scripts/pwa.mjs, khong sua tay.
const FILES = {"assets/index-BXN-QFNQ.js":"76882d5b80","assets/index-CcHTSJgi.css":"1a44217657","assets/saira-latin-ext-wdth-normal-3Ba4ICIc.woff2":"b2494ed894","assets/saira-latin-wdth-normal-X2eA-qfZ.woff2":"d5f1ee1ce8","assets/saira-vietnamese-wdth-normal-Dabr_kLY.woff2":"11ba665a57","characters/ban_tia.glb":"e6b3f30048","characters/chuong_phong.glb":"5f40d18377","characters/cong_binh.glb":"0fd5bab400","characters/kiem_vu.glb":"a8e57a84fb","characters/ky_su_dien.glb":"55047914e3","characters/lang_van.glb":"ec595a92e5","characters/loi_chan.glb":"0e9f9b7771","characters/phao_thu.glb":"84a241be90","characters/phao_thu_b.glb":"fbc83d4eec","characters/pha_quan.glb":"38b6485498","characters/quan_y.glb":"130e9d10e1","characters/thiet_giap.glb":"e0424aea8a","characters/thiet_giap_b.glb":"e80618deaa","characters/trinh_sat.glb":"f5277e74b9","characters/trinh_sat_b.glb":"b055341efc","characters/tuyet_anh.glb":"dd944aa488","characters/viem_long.glb":"5b06daa978","characters/xung_kich.glb":"92d4c66a1f","effects/cong_am.glb":"c92d0169c9","effects/cong_tang.glb":"cdbe81bafb","effects/dragon.glb":"1de4fb8f85","effects/hon.webp":"a1df7c05f7","effects/hon_no.webp":"6150bf1725","effects/lua.webp":"5e92dfb8e0","effects/sao.webp":"6963bc6446","effects/xoay.webp":"264ae39bc2","index.html":"eb1b0e5744","manifest.webmanifest":"7c1b83566f","maps/cong_chua.glb":"7f48afba5c","maps/hem_bang.glb":"96391f1ec7","maps/kit_hem_bang.glb":"0eacd60cbe","maps/kit_lo_dung_nham.glb":"6880b19888","maps/kit_phao_dai.glb":"fc5428c9b8","maps/kit_pho_dem.glb":"a9a17b631f","maps/lo_dung_nham.glb":"ea73dce005","maps/phao_dai.glb":"66ad9d785f","maps/pho_dem.glb":"0af9599e6a","maps/vat.glb":"4a2090c2d9","monsters/bom_lan.glb":"2c814d2eb5","monsters/bo_cao.glb":"15bb9775d7","monsters/cuong_thi.glb":"ee6abae64f","monsters/hon_ho_phap.glb":"72c0d2b9ff","monsters/hon_soi_thep.glb":"6bfaa3759c","monsters/hon_sua_dien.glb":"feffaed41b","monsters/ho_phap.glb":"9278f37470","monsters/khien_thep.glb":"7fbc560beb","monsters/lo_chua.glb":"c75d770118","monsters/me_bo.glb":"c30340adec","monsters/ong_doc.glb":"dfd811e17b","monsters/soi_thep.glb":"227a946324","monsters/sua_dien.glb":"eb6e6f4ead","monsters/thay_may.glb":"a05ce0bd5f","monsters/xa_thu.glb":"4076aa2d79","ui/ban_tia.webp":"631c4c964e","ui/bia.jpg":"1fd957f160","ui/bia_doc.jpg":"f3cdff2f62","ui/chuong_phong.webp":"8daeee1cdd","ui/cong_binh.webp":"32608802b2","ui/icon_180.png":"1944e83801","ui/icon_512.png":"563f8dcad5","ui/kiem_vu.webp":"2d4db761a4","ui/ky_su_dien.webp":"9bacbe8ffd","ui/lang_van.webp":"c09b6354ca","ui/loi_chan.webp":"2d8d69e49a","ui/map_hem_bang.jpg":"7cecdc8a14","ui/map_lo_dung_nham.jpg":"56d21dd19d","ui/map_phao_dai.jpg":"7993e8832b","ui/map_pho_dem.jpg":"d436dd5be2","ui/map_thap.jpg":"cd310221a5","ui/phao_thu.webp":"2c5884baaf","ui/pha_quan.webp":"5d7ea6558b","ui/quan_y.webp":"c6e46aadaa","ui/thiet_giap.webp":"a3e4c5220b","ui/trinh_sat.webp":"fe1362d5a6","ui/tuyet_anh.webp":"f2cdb483ea","ui/viem_long.webp":"ec64eeebea","ui/xung_kich.webp":"1bfddab001"};
const BOX = 'chot-chan-cuoi', HERE = new URL('./', self.location).href;
const key = (n) => HERE + n + '?h=' + FILES[n];
// Cloudflare chuyen huong index.html ve './'. Safari khong mo trang tu ban luu co dau chuyen huong, nen luu ban sao sach.
const clean = (r) => r.redirected ? new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const box = await caches.open(BOX), need = [];
  for (const n of Object.keys(FILES)) { const old = await box.match(key(n)); if (!old || old.redirected) need.push(n); }
  const one = async () => { while (need.length) { const n = need.shift(), r = await fetch(HERE + n, { cache: 'no-cache' }); if (!r.ok) throw new Error(n + ' ' + r.status); await box.put(key(n), clean(r)); } };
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
  e.respondWith(caches.open(BOX).then((box) => box.match(key(n))).then((hit) => hit ? clean(hit) : fetch(r)));
});
