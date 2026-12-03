
/* ==========================================================================
   BAGIAN A: KONFIGURASI SLOT GAMBAR (IMAGES)
   Cara mengganti tiap slot:
   Isi nilai string dengan path file lokal (mis. "./assets/regina.png") atau
   data URI ("data:image/png;base64,..."). Jika dibiarkan kosong (""),
   sistem akan menampilkan kotak placeholder pink bergaris putus-putus.
   ========================================================================== */
const IMAGES = {
  // 1. Wallpaper & Logo Judul
  wallpaper: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23FFD6EC'/%3E%3Cstop offset='.5' stop-color='%23EBDCFF'/%3E%3Cstop offset='1' stop-color='%23C9E8FF'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1920' height='1080' fill='url(%23bg)'/%3E%3Ccircle cx='320' cy='240' r='420' fill='%23fff' opacity='.28'/%3E%3Ccircle cx='1600' cy='860' r='480' fill='%23C9A7FF' opacity='.25'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M483 613l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M980 309l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M40 808l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M454 1051l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1596 345l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M439 38l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M396 323l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1284 754l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M1375 783l2.9 7.7 8.1 .05 -6.6 5.1 2.4 7.9 -6.8 -4.7 -6.8 4.7 2.4 -7.9 -6.6 -5.1 8.1 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M506 955l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1914 606l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M1172 627l2.9 7.7 8.1 .05 -6.6 5.1 2.4 7.9 -6.8 -4.7 -6.8 4.7 2.4 -7.9 -6.6 -5.1 8.1 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M867 572l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M330 463l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1664 80l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M947 556l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M297 392l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1870 397l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M376 710l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1299 392l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1719 115l2.9 7.7 8.1 .05 -6.6 5.1 2.4 7.9 -6.8 -4.7 -6.8 4.7 2.4 -7.9 -6.6 -5.1 8.1 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1567 478l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M1914 349l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M52 73l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1834 571l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M661 577l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1587 832l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1265 374l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M279 494l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M678 5l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M931 333l3.6 9.8 10.4 .05 -8.4 6.4 3.1 10.1 -8.7 -6.0 -8.7 6.0 3.1 -10.1 -8.4 -6.4 10.4 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M594 180l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M868 417l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M127 102l2.9 7.7 8.1 .05 -6.6 5.1 2.4 7.9 -6.8 -4.7 -6.8 4.7 2.4 -7.9 -6.6 -5.1 8.1 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M1242 65l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M658 64l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M1584 827l2.9 7.7 8.1 .05 -6.6 5.1 2.4 7.9 -6.8 -4.7 -6.8 4.7 2.4 -7.9 -6.6 -5.1 8.1 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M413 477l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M1007 64l2.9 7.7 8.1 .05 -6.6 5.1 2.4 7.9 -6.8 -4.7 -6.8 4.7 2.4 -7.9 -6.6 -5.1 8.1 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M908 491l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1021 376l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23FFF27A' d='M520 507l2.9 7.7 8.1 .05 -6.6 5.1 2.4 7.9 -6.8 -4.7 -6.8 4.7 2.4 -7.9 -6.6 -5.1 8.1 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1581 456l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M290 657l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cpath opacity='.55' fill='%23fff' d='M1157 221l4.7 12.6 13.3 .05 -10.8 8.3 4.0 13.0 -11.2 -7.7 -11.2 7.7 4.0 -13.0 -10.8 -8.3 13.3 -.05z'/%3E%3Cpath opacity='.55' fill='%23C9A7FF' d='M1012 785l2.1 5.6 5.9 .05 -4.8 3.7 1.8 5.8 -5.0 -3.4 -5.0 3.4 1.8 -5.8 -4.8 -3.7 5.9 -.05z'/%3E%3Cg transform='translate(491 1012) scale(0.9)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(398 404) scale(0.7)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1405 542) scale(0.9)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(705 894) scale(0.7)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1141 280) scale(0.9)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1701 762) scale(0.7)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(753 1004) scale(0.7)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1076 136) scale(0.7)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1345 744) scale(0.5)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(151 464) scale(0.9)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(321 845) scale(0.7)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1426 936) scale(0.5)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1841 231) scale(0.9)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3Cg transform='translate(1360 535) scale(0.9)' opacity='.5'%3E%3Cpath d='M0 0C-30-40-70-20-50 10-70 30-30 50 0 20 30 50 70 30 50 10 70-20 30-40 0 0Z' fill='%23fff'/%3E%3Ccircle r='5' fill='%23E6217F'/%3E%3C/g%3E%3C/svg%3E",  // 1920x1080 — Latar belakang desktop utama
  logoJudul: "",  // Opsional — Jika kosong memakai teks chrome 3D buatan CSS

  // 2. Avatar Karakter (PNG transparan 600x800)
  regina: "assets/img/ecba77abaa.jpg",    // Ratu meja tengah
  gretchen: "assets/img/7190078728.jpg",  // Pemegang info paling update
  karen: "assets/img/ce36e4bac9.jpg",     // Hati paling ceria
  cady: "assets/img/7b3e6d363b.jpg",      // Murid baru yang cepat menyesuaikan diri     // Seniman pojok kantin    // Penengah paling lucu   // Ms. Norbury — Penjaga logika yang tenang // Coach Carr — Hasil tersembunyi jika memilih olahraga 3x

  // 3. Ikon Desktop (128x128)
  ikonGengKantin: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='8' y='16' width='112' height='80' rx='26' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Cpath d='M34 92l-4 24 26-22z' fill='%23D81472' stroke='%23fff' stroke-width='4'/%3E%3Ccircle cx='44' cy='52' r='9' fill='%23fff'/%3E%3Ccircle cx='84' cy='52' r='9' fill='%23fff'/%3E%3Ccircle cx='64' cy='66' r='9' fill='%23FFF27A'/%3E%3C/svg%3E",
  ikonQueenBee: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='34' y='6' width='60' height='116' rx='16' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Crect x='42' y='22' width='44' height='36' rx='6' fill='%23FFF0F8'/%3E%3Cpath d='M50 40l8-10 6 8 6-8 8 10z' fill='%23FFF27A' stroke='%23E6217F' stroke-width='2'/%3E%3Ccircle cx='50' cy='74' r='4.5' fill='%23fff'/%3E%3Ccircle cx='50' cy='88' r='4.5' fill='%23fff'/%3E%3Ccircle cx='50' cy='102' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='74' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='88' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='102' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='74' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='88' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='102' r='4.5' fill='%23fff'/%3E%3C/svg%3E",
  ikonPetaKantin: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='10' y='20' width='108' height='88' rx='14' fill='%23FFF0F8' stroke='%23E6217F' stroke-width='5'/%3E%3Crect x='22' y='32' width='30' height='24' rx='5' fill='%23FF8FC7'/%3E%3Crect x='70' y='32' width='30' height='24' rx='5' fill='%23C9A7FF'/%3E%3Crect x='22' y='72' width='30' height='24' rx='5' fill='%23A8D8FF'/%3E%3Ccircle cx='85' cy='84' r='13' fill='%23FFF27A' stroke='%23E6217F' stroke-width='4'/%3E%3C/svg%3E",
  ikonBurnBook: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='22' y='10' width='86' height='108' rx='10' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Crect x='14' y='10' width='14' height='108' rx='5' fill='%239B6BFF' stroke='%23fff' stroke-width='4'/%3E%3Crect x='44' y='28' width='50' height='36' rx='6' fill='%23fff'/%3E%3Cpath d='M52 40h34M52 50h24' stroke='%23E6217F' stroke-width='4' stroke-linecap='round'/%3E%3Cpath d='M60 96l4-6 4 6 6 1-5 5 1 7-6-4-6 4 1-7-5-5z' fill='%23FFF27A'/%3E%3C/svg%3E",
  ikonHasilDoc: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M26 8h56l24 24v88H26z' fill='%23fff' stroke='%23E6217F' stroke-width='5' stroke-linejoin='round'/%3E%3Cpath d='M82 8v24h24' fill='%23FFD6EC' stroke='%23E6217F' stroke-width='5' stroke-linejoin='round'/%3E%3Cpath d='M40 54h50M40 70h50M40 86h32' stroke='%23FF8FC7' stroke-width='6' stroke-linecap='round'/%3E%3Cpath d='M84 96c-14-9-18-17-12-23 5-5 10-1 12 3 2-4 7-8 12-3 6 6 2 14-12 23z' fill='%23E6217F'/%3E%3C/svg%3E",
  ikonRecycleBin: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M30 40h68l-6 76H36z' fill='%23E8E8F4' stroke='%238B8BA8' stroke-width='5' stroke-linejoin='round'/%3E%3Crect x='22' y='26' width='84' height='14' rx='6' fill='%23C8C8D6' stroke='%238B8BA8' stroke-width='5'/%3E%3Cpath d='M50 54v50M64 54v50M78 54v50' stroke='%23fff' stroke-width='6' stroke-linecap='round'/%3E%3Cpath d='M96 12l4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z' fill='%23FF8FC7'/%3E%3C/svg%3E",

  // 4. Stiker Dekor (PNG transparan)
  kupu: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M64 64C40 10 6 28 20 58c-14 20 10 44 44 12 34 32 58 8 44-12 14-30-20-48-44 6z' fill='url(%23g)' stroke='%23fff' stroke-width='4'/%3E%3Cpath d='M62 40q2 24 2 48' stroke='%237D0B44' stroke-width='6' stroke-linecap='round'/%3E%3Cpath d='M62 40q-10-20-18-22M64 40q10-20 18-22' stroke='%237D0B44' stroke-width='3' fill='none'/%3E%3C/svg%3E",
  bintang: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3C/defs%3E%3Cpath stroke='%23E6217F' stroke-width='5' stroke-linejoin='round' fill='%23FFF27A' d='M64 8l14.6 39.2 41.4 .05 -33.6 25.8 12.3 40.3 -34.7 -24.1 -34.7 24.1 12.3 -40.3 -33.6 -25.8 41.4 -.05z'/%3E%3C/svg%3E",
  hati: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M64 112C20 80 8 52 24 32c14-16 34-8 40 8 6-16 26-24 40-8 16 20 4 48-40 80z' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Cellipse cx='42' cy='42' rx='12' ry='7' fill='%23fff' opacity='.7' transform='rotate(-30 42 42)'/%3E%3C/svg%3E",
  lipgloss: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg transform='rotate(25 64 64)'%3E%3Crect x='50' y='54' width='28' height='62' rx='10' fill='url(%23g)' stroke='%23fff' stroke-width='4'/%3E%3Crect x='54' y='24' width='20' height='34' rx='6' fill='%23E8E8F4' stroke='%238B8BA8' stroke-width='4'/%3E%3Cpath d='M58 12h12l-2 14h-8z' fill='%23FF5CB0'/%3E%3C/g%3E%3C/svg%3E",
  cd: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3C/defs%3E%3Ccircle cx='64' cy='64' r='58' fill='%23E8DAFF' stroke='%23fff' stroke-width='4'/%3E%3Cpath d='M64 64L110 30A58 58 0 0 1 120 70z' fill='%23FFD6EC'/%3E%3Cpath d='M64 64L20 20A58 58 0 0 0 6 70z' fill='%23A8D8FF'/%3E%3Ccircle cx='64' cy='64' r='16' fill='%23fff' stroke='%23C8C8D6' stroke-width='3'/%3E%3Ccircle cx='64' cy='64' r='5' fill='%23E6217F'/%3E%3C/svg%3E",
  flipphone: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='34' y='6' width='60' height='116' rx='16' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Crect x='42' y='20' width='44' height='38' rx='6' fill='%23FFF0F8'/%3E%3Cpath d='M34 66h60' stroke='%23fff' stroke-width='3'/%3E%3Ccircle cx='50' cy='80' r='4.5' fill='%23fff'/%3E%3Ccircle cx='50' cy='94' r='4.5' fill='%23fff'/%3E%3Ccircle cx='50' cy='108' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='80' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='94' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='108' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='80' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='94' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='108' r='4.5' fill='%23fff'/%3E%3C/svg%3E",
  mahkota: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M16 96L10 36l32 28 22-44 22 44 32-28-6 60z' fill='%23FFF27A' stroke='%23E6217F' stroke-width='5' stroke-linejoin='round'/%3E%3Crect x='16' y='96' width='96' height='14' rx='6' fill='%23FF5CB0' stroke='%23fff' stroke-width='4'/%3E%3Ccircle cx='64' cy='22' r='7' fill='%23FF5CB0'/%3E%3Ccircle cx='10' cy='36' r='6' fill='%23A8D8FF'/%3E%3Ccircle cx='118' cy='36' r='6' fill='%23A8D8FF'/%3E%3C/svg%3E",
  tape: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 48'%3E%3Cdefs%3E%3C/defs%3E%3Cpath d='M4 6h152l-8 9 8 9-8 9 8 9H4l8-9-8-9 8-9z' fill='%23FFF27A' opacity='.85' stroke='%23E6C94A' stroke-width='2'/%3E%3C/svg%3E",
  gembok: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M40 56V40a24 24 0 0 1 48 0v16' fill='none' stroke='%23C8C8D6' stroke-width='10' stroke-linecap='round'/%3E%3Crect x='24' y='54' width='80' height='62' rx='14' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Ccircle cx='64' cy='80' r='8' fill='%23FFF0F8'/%3E%3Crect x='60' y='84' width='8' height='18' rx='3' fill='%23FFF0F8'/%3E%3C/svg%3E",

  // 5. Kuis 2: Flip Phone & Kontak
  flipphonePink: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='34' y='6' width='60' height='116' rx='16' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Crect x='42' y='20' width='44' height='38' rx='6' fill='%23FFF0F8'/%3E%3Cpath d='M34 66h60' stroke='%23fff' stroke-width='3'/%3E%3Ccircle cx='50' cy='80' r='4.5' fill='%23fff'/%3E%3Ccircle cx='50' cy='94' r='4.5' fill='%23fff'/%3E%3Ccircle cx='50' cy='108' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='80' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='94' r='4.5' fill='%23fff'/%3E%3Ccircle cx='64' cy='108' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='80' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='94' r='4.5' fill='%23fff'/%3E%3Ccircle cx='78' cy='108' r='4.5' fill='%23fff'/%3E%3C/svg%3E",     // Bingkai flip phone pink
  fotoKontakRegina: "assets/img/ecba77abaa.jpg",
  fotoGeng: "assets/img/a7a3613347.jpg",  // Foto avatar kecil Regina_xoxo di layar SMS

  // 6. Kuis 3: Peta Kantin & Stiker Meja
  denahKantin: "assets/img/a2a039f36a.jpg",    // Satu gambar latar denah kantin
  pionPemain: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='.5' stop-color='%23FF5CB0'/%3E%3Cstop offset='1' stop-color='%23D81472'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='32' cy='32' r='28' fill='url(%23g)' stroke='%23fff' stroke-width='5'/%3E%3Cpath d='M32 18l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z' fill='%23FFF27A'/%3E%3C/svg%3E",     // Pion karakter pemain yang bergerak di peta
  stikerAtlet: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='t' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23FFF27A'/%3E%3Cstop offset='1' stop-color='%23FFB86B'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='6' y='6' width='116' height='116' rx='26' fill='url(%23t)' stroke='%23fff' stroke-width='5'/%3E%3Ctext x='64' y='86' font-size='64' text-anchor='middle'%3E%F0%9F%8F%86%3C/text%3E%3C/svg%3E",    // Stiker holografik Meja Atlet
  stikerOtak: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='t' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23A8D8FF'/%3E%3Cstop offset='1' stop-color='%237FA8FF'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='6' y='6' width='116' height='116' rx='26' fill='url(%23t)' stroke='%23fff' stroke-width='5'/%3E%3Ctext x='64' y='86' font-size='64' text-anchor='middle'%3E%F0%9F%A7%A0%3C/text%3E%3C/svg%3E",     // Stiker holografik Meja Otak Cemerlang
  stikerSeni: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='t' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23E6D4FF'/%3E%3Cstop offset='1' stop-color='%23C9A7FF'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='6' y='6' width='116' height='116' rx='26' fill='url(%23t)' stroke='%23fff' stroke-width='5'/%3E%3Ctext x='64' y='86' font-size='64' text-anchor='middle'%3E%F0%9F%8E%A8%3C/text%3E%3C/svg%3E",     // Stiker holografik Meja Seni Aneh
  stikerPojokan: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='t' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23CFEFE0'/%3E%3Cstop offset='1' stop-color='%238FD3B5'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='6' y='6' width='116' height='116' rx='26' fill='url(%23t)' stroke='%23fff' stroke-width='5'/%3E%3Ctext x='64' y='86' font-size='64' text-anchor='middle'%3E%F0%9F%8E%A7%3C/text%3E%3C/svg%3E",  // Stiker holografik Meja Anak Gaul Pojokan
  stikerGlam: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='t' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23FFC2E3'/%3E%3Cstop offset='1' stop-color='%23FF5CB0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='6' y='6' width='116' height='116' rx='26' fill='url(%23t)' stroke='%23fff' stroke-width='5'/%3E%3Ctext x='64' y='86' font-size='64' text-anchor='middle'%3E%F0%9F%92%84%3C/text%3E%3C/svg%3E",     // Stiker holografik Meja Glam (Plastik)
  stikerBerpindah: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='t' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23FFE0F0'/%3E%3Cstop offset='1' stop-color='%23C9A7FF'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='6' y='6' width='116' height='116' rx='26' fill='url(%23t)' stroke='%23fff' stroke-width='5'/%3E%3Ctext x='64' y='86' font-size='64' text-anchor='middle'%3E%F0%9F%A6%8B%3C/text%3E%3C/svg%3E",// Stiker holografik Meja Berpindah-pindah

  // 8. Tekstur & Bingkai Scrapbook
  bingkaiPolaroid: "",
  teksturKertasScrapbook: "",
  teksturCasingCD: "",

  // 9. Efek Khusus
  kursorJepit: "",        // Kursor mouse 32x32
  lembarBurnBook1: "",    // Variasi kertas beterbangan 1
  lembarBurnBook2: "",    // Variasi kertas beterbangan 2
  lembarBurnBook3: ""     // Variasi kertas beterbangan 3
};

/* ==========================================================================
   BAGIAN B: DATA KUIS, KARAKTER, GOSIP, & KAMUS FILTER
   ========================================================================== */
const DATA_KARAKTER = {
  R: {
    kode: "R",
    nama: "Regina",
    slot: "regina",
    julukan: "Queen Bee of the Center Table.",
    roast: "Congrats, you run the center table. Everyone pretends not to stare. They are staring.",
    deskripsi: "Magnetic, polished, and born knowing how to own a room. People move when you walk by. Obviously.",
    penguat: "Your crown looks best when your girls sit with you because they want to, not because they have to.",
    lagu: [
      "01. On Wednesdays We Wear Pink (Intro)",
      "02. You Can't Sit With Us",
      "03. The Limit Does Not Exist",
      "04. Get In, Loser",
      "05. Queen Bee, Party of One"
    ],
    aturan: [
      "On Wednesdays we wear pink. No exceptions.",
      "If someone shows up in the same outfit, smile first, then whisper.",
      "Never admit you care first."
    ],
    gosip: [
      "Rumor has it she once declined a party invite because the invitation wasn’t bright enough.",
      "She knows every school secret but pretends to forget your name.",
      "Her lip gloss costs more than a week of lunch money."
    ]
  },
  G: {
    kode: "G",
    nama: "Gretchen",
    slot: "gretchen",
    julukan: "Chief of Hot Gossip.",
    roast: "You know everything first, and you still ask, ‘Can I sit here?’ Babe. Your hair is big because it’s full of secrets.",
    deskripsi: "Loyal, observant, and always updated before the bell rings. You’re the glue of every conversation.",
    penguat: "You deserve to be chosen without trying to make fetch happen for everyone.",
    lagu: [
      "01. Don't Tell Anyone, Okay?",
      "02. My Hair Is Full of Secrets",
      "03. Can I Sit Here? (Please)",
      "04. I Heard It First",
      "05. Ride or Die (Until My Flip Phone Dies)"
    ],
    aturan: [
      "Every rumor must start with ‘Don’t tell anyone, okay?’",
      "Always carry a spare comb and the latest drama notes.",
      "Catch the queen’s eyebrow signals within half a second."
    ],
    gosip: [
      "Rumor has it she keeps a hidden notebook of who’s fighting with whom since freshman year.",
      "She once blurted a secret right in front of the person it was about.",
      "Her phone never stays quiet for more than three minutes."
    ]
  },
  K: {
    kode: "K",
    nama: "Karen",
    slot: "karen",
    julukan: "Sunshine in a Pink Skirt.",
    roast: "Nobody knows what’s in your head, including you. Somehow that’s your whole charm.",
    deskripsi: "Sweet, funny, never boring, and able to turn any tense moment light in a second. Is butter a carb? Iconic question.",
    penguat: "Your honest kindness makes people feel at home without pretending.",
    lagu: [
      "01. Is Butter a Carb?",
      "02. It's Not Rain, It's My Spirit",
      "03. Glitter on My Cheeks, Nothing in My Head",
      "04. Selfie Now, Think Later",
      "05. Stop Trying to Make Fetch Happen"
    ],
    aturan: [
      "When confused, smile sweetly and act like everything is hilarious.",
      "Weather forecasts are done by touching the tips of your hair.",
      "No grudges. You’ll forget by tomorrow anyway."
    ],
    gosip: [
      "Rumor has it she once searched for her phone while calling it with that same phone.",
      "She thought a pop quiz was a surprise birthday party.",
      "She has strawberry candy in every pocket."
    ]
  },
  C: {
    kode: "C",
    nama: "Cady",
    slot: "cady",
    julukan: "The New Girl Who Learned Fast.",
    roast: "You came in as the new girl and left a little bit plastic. Careful with pink.",
    deskripsi: "Curious, smart, and flexible. You can fit in at any table in school.",
    penguat: "You don’t have to change who you are to be accepted at any table.",
    lagu: [
      "01. First Day, Lunch in the Bathroom",
      "02. Math Club Blues",
      "03. Dumbing It Down",
      "04. Pink Takes Over My Closet",
      "05. Back to Being Me"
    ],
    aturan: [
      "Study how a new table talks before you comment.",
      "Never pretend you can’t do math just to get attention.",
      "Remember who sat with you on day one."
    ],
    gosip: [
      "Rumor has it she knows calculus but pretends to be confused by fractions.",
      "She once got lost in the teachers’ lounge looking for the bathroom.",
      "Her closet went from plain tees to head-to-toe pink in two weeks."
    ]
  },
};

const DATA_KUIS_1 = [
  {
    id: "q1",
    pengirim: "Regina_xoxo",
    avatarSlot: "regina",
    buzz: false,
    teks: "Hot gossip about a girl in your class just dropped. Are you pretending you didn’t hear, or did you already forward it to 12 people?",
    opsi: [
      { teks: "Spread it with extra sparkle, obviously.", skor: { R: 3, K: 1 } },
      { teks: "Call my bestie: “Don’t tell anyone, okay?”", skor: { G: 3, K: 1 } },
      { teks: "Listen, but low-key wonder if it’s even true.", skor: { C: 4 } },
      { teks: "Make a joke about it, but don’t pass it on.", skor: { G: 3, K: 1 } }
    ]
  },
  {
    id: "q2",
    pengirim: "Gretchen<3",
    avatarSlot: "gretchen",
    buzz: true,
    teks: "Surprise party Friday night and you have NOTHING ready. Emergency plan?",
    opsi: [
      { teks: "Arrive last so every head turns.", skor: { R: 3 } },
      { teks: "Ask who’s going and what everyone’s wearing first.", skor: { G: 2, C: 1, K: 1 } },
      { teks: "Go with zero plan. It’ll be fun!", skor: { K: 4 } },
      { teks: "Skip it. Throw my own party or study.", skor: { G: 2, C: 2 } },
      { teks: "Cancel everything and watch Clueless in bed.", skor: { C: 2, K: 1 } }
    ]
  },
  {
    id: "q3",
    pengirim: "Karen_NotDumb",
    avatarSlot: "karen",
    buzz: false,
    teks: "Someone shows up in the exact same outfit as you. Reaction?",
    opsi: [
      { teks: "Sweetly inform her that I wore it first.", skor: { R: 3, G: 1 } },
      { teks: "Panic and find a reason to change.", skor: { G: 3 } },
      { teks: "Laugh loudly and ask for a photo together!", skor: { K: 4 } },
      { teks: "Coincidence. Moving on with my day.", skor: { C: 4, G: 1 } }
    ]
  },
  {
    id: "q4",
    pengirim: "Cady_Heron",
    avatarSlot: "cady",
    buzz: false,
    teks: "Group project time. Which role do you take?",
    opsi: [
      { teks: "The delegator, and I keep the best part.", skor: { R: 3 } },
      { teks: "Do everything myself so the grade is safe.", skor: { C: 4 } },
      { teks: "Design, concept, and presentation. Obviously.", skor: { K: 3, G: 1 } },
      { teks: "Tag along asking, “What page are we on?”", skor: { K: 3, G: 1 } },
      { teks: "Hide in the bathroom until it’s over.", skor: { C: 2, G: 1 } }
    ]
  },
  {
    id: "q5",
    pengirim: "Regina_xoxo",
    avatarSlot: "regina",
    buzz: true,
    teks: "Lunch bell. Where’s your seat in the cafeteria?",
    opsi: [
      { teks: "Center table, so everyone can see me.", skor: { R: 3, G: 1 } },
      { teks: "As close to the most popular table as possible.", skor: { G: 3, K: 1 } },
      { teks: "The corner, with the weird-taste crew.", skor: { G: 3, K: 1 } },
      { teks: "I hop between tables, no permanent seat.", skor: { C: 3, K: 1 } }
    ]
  },
  {
    id: "q6",
    pengirim: "Gretchen<3",
    avatarSlot: "gretchen",
    buzz: false,
    teks: "Your friend is sobbing in the bathroom. What do you do?",
    opsi: [
      { teks: "Hand over tissues first, listen later.", skor: { C: 4 } },
      { teks: "Big hug: “Everything will be okay.”", skor: { K: 3, C: 1 } },
      { teks: "Call in more girls so she isn’t alone.", skor: { G: 2, K: 2 } },
      { teks: "Say she’s being dramatic, but stay anyway.", skor: { R: 2, G: 2 } },
      { teks: "Skip it entirely and get froyo.", skor: { K: 2, C: 1 } }
    ]
  },
  {
    id: "q7",
    pengirim: "Karen_NotDumb",
    avatarSlot: "karen",
    buzz: false,
    teks: "It’s Wednesday morning. What do you wear to school?",
    opsi: [
      { teks: "Pink. Zero negotiations.", skor: { R: 3, K: 1 } },
      { teks: "Whatever my girls agreed on last night.", skor: { G: 3, K: 1 } },
      { teks: "Something unique I made or customized myself.", skor: { G: 3, K: 1 } },
      { teks: "A neat uniform, ready on time.", skor: { C: 4 } }
    ]
  },
  {
    id: "q8",
    pengirim: "Cady_Heron",
    avatarSlot: "cady",
    buzz: true,
    teks: "If you could have one superpower at school, what would it be?",
    opsi: [
      { teks: "Everyone obeys me, no arguments.", skor: { R: 3 } },
      { teks: "Know every secret each table is hiding.", skor: { G: 4 } },
      { teks: "Super-sense for tomorrow’s weather.", skor: { K: 4 } },
      { teks: "Understand how every clique thinks.", skor: { C: 4 } }
    ]
  }
];

const DATA_KUIS_2 = [
  {
    teks: "Someone wore the same color as you on a Wednesday. You…",
    opsi: [
      { teks: "Find a jacket and change immediately.", poin: 0 },
      { teks: "Pretend not to see her and walk fast.", poin: 1 },
      { teks: "Casually say I wore it first.", poin: 3 },
      { teks: "Smile sweetly, then drop a tiny insult.", poin: 4 }
    ]
  },
  {
    teks: "It’s your friend’s birthday and you totally forgot.",
    opsi: [
      { teks: "Send a long message and apologize.", poin: 0 },
      { teks: "Stay quiet and hope she forgot too.", poin: 1 },
      { teks: "Say confidently that the “surprise” is tomorrow.", poin: 3 },
      { teks: "Throw an even bigger party, with me as host.", poin: 4 }
    ]
  },
  {
    teks: "Two amazing parties, same night.",
    opsi: [
      { teks: "Neither. Staying in bed.", poin: 0 },
      { teks: "Whichever one my crush is at.", poin: 1 },
      { teks: "The most popular one.", poin: 3 },
      { teks: "Both, and I leave last.", poin: 4 }
    ]
  },
  {
    teks: "Someone whispers that your outfit is tacky today.",
    opsi: [
      { teks: "Cry quietly in a bathroom stall.", poin: 0 },
      { teks: "Stay quiet but hold the grudge for a week.", poin: 2 },
      { teks: "Laugh it off and clap back.", poin: 3 },
      { teks: "Turn it into next week’s trend.", poin: 4 }
    ]
  },
  {
    teks: "Who gets to sit at your table at lunch?",
    opsi: [
      { teks: "Anyone, as long as it’s fun.", poin: 1 },
      { teks: "People I currently need.", poin: 2 },
      { teks: "Just me, for peace.", poin: 3 },
      { teks: "Only girls who pass the outfit-and-aura check.", poin: 4 }
    ]
  }
];

const HASIL_KUIS_2 = [
  {
    min: 0, max: 4, level: 1, julukan: "Loyal Audience",
    teks: "You enjoy the cafeteria from a distance. Safe and loved, but not in the gossip.",
    penguat: "Your calm keeps you out of exhausting drama."
  },
  {
    min: 5, max: 8, level: 2, julukan: "Wannabe",
    teks: "You memorized every center-table rule. Sadly nobody asked you to.",
    penguat: "Reading the room will land you in the right circle, in time."
  },
  {
    min: 9, max: 12, level: 3, julukan: "Official Member",
    teks: "You have your own seat. Nobody dares say you’re just following.",
    penguat: "You know when to shine and when to keep it classy."
  },
  {
    min: 13, max: 16, level: 4, julukan: "Vice Queen",
    teks: "So close to the crown you’re still straightening the clip.",
    penguat: "Your charisma is solid. Stop comparing yourself to anyone."
  },
  {
    min: 17, max: 20, level: 5, julukan: "Queen Bee",
    teks: "Everyone pretends not to look. Congrats, you’re the center of the solar system.",
    penguat: "Use your power to lift your girls up."
  }
];

const DATA_MEJA_KUIS_3 = {
  A: {
    kode: "A", nama: "The Jocks", stikerSlot: "stikerAtlet", x: 22.2, y: 46.5,
    deskripsi: "You know every score, and exactly who hasn’t paid for the team shirts.",
    penguat: "Your team spirit and energy bring any squad to life."
  },
  O: {
    kode: "O", nama: "The Brainiacs", stikerSlot: "stikerOtak", x: 78, y: 47.6,
    deskripsi: "You calculate everything, including the statistical odds of being invited to a weekend party.",
    penguat: "Your brains and curiosity are the coolest weapons, and they never expire."
  },
  S: {
    kode: "S", nama: "The Art Freaks", stikerSlot: "stikerSeni", x: 22, y: 76.5,
    deskripsi: "Your bedroom wall is covered in sketches. Nobody gets it, and that’s exactly the point.",
    penguat: "Your imagination adds colour to a world that’s way too uniform."
  },
  P: {
    kode: "P", nama: "Cool Kids Corner", stikerSlot: "stikerPojokan", x: 77.7, y: 77.6,
    deskripsi: "You know every secret hangout spot at school, and you’d never tell. Cool Kids Corner suits you.",
    penguat: "Your unique taste and chill attitude give you a mysterious charm."
  },
  G: {
    kode: "G", nama: "The Plastics", stikerSlot: "stikerGlam", x: 50, y: 55.3,
    deskripsi: "You wake up before the sun for perfectly glossy hair.",
    penguat: "Your eye for detail and your confidence always steal the spotlight."
  },
  B: {
    kode: "B", nama: "The Floaters", stikerSlot: "stikerBerpindah", x: 49.8, y: 79.6,
    deskripsi: "You’re welcome anywhere and have no fixed table. That’s not a problem, that’s a superpower.",
    penguat: "Your ability to connect with all kinds of friends is a rare and valuable talent."
  }
};

const DATA_KUIS_3 = [
  {
    teks: "The lunch bell rings. Where do you most love to hang out?",
    opsi: [
      { teks: "The field, watching practice.", meja: "A", skor: { A: 3, B: 1 } },
      { teks: "The cool, quiet library.", meja: "O", skor: { O: 3 } },
      { teks: "The art room full of paint and posters.", meja: "S", skor: { S: 3, P: 1 } },
      { teks: "A secret spot the teachers don’t know about.", meja: "P", skor: { P: 3, S: 1 } },
      { teks: "In front of the bathroom mirror, fixing your lip gloss.", meja: "G", skor: { G: 3 } }
    ]
  },
  {
    teks: "What hobby or achievement are you proudest of?",
    opsi: [
      { teks: "Sports and winning tournaments.", skor: { A: 3 } },
      { teks: "Science Olympiad or debate.", skor: { O: 3 } },
      { teks: "Drawing, painting, or making collages.", skor: { S: 3 } },
      { teks: "Music and an indie playlist.", skor: { P: 2, S: 1, B: 1 } },
      { teks: "Fashion and putting outfits together.", skor: { G: 3 } }
    ]
  },
  {
    teks: "You’re suddenly asked to perform at the school talent show. Your move?",
    opsi: [
      { teks: "Ready, and totally confident.", skor: { A: 2, O: 1 } },
      { teks: "Panic first, then win anyway.", skor: { O: 2, B: 1 } },
      { teks: "Go flamboyant in my own style.", skor: { S: 2, P: 1 } },
      { teks: "Wear the flashiest, sparkliest costume.", skor: { G: 2, S: 1 } },
      { teks: "Ask every group what they want me to perform first.", skor: { B: 3 } }
    ]
  },
  {
    teks: "What’s the most-played CD in your Discman?",
    opsi: [
      { teks: "Upbeat top 40 pop.", skor: { G: 3, A: 1 } },
      { teks: "Classic movie soundtracks or instrumentals.", skor: { O: 2, B: 1 } },
      { teks: "A weird band few people know.", skor: { S: 2, P: 2 } },
      { teks: "The biggest hit everyone knows by heart.", skor: { B: 2, G: 1, A: 1 } },
      { teks: "Songs or lyrics you wrote yourself.", skor: { S: 3 } }
    ]
  },
  {
    teks: "A new girl joins your class today. You immediately…",
    opsi: [
      { teks: "Invite her to sit at your table.", skor: { B: 3 } },
      { teks: "Give her a school tour so she won’t get lost.", skor: { O: 2, A: 1 } },
      { teks: "Pretend to be busy but secretly watch her.", skor: { P: 2, S: 1 } },
      { teks: "Judge her outfit and shoes from head to toe.", skor: { G: 3 } },
      { teks: "Invite her to join an after-school club.", skor: { A: 3 } }
    ]
  }
];

const LABEL_BESTIE = {
  "R-G": "Best friends who need each other but are too proud to say it",
  "R-C": "The center-table mentor and a new girl who learned way too fast",
  "R-K": "The drama queen and the sweet bestie who always nods along",
  "G-K": "The most loyal team and the biggest headache",
  "G-C": "The gossip guide and a way-too-curious listener",
  "C-K": "One is confused, one doesn’t care, but they’re totally in sync"
};

const GOSIP_POJOK = [
  "Somebody is typing about you… and deleting it.",
  "Someone just viewed your profile. Pretend you didn’t notice.",
  "3 new rumors. Two are about you. That’s so fetch.",
  "Regina_xoxo is typing… then she stopped."
];

const GOSIP_KERTAS_TERBANG = [
  "She faked sick to skip cafeteria duty. Fetch.",
  "She wore pink on a Thursday and blamed the calendar.",
  "She practiced her smile in the mirror for 20 minutes.",
  "She says she hates gossip but sits closest to it.",
  "Her flip phone is 90% selfies that all look the same.",
  "She walked into the wrong class and stayed until the bell.",
  "Her lip gloss was gone in three days. Nerves.",
  "She says she’s good at math. She counts on her fingers.",
  "She waved back at someone who wasn’t waving at her.",
  "She hides holographic stickers in a secret notebook. Grool."
];

const KATA_TERLARANG = [
  "fuck", "shit", "bitch", "slut", "whore", "retard", "kys",
  "anjing", "anjir", "babi", "bangsat", "bajingan", "brengsek", "sialan", "kontol", "memek", "ngentot", "jancok",
  "goblok", "tolol", "bodoh", "bego", "idiot", "jelek", "gendut", "kurus kering", "pesek", "keriting",
  "cacat", "kafir", "haram", "suku", "ras", "agama", "miskin", "kampungan", "sampah", "jablay", "lonte", "pelacur",
  "bunuh", "mampus", "tai"
];

/* Tolak kata kasar (termasuk yang disamarkan angka/huruf berulang), link, akun, dan nomor telepon. */
function bbCekTeks(...bagian) {
  const asli = bagian.join(" ");
  if (/https?:|www\.|\.(com|net|org|id|co|me|io)\b|@\w|(\d[\s.\-]*){8,}/i.test(asli)) {
    return "Please don’t post links, handles, or phone numbers.";
  }
  const norm = " " + asli.toLowerCase()
    .replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s")
    .replace(/[^a-z]+/g, " ").replace(/(.)\1+/g, "$1") + " ";
  return KATA_TERLARANG.some(k => norm.includes(" " + k + " "))
    ? "That word isn’t allowed. Sweet compliments and teasing only." : "";
}

/* ==========================================================================
   BAGIAN C: STATE APLIKASI (TANPA LOCALSTORAGE / SESSIONSTORAGE)
   ========================================================================== */
const APP_STATE = {
  layar: "home",
  suaraAktif: false,
  modeRabuOverride: null,
  gossipCount: 0,
  gossipTimer: null,
  hasilTerakhir: null,
  q1Urutan: [],
  q1Index: 0,
  q1Skor: { R: 0, G: 0, K: 0, C: 0 },
  q1AwayMsg: "Sitting at the center table. Do not disturb~",
  q1TabHasil: "surat",
  bestieP1Result: null,
  bestieP2Result: null,
  q2Index: 0,
  q2Total: 0,
  q3Index: 0,
  q3Skor: { A: 0, O: 0, S: 0, P: 0, G: 0, B: 0 },
  q3MejaQ1: "G",
  burnBookRoastMode: false,
  burnBookEntries: [
    {
      nama: "Center Table",
      teks: "Your hair today looks like a 2004 shampoo ad. I’m honestly jealous.",
      tipe: "pujian",
      rotasi: -3,
      stiker: "💖"
    },
    {
      nama: "Corner Kid",
      teks: "Your music taste is weird but cool. You make lunch less boring.",
      tipe: "pujian",
      rotasi: 4,
      stiker: "⭐"
    }
  ]
};

/* ==========================================================================
   BAGIAN D: SISTEM AUDIO WEB AUDIO API (MATI DEFAULT)
   ========================================================================== */
const SoundFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  },
  playTone(freq, type = "sine", duration = 0.12, delay = 0) {
    if (!APP_STATE.suaraAktif) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  },
  clickGloss() {
    this.playTone(880, "sine", 0.07, 0);
    this.playTone(1320, "triangle", 0.09, 0.04);
  },
  chatPing() {
    this.playTone(660, "triangle", 0.1, 0);
    this.playTone(990, "sine", 0.14, 0.08);
  },
  phoneBeep() {
    this.playTone(1046, "square", 0.06, 0);
  },
  dialupChirp() {
    this.playTone(520, "sine", 0.12, 0);
    this.playTone(780, "sine", 0.12, 0.12);
    this.playTone(1040, "triangle", 0.18, 0.24);
  }
};

/* ==========================================================================
   BAGIAN E: UTILITAS RENDER SLOT GAMBAR, EFEK PARTIKEL, & KALKULASI
   ========================================================================== */
const FOTO_SLOTS = new Set(["regina", "fotoKontakRegina", "karen", "gretchen", "cady"]);

function renderSlotHTML(slotPath, labelNama, extraClass = "") {
  if (slotPath && slotPath.trim() !== "") {
    return `<div class="img-slot-box ${extraClass}${FOTO_SLOTS.has(labelNama) ? " foto" : ""}"><img src="${escapeHTML(slotPath)}" alt="${escapeHTML(labelNama)}"></div>`;
  }
  const labelRapi = String(labelNama).replace(/^ikon/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return `
    <div class="img-slot-box ${extraClass}" aria-label="Placeholder ${escapeHTML(labelRapi)}">
      <div class="img-slot-placeholder">
        <span>✨</span>
        <span class="ph-label">${escapeHTML(labelRapi)}</span>
      </div>
    </div>
  `;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isWednesdayActive() {
  if (APP_STATE.modeRabuOverride !== null) return APP_STATE.modeRabuOverride;
  return new Date().getDay() === 3;
}

function applyWednesdayTheme(triggerInitialConfetti = false) {
  const active = isWednesdayActive();
  document.body.classList.toggle("wednesday-hyper", active);
  const btn = document.getElementById("wednesday-toggle-btn");
  if (btn) {
    btn.textContent = active ? "🎀 Pink mode: ON" : "🎀 Pink mode: OFF";
  }
  if (active && triggerInitialConfetti) {
    spawnConfettiBurst(55, 8000);
  }
}

function spawnConfettiBurst(count = 50, maxDurationMs = 8000) {
  if (!isWednesdayActive() || isReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  const colors = ["#FF3B9A", "#FF8FC7", "#C9A7FF", "#FFF27A"];
  const safeCount = Math.min(count, 80);

  for (let i = 0; i < safeCount; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    el.style.left = Math.random() * 100 + "vw";
    el.style.background = colors[i % colors.length];
    const dur = 2.6 + Math.random() * 2.8;
    el.style.animationDuration = dur + "s";
    el.style.animationDelay = Math.random() * 0.9 + "s";
    layer.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, maxDurationMs);
  }
}

function spawnFlyingBurnBookPages() {
  if (isReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  const quotes = shuffleArray(GOSIP_KERTAS_TERBANG).slice(0, 10);
  const bgSlots = [IMAGES.lembarBurnBook1, IMAGES.lembarBurnBook2, IMAGES.lembarBurnBook3, IMAGES.teksturKertasScrapbook].filter(Boolean);

  quotes.forEach((quote, idx) => {
    const page = document.createElement("div");
    page.className = "flying-burn-page";
    page.style.left = (4 + (idx * 9) + Math.random() * 4) + "vw";
    page.style.setProperty("--rot-start", (-16 + Math.random() * 12) + "deg");
    page.style.setProperty("--rot-end", (8 + Math.random() * 22) + "deg");
    page.style.animationDelay = (idx * 0.14) + "s";
    if (bgSlots.length > 0) {
      page.style.backgroundImage = `url('${bgSlots[idx % bgSlots.length]}')`;
      page.style.backgroundSize = "cover";
    }
    page.innerHTML = `<strong style="color:#E6217F;font-size:0.8rem;">BURN BOOK ★</strong><br>“${escapeHTML(quote)}”`;
    layer.appendChild(page);
    setTimeout(() => {
      if (page.parentNode) page.parentNode.removeChild(page);
    }, 3900);
  });
}

function calculateLargestRemainderPercentages(scoreObj) {
  const keys = Object.keys(scoreObj);
  const total = keys.reduce((acc, k) => acc + scoreObj[k], 0);
  if (total <= 0) {
    return { R: 15, G: 15, K: 14, C: 14, J: 14, D: 14, N: 14 };
  }
  const exacts = keys.map(k => {
    const raw = (scoreObj[k] / total) * 100;
    const floored = Math.floor(raw);
    return { key: k, floored, remainder: raw - floored };
  });
  let sumFloored = exacts.reduce((acc, item) => acc + item.floored, 0);
  exacts.sort((a, b) => b.remainder - a.remainder);
  let idx = 0;
  while (sumFloored < 100 && idx < exacts.length) {
    exacts[idx].floored += 1;
    sumFloored += 1;
    idx++;
  }
  const result = {};
  exacts.forEach(item => { result[item.key] = item.floored; });
  return result;
}

function navigateWithDiary(nextScreen, titleText, iconText, callback) {
  SoundFX.clickGloss();
  const overlay = document.getElementById("diary-transition");
  if (isReducedMotion()) {
    APP_STATE.layar = nextScreen;
    updateWindowHeader(titleText, iconText);
    if (callback) callback();
    renderCurrentScreen();
    return;
  }
  overlay.classList.add("active");
  requestAnimationFrame(() => {
    overlay.classList.add("closed");
  });
  setTimeout(() => {
    APP_STATE.layar = nextScreen;
    updateWindowHeader(titleText, iconText);
    if (callback) callback();
    renderCurrentScreen();
    const win = document.getElementById("main-window");
    win.classList.remove("minimized");
  }, 460);
  setTimeout(() => {
    overlay.classList.remove("closed");
  }, 620);
  setTimeout(() => {
    overlay.classList.remove("active");
  }, 1120);
}

function updateWindowHeader(title, icon = "💖") {
  document.getElementById("window-title-label").textContent = title;
  document.getElementById("window-title-icon").textContent = icon;
}

function copyTextWithFallback(text, containerEl) {
  SoundFX.clickGloss();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showInlineNotice(containerEl, "✨ Copied! Don’t let it fall into the next table’s hands.");
    }).catch(() => {
      showManualCopyBox(containerEl, text);
    });
  } else {
    showManualCopyBox(containerEl, text);
  }
}

function showInlineNotice(containerEl, msg) {
  let box = containerEl.querySelector(".copy-feedback-area");
  if (!box) {
    box = document.createElement("div");
    box.className = "copy-feedback-area";
    containerEl.appendChild(box);
  }
  box.innerHTML = `<p class="pill-badge" style="margin-top:10px;">${escapeHTML(msg)}</p>`;
}

function showManualCopyBox(containerEl, text) {
  let box = containerEl.querySelector(".copy-feedback-area");
  if (!box) {
    box = document.createElement("div");
    box.className = "copy-feedback-area";
    containerEl.appendChild(box);
  }
  box.innerHTML = `
    <p style="font-size:0.84rem;font-weight:700;margin:8px 0 4px;">Copy the text below manually:</p>
    <textarea readonly rows="3" style="width:100%;border-radius:12px;padding:8px;border:2px solid var(--pink-hot);background:var(--input-bg);color:var(--text-main);">${escapeHTML(text)}</textarea>
  `;
}

/* ==========================================================================
   BAGIAN F: RENDER SEMUA LAYAR APLIKASI
   ========================================================================== */
function renderCurrentScreen() {
  const container = document.getElementById("window-content");
  switch (APP_STATE.layar) {
    case "home":
      renderHomeScreen(container);
      break;
    case "gate1":
      renderGate1Screen(container);
      break;
    case "quiz1":
    case "bestie_p1":
    case "bestie_p2":
      renderQuiz1Screen(container);
      break;
    case "result1":
      renderResult1Screen(container);
      break;
    case "bestie_handoff":
      renderBestieHandoffScreen(container);
      break;
    case "bestie_result":
      renderBestieResultScreen(container);
      break;
    case "quiz2":
      renderQuiz2Screen(container);
      break;
    case "result2":
      renderResult2Screen(container);
      break;
    case "quiz3":
      renderQuiz3Screen(container);
      break;
    case "result3":
      renderResult3Screen(container);
      break;
    case "plastics":
      renderPlasticsScreen(container);
      break;
    case "burnbook":
      renderBurnBookScreen(container);
      break;
    case "rulecheck":
      renderRuleCheck(container);
      break;
    case "inbox":
      renderInboxScreen(container);
      break;
    case "diary":
      renderDiaryScreen(container);
      break;
  }
  attachHoloTiltListeners();
}

const PLASTIC_QUOTES = [
  "Wednesdays we wear pink. Thursdays we wear opinions.",
  "Stop trying to make fetch happen. It's not going to happen.",
  "You can't sit with us. (The seat is emotionally reserved.)",
  "Get in, loser. We're going shopping for lip gloss.",
  "The limit does not exist. Neither does my patience.",
  "Is butter a carb? Asking for Karen.",
  "Four for you, Glen Coco. None for the rest of you.",
  "Fer sher. Grool. Fetch. Repeat."
];
const PLASTICS = [
  { k: "R", tag: "Queen Bee • Center Table", line: "She doesn't hate you. She just ranks you.", rule: "Wednesdays = pink. No negotiation.", meter: 100 },
  { k: "G", tag: "Chief of Hot Gossip", line: "Her hair is so big because it's full of secrets.", rule: "Keeps trying to make fetch happen. It's not happening.", meter: 88 },
  { k: "K", tag: "Sunshine • Weather Girl", line: "I'm a mouse, duh. Every Halloween. Every year.", rule: "Is butter a carb? Ask Karen.", meter: 76 }
];
function plasticStripHTML() {
  return `<div class="plastics-strip">${PLASTICS.map((p, i) => {
    const c = DATA_KARAKTER[p.k];
    return `<button type="button" class="plastic-mini" data-action="open-plastics"><span class="plastic-badge">PLASTIC #${i + 1}</span><div class="plastic-photo">${renderSlotHTML(IMAGES[c.slot], c.slot)}</div><b>${escapeHTML(c.nama)}</b></button>`;
  }).join("")}</div>`;
}
function renderHomeScreen(el) {
  const q = PLASTIC_QUOTES[Math.floor(Math.random() * PLASTIC_QUOTES.length)];
  el.innerHTML = `
    <div style="text-align:center; padding:8px 4px;">
      <span class="pill-badge">★ THE PLASTICS EDITION ★</span>
      <h2 class="chrome-title">Secrets of Burnbook</h2>
      <p style="font-size:1.05rem; max-width:560px; margin:8px auto 14px; line-height:1.5;">
        Hi, new girl. 💅 Welcome to the only page in school with a seat chart <em>and</em> a grudge list. Take a quiz, find your table, and don't wear sweatpants on a Monday.
      </p>
      <div class="plastics-banner">
        <div class="plastics-marquee-title">💗 MEET THE PLASTICS 💗</div>
        <figure class="cast-photo"><div class="tape-strip"></div><img src="assets/img/a4fef9129f.jpg" alt="The Plastics and the new girl"></figure>
        ${plasticStripHTML()}
        <p class="plastic-quote">“${escapeHTML(q)}”</p>
        <button type="button" class="glossy-btn small" data-action="open-plastics">💅 Open The Plastics.exe</button>
      </div>
      ${IMAGES.fotoGeng ? `<figure class="geng-foto"><div class="tape-strip"></div><img src="${escapeHTML(IMAGES.fotoGeng)}" alt="The girls say shh"><figcaption>Don't tell anyone, okay? ♡</figcaption></figure>` : ""}
      <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:12px; margin-bottom:18px;">
        <div class="holo-card hero-card" style="text-align:left;">
          <div style="font-family:var(--font-hand); color:var(--pink-hot); font-size:1.35rem; transform:rotate(-3deg); display:inline-block;">start here, bestie ♡</div>
          <div class="card-stk" aria-hidden="true">${stk(27, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(43, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0; font-size:1.4rem;">1. Which Plastic Are You?</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            An AIM chat with Regina_xoxo &amp; the girls. Includes an acceptance letter and a mix CD. You're welcome.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-quiz1">Enter The Chat</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(48, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(22, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">2. How Queen Bee Are You?</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            Reply to 5 flip-phone texts before the bell. Choose wisely. Or don't. Fetch.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-quiz2">Open Flip Phone</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(29, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(16, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">3. Where Do You Sit?</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            A teen-mag quiz that drops your pawn on a lunch table. Spoiler: you can't sit with us.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-quiz3">Check The Map</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(35, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(0, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">4. The Plastics</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            The handbook, the rules, the rankings. Plus Cady, the wannabe who learned too fast.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-plastics">Read The Handbook</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(1, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(46, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">5. Text Inbox</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            One chat room per Plastic, plus the group chat that discusses your quiz result. Reply at your own risk.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-inbox">Open Inbox</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(37, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(42, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">6. Cady's Diary</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            Her entries get more plastic every time you finish a quiz. You did this to her.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-diary">Read Diary</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(17, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(40, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">7. Wednesday Rule Check</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">A new rule from the poster every day. Pick your answer, Regina gives you a score.</p>
          <button type="button" class="glossy-btn small" data-action="open-rulecheck">Check My Outfit</button>
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; border-top:2px dashed var(--pink-bubblegum); padding-top:14px;">
        <button type="button" class="glossy-btn secondary small" data-action="open-burnbook">📔 Burn Book Scrapbook</button>
      </div>
    </div>
  `;
}

function renderPlasticsScreen(el) {
  const cady = DATA_KARAKTER.C;
  el.innerHTML = `
    <div style="text-align:center;">
      <span class="pill-badge">💅 THE PLASTICS 💅</span>
      <h2 class="chrome-title">The Plastics</h2>
      <p style="margin:6px auto 14px; max-width:520px;">Three girls. One table. Zero chill. If you're reading this, you're not one of them (yet).</p>
      <figure class="cast-photo wide"><div class="tape-strip"></div><img src="assets/img/fd42c0d23f.jpg" alt="The girls, mid-gossip"><figcaption>caught staring. rude.</figcaption></figure>
    </div>
    <div class="plastics-grid">
      ${PLASTICS.map((p, i) => {
        const c = DATA_KARAKTER[p.k];
        return `<article class="holo-card plastic-card">
          <span class="plastic-badge">PLASTIC #${i + 1}</span>
          <div class="plastic-photo big">${renderSlotHTML(IMAGES[c.slot], c.slot)}</div>
          <h3 style="font-family:var(--font-display); margin:6px 0 0;">${escapeHTML(c.nama)}</h3>
          <p class="pl-tag">${escapeHTML(p.tag)}</p>
          <p style="font-size:0.9rem; margin:4px 0;">“${escapeHTML(p.line)}”</p>
          <p class="pl-rule">📜 ${escapeHTML(p.rule)}</p>
          <div class="score-bar-track"><div class="score-bar-fill" style="width:${p.meter}%"></div></div>
          <small style="font-weight:700;">Plastic-o-meter: ${p.meter}%</small>
        </article>`;
      }).join("")}
    </div>
    <div class="holo-card" style="margin-top:14px; display:flex; gap:14px; align-items:center;">
      <div class="plastic-photo" style="width:86px; height:110px; flex-shrink:0;">${renderSlotHTML(IMAGES.cady, "cady")}</div>
      <div>
        <span class="plastic-badge" style="background:#C9A7FF;">WANNABE PLASTIC</span>
        <h3 style="font-family:var(--font-display); margin:4px 0 2px;">Cady</h3>
        <p style="margin:0; font-size:0.9rem;">${escapeHTML(cady.roast)}</p>
      </div>
    </div>
    <section class="rules-poster" aria-label="Mean Girls Rules">
      <h3 class="rules-title">Mean Girls</h3>
      <div class="rules-head"><span class="dots"></span><h3 class="rules-title">Rules</h3><span class="dots"></span></div>
      <ol class="rules-list">
        <li>On Mondays, wear coloured shoes.</li>
        <li>On Tuesdays, wear shirts with slogans on them.</li>
        <li>On Wednesdays, wear pink.</li>
        <li>On Fridays, wear jeans or track pants.</li>
        <li>Never wear hoop earrings, they are Regina's thing.</li>
        <li>Always match your shoes to your skirt colour, unless they are boots.</li>
        <li>Never wear a tank top two days in a row.</li>
        <li>Only wear your hair in a ponytail once a week.</li>
      </ol>
      <p class="rules-foot">Rules are subject to Regina's mood. You can't sit with us.</p>
    </section>
    <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px;">
      <button type="button" class="glossy-btn small" data-action="open-quiz1">💬 Which Plastic Are You?</button>
      <button type="button" class="glossy-btn secondary small" data-action="open-burnbook">📔 Burn Book</button>
    </div>
  `;
}

function renderGate1Screen(el) {
  el.innerHTML = `
    <div style="text-align:center; padding:16px 8px;">
      <div style="width:90px;height:90px;margin:0 auto 10px;">
        ${renderSlotHTML(IMAGES.mahkota, "mahkota")}
      </div>
      <h2 class="chrome-title" style="font-size:2rem;">Hold Up, Sweetie.</h2>
      <p style="font-size:1.1rem; font-weight:700; margin:10px 0 18px;">
        “Are you sure you can sit with us?”
      </p>
      <div id="gate-reply-area" style="min-height:36px; margin-bottom:14px;"></div>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">
        <button type="button" class="glossy-btn" id="gate-yes-btn">Duh. Obviously.</button>
        <button type="button" class="glossy-btn secondary" id="gate-shy-btn">Yes, but I’m pretending to be shy</button>
      </div>
    </div>
  `;

  document.getElementById("gate-yes-btn").onclick = () => {
    SoundFX.chatPing();
    document.getElementById("gate-reply-area").innerHTML =
      `<span class="pill-badge">Regina_xoxo: “So confident. Cute. We’ll see.”</span>`;
    setTimeout(() => startQuiz1Session("quiz1"), 850);
  };

  document.getElementById("gate-shy-btn").onclick = () => {
    SoundFX.chatPing();
    document.getElementById("gate-reply-area").innerHTML =
      `<span class="pill-badge">Gretchen&lt;3: “Aww, so humble! Come sit!”</span>`;
    setTimeout(() => startQuiz1Session("quiz1"), 850);
  };
}

function startQuiz1Session(mode) {
  APP_STATE.q1Urutan = shuffleArray(DATA_KUIS_1).map(q => ({
    ...q,
    opsiAcak: shuffleArray(q.opsi)
  }));
  APP_STATE.q1Index = 0;
  APP_STATE.q1Skor = { R: 0, G: 0, K: 0, C: 0 };
  navigateWithDiary(mode, mode === "quiz1" ? "AIM_Chat_Plastics.exe" : "BFF_Test.exe", "💬");
}

function renderQuiz1Screen(el) {
  const q = APP_STATE.q1Urutan[APP_STATE.q1Index];
  const progressPct = Math.round(((APP_STATE.q1Index + 1) / APP_STATE.q1Urutan.length) * 100);
  const playerLabel = APP_STATE.layar === "bestie_p1"
    ? "Player 1’s Turn"
    : APP_STATE.layar === "bestie_p2"
      ? "Player 2’s Turn"
      : "Cafeteria Chat";

  el.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px;">
      <span class="pill-badge">${playerLabel} • Message ${APP_STATE.q1Index + 1} of ${APP_STATE.q1Urutan.length}</span>
      <span style="font-size:0.82rem; font-weight:700;">${progressPct}%</span>
    </div>

    <div class="ym-chat-box">
      <div class="ym-sender-row">
        <div class="ym-avatar">${renderSlotHTML(IMAGES[q.avatarSlot], q.avatarSlot)}</div>
        <div>
          <strong style="color:var(--pink-hot); font-size:0.98rem;">${escapeHTML(q.pengirim)}</strong>
          <div style="font-size:0.76rem; color:var(--text-muted);" id="ym-typing-status">
            typing<span class="typing-dots"><span></span><span></span><span></span></span>
          </div>
        </div>
      </div>
      <div class="ym-bubble" id="ym-question-bubble" style="opacity:0.45;">
        <em>Menunggu pesan masuk...</em>
      </div>
    </div>

    <div class="options-stack" id="ym-options-area" style="opacity:0.35; pointer-events:none;">
      ${q.opsiAcak.map((opt, idx) => `
        <button type="button" class="option-choice-btn" data-opt-idx="${idx}">
          💌 ${escapeHTML(opt.teks)}
        </button>
      `).join("")}
    </div>
  `;

  const revealDelay = isReducedMotion() ? 50 : 750;
  setTimeout(() => {
    const bubble = document.getElementById("ym-question-bubble");
    const status = document.getElementById("ym-typing-status");
    const opts = document.getElementById("ym-options-area");
    if (!bubble) return;
    bubble.style.opacity = "1";
    bubble.textContent = `“${q.teks}”`;
    status.textContent = "Online • Just now";
    opts.style.opacity = "1";
    opts.style.pointerEvents = "auto";
    SoundFX.chatPing();
    if (q.buzz && !isReducedMotion()) {
      const win = document.getElementById("main-window");
      win.classList.remove("buzz-anim");
      void win.offsetWidth;
      win.classList.add("buzz-anim");
    }
  }, revealDelay);

  el.querySelectorAll(".option-choice-btn").forEach(btn => {
    btn.onclick = () => {
      SoundFX.clickGloss();
      const chosen = q.opsiAcak[Number(btn.dataset.optIdx)];
      Object.keys(chosen.skor).forEach(k => {
        APP_STATE.q1Skor[k] = (APP_STATE.q1Skor[k] || 0) + chosen.skor[k];
      });

      if (APP_STATE.q1Index + 1 < APP_STATE.q1Urutan.length) {
        APP_STATE.q1Index += 1;
        renderQuiz1Screen(el);
      } else {
        const computed = computeQuiz1Result();
        if (APP_STATE.layar === "bestie_p1") {
          APP_STATE.bestieP1Result = computed;
          navigateWithDiary("bestie_handoff", "Pass_To_Bestie.exe", "👯");
        } else if (APP_STATE.layar === "bestie_p2") {
          APP_STATE.bestieP2Result = computed;
          navigateWithDiary("bestie_result", "BFF_Match.doc", "💞", () => {
            spawnConfettiBurst(60, 8000);
            spawnFlyingBurnBookPages();
          });
        } else {
          APP_STATE.hasilTerakhir = { jenis: "Kuis 1: Geng Kantin", data: computed };
          navigateWithDiary("result1", "Your_Clique.doc", "👑", () => {
            spawnConfettiBurst(60, 8000);
            spawnFlyingBurnBookPages();
          });
        }
      }
    };
  });
}

function computeQuiz1Result() {
  const pct = calculateLargestRemainderPercentages(APP_STATE.q1Skor);
  const sorted = Object.keys(pct)
    .map(k => ({ kode: k, persen: pct[k] }))
    .sort((a, b) => b.persen - a.persen);

  const top1 = sorted[0];
  const top2 = sorted[1];
  let tipeKhusus = "normal";
  let gelarKhusus = "";
  let topKode = top1.kode;

  if (top1.persen >= 55) {
    tipeKhusus = "queen_mutlak";
    gelarKhusus = "👑 ABSOLUTE QUEEN BEE — The Center Table Is Officially Yours!";
  } else if (top1.persen < 24) {
    tipeKhusus = "plastik_gagal";
    gelarKhusus = "Not Plastic Enough for Any Table, But Still Loved.";
  } else if (top1.persen - top2.persen < 8) {
    tipeKhusus = "campuran";
    gelarKhusus = `${DATA_KARAKTER[top1.kode].nama} undercover as ${DATA_KARAKTER[top2.kode].nama}`;
  }

  return {
    pct,
    sorted,
    top1,
    top2,
    topKode,
    tipeKhusus,
    gelarKhusus,
    nomorAnggota: "PLK-" + Math.floor(1000 + Math.random() * 9000)
  };
}

function renderResult1Screen(el) {
  const res = APP_STATE.hasilTerakhir && APP_STATE.hasilTerakhir.data ? APP_STATE.hasilTerakhir.data : computeQuiz1Result();
  const charMain = DATA_KARAKTER[res.topKode];
  const charSecond = DATA_KARAKTER[res.top2.kode];


  el.innerHTML = `
    <div class="holo-card">
      <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:center; justify-content:space-between;">
        <div style="display:flex; gap:14px; align-items:center; flex:1; min-width:240px;">
          <div style="width:110px; height:146px; flex-shrink:0;">
            ${renderSlotHTML(IMAGES[charMain.slot], charMain.slot)}
          </div>
          <div>
            ${res.gelarKhusus ? `<span class="pill-badge" style="margin-bottom:6px;">${escapeHTML(res.gelarKhusus)}</span>` : ""}
            ${["R","G","K"].includes(charMain.kode) ? `<span class="plastic-badge" style="margin-bottom:6px;">💅 OFFICIAL PLASTIC</span><br>` : ""}<h2 class="chrome-title" style="font-size:1.95rem;">
              ${escapeHTML(charMain.nama)} (${res.top1.persen}%)
            </h2>
            <p style="font-weight:700; color:var(--pink-hot); margin:2px 0 6px;">${escapeHTML(charMain.julukan)}</p>
            <p style="margin:0 0 6px; font-size:0.94rem;">“${escapeHTML(charMain.roast)}”</p>
            <p style="margin:0; font-size:0.9rem;">${escapeHTML(charMain.deskripsi)}</p>
            ${res.tipeKhusus === "campuran" ? `
              <p style="margin:6px 0 0; font-size:0.86rem; background:var(--pink-soft); padding:6px 10px; border-radius:10px;">
                <strong>Your Second Side (${escapeHTML(charSecond.nama)} ${res.top2.persen}%):</strong> ${escapeHTML(charSecond.deskripsi)}
              </p>
            ` : ""}
            <p style="margin:8px 0 0; font-weight:700; color:var(--pink-hot); font-size:0.9rem;">
              💖 ${escapeHTML(charMain.penguat)}
            </p>
          </div>
        </div>
      </div>

      <div style="margin-top:16px; padding-top:12px; border-top:2px dashed var(--pink-bubblegum);">
        <strong style="display:block; margin-bottom:8px; font-size:0.9rem;">Your Cafeteria DNA (Total 100%):</strong>
        ${res.sorted.map(item => `
          <div class="score-bar-row">
            <div class="score-bar-label">
              <span>${escapeHTML(DATA_KARAKTER[item.kode].nama)}</span>
              <span>${item.persen}%</span>
            </div>
            <div class="score-bar-track">
              <div class="score-bar-fill" style="width:${item.persen}%;"></div>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="tab-strip" role="tablist">
        <button type="button" class="glossy-btn small ${APP_STATE.q1TabHasil === "surat" ? "" : "chrome"}" data-q1tab="surat">💌 A. Acceptance Letter</button>
        <button type="button" class="glossy-btn small ${APP_STATE.q1TabHasil === "kartu" ? "" : "chrome"}" data-q1tab="kartu">🪪 B. Member Card</button>
        <button type="button" class="glossy-btn small ${APP_STATE.q1TabHasil === "cd" ? "" : "chrome"}" data-q1tab="cd">💿 C. Mix CD &amp; Away Message</button>
      </div>

      <div id="q1-tab-panel" style="background:var(--input-bg); border:2px solid var(--pink-bubblegum); border-radius:16px; padding:14px;"></div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;" id="q1-share-area">
        <button type="button" class="glossy-btn small" id="copy-q1-btn">💾 Save my result image</button>
        <button type="button" class="glossy-btn secondary small" data-action="open-quiz1">🔄 Retake it, I’m not done</button>
      </div>
    </div>

    ${renderCrossPromoFooter("quiz1")}
  `;

  renderQ1TabContent(charMain, res);

  el.querySelectorAll("[data-q1tab]").forEach(btn => {
    btn.onclick = () => {
      SoundFX.clickGloss();
      APP_STATE.q1TabHasil = btn.dataset.q1tab;
      renderResult1Screen(el);
    };
  });

  document.getElementById("copy-q1-btn").onclick = () => {
    SoundFX.clickGloss(); saveResultImage();
  };
}

function renderQ1TabContent(charMain, res) {
  const panel = document.getElementById("q1-tab-panel");
  if (!panel) return;

  if (APP_STATE.q1TabHasil === "surat") {
    panel.innerHTML = `
      <div style="border:2px dashed var(--pink-hot); padding:14px; border-radius:12px; background:var(--card-bg);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong>OFFICIAL PLASTICS ACCEPTANCE LETTER</strong>
          <span class="pill-badge">No. ${escapeHTML(res.nomorAnggota)}</span>
        </div>
        <p style="margin:10px 0;">
          “You are hereby <strong>ACCEPTED</strong> at our table. Terms and conditions apply, and we reserve the right to change our minds at any time.”
        </p>
        <p style="font-size:0.84rem; color:var(--text-muted); margin:0 0 8px;">
          Special terms: bring spare lip gloss, be ready for sudden drama, and never leak the contents of this letter to the next table.
        </p>
        <div class="sig-line"><span>Signed,</span><span class="sig">${escapeHTML(charMain.nama)}</span><span style="color:var(--pink-hot)">♥</span></div>
      </div>
    `;
  } else if (APP_STATE.q1TabHasil === "kartu") {
    panel.innerHTML = `
      <div style="max-width:360px; margin:0 auto; border:3px solid var(--pink-hot); border-radius:16px; padding:12px; background:linear-gradient(135deg, #FFD6EC, #E6D6FF); color:#2B1030;">
        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.78rem; border-bottom:1.5px solid #E6217F; padding-bottom:4px; margin-bottom:8px;">
          <span>LAMINATED MEMBER CARD</span>
          <span>${escapeHTML(res.nomorAnggota)}</span>
        </div>
        <div style="display:flex; gap:12px; align-items:center;">
          <div style="width:74px; height:96px; flex-shrink:0;">
            ${renderSlotHTML(IMAGES[charMain.slot], charMain.slot)}
          </div>
          <div>
            <div style="font-family:var(--font-display); font-size:1.15rem;">${escapeHTML(charMain.nama)}</div>
            <div style="font-size:0.8rem; font-weight:700;">${escapeHTML(charMain.julukan)}</div>
            <div style="margin-top:8px; font-size:0.74rem; background:#FFF27A; padding:3px 8px; border-radius:8px; display:inline-block; font-weight:700;">
              “Valid until someone more interesting shows up.”
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <div>
        <div class="cd-case">
          <div class="cd-disc">${IMAGES.cd ? `<img src="${escapeHTML(IMAGES.cd)}" alt="">` : "💿"}</div>
          <div class="cd-sleeve">
            <strong class="cd-title">${escapeHTML(charMain.nama)}’s Burn Mix CD</strong>
            <ul class="cd-tracks">${charMain.lagu.map(l => `<li>${escapeHTML(l)}</li>`).join("")}</ul>
          </div>
        </div>
        <strong style="font-size:0.86rem;">3 Clique Rules:</strong>
        <ol style="margin:4px 0 10px; padding-left:18px; font-size:0.84rem;">
          ${charMain.aturan.map(a => `<li>${escapeHTML(a)}</li>`).join("")}
        </ol>
        <strong style="font-size:0.86rem;">3 Hot Rumors:</strong>
        <ul style="margin:4px 0 10px; padding-left:18px; font-size:0.84rem;">
          ${charMain.gosip.map(g => `<li>“${escapeHTML(g)}”</li>`).join("")}
        </ul>
        <label for="aim-away-input" style="display:block; font-size:0.82rem; font-weight:700; margin-bottom:4px;">
          Your AIM away message (AOL Instant Messenger status, max 60 characters):
        </label>
        <input id="aim-away-input" type="text" maxlength="60" value="${escapeHTML(APP_STATE.q1AwayMsg)}"
          style="width:100%; padding:8px 12px; border-radius:12px; border:2px solid var(--pink-hot); background:var(--card-bg); color:var(--text-main); font-family:var(--font-body);">
      </div>
    `;
    const input = document.getElementById("aim-away-input");
    input.oninput = () => {
      APP_STATE.q1AwayMsg = input.value;
    };
  }
}

function renderBestieHandoffScreen(el) {
  el.innerHTML = `
    <div style="text-align:center; padding:18px 8px;">
      <div style="font-size:3rem;">🔒👯</div>
      <h2 class="chrome-title" style="font-size:1.95rem;">Player 1’s Answers Locked!</h2>
      <p style="max-width:460px; margin:8px auto 18px; line-height:1.5;">
        Player 1’s answers are safe inside the Secrets of Burnbook. Now hand this device to your bestie, no peeking!
      </p>
      <button type="button" class="glossy-btn" id="start-bestie-p2-btn">Pass it to your bestie 💖</button>
    </div>
  `;
  document.getElementById("start-bestie-p2-btn").onclick = () => {
    startQuiz1Session("bestie_p2");
  };
}

function renderBestieResultScreen(el) {
  const p1 = APP_STATE.bestieP1Result;
  const p2 = APP_STATE.bestieP2Result;
  if (!p1 || !p2) {
    renderHomeScreen(el);
    return;
  }
  const c1 = DATA_KARAKTER[p1.topKode];
  const c2 = DATA_KARAKTER[p2.topKode];

  const keys = ["R", "G", "K", "C", "J", "D", "N"];
  let totalDiff = 0;
  keys.forEach(k => {
    totalDiff += Math.abs((p1.pct[k] || 0) - (p2.pct[k] || 0));
  });
  const kecocokan = Math.max(15, Math.min(100, Math.round(100 - totalDiff / 2)));

  let labelHubungan = "";
  if (p1.topKode === p2.topKode) {
    labelHubungan = "Identical twins. The cafeteria isn’t big enough for both of you.";
  } else {
    const pair1 = `${p1.topKode}-${p2.topKode}`;
    const pair2 = `${p2.topKode}-${p1.topKode}`;
    labelHubungan = LABEL_BESTIE[pair1] || LABEL_BESTIE[pair2] || "A unique combo that has the next table curious.";
  }

  el.innerHTML = `
    <div class="holo-card" style="text-align:center;">
      <span class="pill-badge">BESTIE COMPATIBILITY RESULT</span>
      <h2 class="chrome-title">${kecocokan}% Match!</h2>
      <p style="font-family:var(--font-display); font-size:1.15rem; color:var(--pink-hot); margin:4px 0 14px;">
        “${escapeHTML(labelHubungan)}”
      </p>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:480px; margin:0 auto 14px;">
        <div style="background:var(--input-bg); border:2px solid var(--pink-bubblegum); border-radius:16px; padding:10px;">
          <div style="width:76px; height:98px; margin:0 auto 6px;">${renderSlotHTML(IMAGES[c1.slot], c1.slot)}</div>
          <strong>Player 1: ${escapeHTML(c1.nama)}</strong>
          <div style="font-size:0.8rem; color:var(--text-muted);">${escapeHTML(c1.julukan)}</div>
        </div>
        <div style="background:var(--input-bg); border:2px solid var(--lavender); border-radius:16px; padding:10px;">
          <div style="width:76px; height:98px; margin:0 auto 6px;">${renderSlotHTML(IMAGES[c2.slot], c2.slot)}</div>
          <strong>Player 2: ${escapeHTML(c2.nama)}</strong>
          <div style="font-size:0.8rem; color:var(--text-muted);">${escapeHTML(c2.julukan)}</div>
        </div>
      </div>

      <p style="font-weight:700; color:var(--pink-hot); font-size:0.92rem;">
        💖 The best friendships aren’t about always being the same. They’re about defending each other at any table.
      </p>

      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px;">
        <button type="button" class="glossy-btn secondary small" data-action="open-home">🏠 Back to Desktop</button>
      </div>
    </div>
  `;
}

function renderQuiz2Screen(el) {
  const q = DATA_KUIS_2[APP_STATE.q2Index];
  const screen = `<div class="ph-ui"><div class="ph-bar"><span>✉ New Message</span><span>2004</span></div>
    <div class="ph-sms"><div class="sms-header"><span class="fp-av sm" style="width:30px;height:30px">${IMAGES.fotoKontakRegina ? `<img src="${escapeHTML(IMAGES.fotoKontakRegina)}" alt="">` : "💗"}</span><span>Regina_xoxo</span></div>
      <p>“${escapeHTML(q.teks)}”</p></div></div>`;
  el.innerHTML = `
    <div style="text-align:center; margin-bottom:6px;">
      <span class="pill-badge">TEXT ${APP_STATE.q2Index + 1} OF ${DATA_KUIS_2.length}</span>
    </div>
    ${phoneHTML(screen)}
    <div class="options-stack" style="max-width:520px;margin:0 auto;">
      <div style="font-size:0.78rem; color:#683A73; text-align:center; font-weight:700;">Pick your reply ▼</div>
      ${q.opsi.map((opt, idx) => `
        <button type="button" class="option-choice-btn" style="padding:10px 12px; font-size:0.9rem;" data-q2idx="${idx}">
          📲 ${escapeHTML(opt.teks)}
        </button>
      `).join("")}
    </div>
  `;
  el.querySelectorAll("[data-q2idx]").forEach(btn => {
    btn.onclick = () => {
      SoundFX.phoneBeep();
      const chosen = q.opsi[Number(btn.dataset.q2idx)];
      APP_STATE.q2Total += chosen.poin;
      if (APP_STATE.q2Index + 1 < DATA_KUIS_2.length) {
        APP_STATE.q2Index += 1;
        renderQuiz2Screen(el);
      } else {
        const hasil = HASIL_KUIS_2.find(h => APP_STATE.q2Total >= h.min && APP_STATE.q2Total <= h.max) || HASIL_KUIS_2[0];
        APP_STATE.hasilTerakhir = {
          jenis: "Kuis 2: Seberapa Queen Bee",
          data: { skor: APP_STATE.q2Total, hasil }
        };
        navigateWithDiary("result2", "Last_Text_Regina.exe", "👑", () => {
          spawnConfettiBurst(55, 8000);
          spawnFlyingBurnBookPages();
        });
      }
    };
  });
}

function renderResult2Screen(el) {
  const skor = APP_STATE.q2Total;
  const hasil = HASIL_KUIS_2.find(h => skor >= h.min && skor <= h.max) || HASIL_KUIS_2[0];
  let crownsHTML = "";
  for (let i = 1; i <= 5; i++) {
    crownsHTML += `<span style="font-size:1.6rem; opacity:${i <= hasil.level ? "1" : "0.25"};">👑</span>`;
  }

  el.innerHTML = `
    <div class="holo-card" style="max-width:520px; margin:0 auto; text-align:center;">
      <span class="pill-badge">QUEEN BEE SCORE: ${skor} / 20</span>
      <div style="margin:8px 0;">${crownsHTML}</div>
      <h2 class="chrome-title" style="font-size:1.95rem;">Level ${hasil.level}: ${escapeHTML(hasil.julukan)}</h2>

      <div style="background:#E9F7FF; color:#1D1024; border:2.5px solid var(--pink-hot); border-radius:18px; padding:14px; text-align:left; margin:12px 0;">
        <div style="font-size:0.78rem; font-weight:700; color:#E6217F; margin-bottom:4px;">
          📩 Last Text from Regina_xoxo:
        </div>
        <p style="margin:0 0 8px; font-weight:700;">“${escapeHTML(hasil.teks)}”</p>
        <p style="margin:0; font-size:0.88rem; color:#4A1F5C;">💖 ${escapeHTML(hasil.penguat)}</p>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;" id="q2-share-area">
        <button type="button" class="glossy-btn secondary small" data-action="open-quiz2">🔄 Retake</button>
        <button type="button" class="glossy-btn small" id="copy-q2-btn">💾 Save my result image</button>
        <button type="button" class="glossy-btn chrome small" data-action="open-home">✨ Try another quiz</button>
      </div>
    </div>
    ${renderCrossPromoFooter("quiz2")}
  `;
  document.getElementById("copy-q2-btn").onclick = () => { SoundFX.clickGloss(); saveResultImage(); };

}

function renderQuiz3Screen(el) {
  const q = DATA_KUIS_3[APP_STATE.q3Index];
  el.innerHTML = `
    <div class="mag-quiz-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span class="pill-badge">★ TEEN MAG QUIZ 2004 ★</span>
        <span style="font-weight:700; font-size:0.85rem;">Question ${APP_STATE.q3Index + 1} / ${DATA_KUIS_3.length}</span>
      </div>
      <h3 style="font-family:var(--font-display); font-size:1.25rem; margin:6px 0 14px;">
        ${APP_STATE.q3Index + 1}. ${escapeHTML(q.teks)}
      </h3>
      <div class="options-stack">
        ${q.opsi.map((opt, idx) => `
          <button type="button" class="option-choice-btn" data-q3idx="${idx}">
            💗 ${escapeHTML(opt.teks)}
          </button>
        `).join("")}
      </div>
    </div>
  `;

  el.querySelectorAll("[data-q3idx]").forEach(btn => {
    btn.onclick = () => {
      SoundFX.clickGloss();
      const chosen = q.opsi[Number(btn.dataset.q3idx)];
      if (APP_STATE.q3Index === 0 && chosen.meja) {
        APP_STATE.q3MejaQ1 = chosen.meja;
      }
      Object.keys(chosen.skor).forEach(k => {
        APP_STATE.q3Skor[k] = (APP_STATE.q3Skor[k] || 0) + chosen.skor[k];
      });

      if (APP_STATE.q3Index + 1 < DATA_KUIS_3.length) {
        APP_STATE.q3Index += 1;
        renderQuiz3Screen(el);
      } else {
        const mejaMenang = computeQuiz3Table();
        APP_STATE.hasilTerakhir = {
          jenis: "Kuis 3: Peta Kantin",
          data: mejaMenang
        };
        navigateWithDiary("result3", "Cafeteria_Seating.exe", "🗺️", () => {
          spawnConfettiBurst(55, 8000);
          spawnFlyingBurnBookPages();
        });
      }
    };
  });
}

function computeQuiz3Table() {
  const keys = Object.keys(APP_STATE.q3Skor);
  let bestKey = APP_STATE.q3MejaQ1 || "G";
  let bestVal = -1;
  keys.forEach(k => {
    const val = APP_STATE.q3Skor[k];
    if (val > bestVal || (val === bestVal && k === APP_STATE.q3MejaQ1)) {
      bestVal = val;
      bestKey = k;
    }
  });
  return DATA_MEJA_KUIS_3[bestKey];
}

function renderResult3Screen(el) {
  const meja = computeQuiz3Table();
  const semuaMeja = Object.values(DATA_MEJA_KUIS_3);

  el.innerHTML = `
    <div class="holo-card">
      <div style="text-align:center;">
        <span class="pill-badge">OFFICIAL CAFETERIA SEATING</span>
        <h2 class="chrome-title" style="font-size:1.95rem;">${escapeHTML(meja.nama)}</h2>
      </div>

      <div class="canteen-map-stage" id="canteen-map-stage" role="img" aria-label="Cafeteria map, you sit at ${escapeHTML(meja.nama)}">
        ${IMAGES.denahKantin
          ? `<img src="${escapeHTML(IMAGES.denahKantin)}" alt="School cafeteria map" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;">`
          : `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0.25;font-family:var(--font-display);font-size:1.4rem;color:#E6217F;">LUNCH TABLE MAP</div>`
        }
        ${semuaMeja.map(m => `
          <div class="canteen-table-node ${m.kode === meja.kode ? "active-table" : ""}" style="left:${m.x}%; top:${m.y}%;" aria-label="${escapeHTML(m.nama)}${m.kode === meja.kode ? " (mejamu)" : ""}"></div>
        `).join("")}
        <div class="canteen-glow-ring" style="left:${meja.x}%; top:${meja.y}%;" aria-hidden="true"></div>
        <div class="canteen-pawn" id="canteen-pawn" style="left:50%; top:12%;">
          ${renderSlotHTML(IMAGES.pionPemain, "pionPemain")}
        </div>
      </div>

      <div style="display:flex; gap:14px; align-items:center; background:var(--input-bg); padding:12px; border-radius:16px; border:2px solid var(--pink-bubblegum);">
        <div class="holo-sticker" style="width:78px; height:78px; flex-shrink:0;">
          ${renderSlotHTML(IMAGES[meja.stikerSlot], meja.stikerSlot)}
        </div>
        <div>
          <p style="margin:0 0 6px; font-weight:700;">“${escapeHTML(meja.deskripsi)}”</p>
          <p style="margin:0; font-size:0.9rem; color:var(--pink-hot); font-weight:700;">💖 ${escapeHTML(meja.penguat)}</p>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px;" id="q3-share-area">
        <button type="button" class="glossy-btn small" id="copy-q3-btn">💾 Save my result image</button>
        <button type="button" class="glossy-btn secondary small" data-action="open-quiz3">🔄 Retake the map quiz</button>
      </div>
    </div>
    ${renderCrossPromoFooter("quiz3")}
  `;

  setTimeout(() => {
    const pawn = document.getElementById("canteen-pawn");
    if (pawn) {
      pawn.style.left = meja.x + "%";
      pawn.style.top = (meja.y - 9) + "%";
    }
  }, 180);

  document.getElementById("copy-q3-btn").onclick = () => {
    SoundFX.clickGloss(); saveResultImage();
  };
}

function renderCrossPromoFooter(currentQuiz) {
  return `
    <div style="margin-top:18px; padding:14px; border-radius:18px; background:var(--pink-pale); border:2px dashed var(--pink-hot); text-align:center;">
      <p style="font-family:var(--font-display); font-size:1.05rem; margin:0 0 10px;">
        “Want another quiz? The gossip never ends.”
      </p>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px;">
        <button type="button" class="glossy-btn small" data-action="open-plastics">💅 The Plastics</button>
        ${currentQuiz !== "quiz1" ? `<button type="button" class="glossy-btn small" data-action="open-quiz1">💬 Quiz 1: Which Plastic</button>` : ""}
        ${currentQuiz !== "quiz2" ? `<button type="button" class="glossy-btn small" data-action="open-quiz2">📱 Quiz 2: Queen Bee</button>` : ""}
        ${currentQuiz !== "quiz3" ? `<button type="button" class="glossy-btn small" data-action="open-quiz3">🗺️ Quiz 3: Lunch Map</button>` : ""}
        <button type="button" class="glossy-btn secondary small" data-action="open-burnbook">📔 Burn Book</button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   BAGIAN G: INTERAKSI GLOBAL, KURSOR GLITTER, NOTIFIKASI GOSIP, & INISIALISASI
   ========================================================================== */
function attachHoloTiltListeners() {
  document.querySelectorAll(".holo-card, .holo-sticker").forEach(card => {
    card.onmousemove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", x + "%");
      card.style.setProperty("--my", y + "%");
    };
  });
}

function spawnGlitterAt(x, y) {
  if (isReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  const existing = layer.querySelectorAll(".glitter-spark");
  if (existing.length >= 12) {
    existing[0].remove();
  }
  const spark = document.createElement("div");
  spark.className = "glitter-spark";
  spark.style.left = x + "px";
  spark.style.top = y + "px";
  layer.appendChild(spark);
  setTimeout(() => {
    if (spark.parentNode) spark.parentNode.removeChild(spark);
  }, 600);
}

function initPointerEffects() {
  let lastSparkTime = 0;
  document.addEventListener("mousemove", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    const now = Date.now();
    if (now - lastSparkTime > 55) {
      lastSparkTime = now;
      spawnGlitterAt(e.clientX, e.clientY);
    }
  });

  document.addEventListener("touchstart", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    const t = e.touches[0];
    if (t) {
      spawnGlitterAt(t.clientX - 8, t.clientY - 8);
      spawnGlitterAt(t.clientX + 8, t.clientY + 6);
    }
  }, { passive: true });
}

function scheduleNextGossipToast() {
  if (APP_STATE.gossipCount >= 4 || isReducedMotion()) return;
  const delay = 25000 + Math.random() * 20000;
  APP_STATE.gossipTimer = setTimeout(() => {
    const allowedScreens = ["home", "result1", "result2", "result3", "burnbook"];
    if (allowedScreens.includes(APP_STATE.layar) && APP_STATE.gossipCount < 4) {
      APP_STATE.gossipCount += 1;
      const toast = document.getElementById("gossip-toast");
      const textEl = document.getElementById("gossip-toast-text");
      textEl.textContent = GOSIP_POJOK[(APP_STATE.gossipCount - 1) % GOSIP_POJOK.length];
      toast.classList.add("show");
      SoundFX.chatPing();
      setTimeout(() => {
        toast.classList.remove("show");
      }, 4000);
    }
    scheduleNextGossipToast();
  }, delay);
}

function handleGlobalAction(action) {
  document.getElementById("start-menu-popup").classList.remove("open");
  document.getElementById("start-btn").setAttribute("aria-expanded", "false");

  switch (action) {
    case "open-home":
      navigateWithDiary("home", "Secrets_of_Burnbook.exe", "💖");
      break;
    case "open-quiz1":
      navigateWithDiary("gate1", "Can_You_Sit_With_Us.exe", "👑");
      break;
    case "open-bestie":
      startQuiz1Session("bestie_p1");
      break;
    case "open-quiz2":
      APP_STATE.q2Index = 0;
      APP_STATE.q2Total = 0;
      navigateWithDiary("quiz2", "Texts_From_Regina.exe", "📱");
      break;
    case "open-quiz3":
      APP_STATE.q3Index = 0;
      APP_STATE.q3Skor = { A: 0, O: 0, S: 0, P: 0, G: 0, B: 0 };
      navigateWithDiary("quiz3", "Teen_Mag_2004.exe", "🗺️");
      break;
    case "open-plastics":
      navigateWithDiary("plastics", "The_Plastics.exe", "💅");
      break;
    case "open-burnbook":
      navigateWithDiary("burnbook", "Burn_Book_Scrapbook.exe", "📔");
      break;
    case "open-rulecheck":
      RC.sel = null;
      navigateWithDiary("rulecheck", "Rule_Check.exe", "🎀");
      break;
    case "open-inbox":
      INBOX.open = null; ROOM_OPEN = null;
      navigateWithDiary("inbox", "Regina_Inbox.exe", "📱");
      break;
    case "open-diary":
      navigateWithDiary("diary", "Cady_Diary.exe", "📓");
      break;
    case "open-last-result":
      if (!APP_STATE.hasilTerakhir) {
        APP_STATE.layar = "misc";
        updateWindowHeader("Quiz_Results.doc", "📄");
        document.getElementById("window-content").innerHTML = `
          <div style="text-align:center; padding:18px;">
            <h3 style="font-family:var(--font-display);">No Quiz Results Yet</h3>
            <p>You haven’t finished any quiz this session. Pick one first!</p>
            <button type="button" class="glossy-btn small" data-action="open-home">Back Home</button>
          </div>
        `;
      } else if (APP_STATE.hasilTerakhir.jenis.includes("Kuis 1")) {
        navigateWithDiary("result1", "Your_Clique.doc", "👑");
      } else if (APP_STATE.hasilTerakhir.jenis.includes("Kuis 2")) {
        navigateWithDiary("result2", "Last_Text_Regina.exe", "👑");
      } else {
        navigateWithDiary("result3", "Cafeteria_Seating.exe", "🗺️");
      }
      break;
    case "open-recycle":
      SoundFX.clickGloss();
      APP_STATE.layar = "misc";
      updateWindowHeader("Recycle_Bin.exe", "🗑️");
      document.getElementById("window-content").innerHTML = `
        <div style="text-align:center; padding:18px;">
          <div style="width:76px; height:76px; margin:0 auto 10px;">
            ${renderSlotHTML(IMAGES.ikonRecycleBin, "ikonRecycleBin")}
          </div>
          <h3 style="font-family:var(--font-display); color:var(--pink-hot);">Cafeteria Recycle Bin</h3>
          <p style="font-size:1.05rem; font-weight:700;">
            “Inside: 3 exes, 12 stale rumors, and one left flip-flop.”
          </p>
          <p style="font-size:0.86rem; color:var(--text-muted);">
            Every embarrassing memory has been zipped into a file you never need to open again.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-home">Close &amp; Forget</button>
        </div>
      `;
      break;
  }
}

function startDialupLoader() {
  const screen = document.getElementById("dialup-screen");
  const fill = document.getElementById("dialup-bar-fill");
  const status = document.getElementById("dialup-status-text");
  const progressbar = document.getElementById("dialup-progressbar");

  document.getElementById("dialup-logo-slot").innerHTML = IMAGES.logoJudul
    ? `<div style="max-width:220px;margin:0 auto;">${renderSlotHTML(IMAGES.logoJudul, "logoJudul")}</div>`
    : "";

  const messages = [
    "Dialing the Plastics...",
    "Checking your shoes...",
    "Counting everything pink..."
  ];

  let pct = 0;
  const finishLoader = () => {
    clearInterval(timer);
    screen.style.display = "none";
    applyWednesdayTheme(true);
    scheduleNextGossipToast();
    scheduleReginaText(true);
  };

  document.getElementById("skip-dialup-btn").onclick = finishLoader;

  const timer = setInterval(() => {
    pct += 10;
    fill.style.width = pct + "%";
    progressbar.setAttribute("aria-valuenow", String(pct));
    if (pct === 30) status.textContent = messages[1];
    if (pct === 70) status.textContent = messages[2];
    if (pct >= 100) {
      finishLoader();
    }
  }, 280);
}

function bootstrapApp() {
  if (IMAGES.wallpaper) {
    document.getElementById("desktop-wallpaper").style.backgroundImage = `url('${IMAGES.wallpaper}')`;
  }

  if (IMAGES.kursorJepit) {
    document.body.style.cursor = `url('${IMAGES.kursorJepit}') 16 16, auto`;
  }

  document.getElementById("icon-slot-geng").innerHTML = renderSlotHTML(IMAGES.ikonGengKantin, "ikonGengKantin");
  document.getElementById("icon-slot-queen").innerHTML = renderSlotHTML(IMAGES.ikonQueenBee, "ikonQueenBee");
  document.getElementById("icon-slot-peta").innerHTML = renderSlotHTML(IMAGES.ikonPetaKantin, "ikonPetaKantin");
  document.getElementById("icon-slot-burn").innerHTML = renderSlotHTML(IMAGES.ikonBurnBook, "ikonBurnBook");
  document.getElementById("icon-slot-hasil").innerHTML = renderSlotHTML(IMAGES.ikonHasilDoc, "ikonHasilDoc");
  document.getElementById("icon-slot-trash").innerHTML = renderSlotHTML(IMAGES.ikonRecycleBin, "ikonRecycleBin");

  const twinkleLayer = document.getElementById("twinkle-layer");
  const symbols = ["✦", "✧", "★"];
  const deco = ["bow", "star", "stars", "tiara", "lips", "leopardheart", "hibiscus", "heartshades"];
  for (let i = 0; i < 18; i++) {
    const sp = document.createElement("span");
    sp.className = "twinkle-item";
    if (i % 2 === 0) { sp.classList.add("twk-img"); sp.innerHTML = `<img src="${STKNEW[deco[(i / 2) % deco.length]].u}" alt="">`; }
    else sp.textContent = symbols[i % symbols.length];
    sp.style.left = (Math.random() * 96) + "%";
    sp.style.top = (Math.random() * 92) + "%";
    sp.style.animationDelay = (Math.random() * 4) + "s";
    twinkleLayer.appendChild(sp);
  }

  const updateClock = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("taskbar-clock").textContent = `${hh}:${mm}`;
  };
  updateClock();
  setInterval(updateClock, 15000);

  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      handleGlobalAction(actionBtn.dataset.action);
    }
  });

  const startBtn = document.getElementById("start-btn");
  const startPopup = document.getElementById("start-menu-popup");
  startBtn.onclick = () => {
    SoundFX.clickGloss();
    const open = startPopup.classList.toggle("open");
    startBtn.setAttribute("aria-expanded", String(open));
  };

  const soundBtn = document.getElementById("sound-toggle-btn");
  soundBtn.onclick = () => {
    APP_STATE.suaraAktif = !APP_STATE.suaraAktif;
    soundBtn.setAttribute("aria-pressed", String(APP_STATE.suaraAktif));
    soundBtn.textContent = APP_STATE.suaraAktif ? "🔊 Sound: On" : "🔇 Sound: Off";
    if (APP_STATE.suaraAktif) SoundFX.dialupChirp();
  };

  document.getElementById("wednesday-toggle-btn").onclick = () => {
    SoundFX.clickGloss();
    const current = isWednesdayActive();
    APP_STATE.modeRabuOverride = !current;
    applyWednesdayTheme(!current);
  };

  const mainWin = document.getElementById("main-window");
  document.getElementById("win-min-btn").onclick = () => {
    SoundFX.clickGloss();
    mainWin.classList.toggle("minimized");
  };
  document.getElementById("win-max-btn").onclick = () => {
    SoundFX.clickGloss();
    mainWin.classList.toggle("maximized");
  };
  document.getElementById("win-close-btn").onclick = () => {
    handleGlobalAction("open-home");
  };

  document.getElementById("close-million-btn").onclick = () => {
    SoundFX.clickGloss();
    document.getElementById("million-popup").style.display = "none";
  };
  document.getElementById("close-gossip-btn").onclick = () => {
    SoundFX.clickGloss();
    document.getElementById("gossip-toast").classList.remove("show");
  };

  setTimeout(() => { document.getElementById("million-popup").style.display = "block"; setTimeout(() => { document.getElementById("million-popup").style.display = "none"; }, 9000); }, 7000);
  initPointerEffects();
  renderHomeScreen(document.getElementById("window-content"));
  startDialupLoader();
}

/* ==========================================================================
   BAGIAN H: FITUR TAMBAHAN — KARTU UNDUH, LENCANA, KUIS RAHASIA, MINI GAME, HITUNG MUNDUR RABU
   ========================================================================== */
const EXTRA = { done: new Set(), badges: new Set(), caught: 0, burnAwal: 0 };
const BADGES = {
  rabu: { ikon: "🎀", nama: "Pink on Wednesdays", desk: "You turned on Wednesday mode." },
  semua: { ikon: "👑", nama: "Quiz Queen", desk: "Three quizzes done. The Plastics bow." },
  burn: { ikon: "📔", nama: "Caught in the Burn Book", desk: "Your name made the scrapbook page." },
  inbox: { ikon: "📱", nama: "Left on Read", desk: "Opened 5 texts from the girls." },
  plastic: { ikon: "💅", nama: "Fully Plastic", desk: "Cady's diary hit 100% plastic." },
  rahasia: { ikon: "👑", nama: "Survived Regina’s Initiation", desk: "Finished the secret quiz." }
};

function giveBadge(key) {
  if (EXTRA.badges.has(key)) return;
  EXTRA.badges.add(key);
  const b = BADGES[key];
  const t = document.createElement("div");
  t.className = "badge-toast";
  t.setAttribute("role", "status");
  t.innerHTML = `<span style="font-size:1.6rem">${b.ikon}</span><div><b>New badge!</b><br>${b.nama}</div>`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4200);
  if (typeof SoundFX !== "undefined") SoundFX.chatPing();
}

/* ---- ID card (download PNG) ---- */
function xmlEsc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

function buildCardInfo() {
  const h = APP_STATE.hasilTerakhir;
  if (!h) return null;
  if (h.jenis.includes("Kuis 1")) {
    const c = DATA_KARAKTER[h.data.topKode];
    return { judul: c.nama, sub: "Clique", avatar: IMAGES[c.slot] };
  }
  if (h.jenis.includes("Kuis 2")) return { judul: h.data.hasil.julukan, sub: "Queen Bee Level " + h.data.hasil.level, avatar: IMAGES.regina };
  return { judul: h.data.nama, sub: "Official Seat", avatar: IMAGES[h.data.stikerSlot] };
}

function downloadIdCard() {
  const info = buildCardInfo();
  if (!info) return;
  const nama = (prompt("Your name for the card?", "New Girl") || "New Girl").slice(0, 22);
  const tahun = new Date().getFullYear();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="600" height="380" viewBox="0 0 600 380">
    <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD6EC"/><stop offset="1" stop-color="#D9C4FF"/></linearGradient></defs>
    <rect width="600" height="380" rx="28" fill="url(#b)"/><rect x="8" y="8" width="584" height="364" rx="22" fill="none" stroke="#fff" stroke-width="5"/>
    <rect x="8" y="8" width="584" height="62" rx="22" fill="#E6217F"/><text x="30" y="49" font-family="Arial Black,Arial" font-size="26" fill="#fff" font-weight="bold">★ SECRETS OF BURNBOOK ★</text>
    <rect x="30" y="92" width="170" height="226" rx="16" fill="#fff" stroke="#E6217F" stroke-width="4"/>
    <image href="${info.avatar}" x="36" y="98" width="158" height="214" preserveAspectRatio="xMidYMid meet"/>
    <text x="226" y="130" font-family="Arial" font-size="18" fill="#5C2C66">NAME</text><text x="226" y="168" font-family="Arial" font-size="34" font-weight="bold" fill="#2B1030">${xmlEsc(nama)}</text>
    <text x="226" y="214" font-family="Arial" font-size="18" fill="#5C2C66">${xmlEsc(info.sub).toUpperCase()}</text><text x="226" y="256" font-family="Arial" font-size="32" font-weight="bold" fill="#E6217F">${xmlEsc(info.judul)}</text>
    <text x="226" y="304" font-family="Arial" font-size="16" fill="#5C2C66">${[...EXTRA.badges].map(k => BADGES[k].ikon).join(" ")}</text>
    <text x="300" y="352" text-anchor="middle" font-family="Arial" font-size="15" fill="#7D0B44">On Wednesdays we wear pink · burnbook-2004</text></svg>`;
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas");
    c.width = 1200; c.height = 760;
    c.getContext("2d").drawImage(img, 0, 0, 1200, 760);
    c.toBlob(blob => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "burnbook-id-card.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* ---- Kuis rahasia: Regina’s Initiation ---- */
const RAHASIA = [
  { q: "Regina catches you wearing sweatpants on a Monday. You…", a: ["Say they’re ‘ironic’", "Hide behind Gretchen", "Blame Karen"] },
  { q: "Regina asks: “Is butter a carb?” You…", a: ["Say yes. Confidently.", "Say no. Even more confidently.", "Ask Karen. She’ll know."] },
  { q: "Regina says: “You can’t sit with us.” You…", a: ["Smile and sit anyway", "Say you’re just stretching your legs", "Pretend you didn’t hear it"] }
];
function renderSecretQuiz(el, i = 0) {
  if (i >= RAHASIA.length) {
    giveBadge("rahasia");
    if (!EXTRA.secretDone) { EXTRA.secretDone = true; diaryBump(); }
    el.innerHTML = `<div class="holo-card" style="text-align:center"><div style="width:130px;height:174px;margin:0 auto">${renderSlotHTML(IMAGES.regina, "regina")}</div>
      <h2 class="chrome-title" style="font-size:1.7rem">You Survived Regina’s Initiation</h2>
      <p>Regina looks you up and down and says: <b>“You can sit with us. Today.”</b></p>
      <button type="button" class="glossy-btn small" data-action="open-home">Back to the Cafeteria</button></div>`;
    return;
  }
  const r = RAHASIA[i];
  el.innerHTML = `<div class="secret-quiz"><p class="pill-badge">🔒 SECRET QUIZ ${i + 1}/${RAHASIA.length}</p><h3 style="font-family:var(--font-display)">${r.q}</h3>
    ${r.a.map(t => `<button type="button" class="glossy-btn secondary small secret-ans" style="display:flex;width:100%;margin:8px 0">${t}</button>`).join("")}</div>`;
  el.querySelectorAll(".secret-ans").forEach(b => b.onclick = () => renderSecretQuiz(el, i + 1));
}

/* ---- Hitung mundur Rabu + lencana ---- */
function updateRabuCountdown() {
  const pill = document.getElementById("rabu-countdown");
  if (!pill) return;
  const hari = new Date().getDay();
  const sisa = (3 - hari + 7) % 7;
  pill.textContent = sisa === 0 ? "🎀 IT'S WEDNESDAY!" : `🎀 Next Wednesday: ${sisa} days`;
}

function enhanceScreens() {
  const el = document.getElementById("window-content");
  if (!el) return;
  const layar = APP_STATE.layar;
  ransomizeTitles();
  emojify(el);
  const refKey = layar === "bestie_result" ? APP_STATE.bestieP2Result : (/^result[123]$/.test(layar) ? APP_STATE.hasilTerakhir : null);
  if (refKey && typeof refKey === "object" && !DIARY.seen.has(refKey)) { DIARY.seen.add(refKey); diaryBump(); }
  if (/^result[123]$/.test(layar)) EXTRA.done.add(layar);
  if (EXTRA.done.size >= 3) giveBadge("semua");
  if (isWednesdayActive()) giveBadge("rabu");
  if (APP_STATE.burnBookEntries && APP_STATE.burnBookEntries.length > EXTRA.burnAwal) giveBadge("burn");

  if (/^result[123]$/.test(layar) && !el.querySelector("#card-dl-btn")) {
    const d = document.createElement("div");
    d.style.cssText = "margin-top:16px";
    d.innerHTML = resExtrasHTML();
    el.appendChild(d);
    resExtrasInit(d);
  }
  if (layar === "home" && !el.querySelector("#extras-panel")) {
    const p = document.createElement("div");
    p.id = "extras-panel";
    const unlocked = EXTRA.done.size >= 3;
    p.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px">
      <button type="button" class="glossy-btn small ${unlocked ? "" : "locked"}" id="secret-btn" ${unlocked ? "" : "aria-disabled='true'"}>${unlocked ? "👑 Regina's Secret Quiz" : "🔒 Secret Quiz (finish 3 quizzes)"}</button></div>
      <div class="badge-row" aria-label="Badges">${Object.keys(BADGES).map(k => `<span class="badge-chip ${EXTRA.badges.has(k) ? "on" : ""}" title="${BADGES[k].nama}: ${BADGES[k].desk}">${BADGES[k].ikon}</span>`).join("")}</div>`;
    el.appendChild(p);
    p.querySelector("#secret-btn").onclick = () => { if (EXTRA.done.size >= 3) { APP_STATE.layar = "secret"; renderSecretQuiz(el); } };
  }
}

function initExtras() {
  EXTRA.burnAwal = (APP_STATE.burnBookEntries || []).length;
  const left = document.querySelector(".taskbar-left");
  const pill = document.createElement("span");
  pill.id = "rabu-countdown"; pill.className = "taskbar-pill";
  left.appendChild(pill);
  updateRabuCountdown(); setInterval(updateRabuCountdown, 60000);
  initMeanGirlsV2();
  new MutationObserver(() => enhanceScreens()).observe(document.getElementById("window-content"), { childList: true });
  document.getElementById("wednesday-toggle-btn").addEventListener("click", () => setTimeout(enhanceScreens, 50));
  enhanceScreens();
}

/* ==========================================================================
   BAGIAN I: BURN BOOK PUBLIK (Supabase via fetch, tanpa SDK) — editor hias + dinding bersama
   ========================================================================== */
const BB_CONFIG = Object.assign({ supabaseUrl: "", anonKey: "" }, window.BURNBOOK_CONFIG || {}); // isi di js/config.js
const BB_ONLINE = () => !!(BB_CONFIG.supabaseUrl && BB_CONFIG.anonKey);
const BB_FONTS = {
  hand:    { n: "Quick Scribble", f: "'Gochi Hand',cursive", m: 1.05 },
  spidol:  { n: "Marker", f: "'Permanent Marker',cursive", m: .8 },
  cakar:   { n: "Chicken Scratch", f: "'Reenie Beanie',cursive", m: 1.45 },
  ketik:   { n: "Typewriter", f: "'Special Elite','Courier New',monospace", m: .8 },
  majalah: { n: "Magazine", f: "'Playfair Display',Georgia,serif", m: .85, w: 900, i: 1 },
  pop:     { n: "Pop Glam", f: "'Shrikhand',cursive", m: .8 },
  centil:  { n: "Flirty", f: "'Pacifico',cursive", m: .8 },
  film:    { n: "Movie Title", f: "'Jost','Futura',sans-serif", m: .85, w: 900, u: 1 },
  ransom:  { n: "Ransom Cutout", f: "'Jost',sans-serif", m: .8, ransom: 1 }
};
const BB_FX = { n: "Plain", stabilo: "Highlighter", bayang: "Shadow", tepi: "White edge", neon: "Neon" };
const BB_PAPERS = {
  pink: { bg: "#FFE0F0" }, lav: { bg: "#EBDDFF" }, biru: { bg: "#D9EEFF" }, lemon: { bg: "#FFF9C4" }, putih: { bg: "#FFFFFF" },
  garis: { bg: "repeating-linear-gradient(180deg,transparent 0 6.5%,#A8D8FF 6.5% 7%),linear-gradient(90deg,transparent 11%,#FF8FC7 11% 11.8%,transparent 11.8%),#FFFFFF" },
  kotak: { bg: "linear-gradient(rgba(230,33,127,.2) 1px,transparent 1px) 0 0/5% 4%,linear-gradient(90deg,rgba(230,33,127,.2) 1px,transparent 1px) 0 0/5% 4%,#FFFFFF" },
  dot:   { bg: "radial-gradient(circle,#FF8FC7 22%,transparent 24%) 0 0/9% 7.2%,#FFF0F8" },
  holo:  { bg: "linear-gradient(135deg,#FFD6EC,#E8DAFF 35%,#CFEFFF 65%,#FFF9C4)" },
  senja: { bg: "linear-gradient(160deg,#FF8FC7,#FFB86B 60%,#FFF27A)" },
  koran: { bg: "repeating-linear-gradient(180deg,#EDE7DA 0 2.2%,#DDD5C4 2.2% 2.5%)" },
  malam: { bg: "radial-gradient(circle,rgba(255,255,255,.55) 1px,transparent 2px) 0 0/9% 7%,linear-gradient(160deg,#2B1030,#4B1948)", dark: 1 }
};
/* kertas lucu tambahan */
Object.assign(BB_PAPERS, {
  hearts: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cpath%20transform%3D%27translate%2810%2012%29%20scale%281.1%29%27%20fill%3D%27%23ff5fa2%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3Cpath%20transform%3D%27translate%2830%2032%29%20scale%280.8%29%27%20fill%3D%27%23ff9cc6%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3C%2Fsvg%3E') 0 0/22% auto,#ffe3ef", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cpath%20transform%3D%27translate%2810%2012%29%20scale%281.1%29%27%20fill%3D%27%23ff5fa2%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3Cpath%20transform%3D%27translate%2830%2032%29%20scale%280.8%29%27%20fill%3D%27%23ff9cc6%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffe3ef" },
  cherries: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27192%27%20height%3D%27192%27%20viewBox%3D%270%200%2048%2048%27%3E%3Cg%20transform%3D%27translate%2814%2016%29%27%3E%3Cpath%20d%3D%27M-4%203Q0-8%205-9M4%204Q3-4%205-9%27%20fill%3D%27none%27%20stroke%3D%27%232f8f4e%27%20stroke-width%3D%271.2%27%2F%3E%3Ccircle%20cx%3D%27-4%27%20cy%3D%275%27%20r%3D%274%27%20fill%3D%27%23e0143c%27%2F%3E%3Ccircle%20cx%3D%274%27%20cy%3D%276%27%20r%3D%274%27%20fill%3D%27%23b80f31%27%2F%3E%3Ccircle%20cx%3D%27-5%27%20cy%3D%274%27%20r%3D%271%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2838%2038%29%27%3E%3Cpath%20d%3D%27M-4%203Q0-8%205-9M4%204Q3-4%205-9%27%20fill%3D%27none%27%20stroke%3D%27%232f8f4e%27%20stroke-width%3D%271.2%27%2F%3E%3Ccircle%20cx%3D%27-4%27%20cy%3D%275%27%20r%3D%274%27%20fill%3D%27%23e0143c%27%2F%3E%3Ccircle%20cx%3D%274%27%20cy%3D%276%27%20r%3D%274%27%20fill%3D%27%23b80f31%27%2F%3E%3Ccircle%20cx%3D%27-5%27%20cy%3D%274%27%20r%3D%271%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/22% auto,#fff7ee", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27192%27%20height%3D%27192%27%20viewBox%3D%270%200%2048%2048%27%3E%3Cg%20transform%3D%27translate%2814%2016%29%27%3E%3Cpath%20d%3D%27M-4%203Q0-8%205-9M4%204Q3-4%205-9%27%20fill%3D%27none%27%20stroke%3D%27%232f8f4e%27%20stroke-width%3D%271.2%27%2F%3E%3Ccircle%20cx%3D%27-4%27%20cy%3D%275%27%20r%3D%274%27%20fill%3D%27%23e0143c%27%2F%3E%3Ccircle%20cx%3D%274%27%20cy%3D%276%27%20r%3D%274%27%20fill%3D%27%23b80f31%27%2F%3E%3Ccircle%20cx%3D%27-5%27%20cy%3D%274%27%20r%3D%271%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2838%2038%29%27%3E%3Cpath%20d%3D%27M-4%203Q0-8%205-9M4%204Q3-4%205-9%27%20fill%3D%27none%27%20stroke%3D%27%232f8f4e%27%20stroke-width%3D%271.2%27%2F%3E%3Ccircle%20cx%3D%27-4%27%20cy%3D%275%27%20r%3D%274%27%20fill%3D%27%23e0143c%27%2F%3E%3Ccircle%20cx%3D%274%27%20cy%3D%276%27%20r%3D%274%27%20fill%3D%27%23b80f31%27%2F%3E%3Ccircle%20cx%3D%27-5%27%20cy%3D%274%27%20r%3D%271%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff7ee" },
  strawberry: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27176%27%20height%3D%27176%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27translate%2812%2012%29%27%3E%3Cpath%20fill%3D%27%23ff4d6d%27%20d%3D%27M0%208C-7%203-8-5%200-4C8-5%207%203%200%208Z%27%2F%3E%3Cpath%20fill%3D%27%233fa34d%27%20d%3D%27M-5-4L0-8%205-4%200-2Z%27%2F%3E%3Cg%20fill%3D%27%23fff3a0%27%3E%3Ccircle%20cx%3D%27-2%27%20cy%3D%270%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%272%27%20cy%3D%272%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%271%27%20cy%3D%27-1%27%20r%3D%27.7%27%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2834%2034%29%27%3E%3Cpath%20fill%3D%27%23ff4d6d%27%20d%3D%27M0%208C-7%203-8-5%200-4C8-5%207%203%200%208Z%27%2F%3E%3Cpath%20fill%3D%27%233fa34d%27%20d%3D%27M-5-4L0-8%205-4%200-2Z%27%2F%3E%3Cg%20fill%3D%27%23fff3a0%27%3E%3Ccircle%20cx%3D%27-2%27%20cy%3D%270%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%272%27%20cy%3D%272%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%271%27%20cy%3D%27-1%27%20r%3D%27.7%27%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/22% auto,#ffd9e3", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27176%27%20height%3D%27176%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27translate%2812%2012%29%27%3E%3Cpath%20fill%3D%27%23ff4d6d%27%20d%3D%27M0%208C-7%203-8-5%200-4C8-5%207%203%200%208Z%27%2F%3E%3Cpath%20fill%3D%27%233fa34d%27%20d%3D%27M-5-4L0-8%205-4%200-2Z%27%2F%3E%3Cg%20fill%3D%27%23fff3a0%27%3E%3Ccircle%20cx%3D%27-2%27%20cy%3D%270%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%272%27%20cy%3D%272%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%271%27%20cy%3D%27-1%27%20r%3D%27.7%27%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2834%2034%29%27%3E%3Cpath%20fill%3D%27%23ff4d6d%27%20d%3D%27M0%208C-7%203-8-5%200-4C8-5%207%203%200%208Z%27%2F%3E%3Cpath%20fill%3D%27%233fa34d%27%20d%3D%27M-5-4L0-8%205-4%200-2Z%27%2F%3E%3Cg%20fill%3D%27%23fff3a0%27%3E%3Ccircle%20cx%3D%27-2%27%20cy%3D%270%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%272%27%20cy%3D%272%27%20r%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%271%27%20cy%3D%27-1%27%20r%3D%27.7%27%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffd9e3" },
  bows: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27176%27%20height%3D%27176%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27translate%2812%2010%29%27%20fill%3D%27%23ff77b0%27%3E%3Cpath%20d%3D%27M0%200L-9-6Q-11%200-9%206ZM0%200L9-6Q11%200%209%206ZM-1%201L-5%2011-2%209%200%2011ZM1%201L5%2011%202%209%200%2011Z%27%2F%3E%3Ccircle%20r%3D%272.5%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2834%2030%29%27%20fill%3D%27%23ffa6cd%27%3E%3Cpath%20d%3D%27M0%200L-9-6Q-11%200-9%206ZM0%200L9-6Q11%200%209%206ZM-1%201L-5%2011-2%209%200%2011ZM1%201L5%2011%202%209%200%2011Z%27%2F%3E%3Ccircle%20r%3D%272.5%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/22% auto,#fff0f7", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27176%27%20height%3D%27176%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27translate%2812%2010%29%27%20fill%3D%27%23ff77b0%27%3E%3Cpath%20d%3D%27M0%200L-9-6Q-11%200-9%206ZM0%200L9-6Q11%200%209%206ZM-1%201L-5%2011-2%209%200%2011ZM1%201L5%2011%202%209%200%2011Z%27%2F%3E%3Ccircle%20r%3D%272.5%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2834%2030%29%27%20fill%3D%27%23ffa6cd%27%3E%3Cpath%20d%3D%27M0%200L-9-6Q-11%200-9%206ZM0%200L9-6Q11%200%209%206ZM-1%201L-5%2011-2%209%200%2011ZM1%201L5%2011%202%209%200%2011Z%27%2F%3E%3Ccircle%20r%3D%272.5%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff0f7" },
  stars: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cpath%20transform%3D%27translate%2810%2010%29%20scale%281.2%29%27%20fill%3D%27%23ff4fa0%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3Cpath%20transform%3D%27translate%2830%2030%29%20scale%280.8%29%27%20fill%3D%27%23ffffff%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3C%2Fsvg%3E') 0 0/22% auto,#ffc4df", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cpath%20transform%3D%27translate%2810%2010%29%20scale%281.2%29%27%20fill%3D%27%23ff4fa0%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3Cpath%20transform%3D%27translate%2830%2030%29%20scale%280.8%29%27%20fill%3D%27%23ffffff%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffc4df" },
  daisy: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27176%27%20height%3D%27176%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27translate%2812%2012%29%27%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%280%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2845%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2890%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28135%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28180%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28225%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28270%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28315%29%27%2F%3E%3Ccircle%20r%3D%273%27%20fill%3D%27%23ffd23f%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2834%2034%29%27%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%280%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2845%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2890%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28135%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28180%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28225%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28270%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28315%29%27%2F%3E%3Ccircle%20r%3D%273%27%20fill%3D%27%23ffd23f%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/22% auto,#c8e6a0", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27176%27%20height%3D%27176%27%20viewBox%3D%270%200%2044%2044%27%3E%3Cg%20transform%3D%27translate%2812%2012%29%27%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%280%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2845%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2890%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28135%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28180%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28225%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28270%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28315%29%27%2F%3E%3Ccircle%20r%3D%273%27%20fill%3D%27%23ffd23f%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2834%2034%29%27%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%280%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2845%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%2890%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28135%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28180%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28225%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28270%29%27%2F%3E%3Cellipse%20rx%3D%272.4%27%20ry%3D%275%27%20cy%3D%27-4.5%27%20fill%3D%27%23fff%27%20transform%3D%27rotate%28315%29%27%2F%3E%3Ccircle%20r%3D%273%27%20fill%3D%27%23ffd23f%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/70% auto,#c8e6a0" },
  clouds: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27240%27%20height%3D%27176%27%20viewBox%3D%270%200%2060%2044%27%3E%3Cg%20transform%3D%27translate%286%2014%29%27%20fill%3D%27%23fff%27%3E%3Ccircle%20r%3D%276%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27-3%27%20r%3D%277%27%2F%3E%3Ccircle%20cx%3D%2715%27%20r%3D%276%27%2F%3E%3Crect%20width%3D%2715%27%20height%3D%276%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2836%2036%29%27%20fill%3D%27%23fff%27%3E%3Ccircle%20r%3D%276%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27-3%27%20r%3D%277%27%2F%3E%3Ccircle%20cx%3D%2715%27%20r%3D%276%27%2F%3E%3Crect%20width%3D%2715%27%20height%3D%276%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/34% auto,#bfe3ff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27240%27%20height%3D%27176%27%20viewBox%3D%270%200%2060%2044%27%3E%3Cg%20transform%3D%27translate%286%2014%29%27%20fill%3D%27%23fff%27%3E%3Ccircle%20r%3D%276%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27-3%27%20r%3D%277%27%2F%3E%3Ccircle%20cx%3D%2715%27%20r%3D%276%27%2F%3E%3Crect%20width%3D%2715%27%20height%3D%276%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2836%2036%29%27%20fill%3D%27%23fff%27%3E%3Ccircle%20r%3D%276%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27-3%27%20r%3D%277%27%2F%3E%3Ccircle%20cx%3D%2715%27%20r%3D%276%27%2F%3E%3Crect%20width%3D%2715%27%20height%3D%276%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/70% auto,#bfe3ff" },
  butterfly: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27192%27%20height%3D%27192%27%20viewBox%3D%270%200%2048%2048%27%3E%3Cg%20transform%3D%27translate%2813%2013%29%27%20fill%3D%27%23ff8fc7%27%3E%3Cellipse%20cx%3D%27-5%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%2825%20-5%20-3%29%27%2F%3E%3Cellipse%20cx%3D%275%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%28-25%205%20-3%29%27%2F%3E%3Cellipse%20cx%3D%27-4%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Cellipse%20cx%3D%274%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Crect%20x%3D%27-.7%27%20y%3D%27-6%27%20width%3D%271.4%27%20height%3D%2713%27%20fill%3D%27%235c2c66%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2836%2036%29%27%20fill%3D%27%23c9a7ff%27%3E%3Cellipse%20cx%3D%27-5%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%2825%20-5%20-3%29%27%2F%3E%3Cellipse%20cx%3D%275%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%28-25%205%20-3%29%27%2F%3E%3Cellipse%20cx%3D%27-4%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Cellipse%20cx%3D%274%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Crect%20x%3D%27-.7%27%20y%3D%27-6%27%20width%3D%271.4%27%20height%3D%2713%27%20fill%3D%27%235c2c66%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/22% auto,#f6efff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27192%27%20height%3D%27192%27%20viewBox%3D%270%200%2048%2048%27%3E%3Cg%20transform%3D%27translate%2813%2013%29%27%20fill%3D%27%23ff8fc7%27%3E%3Cellipse%20cx%3D%27-5%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%2825%20-5%20-3%29%27%2F%3E%3Cellipse%20cx%3D%275%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%28-25%205%20-3%29%27%2F%3E%3Cellipse%20cx%3D%27-4%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Cellipse%20cx%3D%274%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Crect%20x%3D%27-.7%27%20y%3D%27-6%27%20width%3D%271.4%27%20height%3D%2713%27%20fill%3D%27%235c2c66%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27translate%2836%2036%29%27%20fill%3D%27%23c9a7ff%27%3E%3Cellipse%20cx%3D%27-5%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%2825%20-5%20-3%29%27%2F%3E%3Cellipse%20cx%3D%275%27%20cy%3D%27-3%27%20rx%3D%275%27%20ry%3D%274%27%20transform%3D%27rotate%28-25%205%20-3%29%27%2F%3E%3Cellipse%20cx%3D%27-4%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Cellipse%20cx%3D%274%27%20cy%3D%274%27%20rx%3D%273.5%27%20ry%3D%273%27%2F%3E%3Crect%20x%3D%27-.7%27%20y%3D%27-6%27%20width%3D%271.4%27%20height%3D%2713%27%20fill%3D%27%235c2c66%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/70% auto,#f6efff" },
  kisses: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27208%27%20height%3D%27208%27%20viewBox%3D%270%200%2052%2052%27%3E%3Cg%20transform%3D%27translate%2814%2014%29%27%3E%3Cpath%20fill%3D%27%23e0144c%27%20d%3D%27M-9%200Q-4-7%200-3Q4-7%209%200Q0%209-9%200Z%27%2F%3E%3Cpath%20d%3D%27M-9%200Q0%202%209%200%27%20stroke%3D%27%23fff%27%20stroke-width%3D%27.8%27%20fill%3D%27none%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27rotate%28-25%2038%2038%29%27%3E%3Cg%20transform%3D%27translate%2838%2038%29%27%3E%3Cpath%20fill%3D%27%23e0144c%27%20d%3D%27M-9%200Q-4-7%200-3Q4-7%209%200Q0%209-9%200Z%27%2F%3E%3Cpath%20d%3D%27M-9%200Q0%202%209%200%27%20stroke%3D%27%23fff%27%20stroke-width%3D%27.8%27%20fill%3D%27none%27%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/22% auto,#fff5f8", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27208%27%20height%3D%27208%27%20viewBox%3D%270%200%2052%2052%27%3E%3Cg%20transform%3D%27translate%2814%2014%29%27%3E%3Cpath%20fill%3D%27%23e0144c%27%20d%3D%27M-9%200Q-4-7%200-3Q4-7%209%200Q0%209-9%200Z%27%2F%3E%3Cpath%20d%3D%27M-9%200Q0%202%209%200%27%20stroke%3D%27%23fff%27%20stroke-width%3D%27.8%27%20fill%3D%27none%27%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%27rotate%28-25%2038%2038%29%27%3E%3Cg%20transform%3D%27translate%2838%2038%29%27%3E%3Cpath%20fill%3D%27%23e0144c%27%20d%3D%27M-9%200Q-4-7%200-3Q4-7%209%200Q0%209-9%200Z%27%2F%3E%3Cpath%20d%3D%27M-9%200Q0%202%209%200%27%20stroke%3D%27%23fff%27%20stroke-width%3D%27.8%27%20fill%3D%27none%27%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff5f8" },
  gingham: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3C%2Fsvg%3E') 0 0/12% auto,#ffffff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffffff" },
  bluegingham: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3C%2Fsvg%3E') 0 0/12% auto,#ffffff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffffff" },
  checker: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Cpath%20fill%3D%27%23ffa6d0%27%20d%3D%27M0%200H10V10H0ZM10%2010H20V20H10Z%27%2F%3E%3C%2Fsvg%3E') 0 0/18% auto,#fff0f8", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Cpath%20fill%3D%27%23ffa6d0%27%20d%3D%27M0%200H10V10H0ZM10%2010H20V20H10Z%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff0f8" },
  leopard: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cellipse%20cx%3D%279%27%20cy%3D%279%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M3%207q3-6%209-4M15%2011q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3Cellipse%20cx%3D%2729%27%20cy%3D%2717%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M23%2015q3-6%209-4M35%2019q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3Cellipse%20cx%3D%2714%27%20cy%3D%2731%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M8%2029q3-6%209-4M20%2033q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3Cellipse%20cx%3D%2735%27%20cy%3D%2736%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M29%2034q3-6%209-4M41%2038q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3C%2Fsvg%3E') 0 0/22% auto,#ffb8d6", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cellipse%20cx%3D%279%27%20cy%3D%279%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M3%207q3-6%209-4M15%2011q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3Cellipse%20cx%3D%2729%27%20cy%3D%2717%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M23%2015q3-6%209-4M35%2019q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3Cellipse%20cx%3D%2714%27%20cy%3D%2731%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M8%2029q3-6%209-4M20%2033q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3Cellipse%20cx%3D%2735%27%20cy%3D%2736%27%20rx%3D%274%27%20ry%3D%273%27%20fill%3D%27%23c2557f%27%2F%3E%3Cpath%20d%3D%27M29%2034q3-6%209-4M41%2038q-3%206-9%203%27%20fill%3D%27none%27%20stroke%3D%27%233a1028%27%20stroke-width%3D%272.4%27%20stroke-linecap%3D%27round%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffb8d6" },
  cow: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27200%27%20height%3D%27200%27%20viewBox%3D%270%200%2050%2050%27%3E%3Cpath%20fill%3D%27%232b1b24%27%20d%3D%27M6%208q10-8%2015%202t-6%2012q-14%203-9-14ZM32%2028q12-6%2014%206t-12%2012q-10-2-2-18ZM38%204q10-2%208%208t-10%202q-4-6%202-10Z%27%2F%3E%3C%2Fsvg%3E') 0 0/40% auto,#fff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27200%27%20height%3D%27200%27%20viewBox%3D%270%200%2050%2050%27%3E%3Cpath%20fill%3D%27%232b1b24%27%20d%3D%27M6%208q10-8%2015%202t-6%2012q-14%203-9-14ZM32%2028q12-6%2014%206t-12%2012q-10-2-2-18ZM38%204q10-2%208%208t-10%202q-4-6%202-10Z%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff" },
  zebra: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cpath%20fill%3D%27none%27%20stroke%3D%27%232b1030%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%20d%3D%27M-2%206q12%208%2022%200t22%202M4%2020q10-7%2018%201t14-1M-2%2032q14%208%2024%200t20%202%27%2F%3E%3C%2Fsvg%3E') 0 0/32% auto,#ff8fc7", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27160%27%20viewBox%3D%270%200%2040%2040%27%3E%3Cpath%20fill%3D%27none%27%20stroke%3D%27%232b1030%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%20d%3D%27M-2%206q12%208%2022%200t22%202M4%2020q10-7%2018%201t14-1M-2%2032q14%208%2024%200t20%202%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ff8fc7" },
  disco: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2764%27%20height%3D%2764%27%20viewBox%3D%270%200%2016%2016%27%3E%3Crect%20x%3D%271%27%20y%3D%271%27%20width%3D%2714%27%20height%3D%2714%27%20fill%3D%27%23fff%27%20opacity%3D%27.55%27%2F%3E%3Cpath%20fill%3D%27%23fff%27%20d%3D%27M1%201H15L1%2015Z%27%20opacity%3D%27.5%27%2F%3E%3C%2Fsvg%3E') 0 0/9% auto,linear-gradient(135deg,#ff9ccb,#c9a7ff,#9fdcff)", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2764%27%20height%3D%2764%27%20viewBox%3D%270%200%2016%2016%27%3E%3Crect%20x%3D%271%27%20y%3D%271%27%20width%3D%2714%27%20height%3D%2714%27%20fill%3D%27%23fff%27%20opacity%3D%27.55%27%2F%3E%3Cpath%20fill%3D%27%23fff%27%20d%3D%27M1%201H15L1%2015Z%27%20opacity%3D%27.5%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,linear-gradient(135deg,#ff9ccb,#c9a7ff,#9fdcff)" },
  loveletter: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27240%27%20height%3D%2748%27%20viewBox%3D%270%200%2060%2012%27%3E%3Cpath%20d%3D%27M0%2011H60%27%20stroke%3D%27%23ff9cc6%27%20stroke-width%3D%27.8%27%2F%3E%3Cpath%20transform%3D%27translate%2855%205%29%20scale%280.55%29%27%20fill%3D%27%23ff5fa2%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3C%2Fsvg%3E') 0 0/100% auto,#fffaf0", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27240%27%20height%3D%2748%27%20viewBox%3D%270%200%2060%2012%27%3E%3Cpath%20d%3D%27M0%2011H60%27%20stroke%3D%27%23ff9cc6%27%20stroke-width%3D%27.8%27%2F%3E%3Cpath%20transform%3D%27translate%2855%205%29%20scale%280.55%29%27%20fill%3D%27%23ff5fa2%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#fffaf0" },
  notebook: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27400%27%20height%3D%27500%27%20viewBox%3D%270%200%20100%20125%27%3E%3Cpath%20d%3D%27M0%2014H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2023H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2032H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2041H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2050H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2059H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2068H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2077H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2086H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2095H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%20104H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%20113H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%20122H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M12%200V125%27%20stroke%3D%27%23ff8fc7%27%20stroke-width%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%278%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2723%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2738%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2753%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2768%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2783%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2798%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%27113%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3C%2Fsvg%3E') 0 0/100% auto,#fff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27400%27%20height%3D%27500%27%20viewBox%3D%270%200%20100%20125%27%3E%3Cpath%20d%3D%27M0%2014H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2023H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2032H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2041H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2050H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2059H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2068H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2077H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2086H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%2095H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%20104H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%20113H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M0%20122H100%27%20stroke%3D%27%239cc9ff%27%20stroke-width%3D%27.5%27%2F%3E%3Cpath%20d%3D%27M12%200V125%27%20stroke%3D%27%23ff8fc7%27%20stroke-width%3D%27.7%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%278%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2723%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2738%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2753%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2768%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2783%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2798%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%27113%27%20r%3D%272.4%27%20fill%3D%27%23d9c4e8%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff" },
  scallop: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27400%27%20height%3D%27500%27%20viewBox%3D%270%200%20100%20125%27%3E%3Crect%20x%3D%277%27%20y%3D%277%27%20width%3D%2786%27%20height%3D%27111%27%20rx%3D%276%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2719%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2719%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2727%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2727%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2735%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2735%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2743%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2743%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2751%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2751%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2759%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2759%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2767%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2767%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2775%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2775%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2783%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2783%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2791%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2791%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2711%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2711%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2719%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2719%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2727%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2727%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2735%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2735%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2743%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2743%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2751%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2751%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2759%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2759%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2767%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2767%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2775%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2775%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2783%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2783%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2791%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2791%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2799%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2799%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27107%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%27107%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27115%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%27115%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3C%2Fsvg%3E') 0 0/100% auto,#ff77b0", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27400%27%20height%3D%27500%27%20viewBox%3D%270%200%20100%20125%27%3E%3Crect%20x%3D%277%27%20y%3D%277%27%20width%3D%2786%27%20height%3D%27111%27%20rx%3D%276%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2719%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2719%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2727%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2727%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2735%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2735%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2743%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2743%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2751%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2751%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2759%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2759%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2767%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2767%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2775%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2775%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2783%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2783%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2791%27%20cy%3D%277%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2791%27%20cy%3D%27118%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2711%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2711%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2719%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2719%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2727%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2727%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2735%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2735%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2743%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2743%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2751%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2751%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2759%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2759%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2767%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2767%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2775%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2775%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2783%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2783%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2791%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2791%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%2799%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%2799%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27107%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%27107%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%27115%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3Ccircle%20cx%3D%2793%27%20cy%3D%27115%27%20r%3D%274.5%27%20fill%3D%27%23fffafc%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ff77b0" },
  rainbow: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27400%27%20height%3D%27500%27%20viewBox%3D%270%200%20100%20125%27%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2770%27%20fill%3D%27none%27%20stroke%3D%27%23ff9cb4%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2761%27%20fill%3D%27none%27%20stroke%3D%27%23ffc59c%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2752%27%20fill%3D%27none%27%20stroke%3D%27%23fff09c%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2743%27%20fill%3D%27none%27%20stroke%3D%27%23b9efb0%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2734%27%20fill%3D%27none%27%20stroke%3D%27%23a8d8ff%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2725%27%20fill%3D%27none%27%20stroke%3D%27%23d2b8ff%27%20stroke-width%3D%279%27%2F%3E%3C%2Fsvg%3E') 0 0/100% auto,#fff8fd", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27400%27%20height%3D%27500%27%20viewBox%3D%270%200%20100%20125%27%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2770%27%20fill%3D%27none%27%20stroke%3D%27%23ff9cb4%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2761%27%20fill%3D%27none%27%20stroke%3D%27%23ffc59c%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2752%27%20fill%3D%27none%27%20stroke%3D%27%23fff09c%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2743%27%20fill%3D%27none%27%20stroke%3D%27%23b9efb0%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2734%27%20fill%3D%27none%27%20stroke%3D%27%23a8d8ff%27%20stroke-width%3D%279%27%2F%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%27140%27%20r%3D%2725%27%20fill%3D%27none%27%20stroke%3D%27%23d2b8ff%27%20stroke-width%3D%279%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff8fd" },
  nightstars: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27192%27%20height%3D%27192%27%20viewBox%3D%270%200%2048%2048%27%3E%3Cpath%20transform%3D%27translate%2810%2012%29%20scale%280.8%29%27%20fill%3D%27%23fff27a%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3Cpath%20transform%3D%27translate%2834%2034%29%20scale%280.5%29%27%20fill%3D%27%23fff%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3Cpath%20transform%3D%27translate%2836%2010%29%20scale%280.6%29%27%20fill%3D%27%23ff8fc7%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3Ccircle%20cx%3D%2714%27%20cy%3D%2736%27%20r%3D%271%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fsvg%3E') 0 0/22% auto,#2b1450", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27192%27%20height%3D%27192%27%20viewBox%3D%270%200%2048%2048%27%3E%3Cpath%20transform%3D%27translate%2810%2012%29%20scale%280.8%29%27%20fill%3D%27%23fff27a%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3Cpath%20transform%3D%27translate%2834%2034%29%20scale%280.5%29%27%20fill%3D%27%23fff%27%20d%3D%27M0-6L1.6-2%206-1.8%202.6%201%203.8%205.4%200%203-3.8%205.4-2.6%201-6-1.8-1.6-2Z%27%2F%3E%3Cpath%20transform%3D%27translate%2836%2010%29%20scale%280.6%29%27%20fill%3D%27%23ff8fc7%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3Ccircle%20cx%3D%2714%27%20cy%3D%2736%27%20r%3D%271%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#2b1450", dark: 1 },
  blackhearts: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27144%27%20height%3D%27144%27%20viewBox%3D%270%200%2036%2036%27%3E%3Cpath%20transform%3D%27translate%289%2011%29%20scale%280.9%29%27%20fill%3D%27%23ff4fa0%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3Cpath%20transform%3D%27translate%2827%2029%29%20scale%280.6%29%27%20fill%3D%27%23ffb3d5%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3C%2Fsvg%3E') 0 0/22% auto,#1c0a16", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27144%27%20height%3D%27144%27%20viewBox%3D%270%200%2036%2036%27%3E%3Cpath%20transform%3D%27translate%289%2011%29%20scale%280.9%29%27%20fill%3D%27%23ff4fa0%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3Cpath%20transform%3D%27translate%2827%2029%29%20scale%280.6%29%27%20fill%3D%27%23ffb3d5%27%20d%3D%27M0%204C-8-2-5-9%200-5C5-9%208-2%200%204Z%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#1c0a16", dark: 1 }
});
const BB_FRAMES = { polos: "Plain", putus: "Dashed", ganda: "Double line", glitter: "Gold glitter", pita: "Pink ribbon" };
const BB_MODES = { n: "Marker", neon: "Neon", dash: "Putus-putus", dot: "Glitter", rb: "Pelangi" };
const BB_PALET = ["#E6217F", "#FF8FC7", "#8A56E8", "#2E8BFF", "#2B1030", "#FFFFFF", "#E6A700", "#1FB57A", "#FF5A36", "#00C2E0"];
const BB_PENS = { pink: "#E6217F", ungu: "#8A56E8", biru: "#2E8BFF", hitam: "#2B1030", emas: "#E6A700" }; // nama lama
const BB_STK = {};
Object.keys(STKNEW).forEach(n => { BB_STK[n] = () => STKNEW[n].u; });
/* kunci lama tetap ada supaya halaman Burn Book yang sudah tersimpan tidak rusak */
Object.assign(BB_STK, {
  hati: () => IMAGES.hati, bintang: () => IMAGES.bintang, kupu: () => IMAGES.kupu, mahkota: () => IMAGES.mahkota,
  lipgloss: () => IMAGES.lipgloss, cd: () => IMAGES.cd, flip: () => IMAGES.flipphone, gembok: () => IMAGES.gembok, tape: () => IMAGES.tape,
  e1: "💖", e2: "✨", e3: "🌸", e4: "💋", e5: "🎀", e6: "💿", e7: "🍒", e8: "🦄"
});
["📀", "📱", "💾", "🌈", "🎧", "📸", "🪩", "💘", "💌", "😍", "🥰", "💕", "💞", "🌹", "💔", "😘", "🫶", "💄", "👑", "💅", "👠", "👛", "🕶️", "💎", "🛍️", "🪞", "🌸", "🎀", "✨", "🍒", "🍓", "🍭", "🧁", "🦄", "🐰", "🌟", "☁️", "🍀", "🐱", "🦋", "🧸", "💖", "💋"].forEach(k => { if (!(k in BB_STK)) BB_STK[k] = k; });
[["OMG!", "#FFF27A", "#E6217F"], ["ICONIC", "#E6217F", "#FFFFFF"], ["BFF", "#C9A7FF", "#2B1030"], ["KEPO!", "#A8D8FF", "#2B1030"], ["RAHASIA", "#2B1030", "#FFF27A"],
 ["CRUSH", "#FF8FC7", "#7D0B44"], ["LOL", "#FFFFFF", "#E6217F"], ["GENG PINK", "#FF5CB0", "#FFFFFF"], ["RABU PINK", "#FFE0F0", "#E6217F"], ["UPDATE!", "#FFF27A", "#2B1030"],
 ["SLAY", "#2B1030", "#FF8FC7"], ["MANIS", "#FFFFFF", "#8A56E8"]].forEach(c => { BB_STK["cap:" + c[0]] = { t: c[0], bg: c[1], fg: c[2] }; });
const BB_GRUP = {
  quote: { n: "Quotes", k: ["m01","m05","m06","m08","m09","m10","m12","m13","m14","m17","m18","m20","m22","m23","m25","m26","m27","m28","m29","m31","m32","m33","m35","m37","m38","m39","m42","m44","m46"] },
  pink:  { n: "Pink", k: ["m02","m03","m04","m07","m11","m15","m16","m19","m21","m24","m30","m34","m36","m40","m41","m43","m45","m47","m48","m49"] },
  y2k:   { n: "Y2K", k: ["burnbookcover", "magazines", "bratzcd", "clueless", "camera", "nokia", "dolls", "money", "regina"] },
  glam:  { n: "Glam", k: ["tiara", "heartshades", "bunny", "juicy", "dior", "leopardheart", "hibiscus", "lips", "bow", "star", "stars", "hellokitty"] },
  kata:  { n: "Words", k: ["kissme", "britney", "barbie", "babygirl", "y2000"] },
  emoji: { n: "Emoji", k: Object.keys(EMO) },
  cap:   { n: "Stamps", k: [] }
};
Object.keys(STK2).forEach(n => { BB_STK[n] = () => STK2[n].u; });
Object.keys(EMO).forEach(n => { BB_STK[n] = () => EMO[n].u; });
[["SO FETCH", "#E6217F", "#FFFFFF"], ["GROSS", "#2B1030", "#FFF27A"], ["WEAR PINK", "#FFE0F0", "#E6217F"], ["FER SHER", "#FF8FC7", "#2B1030"], ["GROOL", "#FFF27A", "#E6217F"],
 ["ONLY US", "#2B1030", "#FF8FC7"], ["BURN IT", "#FF4DA6", "#FFFFFF"], ["SHUT UP", "#FFFFFF", "#2B1030"], ["JUST SAYING", "#C9A7FF", "#2B1030"], ["SLAY", "#2B1030", "#FF8FC7"],
 ["ICONIC", "#E6217F", "#FFFFFF"], ["OMG!", "#FFF27A", "#E6217F"]].forEach(c => { const key = "cap:" + c[0]; BB_STK[key] = { t: c[0], bg: c[1], fg: c[2] }; BB_GRUP.cap.k.push(key); });
const bbHas = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const bbNum = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
const bbCol = (v, d) => bbHas(BB_PENS, v) ? BB_PENS[v] : (/^#[0-9a-f]{6}$/i.test(v) ? v : d);

function bbCleanExtra(o, isi) {
  o.nc = bbCol(isi.nc, "");
  o.hu = bbNum(isi.hu, 0, 360, 0);
  o.tx = (Array.isArray(isi.tx) ? isi.tx : []).slice(0, 15).map(t => ({
    t: String((t && t.t) || "").slice(0, 80), x: bbNum(t && t.x, 0, 100, 50), y: bbNum(t && t.y, 0, 125, 60),
    c: bbCol(t && t.c, "#2B1030"), s: bbNum(t && t.s, 3, 18, 7), r: bbNum(t && t.r, -180, 180, 0),
    f: bbHas(BB_FONTS, t && t.f) ? t.f : "hand" }));
  return o;
}
function bbTextHTML(t, i, sel, hu) {
  const F = BB_FONTS[t.f];
  return `<div class="bb-txt ${sel ? "sel" : ""}" data-t="${i}" style="left:${t.x}%;top:${t.y * 0.8}%;transform:translate(-50%,-50%) rotate(${t.r}deg);color:${t.c};font-family:${F.f};font-weight:${F.w || 700};${F.i ? "font-style:italic;" : ""}${F.u ? "text-transform:uppercase;" : ""}font-size:${t.s * F.m}cqw">${F.ransom && t.t ? `<span style="filter:hue-rotate(${hu}deg)">${bbRansom(t.t)}</span>` : escapeHTML(t.t || "type here…")}</div>`;
}
function bbClean(isi) {
  isi = isi || {};
  const o = {
    w: bbHas(BB_PAPERS, isi.w) ? isi.w : "pink",
    f: bbHas(BB_FONTS, isi.f) ? isi.f : (isi.f === "display" ? "film" : "hand"),
    tc: bbCol(isi.tc, "#2B1030"), ts: bbNum(isi.ts, 1, 3, 2), te: bbHas(BB_FX, isi.te) ? isi.te : "n",
    tr: bbNum(isi.tr, -8, 8, 0), b: bbHas(BB_FRAMES, isi.b) ? isi.b : "polos", st: [], sk: []
  };
  (Array.isArray(isi.st) ? isi.st : []).slice(0, 60).forEach(s => {
    if (!s || !Array.isArray(s.p)) return;
    const p = s.p.slice(0, 600).map((v, i) => bbNum(v, 0, i % 2 ? 125 : 100, 0));
    if (p.length >= 4) o.st.push({ c: bbCol(s.c, "#E6217F"), w: bbNum(s.w, .5, 4, 1.6), m: bbHas(BB_MODES, s.m) ? s.m : "n", p });
  });
  (Array.isArray(isi.sk) ? isi.sk : []).slice(0, 40).forEach(k => {
    if (k && bbHas(BB_STK, k.k)) o.sk.push({ k: k.k, x: bbNum(k.x, 0, 100, 50), y: bbNum(k.y, 0, 125, 60), s: bbNum(k.s, 8, 60, 20), r: bbNum(k.r, -180, 180, 0), fl: k.fl ? 1 : 0 });
  });
  return bbCleanExtra(o, isi);
}

function bbStrokesSVG(st) {
  const defs = '<defs><linearGradient id="bbrb" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="125"><stop offset="0" stop-color="#FF4DA6"/><stop offset=".25" stop-color="#FFF27A"/><stop offset=".5" stop-color="#7DFFB0"/><stop offset=".75" stop-color="#4DB8FF"/><stop offset="1" stop-color="#C9A7FF"/></linearGradient></defs>';
  return `<svg viewBox="0 0 100 125" preserveAspectRatio="none" class="bb-svg">${defs}${st.map(s => {
    const pts = []; for (let i = 0; i < s.p.length - 1; i += 2) pts.push(s.p[i] + "," + s.p[i + 1]);
    const w = s.m === "dot" ? s.w * 1.4 : s.w;
    const dash = s.m === "dash" ? ` stroke-dasharray="${w * 2.2} ${w * 1.8}"` : s.m === "dot" ? ` stroke-dasharray="0.01 ${w * 1.8}"` : "";
    const glow = s.m === "neon" ? ` style="filter:drop-shadow(0 0 1.4px ${s.c}) drop-shadow(0 0 3px ${s.c})"` : "";
    return `<polyline points="${pts.join(" ")}" fill="none" stroke="${s.m === "rb" ? "url(#bbrb)" : s.c}" stroke-width="${w}"${dash} stroke-linecap="round" stroke-linejoin="round"${glow}/>`;
  }).join("")}</svg>`;
}

/* Huruf potongan majalah: gaya tiap huruf diacak tapi selalu sama untuk teks yang sama */
function bbRansom(text) {
  const F = ["'Playfair Display',serif", "'Special Elite',monospace", "'Shrikhand',cursive", "'Jost',sans-serif", "'Permanent Marker',cursive", "'Pacifico',cursive"];
  const BG = ["#FFF27A", "#FFFFFF", "#FF8FC7", "#A8D8FF", "#E6D4FF", "#2B1030", "#FFE0F0"];
  const FG = ["#E6217F", "#2B1030", "#8A56E8", "#2E8BFF", "#FFFFFF"];
  let h = 7; for (const ch of text) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  const r = (i, n) => { let x = Math.imul(h ^ i, 2654435761); x ^= x >>> 15; x = Math.imul(x, 2246822519); x ^= x >>> 13; return (x >>> 0) % n; };
  let i = 0;
  return text.split(" ").map(w => `<span class="rw">${[...w].map(ch => {
    i++; const bg = BG[r(i, BG.length)]; let fg = FG[r(i + 99, FG.length)];
    if (bg === "#2B1030") fg = "#FFFFFF"; else if (fg === "#FFFFFF") fg = "#E6217F";
    return `<span class="rl" style="font-family:${F[r(i + 7, F.length)]};background:${bg};color:${fg};font-size:${(0.9 + r(i + 3, 5) * 0.13).toFixed(2)}em;transform:rotate(${r(i + 5, 13) - 6}deg)">${escapeHTML(ch)}</span>`;
  }).join("")}</span>`).join(" ");
}

function bbFxCss(te, tc) {
  return ({ n: "", stabilo: "background:linear-gradient(transparent 52%,rgba(255,242,122,.95) 52%);padding:0 .15em;",
    bayang: "text-shadow:.5cqw .5cqw 0 rgba(0,0,0,.22);", tepi: "-webkit-text-stroke:1.1cqw #fff;paint-order:stroke fill;",
    neon: `text-shadow:0 0 1cqw ${tc},0 0 2.6cqw ${tc};` })[te];
}

function bbStickerHTML(k, i, sel) {
  const v = BB_STK[k.k], tr = `translate(-50%,-50%) rotate(${k.r}deg)${k.fl ? " scaleX(-1)" : ""}`;
  const pos = `left:${k.x}%;top:${k.y * 0.8}%;transform:${tr};`;
  let inner, w = `width:${k.s}%`;
  if (typeof v === "function") inner = `<img src="${escapeHTML(v())}" alt="" draggable="false" style="width:100%;display:block">`;
  else if (v && v.t) { w = ""; inner = `<span class="bb-stamp" style="font-size:${k.s * 0.26}cqw;background:${v.bg};color:${v.fg}">${escapeHTML(v.t)}</span>`; }
  else inner = `<span style="font-size:${k.s * 0.8}cqw;line-height:1">${v}</span>`;
  return `<div class="bb-stk ${sel ? "sel" : ""}" data-i="${i}" style="${pos}${w}">${inner}</div>`;
}

function bbPageHTML(page, editable, selIdx, selT) {
  const c = bbClean(page.isi), F = BB_FONTS[c.f], P = BB_PAPERS[c.w];
  const sz = [0, 5.2, 6.6, 8.4][c.ts] * F.m, nz = 8 * Math.min(F.m, 1.1);
  const fam = `font-family:${F.f};font-weight:${F.w || 400};${F.i ? "font-style:italic;" : ""}${F.u ? "text-transform:uppercase;letter-spacing:.04em;" : ""}`;
  const teks = String(page.teks || "");
  const isiTeks = F.ransom ? `<span style="filter:hue-rotate(${c.hu}deg)">${bbRansom(teks)}</span>` : `<span style="${bbFxCss(c.te, c.tc)}">${escapeHTML(teks)}</span>`;
  return `<div class="bb-paper bd-${c.b}" style="background:${P.bg}">
    <div class="bb-head" style="transform:rotate(${c.tr}deg)"><b style="${fam}font-size:${nz}cqw;color:${c.nc || (P.dark ? "#FF8FC7" : "#E6217F")}">${escapeHTML(page.nama || "")}</b>
      <p style="${fam}color:${c.tc};font-size:${sz}cqw">${isiTeks}</p></div>
    ${bbStrokesSVG(c.st)}${c.sk.map((k, i) => bbStickerHTML(k, i, editable && i === selIdx)).join("")}${c.tx.map((t, i) => editable || t.t ? bbTextHTML(t, i, editable && i === selT, c.hu) : "").join("")}</div>`;
}

async function bbFetch(path, opts = {}) {
  const r = await fetch(BB_CONFIG.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" + path, {
    ...opts, headers: { apikey: BB_CONFIG.anonKey, ...(BB_CONFIG.anonKey.startsWith("sb_") ? {} : { Authorization: "Bearer " + BB_CONFIG.anonKey }), "Content-Type": "application/json", ...(opts.headers || {}) }
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.status === 204 || opts.method === "POST" ? null : r.json();
}

function renderBurnBookScreen(el) {
  const D = { nama: "", teks: "", isi: { w: "pink", f: "hand", tc: "#2B1030", ts: 2, te: "n", tr: 0, b: "polos", st: [], sk: [], tx: [], nc: "", hu: 0 } };
  let selT = -1;
  let tab = "tulis", pen = { c: "#E6217F", w: 1.6, m: "n" }, grup = "quote", sel = -1;
  const local = APP_STATE.burnBookEntries.filter(e => e.isi);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rot = (r, d) => ((((r + d + 180) % 360) + 360) % 360) - 180;
  const swatches = (attr) => BB_PALET.map(c => `<button type="button" class="bb-sw round" data-${attr}="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join("");
  const tabs = [["tulis", "✍️ Write"], ["gambar", "🖍️ Draw"], ["stiker", "🎀 Stickers"], ["kertas", "📄 Paper"]];

  el.innerHTML = `<div class="bb-wrap">
    <div class="bb-intro"><h2 class="chrome-title" style="font-size:1.8rem">Burn Book Scrapbook</h2>
      <p>Pick fonts, colours and paper, doodle, and stick on stickers. Your page goes straight onto the wall everyone can see. ${BB_ONLINE() ? "" : "<b>(Local mode: the database isn’t connected, so your page only shows on this device.)</b>"}</p>
      <p class="bb-rule">Sweet compliments and playful teasing only. No attacking people, sharing personal info, or insults.</p></div>
    <div class="bb-editor" id="bb-ed">
      <div class="bb-fields"><input id="bb-n" maxlength="24" placeholder="Nickname" aria-label="Nickname"><input id="bb-t" maxlength="140" placeholder="Write a compliment or sweet message (max 140)" aria-label="Message"></div>
      <div id="bb-live" class="bb-live"></div>
      <div class="bb-tabs" role="group" aria-label="Alat hias">${tabs.map(t => `<button type="button" class="glossy-btn small chrome" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>

      <div class="bb-panel" data-panel="tulis">
        <h4>Text anywhere</h4>
        <p class="bb-rule">Tap an empty spot on the paper (or press ➕), type, then drag it wherever you like. Font and colour below apply to the selected text.</p>
        <div class="bb-row"><button type="button" class="glossy-btn small" id="bb-addtx">➕ Add text</button></div>
        <div id="bb-txctl" hidden><input id="bb-txin" maxlength="80" placeholder="Type your text" aria-label="Selected text">
          <div class="bb-row">${[["big", "A＋"], ["small", "A－"], ["rotl", "↺"], ["rotr", "↻"], ["del", "🗑"]].map(x => `<button type="button" class="glossy-btn small chrome" data-tx="${x[0]}" aria-label="Text ${x[0]}">${x[1]}</button>`).join("")}</div></div>
        <h4>Font</h4><div class="bb-grid">${Object.keys(BB_FONTS).map(k => `<button type="button" class="bb-pick" data-font="${k}" style="font-family:${BB_FONTS[k].f};font-weight:${BB_FONTS[k].w || 400};${BB_FONTS[k].i ? "font-style:italic;" : ""}">${BB_FONTS[k].n}</button>`).join("")}</div>
        <h4>Text colour</h4><div class="bb-row">${swatches("tcol")}<input type="color" id="bb-tcustom" class="bb-custom" value="#E6217F" aria-label="Custom text colour"></div>
        <h4>Size</h4><div class="bb-row">${[["1", "Small"], ["2", "Medium"], ["3", "Large"]].map(x => `<button type="button" class="bb-pick" data-size="${x[0]}">${x[1]}</button>`).join("")}</div>
        <h4>Effect</h4><div class="bb-row">${Object.keys(BB_FX).map(k => `<button type="button" class="bb-pick" data-fx="${k}">${BB_FX[k]}</button>`).join("")}</div>
        <h4>Text tilt</h4><input type="range" id="bb-rot" class="bb-range" min="-8" max="8" step="1" value="0" aria-label="Text tilt">
      </div>

      <div class="bb-panel" data-panel="gambar" hidden>
        <h4>Pen colour</h4><div class="bb-row">${swatches("pcol")}<input type="color" id="bb-pcustom" class="bb-custom" value="#E6217F" aria-label="Custom pen colour"></div>
        <h4>Doodle style</h4><div class="bb-row">${Object.keys(BB_MODES).map(k => `<button type="button" class="bb-pick" data-mode="${k}">${BB_MODES[k]}</button>`).join("")}</div>
        <h4>Thickness</h4><div class="bb-row">${[["0.8", "Thin"], ["1.6", "Medium"], ["3", "Thick"]].map(x => `<button type="button" class="bb-pick" data-psize="${x[0]}">${x[1]}</button>`).join("")}</div>
        <div class="bb-row"><button type="button" class="glossy-btn small chrome" id="bb-clear">🧼 Erase all doodles</button></div>
      </div>

      <div class="bb-panel" data-panel="stiker" hidden>
        <div class="bb-row">${Object.keys(BB_GRUP).map(k => `<button type="button" class="bb-pick" data-grup="${k}">${BB_GRUP[k].n}</button>`).join("")}</div>
        <div class="bb-row" id="bb-stkpal"></div>
        <div class="bb-row" id="bb-stkctl" hidden>${[["big", "＋"], ["small", "－"], ["rotl", "↺"], ["rotr", "↻"], ["flip", "⇋"], ["dup", "⧉"], ["front", "⬆"], ["del", "🗑"]].map(x => `<button type="button" class="glossy-btn small chrome" data-ctl="${x[0]}" aria-label="${x[0]}">${x[1]}</button>`).join("")}</div>
        <p class="bb-rule" style="text-align:center">Drag stickers on the paper to move them.</p>
      </div>

      <div class="bb-panel" data-panel="kertas" hidden>
        <h4>Paper</h4><div class="bb-grid" style="grid-template-columns:repeat(auto-fill,minmax(56px,1fr))">${Object.keys(BB_PAPERS).map(k => `<button type="button" class="bb-papbtn" data-paper="${k}" title="${k}" style="background:${BB_PAPERS[k].th || BB_PAPERS[k].bg}" aria-label="Paper ${k}"></button>`).join("")}</div>
        <h4>Frame</h4><div class="bb-row">${Object.keys(BB_FRAMES).map(k => `<button type="button" class="bb-pick" data-frame="${k}">${BB_FRAMES[k]}</button>`).join("")}</div>
      </div>

      <div class="bb-row"><button type="button" class="glossy-btn small chrome" id="bb-undo">↩️ Undo</button><button type="button" class="glossy-btn small secondary" id="bb-rand">🎲 Randomize</button><button type="button" class="glossy-btn small" id="bb-shuf">🎨 Shuffle colours</button></div>
      <div id="bb-err" role="alert" style="min-height:1.2em;font-weight:700;color:var(--pink-hot)"></div>
      <button type="button" class="glossy-btn" id="bb-save">📌 Pin to the Wall</button></div>
    <h3 style="font-family:var(--font-display);text-align:center">The Burn Book Wall</h3>
    <div id="bb-wall" class="bb-wall"><p style="text-align:center">Loading...</p></div></div>`;

  const ed = el.querySelector("#bb-ed"), live = el.querySelector("#bb-live");
  const mark = (attr, val) => ed.querySelectorAll(`[data-${attr}]`).forEach(b => b.setAttribute("aria-pressed", String(b.dataset[attr] === String(val))));
  const palette = () => {
    el.querySelector("#bb-stkpal").innerHTML = BB_GRUP[grup].k.map(k => {
      const v = BB_STK[k], isi = typeof v === "function" ? `<img src="${escapeHTML(v())}" alt="">` : (v.t ? `<span class="bb-stamp" style="font-size:.62rem;background:${v.bg};color:${v.fg}">${escapeHTML(v.t)}</span>` : v);
      return `<button type="button" class="bb-pal ${EMO[k] ? "emoji-pal" : ""}" data-add="${escapeHTML(k)}" aria-label="Sticker ${escapeHTML(v.t || k)}" style="${v.t ? "width:auto;padding:0 6px" : ""}">${isi}</button>`;
    }).join("");
  };
  const draw = () => {
    live.innerHTML = bbPageHTML(D, true, sel, selT);
    const T = D.isi.tx[selT];
    el.querySelector("#bb-txctl").hidden = !T;
    live.classList.toggle("penmode", tab === "gambar");
    ed.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === tab)));
    ed.querySelectorAll("[data-panel]").forEach(p => { p.hidden = p.dataset.panel !== tab; });
    el.querySelector("#bb-stkctl").hidden = sel < 0;
    mark("font", T ? T.f : D.isi.f); mark("size", D.isi.ts); mark("fx", D.isi.te); mark("tcol", T ? T.c : D.isi.tc); mark("paper", D.isi.w);
    mark("frame", D.isi.b); mark("pcol", pen.c); mark("mode", pen.m); mark("psize", pen.w); mark("grup", grup);
  };
  palette(); draw();

  const pt = (e) => { const r = live.firstElementChild.getBoundingClientRect(); return [Math.round(((e.clientX - r.left) / r.width) * 1000) / 10, Math.round(((e.clientY - r.top) / r.height) * 1250) / 10]; };
  let drag = null;
  const addText = (x, y) => {
    D.isi.tx = D.isi.tx.filter(t => t.t.trim());
    if (D.isi.tx.length >= 15) { el.querySelector("#bb-err").textContent = "That's enough text for one page."; return; }
    D.isi.tx.push({ t: "", x: bbNum(x, 4, 96, 50), y: bbNum(y, 4, 121, 60), c: BB_PAPERS[D.isi.w].dark ? "#FFFFFF" : "#2B1030", s: 7, r: 0, f: BB_FONTS[D.isi.f].ransom ? "hand" : D.isi.f });
    selT = D.isi.tx.length - 1; sel = -1; tab = "tulis";
    const input = el.querySelector("#bb-txin"); input.value = "";
    setTimeout(() => input.focus({ preventScroll: true }), 0);
  };
  const shuffleColours = (keepPaper) => {
    if (!keepPaper) D.isi.w = pick(Object.keys(BB_PAPERS).filter(k => k !== D.isi.w));
    const gelap = !!BB_PAPERS[D.isi.w].dark;
    const pool = gelap ? ["#FFFFFF", "#FF8FC7", "#FFF27A", "#A8D8FF", "#C9A7FF"] : ["#E6217F", "#8A56E8", "#2E8BFF", "#2B1030", "#B3135E", "#0F8A5F", "#D9480F"];
    const other = old => pick(pool.filter(c => c !== old));
    D.isi.tc = other(D.isi.tc); D.isi.nc = other(D.isi.tc); D.isi.hu = 40 + Math.floor(Math.random() * 300);
    D.isi.tx.forEach(t => { t.c = other(t.c); });
  };
  live.addEventListener("pointerdown", (e) => {
    if (tab === "gambar") {
      if (D.isi.st.length >= 60) { el.querySelector("#bb-err").textContent = "Your doodles are full. Erase some first."; return; }
      const [x, y] = pt(e); D.isi.st.push({ c: pen.c, w: pen.w, m: pen.m, p: [x, y, x + 0.1, y + 0.1] }); drag = { type: "pen" };
    } else {
      const s = e.target.closest(".bb-stk"), t = e.target.closest(".bb-txt");
      if (t) {
        selT = Number(t.dataset.t); sel = -1; tab = "tulis";
        const [x, y] = pt(e), T = D.isi.tx[selT];
        el.querySelector("#bb-txin").value = T.t;
        drag = { type: "txt", dx: T.x - x, dy: T.y - y };
      } else if (s) { sel = Number(s.dataset.i); selT = -1; drag = { type: "stk" }; }
      else {
        const blank = tab === "tulis" && sel < 0;
        sel = -1; selT = -1; D.isi.tx = D.isi.tx.filter(v => v.t.trim());
        if (blank) { e.preventDefault(); const [x, y] = pt(e); addText(x, y); }
      }
    }
    if (drag) { live.setPointerCapture(e.pointerId); e.preventDefault(); }
    draw();
  });
  live.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const [x, y] = pt(e);
    if (drag.type === "pen") {
      const s = D.isi.st[D.isi.st.length - 1], n = s.p.length;
      if (n < 600 && Math.hypot(x - s.p[n - 2], y - s.p[n - 1]) > 0.7) { s.p.push(x, y); live.querySelector(".bb-svg").outerHTML = bbStrokesSVG(D.isi.st); }
    } else if (drag.type === "txt") {
      const T = D.isi.tx[selT]; if (!T) return;
      T.x = bbNum(x + drag.dx, 0, 100, 50); T.y = bbNum(y + drag.dy, 0, 125, 60);
      const n = live.querySelector(`.bb-txt[data-t="${selT}"]`); n.style.left = T.x + "%"; n.style.top = T.y * 0.8 + "%";
    } else if (sel >= 0) {
      const k = D.isi.sk[sel]; k.x = bbNum(x, 0, 100, 50); k.y = bbNum(y, 0, 125, 60);
      const n = live.querySelector(`.bb-stk[data-i="${sel}"]`); n.style.left = k.x + "%"; n.style.top = k.y * 0.8 + "%";
    }
  });
  const end = () => { drag = null; };
  live.addEventListener("pointerup", end); live.addEventListener("pointercancel", end);

  ed.addEventListener("input", (e) => {
    const id = e.target.id;
    if (id === "bb-tcustom" && D.isi.tx[selT]) D.isi.tx[selT].c = e.target.value;
    else if (id === "bb-n") D.nama = e.target.value;
    else if (id === "bb-t") D.teks = e.target.value;
    else if (id === "bb-rot") D.isi.tr = Number(e.target.value);
    else if (id === "bb-tcustom") D.isi.tc = e.target.value;
    else if (id === "bb-pcustom") pen.c = e.target.value;
    else if (id === "bb-txin" && D.isi.tx[selT]) D.isi.tx[selT].t = e.target.value;
    else return;
    draw();
  });
  ed.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset, k = D.isi.sk[sel];
    const T = D.isi.tx[selT];
    if (b.id === "bb-addtx") addText(50, 55 + (D.isi.tx.length % 5) * 10);
    else if (d.tx) {
      if (!T) return;
      if (d.tx === "big") T.s = bbNum(T.s + 1.5, 3, 18, 7);
      if (d.tx === "small") T.s = bbNum(T.s - 1.5, 3, 18, 7);
      if (d.tx === "rotl") T.r = rot(T.r, -10);
      if (d.tx === "rotr") T.r = rot(T.r, 10);
      if (d.tx === "del") { D.isi.tx.splice(selT, 1); selT = -1; }
    }
    else if (d.tab) { tab = d.tab; if (tab !== "tulis") selT = -1; }
    else if (d.font && T) T.f = d.font;
    else if (d.tcol && T) T.c = d.tcol;
    else if (d.font) D.isi.f = d.font;
    else if (d.size) D.isi.ts = Number(d.size);
    else if (d.fx) D.isi.te = d.fx;
    else if (d.tcol) D.isi.tc = d.tcol;
    else if (d.paper) {
      D.isi.w = d.paper; const gelap = !!BB_PAPERS[d.paper].dark;
      if (gelap && D.isi.tc === "#2B1030") D.isi.tc = "#FFFFFF"; if (!gelap && D.isi.tc === "#FFFFFF") D.isi.tc = "#2B1030";
      D.isi.tx.forEach(t => { if (gelap && t.c === "#2B1030") t.c = "#FFFFFF"; if (!gelap && t.c === "#FFFFFF") t.c = "#2B1030"; });
      D.isi.nc = "";
    }
    else if (d.frame) D.isi.b = d.frame;
    else if (d.pcol) pen.c = d.pcol;
    else if (d.psize) pen.w = Number(d.psize);
    else if (d.mode) pen.m = d.mode;
    else if (d.grup) { grup = d.grup; palette(); }
    else if (d.add) {
      if (D.isi.sk.length >= 40) return;
      D.isi.sk.push({ k: d.add, x: 30 + Math.random() * 40, y: 40 + Math.random() * 60, s: bbDefSize(d.add), r: Math.round(Math.random() * 24 - 12), fl: 0 });
      sel = D.isi.sk.length - 1;
    }
    else if (d.ctl) {
      if (!k) return;
      if (d.ctl === "big") k.s = bbNum(k.s + 4, 8, 60, 20);
      if (d.ctl === "small") k.s = bbNum(k.s - 4, 8, 60, 20);
      if (d.ctl === "rotr") k.r = rot(k.r, 15);
      if (d.ctl === "rotl") k.r = rot(k.r, -15);
      if (d.ctl === "flip") k.fl = k.fl ? 0 : 1;
      if (d.ctl === "dup" && D.isi.sk.length < 40) { D.isi.sk.push({ ...k, x: Math.min(95, k.x + 6), y: Math.min(120, k.y + 6) }); sel = D.isi.sk.length - 1; }
      if (d.ctl === "front") { D.isi.sk.push(D.isi.sk.splice(sel, 1)[0]); sel = D.isi.sk.length - 1; }
      if (d.ctl === "del") { D.isi.sk.splice(sel, 1); sel = -1; }
    }
    else if (b.id === "bb-undo") { if (tab === "gambar") D.isi.st.pop(); else if (tab === "tulis" && D.isi.tx.length) D.isi.tx.pop(); else D.isi.sk.pop(); sel = -1; selT = -1; }
    else if (b.id === "bb-shuf") shuffleColours();
    else if (b.id === "bb-clear") D.isi.st = [];
    else if (b.id === "bb-rand") {
      D.isi.w = pick(Object.keys(BB_PAPERS)); D.isi.f = pick(Object.keys(BB_FONTS)); D.isi.b = pick(Object.keys(BB_FRAMES));
      D.isi.te = pick(Object.keys(BB_FX)); D.isi.tr = Math.round(Math.random() * 10 - 5); D.isi.ts = 2;
      shuffleColours(true);
      el.querySelector("#bb-rot").value = D.isi.tr;
    }
    else return;
    draw();
  });

  const wall = el.querySelector("#bb-wall");
  const renderWall = (rows) => {
    wall.innerHTML = rows.length ? rows.map(r => `<article class="bb-card">${bbPageHTML(r, false, -1)}${BB_ONLINE() && r.id ? `<button type="button" class="bb-report" data-report="${Number(r.id)}">🚩 Report</button>` : ""}</article>`).join("") : "<p style=\"text-align:center\">No pages yet. Be the first!</p>";
  };
  const loadWall = async () => {
    if (APP_STATE.layar !== "burnbook") return;
    if (!BB_ONLINE()) { renderWall(local); return; }
    try { renderWall(await bbFetch("burnbook_pages?select=id,nama,teks,isi&order=created_at.desc&limit=60")); }
    catch (e) { wall.innerHTML = "<p style=\"text-align:center\">The wall couldn’t load. Try again in a bit.</p>"; }
  };
  loadWall(); el._bbReload = loadWall;
  wall.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-report]");
    if (!b || b.disabled) return;
    const id = Number(b.dataset.report);
    let sudah = []; try { sudah = JSON.parse(localStorage.getItem("bbReported") || "[]"); } catch (x) {}
    if (!sudah.includes(id)) {
      try {
        await bbFetch("rpc/lapor_halaman", { method: "POST", body: JSON.stringify({ p_id: id }) });
        sudah.push(id); localStorage.setItem("bbReported", JSON.stringify(sudah.slice(-200)));
      } catch (x) { return; }
    }
    b.disabled = true; b.textContent = "Thanks, reported";
  });
  const poll = setInterval(() => { if (APP_STATE.layar !== "burnbook" || !document.body.contains(wall)) clearInterval(poll); else loadWall(); }, 30000);

  el.querySelector("#bb-save").onclick = async () => {
    const err = el.querySelector("#bb-err"), nama = D.nama.trim(), teks = D.teks.trim();
    D.isi.tx = D.isi.tx.filter(t => t.t.trim()); selT = -1; draw();
    if (!nama || !(teks || D.isi.tx.length)) { err.textContent = "Add a name and some text first."; return; }
    const salah = bbCekTeks(nama, teks, ...D.isi.tx.map(t => t.t)); if (salah) { err.textContent = salah; return; }
    let last = 0; try { last = Number(localStorage.getItem("bbLast")) || 0; } catch (e) {}
    if (Date.now() - last < 30000) { err.textContent = "Wait a moment before pinning another page."; return; }
    const body = { nama, teks, isi: bbClean(D.isi) };
    if (JSON.stringify(body).length > 55000) { err.textContent = "Too many doodles. Erase a few first."; return; }
    try {
      if (BB_ONLINE()) await bbFetch("burnbook_pages", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(body) });
      else APP_STATE.burnBookEntries.unshift({ ...body, rotasi: 0, stiker: "💖", tipe: "pujian" });
      try { localStorage.setItem("bbLast", String(Date.now())); } catch (e) {}
      if (BB_ONLINE()) APP_STATE.burnBookEntries.unshift({ nama, teks, rotasi: 0, stiker: "💖", tipe: "pujian" });
      err.textContent = ""; SoundFX.clickGloss(); renderBurnBookScreen(el);
    } catch (e) { err.textContent = "Couldn’t pin it. Try again later."; }
  };
}


/* ==========================================================================
   BAGIAN J: MEAN GIRLS CODED v2
   Ransom-note titles, stiker baru, Regina Text Inbox, Cady's Diary
   ========================================================================== */
Object.assign(IMAGES, {
  ikonGengKantin: STKNEW.dolls.u, ikonQueenBee: STKNEW.tiara.u, ikonPetaKantin: STKNEW.magazines.u,
  ikonBurnBook: STKNEW.burnbookcover.u, ikonHasilDoc: STKNEW.camera.u,
  hati: STKNEW.leopardheart.u, bintang: STKNEW.star.u, mahkota: STKNEW.tiara.u, lipgloss: STKNEW.lips.u,
  flipphone: STKNEW.nokia.u, flipphonePink: STKNEW.nokia.u, cd: CD_IMG
});

/* ---- Ransom-note letters (dari gambar Burn Book Font) ---- */
function ransomHTML(text) {
  text = String(text);
  let h = 7; for (const ch of text) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  const rnd = (i, n) => { let x = Math.imul(h ^ Math.imul(i, 2654435761), 2246822519); x ^= x >>> 13; x = Math.imul(x, 3266489917); x ^= x >>> 16; return (x >>> 0) % n; };
  let i = 0;
  const words = text.split(/\s+/).filter(Boolean);
  return `<span class="ransom" role="img" aria-label="${escapeHTML(text)}">` + words.map(w => `<span class="rz-word" aria-hidden="true">` + [...w].map(ch => {
    i++;
    const col = rnd(i, 100) < 52 ? "w" : "b";
    const key = /[a-z]/.test(ch) ? col + "_" + ch : /[A-Z]/.test(ch) ? col + "_U" + ch : /[1-9]/.test(ch) ? col + "_" + ch : null;
    const rot = rnd(i + 31, 13) - 6, dy = (rnd(i + 57, 7) - 3) * 0.02;
    const tr = `transform:translateY(${dy}em) rotate(${rot}deg)`;
    if (key && RANSOM_T[key]) return `<img class="rz-t" src="${RANSOM_T[key][0]}" alt="" style="height:${RANSOM_T[key][1].toFixed(2)}em;${tr}">`;
    return `<span class="rz-t rz-x rz-c${col}" style="${tr}">${escapeHTML(ch)}</span>`;
  }).join("") + `</span>`).join(" ") + `</span>`;
}

function ransomizeTitles(root) {
  (root || document).querySelectorAll(".chrome-title:not([data-rz])").forEach(el => {
    el.dataset.rz = "1";
    const t = el.textContent.trim();
    if (!t || t.length > 30) return;
    el.classList.add("is-ransom");
    el.innerHTML = ransomHTML(t);
  });
}

function bbDefSize(k) {
  if (EMO[k]) return 13;
  const m = STKNEW[k] || STK2[k];
  if (!m) return (BB_STK[k] && BB_STK[k].t) ? 24 : 20;
  const a = m.w / m.h;
  return a > 1.9 ? 38 : a > 1.3 ? 30 : a > 0.85 ? 24 : 20;
}

function popToast(icon, title, text) {
  const t = document.createElement("div");
  t.className = "badge-toast"; t.setAttribute("role", "status");
  t.innerHTML = `<span style="font-size:1.6rem">${icon}</span><div><b>${escapeHTML(title)}</b><br>${escapeHTML(text || "")}</div>`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4600);
  SoundFX.chatPing();
}

/* ---- iPhone emoji (dari sheet emoji kamu) ---- */
const EMO_CHARS = ["😀","😁","😂","🤣","😃","😄","😅","😆","😉","😊","😋","😎","😍","😘","😗","😙","😚","☺️","🙂","🤗","🤩","😏","🙄","😶","😑","😐","🤨","🤔","😣","😥","😮","🤐","😯","😪","😫","😴","😌","😛","😜","😝","🤤","😒","😓","😔","😕","🙃","🤑","😲","☹️","🙁","😖","😞","😟","😤","😢","😭","😦","😧","😨","😩","🤯","😬","😰","😱","😳","🤪","😵","😡","😠","😷","🤒","🤕","🤢","🤧","🤮","🤬","😇","🤠","🤡","🤥","🤫","🤭","🧐","🤓","😈","👿","👽","💩","🤖","😺","😸","😹","😻","😼","😽","🙀","😿","😾","🙈","🙉","🙊","🦄","🐵","🦊","🐶"];
const EMO_MAP = {};
EMO_CHARS.forEach((c, i) => { EMO_MAP[c.replace(/\uFE0F/g, "")] = "e" + String(i + 1).padStart(3, "0"); });
const EMO_RE = new RegExp("(" + Object.keys(EMO_MAP).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\uFE0F?", "g");
function emoImg(ch) { const k = EMO_MAP[ch.replace(/\uFE0F/g, "")]; return k && EMO[k] ? `<img class="emo" src="${EMO[k].u}" alt="${ch}">` : ch; }
function emoHTML(htmlSafe) { return String(htmlSafe).replace(EMO_RE, m => emoImg(m)); }
function emojify(root) {
  const w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null);
  const hits = [];
  while (w.nextNode()) { const n = w.currentNode; if (n.parentNode && !/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.parentNode.tagName) && EMO_RE.test(n.nodeValue)) hits.push(n); EMO_RE.lastIndex = 0; }
  hits.forEach(n => { const sp = document.createElement("span"); sp.innerHTML = emoHTML(escapeHTML(n.nodeValue)); n.parentNode.replaceChild(sp, n); });
}

/* ---- Phone layout (hp pink kamu, layar putih sudah dibolongin) ---- */
function phoneHTML(inner, cls) {
  return `<div class="ph ${cls || ""}"><div class="ph-screen">${inner}</div><img class="ph-body" src="${PHONE_IMG}" alt="" draggable="false"></div>`;
}

/* ---- Text Inbox v5: group chat + DM satu-satu dari tiap Plastic. Kamu = Cady. Balasan nyambung per scene ---- */
const MG_CHARS = {
  R: { name: "Regina_xoxo", av: () => IMAGES.fotoKontakRegina },
  G: { name: "Gretchen<3", av: () => IMAGES.gretchen },
  K: { name: "Karen_NotDumb", av: () => IMAGES.karen }
};
const SL = (f, t) => ({ f, t });
const OP = (me, ...her) => ({ me, her });
const SC = (id, type, lines, opts) => ({ id, type, lines, opts });
const MG_ALL = [
  /* ===== GROUP CHAT ===== */
  SC("g1", "group", [SL("G", "OMG OMG OMG"), SL("G", "cady are u sitting down"), SL("K", "im sitting. i think. is this a chair"), SL("G", "ok so i have tea. like a LOT of tea. like a whole tea shop"), SL("K", "is it iced tea"), SL("G", "...it's about a haircut"), SL("K", "oh. i thought it was a real emergency"), SL("G", "IT IS. it's SO short")], [
    OP("wait, how short? bangs short or buzz cut short?", ["G", "BANGS. but like. aggressive bangs."], ["K", "aggressive bangs sounds so cool!!"]),
    OP("statistically hair grows 1.25cm a month. it's fine in 3 months", ["K", "cady is a calendar!!"], ["G", "THAT'S NOT HELPING. but ily"]),
    OP("tell her it looks 'brave.' that's the meanest compliment", ["G", "OH MY GOD. cady?!"], ["K", "brave is mean??"])]),
  SC("g2", "group", [SL("K", "guys what day is it"), SL("G", "wednesday karen"), SL("K", "ok good im wearing pink"), SL("G", "u wear pink every day"), SL("K", "that's why im always right"), SL("R", "Karen. It's Wednesday. Why are you wearing GREEN?"), SL("K", "it's a dark pink"), SL("R", "It's a tree.")], [
    OP("karen, it's a nice tree color though!", ["K", "THANK YOU cady!!"], ["R", "Cady. Don't encourage her."]),
    OP("technically green is pink's complementary color. so it's an opposite pink", ["K", "SEE REGINA. OPPOSITE PINK"], ["R", "That's not a thing. ...Is it?"]),
    OP("karen, go change. we can't be seen with a tree", ["K", "ok :("], ["R", "Finally. Someone with standards. Cady, I'm watching you."])]),
  SC("g3", "group", [SL("G", "ok so regina's party is friday"), SL("K", "is it the one with the pool"), SL("G", "karen it's january"), SL("K", "so the pool is cold"), SL("G", "she said to bring cady"), SL("K", "YAYYY cady's coming!!"), SL("R", "Everyone's invited. Wear shoes. Matching ones.")], [
    OP("ok!! what shoes match a party?", ["R", "Ones that match each other. Cady. Basic."], ["G", "she's SO new i love it"]),
    OP("friday at 7? I'll bring a calculator for the bill", ["G", "...why would u bring a calculator to a party"], ["K", "to count the cupcakes!!"]),
    OP("can I bring a plus one? (my reflection)", ["R", "...Fine. Bring her. She's on the list."], ["G", "SCREAMING"])]),
  SC("g4", "group", [SL("K", "i can't find my phone"), SL("G", "karen u are literally texting us"), SL("K", "oh. so then where is it"), SL("G", "IN YOUR HAND"), SL("K", "OH MY GOD"), SL("K", "u guys are psychic"), SL("G", "no bc how")], [
    OP("karen, check your pocket!", ["K", "OH MY GOD cady IT WAS IN MY POCKET"], ["G", "she's literally psychic"]),
    OP("probability says it's in the last place you looked", ["K", "the last place i looked was my phone"], ["G", "...that's a loop"]),
    OP("we can't be friends with someone who loses her phone. kidding. ...unless?", ["K", "WHAT"], ["G", "CADY NO. we need her"])]),
  SC("g5", "group", [SL("G", "someone wrote in the burn book about my hair"), SL("K", "what did it say"), SL("G", "'nice hair'"), SL("K", "that's... a compliment?"), SL("G", "THAT'S WHAT MAKES IT SO SUSPICIOUS"), SL("K", "ur hair is so pretty tho"), SL("G", "SEE?? THAT'S HOW THEY GET YOU")], [
    OP("that's sweet though? maybe it's a real compliment", ["G", "a REAL compliment?? from who"], ["K", "someone who loves hair!!"]),
    OP("I analyzed the handwriting. it's 83% Karen", ["K", "WHAT. I only wrote 'nice hair'!"], ["G", "KAREN. WHY."]),
    OP("gretchen, if it's in the burn book, it's true. embrace it.", ["G", "...oh my god she's right"], ["K", "cady is so wise now"])]),
  SC("g6", "group", [SL("R", "Center table. Now."), SL("G", "omw!!"), SL("K", "which one is the center table"), SL("G", "the one with regina"), SL("K", "ohhh the pink one"), SL("R", "Karen."), SL("K", "yes?"), SL("R", "...Never mind. Bring snacks.")], [
    OP("what kind of snacks? sour or sweet?", ["R", "Obviously sweet. Pink. Not the weird kind."], ["K", "pink snacks!! ok!!"]),
    OP("I can bring a list of macronutrients", ["R", "Cady. Snacks. Not a spreadsheet."], ["G", "lol the face she makes"]),
    OP("bringing 3 kinds. I'm picking where we sit.", ["R", "Ha. Don't push it."], ["G", "OH SHE'S GOOD"])]),
  SC("g7", "group", [SL("K", "i just learned butter comes from milk"), SL("G", "KAREN"), SL("K", "so it's a dairy?? not a carb??"), SL("G", "WHOA"), SL("G", "is butter a carb or not"), SL("R", "Stop texting about butter."), SL("K", "sorry regina")], [
    OP("I looked it up. butter has almost no carbs!", ["K", "SEE?! not a carb!!"], ["R", "Why does everyone suddenly know things."]),
    OP("butter is mostly fat. carbs are 0.1g per tablespoon", ["G", "ok nerd"], ["K", "i don't know what that means but i trust u"]),
    OP("butter is whatever Regina says it is", ["R", "Finally. A smart one."], ["G", "SHE'S THE NEW ME"])]),
  SC("g8", "group", [SL("G", "ok be honest. is my outfit giving?"), SL("K", "giving what"), SL("G", "idk. giving something"), SL("K", "giving me hungry"), SL("G", "THAT'S NOT AN ANSWER"), SL("R", "It's giving 'try harder,' Gretchen."), SL("G", "...noted 😭")], [
    OP("gretchen, your outfit is cute!!", ["G", "CADY ur so nice"], ["R", "Don't be nice to her. It makes her weak."]),
    OP("it's giving 78% on a scale of cute", ["G", "78?? WHAT'S THE OTHER 22"], ["K", "that's like an A-!!"]),
    OP("it's giving 'try harder' with extra steps", ["R", "...Okay that's actually mine."], ["G", "😭😭😭"])]),
  SC("g9", "group", [SL("K", "my horoscope says today is a good day for lip gloss"), SL("G", "every day is a good day for lip gloss"), SL("K", "that's what the stars said!!"), SL("G", "the stars are so smart"), SL("R", "The stars are not smart. But I am. Wear lip gloss.")], [
    OP("ok I'll wear lip gloss! which flavor?", ["R", "Strawberry. Obviously."], ["K", "mine is cupcake!!"]),
    OP("horoscopes aren't science, but lip gloss is chemistry", ["K", "SO IT'S SCIENCE!!"], ["G", "cady made lip gloss a stem subject"]),
    OP("the stars wish they were this glossy", ["R", "Good. Keep that energy."], ["G", "SKSKSK"])]),
  SC("g10", "group", [SL("G", "who wore it better 👀"), SL("K", "me"), SL("G", "karen u weren't in the picture"), SL("K", "i'm in spirit"), SL("R", "I wore it better."), SL("G", "OBVIOUSLY"), SL("K", "lowkey i'm crying")], [
    OP("karen, why are you crying?? are you okay?", ["K", "i'm fine!! i cry at everything"], ["G", "she cried at a commercial yesterday"]),
    OP("if karen wasn't in the picture, then regina by default", ["R", "Math. Finally someone gets it."], ["K", "that's not nice cady"]),
    OP("I wore it better. but I'm not in the photo.", ["R", "...Hm."], ["G", "SHE'S NOT WRONG"])]),
  SC("g11", "group", [SL("K", "can we get froyo"), SL("G", "it's 8am"), SL("K", "froyo doesn't have a time"), SL("G", "ugh fine. but only pink flavors"), SL("K", "it's all pink to me"), SL("G", "that's the point 😭"), SL("R", "I'm in. Strawberry. Don't ask me again.")], [
    OP("yay! I'll get the same!", ["R", "Don't copy me."], ["K", "COPY!! twins!!"]),
    OP("froyo has 23g of sugar per cup, FYI", ["G", "WHY WOULD YOU TELL US"], ["K", "ignorance is bliss!!"]),
    OP("I'll get 3 flavors. I'm iconic.", ["R", "...Fine. Don't tell anyone."], ["G", "CADY WHO ARE YOU"])]),
  SC("g12", "group", [SL("R", "I need a vote. Is the new lip gloss 'Baby Bubblegum' or 'Bratty Barbie'?"), SL("G", "bubblegum!!"), SL("K", "can i vote for both"), SL("R", "No."), SL("K", "bubblegum then"), SL("G", "they're literally the same pink tho"), SL("R", "Excuse me?"), SL("G", "BUBBLEGUM. I MEAN BUBBLEGUM.")], [
    OP("I think I like Baby Bubblegum more?", ["R", "Good. Correct."], ["G", "SEE?? I SAID"]),
    OP("the pinks differ by 2 shades on the hex scale", ["R", "Cady. Nobody asked."], ["K", "...which hex?"]),
    OP("Regina, you decide. we'll all agree anyway", ["R", "Smart. Barbie."], ["G", "WAIT I SAID BUBBLEGUM"])]),
  SC("g13", "group", [SL("G", "i tried to pinky promise myself and now i don't trust me"), SL("K", "that's deep"), SL("G", "i KNOW"), SL("K", "group hug?? 🤗"), SL("R", "No hugs. Wednesday is for shopping."), SL("K", "shopping hug?")], [
    OP("shopping hug sounds nice!!", ["K", "YAY CADY!!"], ["R", "No hugs. Credit cards only."]),
    OP("a hug at the mall? I'll bring tissues", ["G", "she cares 🥺"], ["R", "Don't be weird."]),
    OP("shopping hug. but Regina pays.", ["R", "...Fine. Once."], ["K", "REGINA IS PAYING!!"])]),
  SC("g14", "group", [SL("K", "guys i learned a new word"), SL("G", "what is it"), SL("K", "fetch"), SL("G", "KAREN NO"), SL("K", "it's so fetch!!"), SL("R", "Stop trying to make fetch happen."), SL("K", "what's fetch")], [
    OP("karen, I think it's a made-up word?", ["K", "OHHH. like 'brunch'?"], ["G", "KAREN NO"]),
    OP("fetch is a verb: to go get something and return it", ["K", "so we're dogs?"], ["R", "I will end this chat."]),
    OP("it's not happening, karen. sorry.", ["R", "She's learning."], ["K", "ok :("])]),
  SC("g15", "group", [SL("G", "can we talk about how karen's hair is SO shiny today"), SL("K", "i put glitter in it"), SL("G", "is that why it's falling out"), SL("K", "no it's SPARKLE"), SL("G", "it's iconic"), SL("R", "It's a fire hazard. Iconic though.")], [
    OP("I think it looks pretty! just be careful near candles?", ["K", "I WILL NOT. thx cady!!"], ["G", "lol she's mom now"]),
    OP("glitter is mostly plastic. so... Plastics?", ["R", "...That's actually good."], ["G", "OMG LITERALLY PLASTICS"]),
    OP("iconic and flammable. my favorite combo", ["R", "Cady."], ["G", "SHE'S UNHINGED I LOVE IT"])]),
  SC("g16", "group", [SL("G", "ok who's doing the dance at the talent show"), SL("K", "me!! i'm going to do my dance"), SL("G", "what dance"), SL("K", "the one in my head"), SL("R", "Practice. Quietly. In your room."), SL("K", "ok but what if it's SO good"), SL("R", "Then I'll take credit.")], [
    OP("karen, I'll watch you practice!", ["K", "YAYYY cady is my first audience"], ["G", "can I be second?"]),
    OP("I can time the routine. 2 min 40s max", ["R", "Perfect. Karen, listen to the girl with numbers."], ["K", "ok i'll listen to numbers"]),
    OP("whoever's dance is best, I'll tell everyone it's mine", ["R", "Finally. Someone who gets it."], ["G", "CADY"])]),
  SC("g17", "group", [SL("K", "guys is it bad that i love lunch more than school"), SL("G", "no that's normal"), SL("K", "ok good. do u love me"), SL("G", "karen what"), SL("K", "just checking"), SL("G", "of course i love u!! (regina's reading this)"), SL("R", "I'm reading this.")], [
    OP("I love you guys too!", ["K", "AWWW"], ["R", "...Tolerable."]),
    OP("lunch is 1/7 of the school day. mathematically fair", ["K", "OH THAT'S WHY I LOVE IT"], ["R", "I'm leaving this chat."]),
    OP("I love lunch. and Regina. in that order.", ["R", "Wrong order."], ["G", "THE ORDER MATTERS CADY"])]),
  /* ===== DM: REGINA (jarang) ===== */
  SC("dR1", "dm", [SL("R", "Cady."), SL("R", "It's Wednesday. Pink. Do I have to remind you every week?"), SL("R", "Also your hair is down. Again.")], [
    OP("sorry!! I'll do a ponytail Thursday", ["R", "Ponytail ONCE a week. Do not waste it on Thursday."]),
    OP("Rule #8 says once a week. Today isn't the day.", ["R", "...You read the rules? Impressive. Terrifying."]),
    OP("my hair, my rules. (please don't hurt me)", ["R", "Cute. Keep that energy. Out loud, preferably not."])]),
  SC("dR2", "dm", [SL("R", "I'm making a list of who's allowed at the party."), SL("R", "You're on it. Don't make me regret it.")], [
    OP("omg thank you!! I won't!", ["R", "Say it again with less excitement. You look desperate."]),
    OP("how many people are on the list?", ["R", "Enough. Not too many. It's called exclusive."]),
    OP("put 'Cady + 1' ", ["R", "No."], ["R", "...Fine. Yes. Don't tell anyone."])]),
  SC("dR3", "dm", [SL("R", "Quick question."), SL("R", "Gretchen says you said something about my skirt."), SL("R", "Did you?")], [
    OP("NO! I love your skirt!!", ["R", "Good. Correct. Keep loving it."]),
    OP("I said it was 'well-structured.' that's a compliment", ["R", "Hm. 'Well-structured.' Okay. I'll allow it."]),
    OP("I said it's 2 inches too long. (kidding)", ["R", "CADY."], ["R", "...It IS 2 inches too long. How did you know."])]),
  /* ===== DM: GRETCHEN ===== */
  SC("dG1", "dm", [SL("G", "cady omg"), SL("G", "i think i accidentally wore the same shoes as regina yesterday"), SL("G", "do u think she noticed"), SL("G", "DO YOU")], [
    OP("I'm sure she didn't notice!", ["G", "she noticed. she ALWAYS notices."]),
    OP("what % of people notice shoes? 12%?", ["G", "regina IS the 12%. she is the whole 12%."]),
    OP("she noticed. she's judging you right now", ["G", "CADY. WHY WOULD U SAY THAT"], ["G", "(is she?)"])]),
  SC("dG2", "dm", [SL("G", "i have a secret. a BIG one."), SL("G", "i can't say it over text"), SL("G", "meet me by my locker. ok i'm telling u here. ok i can't")], [
    OP("it's okay, you can tell me!", ["G", "ok. ok. i... can't ride a bike."]),
    OP("secrets leak 90% of the time. don't", ["G", "THAT'S WHY I'M TELLING U. u r the 10%"]),
    OP("tell me. I'll put it in the Burn Book. kidding", ["G", "NOT FUNNY. (is it funny?)"])]),
  SC("dG3", "dm", [SL("G", "ok so u know how i said regina was mad"), SL("G", "she's NOT mad. i just wanted attention"), SL("G", "pls validate me")], [
    OP("I'm here for you! you're not annoying", ["G", "ily!!! ur my favorite plastic"]),
    OP("your attention-to-drama ratio is very high", ["G", "i'm putting that on a mug"]),
    OP("validation costs one lip gloss", ["G", "TAKE IT. TAKE ALL OF IT."])]),
  SC("dG4", "dm", [SL("G", "my hair is flat today"), SL("G", "cady is my hair flat"), SL("G", "send a pic of ur hair. for comparison")], [
    OP("it's not flat, it's resting", ["G", "RESTING. i love that. i'm using that"]),
    OP("humidity is 85%. flat is normal", ["G", "that's the nicest science thing anyone's said to me"]),
    OP("it's flat. but you're still iconic", ["G", "i'm going to cry. but also thank u"])]),
  /* ===== DM: KAREN ===== */
  SC("dK1", "dm", [SL("K", "cady!!"), SL("K", "i think i made a new word"), SL("K", "'smartful'"), SL("K", "like smart and beautiful")], [
    OP("karen, that's actually a really good word", ["K", "I KNOW?? i'm putting it on my wall"]),
    OP("technically it's not a word. but it should be", ["K", "SEE?? u get it. u r smartful"]),
    OP("I'll make it trend. everyone will say it", ["K", "OMG THAT'S SO FETCH. wait. is it?"])]),
  SC("dK2", "dm", [SL("K", "i just ate 3 lunches"), SL("K", "is that bad"), SL("K", "asking for a stomach")], [
    OP("drink some water and take a walk!", ["K", "OK!! walking!! to the vending machine"]),
    OP("3 lunches is 3x the calories. you'll be fine", ["K", "i love how u talk about food"]),
    OP("iconic. never tell Regina", ["K", "i would never!! (i told her)"])]),
  SC("dK3", "dm", [SL("K", "do u ever wonder why the sky is blue"), SL("K", "i think it's the ocean"), SL("K", "no wait, the ocean is blue because of the sky")], [
    OP("it's how sunlight scatters in the air", ["K", "OHHH like a disco ball??"]),
    OP("Rayleigh scattering. short wavelengths scatter more", ["K", "i understood 0% but i trust u"]),
    OP("the sky is blue because Regina said so", ["K", "OHHH that's so smart"])]),
  SC("dK4", "dm", [SL("K", "gretchen told me a secret"), SL("K", "i forgot it"), SL("K", "but it was about u i think"), SL("K", "or someone with ur hair")], [
    OP("it's probably nothing, don't worry", ["K", "ok!! but it sounded important"]),
    OP("retrace your thoughts. what was the context?", ["K", "context: i was eating"]),
    OP("tell me everything you remember. I'll pay in candy", ["K", "OK. i think it was 'pink'?"])]),
  /* ===== EVENT ===== */
  SC("quiz", "group", [SL("G", "WAIT. cady took the quiz?? tell us ur result NOW"), SL("K", "i got a result too! it had colors"), SL("G", "SCREAMING"), SL("R", "Results are in. Don't make it weird.")], [
    OP("I think I'm a Gretchen?? (I don't know what that means)", ["G", "SCREAMING. same. SAME."], ["R", "Don't be a Gretchen."]),
    OP("I'm 62% Regina apparently, which is a statistic", ["R", "...Obviously."], ["K", "cady is a math Regina!!"]),
    OP("I got Queen Bee. move over.", ["R", "Excuse me?"], ["G", "OH NO"])]),
  SC("burn", "group", [SL("G", "saw ur burn book page cady. the stickers are cute"), SL("G", "i didn't look. (i looked)"), SL("K", "i put a sticker on it. it's a star. or an elephant."), SL("R", "Sit down. It's tasteful. Barely.")], [
    OP("thanks!! I tried to make it cute", ["G", "it IS cute"], ["R", "Don't get excited."]),
    OP("karen, the elephant is a good choice", ["K", "I KNEW IT WAS AN ELEPHANT"], ["G", "it was a star karen"]),
    OP("my page, my rules. enjoy.", ["R", "Cute. Don't get cocky."], ["G", "OH SHE'S COCKY"])])
];
const MG_SCENE_BY_ID = {}; MG_ALL.forEach(s => { MG_SCENE_BY_ID[s.id] = s; });
const MG_WRAP = ["ttyl 💅", "gtg, shopping (I mean homework)", "love u guys 💖", "brb, doing my hair"];
const MG_CLOSERS = {
  R: ["Don't say 'ttyl.' Nobody says that. Bye.", "Fine. Go. Be fabulous.", "Noted. Disappear."],
  G: ["byeee ily!!", "ok ttyl!! (i'll text u in 2 min)", "wait don't go. ok go. ok bye"],
  K: ["bye cady!! 🎀", "ok byeee!!", "wait where r u going"]
};
const INBOX = { threads: [], timer: null, toastT: null, open: null, reads: 0, lastScenes: [] };

function inboxLoad() {
  try {
    const j = JSON.parse(localStorage.getItem("mgInbox5") || "[]");
    if (Array.isArray(j)) INBOX.threads = j.filter(t => t && Array.isArray(t.msgs)).slice(0, 25).map(t => ({
      id: String(t.id || Math.random()), sid: String(t.sid || ""), ts: Number(t.ts) || Date.now(), seen: Math.max(0, Number(t.seen) || 0),
      msgs: t.msgs.filter(m => m && MG_CHARS[m.from] && typeof m.text === "string").slice(0, 20),
      replies: Array.isArray(t.replies) ? t.replies.slice(0, 2).map(r => ({ me: String(r.me || ""), her: Array.isArray(r.her) ? r.her.filter(m => m && MG_CHARS[m.from]).slice(0, 3) : [] })) : []
    })).filter(t => t.msgs.length);
  } catch (e) {}
}
function inboxSave() { try { localStorage.setItem("mgInbox5", JSON.stringify(INBOX.threads.slice(0, 25))); } catch (e) {} }
function threadUnread(t) { return Math.max(0, t.msgs.length - t.seen); }
function inboxUnread() { return roomsUnread(); }
function threadCast(t) { return [...new Set(t.msgs.map(m => m.from))]; }
function threadTitle(t) { const sc = MG_SCENE_BY_ID[t.sid]; const c = threadCast(t); return (sc ? sc.type === "group" : c.length > 1) ? "Plastics Group Chat 💅" : MG_CHARS[c[0]].name; }
function inboxRefreshPill() {
  const p = document.getElementById("inbox-pill"); if (!p) return;
  const n = inboxUnread();
  p.textContent = n ? `📱 Texts (${n})` : "📱 Texts";
  p.classList.toggle("has-new", n > 0);
}
function fmtTime(ts) { const d = new Date(ts); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
function mgAvatar(from) { const src = MG_CHARS[from].av(); return src ? `<img src="${escapeHTML(src)}" alt="">` : "💗"; }

function pickScene(kind) {
  if (kind === "quiz") return MG_SCENE_BY_ID.quiz;
  if (kind === "burn") return MG_SCENE_BY_ID.burn;
  const pool = MG_ALL.filter(s => s.id !== "quiz" && s.id !== "burn" && !INBOX.lastScenes.includes(s.id));
  const dm = pool.filter(s => s.type === "dm"), gr = pool.filter(s => s.type === "group");
  const src = (Math.random() < 0.4 && dm.length) ? dm : (gr.length ? gr : pool);
  const sc = src[Math.floor(Math.random() * src.length)];
  INBOX.lastScenes = INBOX.lastScenes.concat(sc.id).slice(-10);
  return sc;
}

function reginaSend(kind) { return; }
function reginaSend_old(kind) {
  const sc = pickScene(kind);
  const t = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), sid: sc.id, ts: Date.now(), seen: 0, msgs: [], replies: [] };
  INBOX.threads.unshift(t); INBOX.threads = INBOX.threads.slice(0, 25);
  let i = 0;
  const next = () => {
    t.msgs.push({ from: sc.lines[i].f, text: sc.lines[i].t }); i++;
    const viewing = APP_STATE.layar === "inbox" && INBOX.open === t.id;
    if (viewing) t.seen = t.msgs.length;
    inboxSave(); inboxRefreshPill();
    const el = document.getElementById("window-content");
    if (APP_STATE.layar === "inbox" && el) { if (viewing) renderInboxThread(el, t); else if (!INBOX.open) renderInboxScreen(el); }
    if (!viewing) showSmsToast(t);
    if (i < sc.lines.length) setTimeout(next, 1400 + Math.random() * 1900);
  };
  next();
}

function showSmsToast(t) {
  const el = document.getElementById("sms-toast"); if (!el) return;
  const m = t.msgs[t.msgs.length - 1], more = threadUnread(t) - 1;
  el.innerHTML = `<div class="sms-head"><span>📱 ${threadUnread(t)} NEW MESSAGE${threadUnread(t) > 1 ? "S" : ""}</span><button type="button" class="close-x" aria-label="Dismiss">×</button></div>
    <div class="sms-from"><span class="fp-av sm">${mgAvatar(m.from)}</span>${escapeHTML(MG_CHARS[m.from].name)}</div><div class="sms-body">${emoHTML(escapeHTML(m.text))}</div>
    ${more > 0 ? `<div class="sms-more">+${more} more in ${escapeHTML(threadTitle(t))}</div>` : ""}<button type="button" class="sms-open">Read</button>`;
  el.classList.add("show");
  SoundFX.phoneBeep(); SoundFX.chatPing();
  clearTimeout(INBOX.toastT);
  INBOX.toastT = setTimeout(() => el.classList.remove("show"), 6500);
  el.querySelector(".close-x").onclick = () => el.classList.remove("show");
  el.querySelector(".sms-open").onclick = () => { el.classList.remove("show"); INBOX.open = t.id; navigateWithDiary("inbox", "Text_Inbox.exe", "📱"); };
}

function scheduleReginaText(first) { return; }
function scheduleReginaText_old(first) {
  clearTimeout(INBOX.timer);
  const delay = first ? 14000 + Math.random() * 8000 : 38000 + Math.random() * 32000;
  INBOX.timer = setTimeout(() => { if (!document.hidden) reginaSend(); scheduleReginaText(false); }, delay);
}

function renderInboxScreen_old(el) {
  const open = INBOX.open && INBOX.threads.find(t => t.id === INBOX.open);
  if (open) return renderInboxThread(el, open);
  INBOX.open = null;
  const n = inboxUnread();
  const rows = INBOX.threads.length ? INBOX.threads.map(t => {
    const last = t.msgs[t.msgs.length - 1], u = threadUnread(t);
    return `<button type="button" class="ph-row ${u ? "unread" : ""}" data-tid="${escapeHTML(t.id)}">
      <span class="fp-av">${mgAvatar(last.from)}</span>
      <span class="fp-meta"><b>${escapeHTML(threadTitle(t))} · ${fmtTime(t.ts)}</b><span>${emoHTML(escapeHTML(last.text))}</span></span>${u ? `<span class="ph-badge">${u}</span>` : ""}</button>`;
  }).join("") : `<div class="fp-empty">No messages yet.<br>The girls will start spamming soon.<br>Regina only shows up when she has something to say.</div>`;
  el.innerHTML = `<div style="text-align:center">
      <span class="pill-badge">📱 THE GIRLS ARE TYPING…</span>
      <h2 class="chrome-title">Text Inbox</h2>
      <p style="margin:4px auto 0;max-width:480px">The Plastics group chat never sleeps, and each of them DMs you separately. You're Cady. Reply accordingly.</p></div>
    ${phoneHTML(`<div class="ph-ui"><div class="ph-bar"><span>✉ Messages</span><span>${n ? n + " new" : "0 new"}</span></div><div class="ph-list">${rows}</div></div>`)}
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
      <button type="button" class="glossy-btn small secondary" id="inbox-test">📲 Start a new chat</button>
      <button type="button" class="glossy-btn small chrome" id="inbox-clear">🗑️ Delete all</button>
      <button type="button" class="glossy-btn small" data-action="open-home">🏠 Back</button></div>`;
  el.querySelectorAll(".ph-row").forEach(b => b.onclick = () => { SoundFX.clickGloss(); INBOX.open = b.dataset.tid; renderInboxScreen(el); });
  el.querySelector("#inbox-test").onclick = () => reginaSend();
  el.querySelector("#inbox-clear").onclick = () => { INBOX.threads = []; INBOX.open = null; inboxSave(); inboxRefreshPill(); renderInboxScreen(el); };
}

function replyOptions(t) {
  if (t.replies.length === 0) { const sc = MG_SCENE_BY_ID[t.sid]; if (sc) return sc.opts.map(o => ({ me: o.me, her: o.her })); }
  if (t.replies.length === 1) return shuffleArray(MG_WRAP).slice(0, 3).map(m => ({ me: m, wrap: true }));
  return [];
}

function renderInboxThread_old(el, t) {
  if (t.seen < t.msgs.length) {
    const first = t.seen === 0;
    t.seen = t.msgs.length; inboxSave(); inboxRefreshPill();
    if (first) { INBOX.reads++; if (INBOX.reads >= 5) giveBadge("inbox"); }
  }
  const typing = `<span class="typing-dots"><span></span><span></span><span></span></span>`;
  const bub = m => `<div class="fp-b her"><small><span class="fp-av sm">${mgAvatar(m.from)}</span>${escapeHTML(MG_CHARS[m.from].name)}</small>${emoHTML(escapeHTML(m.text))}</div>`;
  const bubbles = t.msgs.map(bub).join("") + t.replies.map(r => `<div class="fp-b me"><small>You (Cady)</small>${emoHTML(escapeHTML(r.me))}</div>` + (r.her.length ? r.her.map(bub).join("") : `<div class="fp-b her"><small>…</small>${typing}</div>`)).join("");
  const waiting = t.replies.length && !t.replies[t.replies.length - 1].her.length;
  const opts = waiting ? [] : replyOptions(t);
  const inner = `<div class="ph-ui"><div class="ph-bar"><button type="button" class="ph-back" id="inbox-back" aria-label="Back to messages">‹ Back</button><span class="ph-who">${escapeHTML(threadTitle(t))}</span></div>
    <div class="ph-list" id="fp-thread">${bubbles}
      ${opts.length ? `<div class="fp-chips">${opts.map((o, i) => `<button type="button" class="fp-chip" data-ri="${i}">${emoHTML(escapeHTML(o.me))}</button>`).join("")}</div>`
        : (!waiting ? `<div class="fp-b her"><small>🔕 Chat muted</small>You've been left on read. Iconic.</div>` : "")}</div></div>`;
  el.innerHTML = phoneHTML(inner) + `<div style="text-align:center"><button type="button" class="glossy-btn small chrome" id="inbox-back2">◀ All messages</button></div>`;
  const box = el.querySelector("#fp-thread"); box.scrollTop = box.scrollHeight;
  const back = () => { INBOX.open = null; renderInboxScreen(el); };
  el.querySelector("#inbox-back").onclick = back; el.querySelector("#inbox-back2").onclick = back;
  el.querySelectorAll(".fp-chip").forEach(b => b.onclick = () => {
    const o = opts[Number(b.dataset.ri)]; SoundFX.phoneBeep();
    const r = { me: o.me, her: [] }; t.replies.push(r); inboxSave();
    renderInboxThread(el, t);
    let lines = o.her;
    if (o.wrap) { const c = threadCast(t); const from = c[Math.floor(Math.random() * c.length)]; lines = [[from, MG_CLOSERS[from][Math.floor(Math.random() * 3)]]]; }
    lines.forEach((ln, k) => setTimeout(() => {
      r.her.push({ from: ln[0], text: ln[1] }); inboxSave(); SoundFX.chatPing();
      if (APP_STATE.layar === "inbox" && INBOX.open === t.id) renderInboxThread(el, t);
    }, 1100 + k * 1500 + Math.random() * 500));
  });
}


/* ===================== v6: ID card North Shore, result image, chat rooms, rule check, stickers ===================== */
const SPRITE_SRC = "assets/img/209b621869.webp";
document.documentElement.style.setProperty("--spr", `url(${SPRITE_SRC})`);
/* Ganti foto ID card: isi dengan path/data URI fotomu. Kosong = pakai avatar karakter di IMAGES */
const IDPHOTO = { R: "", G: "", K: "", C: "" };
const IDN = { R: "Regina George", G: "Gretchen Wieners", K: "Karen Smith", C: "Cady Heron" };
const SPR = new Image(); SPR.src = SPRITE_SRC;
const PRETTY_STK = ["bow","heartshades","kissme","tiara","hellokitty","lips","leopardheart","barbie","babygirl","hibiscus","star","bunny","burnbookcover","camera"];
const stk = (i, s, r) => { const o = STKNEW[PRETTY_STK[((i % PRETTY_STK.length) + PRETTY_STK.length) % PRETTY_STK.length]]; const k = s / Math.max(o.w, o.h); return `<img class="stk-pretty" src="${o.u}" alt="" draggable="false" style="width:${Math.round(o.w * k)}px;height:${Math.round(o.h * k)}px;transform:rotate(${r || 0}deg);filter:drop-shadow(0 3px 3px rgba(150,20,90,.28))">`; };
const loadImg = src => new Promise(r => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
async function fontsReady() { try { await Promise.all(['64px "Milestone Script"', '900 40px Jost', '40px "Permanent Marker"', '30px "Special Elite"', '500 30px "DM Sans"', '700 40px Oswald', '40px "Gochi Hand"'].map(f => document.fonts.load(f))); } catch (e) {} }
function cSticker(c, i, x, y, s, rot) { if (!SPR.complete) return; c.save(); c.translate(x, y); c.rotate((rot || 0) * Math.PI / 180); c.drawImage(SPR, (i % 7) * 150, Math.floor(i / 7) * 150, 150, 150, -s / 2, -s / 2, s, s); c.restore(); }
function coverImg(c, im, x, y, w, h) { const k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(im, x + (w - dw) / 2, y + (h - dh) * .25, dw, dh); c.restore(); }
function wrapT(c, t, x, y, mw, lh, max) { const w = t.split(" "); let l = "", n = 0; for (const s of w) { const tt = l ? l + " " + s : s; if (c.measureText(tt).width > mw && l) { c.fillText(l, x, y); y += lh; l = s; if (++n >= max) return y; } else l = tt; } c.fillText(l, x, y); return y + lh; }
function lion(c, x, y, s) { c.save(); c.translate(x, y); c.fillStyle = "#151515"; c.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = (i % 2 ? .66 : 1) * s; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.beginPath(); c.arc(-s * .5, -s * .62, s * .2, 0, 7); c.arc(s * .5, -s * .62, s * .2, 0, 7); c.fill(); c.fillStyle = "#f6779f"; c.beginPath(); c.ellipse(-s * .2, -s * .08, s * .09, s * .06, .3, 0, 7); c.ellipse(s * .2, -s * .08, s * .09, s * .06, -.3, 0, 7); c.fill(); c.beginPath(); c.moveTo(-s * .1, s * .1); c.lineTo(s * .1, s * .1); c.lineTo(0, s * .22); c.fill(); c.restore(); }
function photoFor(k) { return IDPHOTO[k] || IMAGES[{ R: "regina", G: "gretchen", K: "karen", C: "cady" }[k]]; }
const LV2 = { 1: "C", 2: "K", 3: "G", 4: "R", 5: "R" }, Q3C = { G: "R", B: "G", P: "C", S: "C", O: "C", A: "K" };
function resInfo() {
  const h = APP_STATE.hasilTerakhir; if (!h) return null;
  if (h.jenis.includes("Kuis 1")) { const d = h.data, ch = DATA_KARAKTER[d.topKode]; return { k: d.topKode, title: "WHICH PLASTIC ARE YOU?", big: ch.nama, sub: ch.julukan, quote: ch.roast, bars: d.sorted.map(s => [DATA_KARAKTER[s.kode].nama, s.persen]), tag: d.top1.persen + "%", n: d.top1.persen }; }
  if (h.jenis.includes("Kuis 2")) { const r = h.data.hasil; return { k: LV2[r.level] || "R", title: "HOW QUEEN BEE ARE YOU?", big: "Level " + r.level, sub: r.julukan, quote: r.teks, bars: [["Queen Bee", Math.round(APP_STATE.q2Total / 20 * 100)]], tag: APP_STATE.q2Total + "/20", n: Math.round(APP_STATE.q2Total / 20 * 100) }; }
  const m = h.data; return { k: Q3C[m.kode] || "C", title: "WHERE DO YOU SIT?", big: m.nama, sub: "Official Seat", quote: m.deskripsi, bars: [], tag: "", n: 0 };
}
async function drawIdCard(k, sub) {
  await fontsReady(); const W = 620, H = 940, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const g = x.createLinearGradient(250, 0, 370, 0); g.addColorStop(0, "#8c8c8c"); g.addColorStop(.5, "#f5f5f5"); g.addColorStop(1, "#9a9a9a");
  x.fillStyle = g; rr(x, 262, 8, 96, 96, 10); x.fill(); x.fillStyle = "#fff"; x.strokeStyle = "#777"; x.lineWidth = 3; x.beginPath(); x.arc(310, 52, 17, 0, 7); x.fill(); x.stroke();
  x.fillStyle = "rgba(232,232,238,.95)"; rr(x, 268, 92, 84, 56, 14); x.fill();
  x.shadowColor = "rgba(80,40,60,.3)"; x.shadowBlur = 18; x.shadowOffsetY = 6; x.fillStyle = "rgba(244,244,248,.97)"; x.strokeStyle = "#cfcfd8"; x.lineWidth = 4; rr(x, 40, 128, 540, 790, 26); x.fill(); x.shadowColor = "transparent"; x.stroke();
  x.fillStyle = "#f8d7dd"; x.fillRect(70, 158, 480, 730); x.fillStyle = "#f6779f"; x.fillRect(70, 158, 480, 126);
  lion(x, 148, 222, 46); x.fillStyle = "#111"; x.textAlign = "left"; x.font = "900 34px Jost,'Arial Black',sans-serif"; x.fillText("NORTH SHORE", 210, 208); x.fillText("HIGH SCHOOL", 210, 252);
  x.textAlign = "center"; x.font = "500 46px 'DM Sans',Arial,sans-serif"; { const nm = userName() || IDN[k]; let f = 46; do { x.font = `500 ${f}px 'DM Sans',Arial,sans-serif`; f -= 2; } while (x.measureText(nm).width > 440 && f > 18); x.fillText(nm, 310, 346); } x.fillStyle = "#222"; x.fillRect(86, 362, 448, 3);
  const px = 188, py = 392, pw = 244, ph = 306; x.fillStyle = "#0b0b0b"; x.fillRect(px - 6, py - 6, pw + 12, ph + 12);
  const bg = x.createRadialGradient(310, py + 100, 20, 310, py + 150, 220); bg.addColorStop(0, "#9a9aa0"); bg.addColorStop(1, "#3b3b40"); x.fillStyle = bg; x.fillRect(px, py, pw, ph);
  const im = await loadImg(photoFor(k)); if (im) coverImg(x, im, px, py, pw, ph); else { x.fillStyle = "#fff"; x.font = "700 24px Jost"; x.fillText("PHOTO", 310, py + ph / 2); }
  x.fillStyle = "#111"; x.font = "900 44px Jost,'Arial Black',sans-serif"; x.fillText("STUDENT", 310, 760); x.fillRect(86, 774, 448, 3);
  let sd = 0; for (const ch of (userName() || IDN[k])) sd = (sd * 31 + ch.charCodeAt(0)) >>> 0; let bx = 106; x.fillStyle = "#111";
  while (bx < 440) { sd = (sd * 1664525 + 1013904223) >>> 0; const w = 2 + (sd >>> 28) % 4; x.fillRect(bx, 792, w, 70); bx += w + 2 + (sd >>> 24) % 3; }
  x.fillStyle = "#7d0b44"; x.font = "700 20px Jost"; x.textAlign = "left"; x.fillText((sub || "").toUpperCase().slice(0, 30), 100, 884);
  cSticker(x, 5, 520, 842, 124, 10); cSticker(x, 33, 176, 392, 74, -14); cSticker(x, 19, 566, 330, 70, 14);
  return cv;
}
function dlCanvas(cv, name) { cv.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }); }
function ransomLine(c, text, cx, y, sz) {
  const F = ['900 SZpx Jost', 'SZpx "Special Elite"', 'SZpx "Permanent Marker"', '700 SZpx Georgia,serif', '900 SZpx Impact,sans-serif'], B = [["#fff", "#111"], ["#111", "#fff"], ["#f6779f", "#fff"], ["#ffe3f1", "#b3135e"], ["#ffe14d", "#111"]];
  let sd = 7; text.split("").forEach(ch => { sd = (sd * 1103515245 + 12345 + ch.charCodeAt(0)) >>> 0; }); const r = n => { sd = (sd * 1664525 + 1013904223) >>> 0; return (sd >>> 8) % n; };
  const items = text.split("").map(ch => { const f = F[r(5)].replace(/SZ/g, sz), b = B[r(5)]; c.font = f; return { ch, f, b, w: ch === " " ? sz * .4 : c.measureText(ch).width + sz * .36, rot: r(9) - 4 }; });
  let x0 = cx - items.reduce((a, i) => a + i.w + 3, 0) / 2; items.forEach(i => { if (i.ch !== " ") { c.save(); c.translate(x0 + i.w / 2, y); c.rotate(i.rot * Math.PI / 180); c.fillStyle = i.b[0]; c.shadowColor = "rgba(0,0,0,.25)"; c.shadowBlur = 4; c.fillRect(-i.w / 2, -sz * .82, i.w, sz * 1.1); c.shadowColor = "transparent"; c.fillStyle = i.b[1]; c.font = i.f; c.textAlign = "center"; c.fillText(i.ch, 0, 0); c.restore(); } x0 += i.w + 3; });
}
async function drawResultImage() {
  const I = resInfo(); if (!I) return null; await fontsReady(); const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#ffc2e2"); bg.addColorStop(.5, "#ff8fc7"); bg.addColorStop(1, "#e6217f"); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(255,255,255,.16)"; for (let y = 0; y < H; y += 36) for (let x = (y / 36 % 2) * 18; x < W; x += 36) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
  [[12, 90, 130, -12], [44, 990, 150, 10], [27, 80, 1230, 8], [6, 980, 1240, -8], [35, 520, 90, 6]].forEach(s => cSticker(c, s[0], s[1], s[2], s[3] > 0 ? s[2] / 8 + 70 : 150, s[3]));
  c.save(); c.translate(W / 2, 700); c.rotate(-.012); c.shadowColor = "rgba(90,10,50,.4)"; c.shadowBlur = 40; c.shadowOffsetY = 16; c.fillStyle = "#fffafc"; rr(c, -450, -520, 900, 1040, 22); c.fill(); c.restore();
  c.fillStyle = "rgba(255,243,120,.85)"; c.save(); c.translate(W / 2 - 300, 190); c.rotate(-.12); c.fillRect(-70, -18, 140, 36); c.restore();
  const t = I.title.split(" "), m = Math.ceil(t.length / 2); ransomLine(c, t.slice(0, m).join(" "), W / 2, 270, 58); ransomLine(c, t.slice(m).join(" "), W / 2, 350, 58);
  c.save(); c.translate(210, 400); c.rotate(-.07); c.shadowColor = "rgba(0,0,0,.3)"; c.shadowBlur = 20; c.fillStyle = "#fff"; c.fillRect(0, 0, 350, 440); c.shadowColor = "transparent";
  const im = await loadImg(photoFor(I.k)); c.fillStyle = "#e9c9da"; c.fillRect(18, 18, 314, 350); if (im) coverImg(c, im, 18, 18, 314, 350);
  c.fillStyle = "#b3135e"; c.font = "34px 'Milestone Script',cursive"; c.textAlign = "center"; c.fillText(IDN[I.k].split(" ")[0] + " xoxo", 175, 413); c.restore();
  c.textAlign = "left"; c.fillStyle = "#5c2c66"; c.font = "700 30px Jost"; c.fillText(userName() ? userName() + " got" : "you got", 600, 450, 400);
  let fs = 150; c.font = `${fs}px 'Milestone Script',cursive`; while (c.measureText(I.big).width > 400 && fs > 50) { fs -= 6; c.font = `${fs}px 'Milestone Script',cursive`; }
  c.fillStyle = "#e6217f"; c.fillText(I.big, 600, 450 + fs * .8); if (I.tag) { c.fillStyle = "#111"; c.font = "74px 'Permanent Marker',cursive"; c.fillText(I.tag, 600, 450 + fs * .8 + 90); }
  c.fillStyle = "#2b1030"; c.font = "700 30px Jost"; wrapT(c, I.sub, 600, 450 + fs * .8 + (I.tag ? 150 : 70), 340, 38, 3);
  let by = 880; c.textAlign = "left"; I.bars.slice(0, 4).forEach(b => { c.fillStyle = "#2b1030"; c.font = "700 26px Jost"; c.fillText(b[0], 160, by); c.fillStyle = "#ffd6ec"; rr(c, 340, by - 24, 480, 28, 14); c.fill(); c.fillStyle = "#e6217f"; rr(c, 340, by - 24, Math.max(28, 480 * b[1] / 100), 28, 14); c.fill(); c.fillStyle = "#2b1030"; c.fillText(b[1] + "%", 840, by); by += 42; });
  c.textAlign = "center"; c.fillStyle = "#5c2c66"; c.font = "26px 'Special Elite',monospace"; wrapT(c, "“" + I.quote + "”", W / 2, by + 26, 720, 36, 2);
  c.fillStyle = "#e6217f"; c.font = "58px 'Milestone Script',cursive"; c.fillText("On Wednesdays we wear pink", W / 2, 1240);
  c.fillStyle = "#fff"; c.font = "700 24px Jost"; c.fillText("SECRETS OF BURNBOOK · PLASTICS EDITION", W / 2, 1310);
  [[18, 88, 1010, 100, 9], [0, 975, 1150, 130, -6], [40, 990, 540, 100, 12], [13, 100, 740, 110, -10]].forEach(s => cSticker(c, s[0], s[1], s[2], s[3], s[4]));
  return cv;
}
const userName = () => { try { return (APP_STATE.userName ?? localStorage.getItem("mgName") ?? "").trim(); } catch (e) { return (APP_STATE.userName || "").trim(); } };
function setUserName(v) { APP_STATE.userName = v.slice(0, 22); try { localStorage.setItem("mgName", APP_STATE.userName); } catch (e) {} }
function fitText(c, text, x, y, max, size, font) { let f = size; do { c.font = font.replace("SZ", f); f -= 2; } while (c.measureText(text).width > max && f > 10); c.fillText(text, x, y); }
const today = () => new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " / ");

/* Kuis 2: kartu lisensi pink */
async function drawLicense() {
  const I = resInfo(); await fontsReady();
  const W = 1480, H = 940, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  c.fillStyle = "#f6cfdc"; rr(c, 0, 0, W, H, 70); c.fill(); c.save(); rr(c, 0, 0, W, H, 70); c.clip();
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() > .5 ? "rgba(255,255,255,.28)" : "rgba(160,80,110,.10)"; c.fillRect(rnd() * W, rnd() * H, 3, 3); }
  c.restore();
  c.fillStyle = "#17121a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "46px Arial";
  for (let x = 62; x < W; x += 104.3) { c.fillText("★", x, 52); c.fillText("★", x, H - 50); }
  for (let y = 154; y < H - 100; y += 105) { c.fillText("★", 62, y); c.fillText("★", W - 58, y); }
  c.textBaseline = "alphabetic";
  c.fillStyle = "#fff"; c.shadowColor = "rgba(80,20,50,.35)"; c.shadowBlur = 18; c.shadowOffsetY = 8; c.fillRect(120, 170, 500, 570); c.shadowColor = "transparent";
  const im = await loadImg(photoFor(I.k)); if (im) coverImg(c, im, 138, 188, 464, 534);
  c.fillStyle = "#2b1030"; c.font = "24px 'Special Elite',monospace"; c.fillText("Photograph of authorized Queen Bee", 370, 785);
  const mono = "SZpx 'Special Elite','Courier New',monospace", hand = "SZpx 'Gochi Hand','Permanent Marker',cursive", cx = 1020, name = userName() || "New Girl";
  c.fillStyle = "#17121a"; fitText(c, "PERMANENT LICENSE OF QUEEN BEE", cx, 142, 700, 40, mono);
  fitText(c, "NO. QB" + String(APP_STATE.q2Total).padStart(2, "0") + "-" + today().replace(/\D/g, ""), cx, 196, 700, 40, "900 SZpx Jost,sans-serif");
  [["Issued to", name], ["Rank", I.sub], ["Level", I.big.replace("Level ", "") + " of 5  (" + I.tag + ")"], ["Date of issue", today()]].forEach((row, i) => {
    const y = 268 + i * 66; c.textAlign = "left"; c.font = mono.replace("SZ", 30); c.fillStyle = "#17121a"; c.fillText(row[0], 670, y);
    c.setLineDash([3, 7]); c.strokeStyle = "#17121a"; c.lineWidth = 3; c.beginPath(); c.moveTo(900, y + 6); c.lineTo(1370, y + 6); c.stroke(); c.setLineDash([]);
    c.textAlign = "center"; fitText(c, row[1], 1135, y - 3, 460, 50, hand);
  });
  c.textAlign = "center"; c.font = mono.replace("SZ", 32); c.fillText("LICENSE TO SIT", cx, 552);
  c.font = mono.replace("SZ", 27); wrapT(c, "This certifies that the person named above may rule the lunch table until Regina says otherwise.", cx, 596, 690, 36, 3);
  c.save(); c.translate(1030, 635); c.rotate(-.13); c.globalAlpha = .4; c.strokeStyle = c.fillStyle = "#2f9e5f"; c.lineWidth = 9; rr(c, -290, -66, 580, 132, 66); c.stroke(); fitText(c, "YOU CAN SIT WITH US", 0, 18, 520, 54, "900 SZpx Jost,sans-serif"); c.restore();
  c.fillStyle = "#17121a"; fitText(c, name, cx, 806, 600, 66, hand); c.fillRect(730, 820, 580, 3); c.font = mono.replace("SZ", 22); c.fillText("Signature of authorized Queen Bee", cx, 850);
  cSticker(c, 40, 590, 190, 150, 14); cSticker(c, 26, 150, 730, 120, -14);
  return cv;
}

/* Kuis 3: poster karakter ala film */
async function drawMoviePoster() {
  const I = resInfo(); await fontsReady();
  const W = 1000, H = 1450, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  c.fillStyle = "#e3e0d6"; c.fillRect(0, 0, W, H);
  const im = await loadImg(photoFor(I.k)); c.fillStyle = "#cfc9bd"; c.fillRect(60, 60, 880, 920); if (im) coverImg(c, im, 60, 60, 880, 920);
  const cond = "SZpx 'Oswald','Jost',Impact,sans-serif";
  c.textAlign = "left"; c.fillStyle = "#111";
  fitText(c, (userName() || "New Girl").toUpperCase(), 60, 1095, 880, 122, "900 " + cond);
  const line = (label, value, y) => { c.font = "500 32px Jost,sans-serif"; c.fillText(label, 62, y); fitText(c, value.toUpperCase(), 250, y, 690, 36, "700 " + cond); };
  line("starring as", "The " + IDN[I.k].split(" ")[0] + " type", 1152);
  line("in", "Secrets of Burnbook", 1198);
  line("seat", I.big, 1244);
  c.textAlign = "center"; c.font = "500 30px Jost,sans-serif"; wrapT(c, "“" + I.quote.toUpperCase() + "”", W / 2, 1310, 860, 40, 4);
  return cv;
}

const RES_STYLE = {
  1: { title: "your North Shore ID", draw: () => { const I = resInfo(); return drawIdCard(I.k, I.big + " · " + I.tag); }, file: "north-shore-id.png", label: "🪪 Save ID card", cls: "tall" },
  2: { title: "your Queen Bee license", draw: drawLicense, file: "queen-bee-license.png", label: "💾 Save my license", cls: "wide" },
  3: { title: "your movie poster", draw: drawMoviePoster, file: "my-movie-poster.png", label: "💾 Save my poster", cls: "tall" }
};
const quizNo = () => { const j = APP_STATE.hasilTerakhir.jenis; return j.includes("Kuis 1") ? 1 : j.includes("Kuis 2") ? 2 : 3; };
function resExtrasHTML() {
  if (!APP_STATE.hasilTerakhir) return "";
  const n = quizNo(), S = RES_STYLE[n];
  return `<h3 class="script-h">${S.title}</h3>
    <label class="name-box">Put your name on it ✍️<input id="res-name" maxlength="22" placeholder="Type your name" value="${escapeHTML(userName())}" autocomplete="off"></label>
    <div id="res-prev" class="idc-wrap"><div class="fp-empty">printing…</div></div>
    <div class="btn-row"><button type="button" class="glossy-btn" id="card-dl-btn">${S.label}</button>${n === 1 ? `<button type="button" class="glossy-btn chrome" id="img-dl-btn">💾 Save result image</button>` : ""}</div>
    <div id="img-prev" class="img-prev"></div>`;
}
function resExtrasInit(d) {
  if (!resInfo()) return;
  const S = RES_STYLE[quizNo()];
  let ticket = 0, timer = 0;
  const paint = async () => {
    const mine = ++ticket, cv = await S.draw(), w = d.querySelector("#res-prev");
    if (mine !== ticket || !w) return;
    w.innerHTML = `<img class="res-card ${S.cls}" src="${cv.toDataURL("image/png")}" alt="${S.title}"><small>Long-press / right-click the picture if the download doesn't start.</small>`;
  };
  paint();
  d.querySelector("#res-name").addEventListener("input", e => { setUserName(e.target.value); d.querySelector("#img-prev").innerHTML = ""; clearTimeout(timer); timer = setTimeout(paint, 250); });
  d.querySelector("#card-dl-btn").onclick = async () => { SoundFX.clickGloss(); dlCanvas(await S.draw(), S.file); };
  const img = d.querySelector("#img-dl-btn");
  if (img) img.onclick = async () => { SoundFX.clickGloss(); const cv = await drawResultImage(); if (!cv) return; d.querySelector("#img-prev").innerHTML = `<img src="${cv.toDataURL("image/png")}" alt="Your result image"><small>Long-press / right-click to save if the download doesn't start.</small>`; dlCanvas(cv, "burnbook-result.png"); };
}
const saveResultImage = () => { const b = document.getElementById("img-dl-btn") || document.getElementById("card-dl-btn"); if (b) { b.scrollIntoView({ behavior: "smooth", block: "center" }); b.click(); } };
const V6_SEEN = new WeakSet();
function v6Hooks() {
  const el = document.getElementById("window-content"), l = APP_STATE.layar; if (!el) return;
  const h = APP_STATE.hasilTerakhir; if (/^result[123]$/.test(l) && h && !V6_SEEN.has(h)) { V6_SEEN.add(h); setTimeout(() => roomsQuizPing(), 2600); }
}
const enhanceScreens_old = enhanceScreens;
enhanceScreens = function () { enhanceScreens_old(); v6Hooks(); };

/* ---------- Chat rooms: 1 room per karakter + grup. Kamu = Cady ---------- */
const QN = () => { const I = resInfo(); return I && APP_STATE.hasilTerakhir.jenis.includes("Kuis 1") ? I : null; };
const QRE = {
  R: ["R|...{P} Regina. Obviously. You're welcome.", "G|she's basically Regina 2.0", "K|a Regina with a calculator!!"],
  G: ["G|SCREAMING. a GRETCHEN. same. SAME.", "R|Don't be a Gretchen.", "K|i like gretchen. she shares"],
  K: ["K|i got me?? i mean she got me!!", "G|is that even possible", "R|Fascinating. Move on."],
  C: ["R|Cady. Not plastic enough for any table.", "G|she's like a mouse in a pink coat", "K|i like mice!"]
};
const RM = {
  grup: { t: "The Plastics 💅", cast: "RGK", intro: ["G|OMG cady is in the chat", "K|hi cady!! is this the group chat or a lunch table", "R|Both. Welcome. Don't make it weird."], topics: [
    { c: "What's today's rule? 🎀", a: ["R|Cady. Check the poster.", "G|she means the rule of the day", "K|i think today's rule is 'wear something'"], o: [["Ok, doing the Rule Check now", ["R|Good. Score yourself honestly. I'll know."], "open-rulecheck"], ["Karen, that's every rule", ["K|OMG you're RIGHT", "G|she's right karen"]], ["Is that even on the poster?", ["G|it's literally on page one", "R|Don't ask questions. Wear the rule."]]] },
    { c: "Is butter a carb?", a: ["K|...is butter a carb", "G|karen. no. ...maybe", "R|Butter is a lifestyle."], o: [["Technically it's a fat", ["K|SEE. i knew it was a fat", "G|is it?? i've been avoiding it"]], ["Only on bread", ["R|Cady understands carbs. Noted."]], ["Ask me after lunch", ["K|ok!! reminder: butter after lunch"]]] },
    { c: "What's happening Friday?", a: ["G|regina's party is friday", "K|is it the one with the pool", "G|karen it's january", "R|Everyone's invited. Not everyone's INVITED."], o: [["Am I invited?", ["R|Cady. You're on the list. At the bottom.", "G|the bottom is still the list!!"]], ["What do I wear?", ["R|Pink. Obviously. Whatever you own, but pink."]], ["I'll bring snacks", ["K|SNACKS!! can i bring the dip", "R|Dip is acceptable."]]] },
    { q: 1 }], out: "R|Okay. We're done. Bye. Don't text back." },
  R: { t: "Regina_xoxo", cast: "R", intro: ["Cady.", "We need to talk. About your outfit.", "Don't make me say it twice."], topics: [
    { c: "What's wrong with my outfit?", a: ["Is that a cardigan.", "On a Tuesday. With no slogan."], o: [["It's vintage 🥲", ["Vintage means old. Old means no."]], ["I'll change right now", ["Good girl. Wear pink tomorrow. If it's Wednesday. It's always Wednesday somewhere."]], ["I like it", ["Interesting. Bold. Wrong, but bold."]]] },
    { c: "Can I sit with you at lunch?", a: ["You can't sit with us.", "...Today. Ask me again tomorrow."], o: [["Ok! Tomorrow then!", ["Don't be that excited. It's unattractive."]], ["I'll bring snacks", ["Snacks? What kind. Be specific."]], ["Who made that rule?", ["I did. Next question."]]] },
    { c: "Do I have to wear pink on Wednesday?", a: ["On Wednesdays we wear pink.", "That's not a question. That's a law."], o: [["Ok, doing the Rule Check", ["Good. I'll be grading.", "(you can do it from the home screen: Rule Check)"], "open-rulecheck"], ["What if I don't own pink?", ["Then you're not a person I know."]], ["Is lip gloss pink enough?", ["...Partially. Finish the look."]]] },
    { q: 1 }], out: "That's enough talking. Don't text me." },
  G: { t: "Gretchen<3", cast: "G", intro: ["ok don't tell anyone but", "i have SO much to tell you", "are you alone??"], topics: [
    { c: "Tell me everything", a: ["regina said ur 'kind of fetch'", "and then she said she never said it", "so basically ur in"], o: [["Is fetch good?", ["it's the best!! but she says it's not happening. so?"]], ["Who else knows?", ["everyone. i told karen. karen told the lunch lady"]], ["I'm confused", ["me too!! that's how u know it's real"]]] },
    { c: "What's Regina really like?", a: ["she's amazing. she's also scary", "it's a lot of both", "my hair is so big because it's full of secrets"], o: [["Want to tell me one?", ["no!! ...ok one. she cries at commercials"]], ["Is that why you obey her?", ["it's not obeying it's... loyalty with fear"]], ["Your hair looks great", ["omg thank u. it took 40 min. don't tell regina"]]] },
    { c: "Can I sit here?", a: ["wait that's MY line", "(can i sit here)"], o: [["Of course, sit!", ["ok sitting!!! (i'm already sitting)"]], ["Ask Regina", ["i can't. she'll say no. then i'll sit anyway"]], ["Only on Wednesdays", ["omg that's a rule now? writing it down"]]] },
    { q: 1 }], out: "ok i have to go (regina's calling) byeee ily" },
  K: { t: "Karen_NotDumb", cast: "K", intro: ["hi cady!!", "do u know what day it is", "me neither"], topics: [
    { c: "Is it raining?", a: ["it's not raining. it's my spirit", "...i think that's how it goes"], o: [["Beautiful, Karen", ["THANK YOU. i'm putting it in my diary"]], ["That doesn't make sense", ["that's what regina said but with more eyebrows"]], ["Do you need an umbrella?", ["for my spirit?? yes!!"]]] },
    { c: "What are you for Halloween?", a: ["a mouse. duh", "every year. every. year."], o: [["Isn't that your costume every year?", ["yes!! it's tradition. it's also easy"]], ["Can I be a mouse too?", ["YES. twin mice!! regina will say no"]], ["Add ears. Pink ones", ["pink ears?? you're a genius cady"]]] },
    { c: "Can you tell the weather?", a: ["omg i can always tell when it's gonna rain", "i just can't tell you how"], o: [["Will it rain on Friday?", ["i feel like... yes? maybe a little. or no"]], ["Wow, a superpower", ["i know!! i'm basically a weather girl"]], ["Wear a coat then", ["i can't, it's not matching. i'll get wet fashionably"]]] },
    { q: 1 }], out: "ok bye!! i'm gonna look at a cloud" }
};
const ROOMS = {}, ROOM_KEYS = ["grup", "R", "G", "K"]; let ROOM_OPEN = null;
function roomsLoad() { let j = {}; try { j = JSON.parse(localStorage.getItem("mgRooms6") || "{}"); } catch (e) {} ROOM_KEYS.forEach(k => { const s = j[k] || {}; ROOMS[k] = { msgs: Array.isArray(s.msgs) ? s.msgs.filter(m => m && typeof m.t === "string").slice(-80) : [], seen: s.seen | 0, stage: s.stage || "init", cur: s.cur | 0, done: Array.isArray(s.done) ? s.done : [], busy: false }; ROOMS[k].seen = Math.min(ROOMS[k].seen, ROOMS[k].msgs.length); }); }
function roomsSave() { try { localStorage.setItem("mgRooms6", JSON.stringify(Object.fromEntries(ROOM_KEYS.map(k => [k, { msgs: ROOMS[k].msgs.slice(-80), seen: ROOMS[k].seen, stage: ROOMS[k].stage, cur: ROOMS[k].cur, done: ROOMS[k].done }])))); } catch (e) {} }
function roomsUnread() { return ROOM_KEYS.reduce((n, k) => n + (ROOMS[k] ? Math.max(0, ROOMS[k].msgs.length - ROOMS[k].seen) : 0), 0); }
const rmFill = s => { const q = QN(); return s.replace(/\{P\}/g, q ? q.n + "%" : ""); };
const rmParse = (k, s) => { s = rmFill(s); return s[1] === "|" ? { f: s[0], t: s.slice(2) } : { f: k, t: s }; };
function rmSay(k, lines, then) {
  const R = ROOMS[k]; R.busy = true; let i = 0;
  const step = () => {
    const m = rmParse(k, lines[i]); R.msgs.push(m); i++; if (ROOM_OPEN === k && APP_STATE.layar === "inbox") R.seen = R.msgs.length; roomsSave(); inboxRefreshPill(); SoundFX.chatPing();
    if (ROOM_OPEN !== k) rmToast(k, m); if (APP_STATE.layar === "inbox") rmRender();
    if (i < lines.length) setTimeout(step, 1000 + Math.random() * 700); else { R.busy = false; if (then) then(); if (APP_STATE.layar === "inbox") rmRender(); roomsSave(); }
  };
  setTimeout(step, 500);
}
function rmToast(k, m) {
  const el = document.getElementById("sms-toast"); if (!el) return;
  el.innerHTML = `<div class="sms-head"><span>📱 ${roomsUnread()} NEW</span><button type="button" class="close-x" aria-label="Dismiss">×</button></div><div class="sms-from"><span class="fp-av sm">${mgAvatar(m.f)}</span>${escapeHTML(RM[k].t)}</div><div class="sms-body">${emoHTML(escapeHTML(m.t))}</div><button type="button" class="sms-open">Read</button>`;
  el.classList.add("show"); clearTimeout(INBOX.toastT); INBOX.toastT = setTimeout(() => el.classList.remove("show"), 6000);
  el.querySelector(".close-x").onclick = () => el.classList.remove("show"); el.querySelector(".sms-open").onclick = () => { el.classList.remove("show"); ROOM_OPEN = k; navigateWithDiary("inbox", "Text_Inbox.exe", "📱"); };
}
function rmQuiz(k) {
  const q = QN(), I = resInfo(); const hit = I && !q ? ["R"] : null;
  if (!I) return { c: "What quiz is everyone talking about?", a: [k === "grup" ? "R|Cady. You haven't taken 'Which Plastic Are You?' yet." : "You haven't taken the quiz yet.", k === "grup" ? "G|OMG the quiz is everything" : "Go. Now."], o: [["Ok, taking it!", ["Hurry. I'm bored."], "open-quiz1"], ["Maybe later", ["Later is for people who sit at the wrong table."]]] };
  const key = q ? q.k : "C", re = QRE[key];
  const a = k === "grup" ? ["G|WAIT. cady took the quiz?? tell us NOW", "K|i got a result too! it had colors", ...re] : [(re.find(s => s[0] === k) || re[0]).replace(/^[RGK]\|/, "")];
  const nm = q ? DATA_KARAKTER[q.k].nama : I.big;
  const who = k === "grup" ? "R" : k;
  return { c: "Did you see my quiz result? 👀", a, o: [[`I'm ${nm} apparently`, k === "grup" ? ["K|cady is a " + nm + "!!", "R|Don't let it go to your head."] : [DM_REACT[who]]], ["Move over, Regina", k === "grup" ? ["R|Excuse me?", "G|OH NO", "K|is this a fight"] : [{ R: "Say that again. I dare you.", G: "WAIT. she'd kill u. i mean me. no u", K: "ohh a challenge!! like gym" }[who]]], ["Do I get a table?", k === "grup" ? ["R|Table's full. Chairs are negotiable.", "G|i'll make room!!"] : [{ R: "Table's full. Chairs are negotiable.", G: "i'll make room!! (...regina said no)", K: "u can sit on my lap. no. that's a chair" }[who]]]] };
}
const DM_REACT = { R: "Fascinating. Don't let it go to your head.", G: "omg really?? that's so Fetch (don't tell regina i said fetch)", K: "ohh!! pretty colors" };
function rmTopic(k, t) { return t.q ? rmQuiz(k) : t; }
function roomsQuizPing() {
  const R = ROOMS.grup; if (!R || R.busy) return; const idx = RM.grup.topics.findIndex(t => t.q); R.cur = idx; R.stage = "reply"; if (!R.done.includes(idx)) R.done = R.done.filter(x => x !== idx);
  const tp = rmQuiz("grup"); rmSay("grup", tp.a); roomsSave();
}
function rmChips(k) {
  const R = ROOMS[k], D = RM[k]; if (R.busy) return [];
  if (R.stage === "menu") { const left = D.topics.map((t, i) => [t, i]).filter(x => !R.done.includes(x[1])); return left.length ? left.map(([t, i]) => ({ me: rmTopic(k, t).c, fn: () => rmPick(k, i) })) : [{ me: "↺ Restart this chat", fn: () => { Object.assign(R, { msgs: [], seen: 0, stage: "init", cur: 0, done: [] }); roomsSave(); rmOpen(k); } }]; }
  if (R.stage === "reply") { const tp = rmTopic(k, D.topics[R.cur]); return tp.o.map(o => ({ me: o[0], fn: () => rmReply(k, o) })); }
  return [];
}
function rmPick(k, i) { const R = ROOMS[k], tp = rmTopic(k, RM[k].topics[i]); R.msgs.push({ f: "me", t: tp.c }); R.cur = i; R.stage = "reply"; roomsSave(); rmRender(); setTimeout(() => rmSay(k, tp.a), 400); }
function rmReply(k, o) { const R = ROOMS[k]; R.msgs.push({ f: "me", t: o[0] }); R.done.push(R.cur); const d = RM[k].topics.length; R.stage = "menu"; roomsSave(); rmRender(); setTimeout(() => rmSay(k, o[1], () => { if (o[2]) { R.stage = "menu"; } if (R.done.length >= d) setTimeout(() => rmSay(k, [RM[k].out]), 700); }), 400); if (o[2]) setTimeout(() => handleGlobalAction(o[2]), 2600); }
function rmOpen(k) { ROOM_OPEN = k; const R = ROOMS[k]; if (R.stage === "init") { R.stage = "menu"; rmSay(k, RM[k].intro); } R.seen = R.msgs.length; roomsSave(); inboxRefreshPill(); rmRender(); }
function rmRender() {
  const el = document.getElementById("window-content"); if (!el || APP_STATE.layar !== "inbox") return; const k = ROOM_OPEN;
  if (!k) return rmList(el);
  const R = ROOMS[k], D = RM[k]; R.seen = R.msgs.length; inboxRefreshPill();
  const typing = `<span class="typing-dots"><span></span><span></span><span></span></span>`, ch = rmChips(k);
  const bub = m => m.f === "me" ? `<div class="fp-b me"><small>You (Cady)</small>${emoHTML(escapeHTML(m.t))}</div>` : `<div class="fp-b her"><small><span class="fp-av sm">${mgAvatar(m.f)}</span>${escapeHTML(MG_CHARS[m.f].name)}</small>${emoHTML(escapeHTML(m.t))}</div>`;
  const allDone = R.stage === "menu" && R.done.length >= D.topics.length && !R.busy;
  const inner = `<div class="ph-ui"><div class="ph-bar"><button type="button" class="ph-back" id="rm-back">‹ Back</button><span class="ph-who">${escapeHTML(D.t)}</span></div><div class="ph-list" id="fp-thread">${R.msgs.map(bub).join("")}${R.busy ? `<div class="fp-b her"><small>…</small>${typing}</div>` : ""}${allDone && !R.msgs.some(m => m.t === rmFill(D.out).replace(/^[RGK]\|/, "")) ? "" : ""}<div class="fp-chips">${ch.map((c, i) => `<button type="button" class="fp-chip" data-ci="${i}">${emoHTML(escapeHTML(c.me))}</button>`).join("")}</div></div></div>`;
  el.innerHTML = phoneHTML(inner) + `<div style="text-align:center"><button type="button" class="glossy-btn small chrome" id="rm-back2">◀ All chats</button></div>`;
  const box = el.querySelector("#fp-thread"); box.scrollTop = box.scrollHeight;
  const back = () => { ROOM_OPEN = null; rmRender(); }; el.querySelector("#rm-back").onclick = back; el.querySelector("#rm-back2").onclick = back;
  el.querySelectorAll(".fp-chip").forEach(b => b.onclick = () => { SoundFX.phoneBeep(); ch[+b.dataset.ci].fn(); });
}
function rmList(el) {
  const rows = ROOM_KEYS.map(k => { const R = ROOMS[k], D = RM[k], last = R.msgs[R.msgs.length - 1], u = Math.max(0, R.msgs.length - R.seen), av = k === "grup" ? "💅" : mgAvatar(k);
    return `<button type="button" class="ph-row ${u ? "unread" : ""}" data-room="${k}"><span class="fp-av">${av}</span><span class="fp-meta"><b>${escapeHTML(D.t)}</b><span>${last ? emoHTML(escapeHTML((last.f === "me" ? "You: " : "") + last.t)) : "tap to start"}</span></span>${u ? `<span class="ph-badge">${u}</span>` : ""}</button>`; }).join("");
  el.innerHTML = `<div style="text-align:center"><span class="pill-badge">📱 4 CHAT ROOMS</span><h2 class="chrome-title">Text Inbox</h2><p style="margin:4px auto 0;max-width:500px">One chat room per Plastic, plus the group chat where they'll talk about your quiz result. You're Cady. Reply accordingly.</p></div>
    ${phoneHTML(`<div class="ph-ui"><div class="ph-bar"><span>✉ Messages</span><span>${roomsUnread()} new</span></div><div class="ph-list">${rows}</div></div>`)}
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px"><button type="button" class="glossy-btn small" data-action="open-rulecheck">🎀 Rule Check</button><button type="button" class="glossy-btn small" data-action="open-home">🏠 Back</button></div>`;
  el.querySelectorAll(".ph-row").forEach(b => b.onclick = () => { SoundFX.clickGloss(); rmOpen(b.dataset.room); });
}
function renderInboxScreen(el) { if (!Object.keys(ROOMS).length) roomsLoad(); rmRender(); if (ROOM_OPEN) { const R = ROOMS[ROOM_OPEN]; if (R.stage === "init") rmOpen(ROOM_OPEN); } }

/* ---------- Wednesday Rule Check ---------- */
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const RULECHK = [
  ["Never wear a tank top two days in a row.", "Is that the same tank top as yesterday?", [["It's a different one. It's also a tank top.", 5, "Technically legal. Spiritually not."], ["Yesterday? I was in a hoodie.", 9, "Good. The hoodie is forgiven."], ["Same one. It's comfy.", 1, "Comfy. Write that on your tombstone."]]],
  ["On Mondays, wear coloured shoes.", "Where are your coloured shoes?", [["Right here. Hot pink. Obviously.", 10, "Fetch. ...Fine. I said it."], ["They're beige. Beige is a colour.", 4, "Beige is the absence of an opinion."], ["Wait... is it Monday?!", 1, "Every week, Cady. Every week."]]],
  ["On Tuesdays, wear shirts with slogans on them.", "Where's your shirt with a slogan?", [["'Rich Girl', in glitter. I made it.", 9, "Cute. Barely."], ["Plain tee. It's minimalist.", 3, "Minimalist is just poor with a tagline."], ["It says 'Property of Gym Class'.", 6, "Hmm. Ironic. I allow irony. Once."]]],
  ["On Wednesdays, wear pink.", "It's Wednesday. Where is the PINK?", [["Head to toe. Even my socks.", 10, "On Wednesdays we wear pink. You get it."], ["A pink hair tie. It counts!", 5, "It counts the way a crumb counts as lunch."], ["I wore red. Red is pink's mom.", 2, "Red is NOT pink's mom. Go home."]]],
  ["Always match your shoes to your skirt colour, unless they are boots.", "Do your shoes match your skirt, or are those boots?", [["They match. I checked in daylight.", 9, "Disciplined. I'm almost proud."], ["They're boots! Boots are exempt!", 8, "Correct. Annoyingly correct."], ["They clash. But confidently.", 3, "Confidently wrong is still wrong."]]],
  ["On Fridays, wear jeans or track pants.", "Friday. Jeans or track pants?", [["Dark-wash jeans. Zero holes.", 9, "Clean. Acceptable."], ["Matching velour track pants.", 8, "Velour. That's an era. I respect it."], ["Sweatpants. Basically track pants.", 1, "They are not. Sit down. Far away."]]],
  ["Never wear hoop earrings, they are Regina's thing.", "Cady. Are those hoop earrings?", [["No! Studs. Tiny. Humble.", 9, "Good. Hoops are my thing."], ["They're... circular earrings.", 2, "That's a hoop with a lawyer."], ["I took them off. Sorry!", 7, "Quick. Obedient. Noted."]]]
];
const RC = { sel: null };
function rcLoad() { try { return JSON.parse(localStorage.getItem("mgRule6") || "{}"); } catch (e) { return {}; } }
const rcKey = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
function renderRuleCheck(el) {
  const today = new Date().getDay(), d = RC.sel == null ? today : RC.sel, S = rcLoad(), rec = d === today ? S[rcKey()] : RC.prac && RC.prac[d];
  const R = RULECHK[d], total = Object.values(S).slice(-7).reduce((a, r) => a + (r.s || 0), 0), cnt = Object.keys(S).slice(-7).length;
  const v = s => s >= 9 ? "FETCH. You may sit. Briefly." : s >= 6 ? "Acceptable. Barely." : s >= 3 ? "Wow. Okay. Wow." : "You can't sit with us.";
  const o = rec ? R[2][rec.i] : null;
  el.innerHTML = `<div class="holo-card rc-card"><div class="rc-tabs">${DAYS.map((n, i) => `<button type="button" class="rc-tab ${i === d ? "on" : ""}" data-d="${i}">${n}${i === today ? "<em>today</em>" : ""}</button>`).join("")}</div>
    <span class="pill-badge">🎀 WEDNESDAY RULE CHECK · ${DAYS[d].toUpperCase()}${d !== today ? " (practice)" : ""}</span>
    <div class="rc-poster"><small>RULE OF THE DAY</small><b>${escapeHTML(R[0])}</b></div>
    <div class="rc-row"><div class="rc-av">${renderSlotHTML(IMAGES.regina, "regina")}</div><div class="fp-b her rc-bub"><small>Regina_xoxo</small>${escapeHTML(R[1])}</div></div>
    ${o ? `<div class="fp-b me rc-me">${escapeHTML(o[0])}</div><div class="rc-score"><div class="rc-num">${o[1]}<span>/10</span></div><div class="rc-meter"><i style="width:${o[1] * 10}%"></i></div><div class="fp-b her rc-bub"><small>Regina_xoxo</small>${escapeHTML(o[2])} <b>${v(o[1])}</b></div></div>
      <div class="btn-row">${d !== today ? "" : ""}<button type="button" class="glossy-btn small chrome" id="rc-again" ${d === today ? "style='display:none'" : ""}>↻ Try another answer</button><button type="button" class="glossy-btn small" data-action="open-inbox">💬 Gossip about it</button></div>`
      : `<div class="fp-chips rc-opts">${R[2].map((a, i) => `<button type="button" class="fp-chip" data-i="${i}">${escapeHTML(a[0])}</button>`).join("")}</div>`}
    <p class="rc-week">This week: <b>${total}</b> pts across ${cnt} day${cnt === 1 ? "" : "s"} (max 70)</p></div>`;
  el.querySelectorAll(".rc-tab").forEach(b => b.onclick = () => { SoundFX.clickGloss(); RC.sel = +b.dataset.d; renderRuleCheck(el); });
  el.querySelectorAll(".rc-opts .fp-chip").forEach(b => b.onclick = () => { SoundFX.phoneBeep(); const i = +b.dataset.i, sc = R[2][i][1]; if (d === today) { const S2 = rcLoad(); S2[rcKey()] = { i, s: sc }; try { localStorage.setItem("mgRule6", JSON.stringify(S2)); } catch (e) {} } else { RC.prac = RC.prac || {}; RC.prac[d] = { i, s: sc }; } if (sc >= 9) spawnConfettiBurst(30, 4000); renderRuleCheck(el); });
  const ag = el.querySelector("#rc-again"); if (ag) ag.onclick = () => { if (RC.prac) delete RC.prac[d]; renderRuleCheck(el); };
}


/* ---- CD Player mini (8 lagu; taruh mp3 di assets/music/) ---- */
const MUSIC_TRACKS = [
  { title: "Milkshake", src: "assets/music/track01.mp3" },
  { title: "If U Seek Amy", src: "assets/music/track02.mp3" },
  { title: "Kamseupay", src: "assets/music/track03.mp3" },
  { title: "Jingle Bell Rock", src: "assets/music/track04.mp3" },
  { title: "Rich Girl", src: "assets/music/track05.mp3" },
  { title: "Rude", src: "assets/music/track06.mp3" },
  { title: "Built This Way (Slow Remix)", src: "assets/music/track07.mp3" },
  { title: "Human Nature", src: "assets/music/track08.mp3" }
];
const CDP = { i: 0, playing: false, audio: null, open: false, err: false };
function cdpRender() {
  const el = document.getElementById("cd-player"); if (!el) return;
  const t = MUSIC_TRACKS[CDP.i];
  el.classList.toggle("playing", CDP.playing && !CDP.err);
  el.querySelector(".cdp-lab").textContent = (CDP.playing ? (CDS.on ? "NOW PLAYING · DEMO" : "NOW PLAYING") : "PAUSED") + " · " + String(CDP.i + 1).padStart(2, "0") + "/" + String(MUSIC_TRACKS.length).padStart(2, "0");
  el.querySelector(".cdp-title span").textContent = t.title + (CDP.err ? " (audio not supported here)" : "");
  el.querySelector("#cdp-play").textContent = CDP.playing ? "⏸" : "▶";
  el.querySelector("#cdp-play").setAttribute("aria-label", CDP.playing ? "Pause" : "Play");
  el.querySelectorAll(".cdp-list li").forEach((li, k) => li.classList.toggle("on", k === CDP.i));
  el.querySelector(".cdp-list").hidden = !CDP.open;
}
/* v8: kalau mp3 tidak ada, lagu dimainkan sebagai instrumen sintetis (WebAudio) supaya SEMUA track tetap bunyi */
const CDS = { ctx: null, timer: null, step: 0, next: 0, on: false, local: {} };
const CDS_CFG = [
  { bpm: 112, root: 57, sc: [0,3,5,7,10], w: "sawtooth" }, { bpm: 98, root: 60, sc: [0,2,4,7,9], w: "triangle" },
  { bpm: 124, root: 55, sc: [0,2,3,7,8], w: "square" }, { bpm: 120, root: 62, sc: [0,2,4,5,7,9,11], w: "triangle" },
  { bpm: 104, root: 59, sc: [0,2,4,7,9], w: "sine" }, { bpm: 92, root: 53, sc: [0,3,5,7,10], w: "sawtooth" },
  { bpm: 76, root: 57, sc: [0,2,3,5,7,8,10], w: "triangle" }, { bpm: 86, root: 60, sc: [0,4,7,9,11], w: "sine" }
];
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function cdsNote(t, f, d, type, vol) {
  const o = CDS.ctx.createOscillator(), g = CDS.ctx.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(CDS.ctx.destination); o.start(t); o.stop(t + d + 0.03);
}
function cdsTick() {
  const c = CDS_CFG[CDP.i % CDS_CFG.length], sp = 60 / c.bpm / 2;
  while (CDS.next < CDS.ctx.currentTime + 0.25) {
    const n = CDS.step, bar = Math.floor(n / 16), p = n % 16, off = [0, 3, 5, 2][bar % 4];
    const deg = c.sc[(off + (p * 3 + bar) % c.sc.length) % c.sc.length];
    if (p % 4 === 0) cdsNote(CDS.next, mtof(c.root - 24 + c.sc[off % c.sc.length]), sp * 3.2, "triangle", 0.16);
    if (p % 2 === 0 || p % 5 === 3) cdsNote(CDS.next, mtof(c.root + 12 + deg), sp * 1.7, c.w, 0.05);
    if (p % 4 === 2) cdsNote(CDS.next, 8000, 0.03, "square", 0.012);
    CDS.next += sp; CDS.step++;
    if (CDS.step >= 16 * 12) { cdsStop(); cdpLoad(CDP.i + 1, true); return; }
  }
}
function cdsStart() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { CDP.err = true; return cdpRender(); }
  if (!CDS.ctx) CDS.ctx = new AC(); if (CDS.ctx.state === "suspended") CDS.ctx.resume();
  CDS.on = true; CDS.step = 0; CDS.next = CDS.ctx.currentTime + 0.05; clearInterval(CDS.timer); CDS.timer = setInterval(cdsTick, 80); CDP.err = false; CDP.playing = true; cdpRender();
}
function cdsStop() { CDS.on = false; clearInterval(CDS.timer); }
function cdpSrc() { return CDS.local[CDP.i] || MUSIC_TRACKS[CDP.i].src; }
function cdpTryAudio() {
  cdsStop(); const a = CDP.audio; a.onerror = null; a.src = cdpSrc(); CDP.playing = true; CDP.err = false;
  a.onerror = () => { if (CDP.playing) cdsStart(); };
  const p = a.play(); if (p && p.catch) p.catch(() => { if (CDP.playing && !CDS.on) cdsStart(); });
  cdpRender();
}
function cdpLoad(i, autoplay) {
  CDP.i = (i + MUSIC_TRACKS.length) % MUSIC_TRACKS.length; CDP.audio.pause(); cdsStop();
  if (autoplay) cdpTryAudio(); else { CDP.playing = false; cdpRender(); }
}
function cdpToggle() {
  if (CDP.playing) { CDP.playing = false; CDP.audio.pause(); cdsStop(); cdpRender(); } else cdpTryAudio();
}
function cdpPickFile() {
  const f = document.createElement("input"); f.type = "file"; f.accept = "audio/*";
  f.onchange = () => { if (f.files[0]) { CDS.local[CDP.i] = URL.createObjectURL(f.files[0]); cdpLoad(CDP.i, true); } };
  f.click();
}
function initCdPlayer() {
  CDP.audio = new Audio(); CDP.audio.preload = "none";
  CDP.audio.addEventListener("ended", () => cdpLoad(CDP.i + 1, true));
  CDP.audio.addEventListener("ended", () => {});
  const el = document.createElement("section");
  el.id = "cd-player"; el.className = "cdp"; el.setAttribute("aria-label", "CD player");
  el.innerHTML = `<ol class="cdp-list" hidden>${MUSIC_TRACKS.map((t, k) => `<li><button type="button" data-k="${k}"><b>${String(k + 1).padStart(2, "0")}</b> ${escapeHTML(t.title)}</button></li>`).join("")}</ol>
    <div class="cdp-row">
      <button type="button" class="cdp-disc" id="cdp-disc" aria-label="Play or pause the CD"><img src="${CD_IMG}" alt=""></button>
      <div class="cdp-info"><span class="cdp-lab"></span><div class="cdp-title"><span></span></div></div>
      <div class="cdp-ctl">
        <button type="button" id="cdp-prev" aria-label="Previous track">⏮</button>
        <button type="button" id="cdp-play" aria-label="Play">▶</button>
        <button type="button" id="cdp-next" aria-label="Next track">⏭</button>
        <button type="button" id="cdp-list" aria-label="Track list">☰</button>
        <button type="button" id="cdp-file" aria-label="Load my own mp3 for this track" title="Load your own mp3 for this track">📁</button>
      </div></div>`;
  document.body.appendChild(el);
  el.querySelector("#cdp-file").onclick = cdpPickFile; el.querySelector("#cdp-play").onclick = cdpToggle; el.querySelector("#cdp-disc").onclick = cdpToggle;
  el.querySelector("#cdp-prev").onclick = () => cdpLoad(CDP.i - 1, CDP.playing);
  el.querySelector("#cdp-next").onclick = () => cdpLoad(CDP.i + 1, CDP.playing);
  el.querySelector("#cdp-list").onclick = () => { CDP.open = !CDP.open; cdpRender(); };
  el.querySelectorAll(".cdp-list button").forEach(b => b.onclick = () => { cdpLoad(Number(b.dataset.k), true); CDP.open = false; cdpRender(); });
  cdpRender();
}

/* ---- Cady's Diary ---- */
const DIARY = { completions: 0, max: 7, seen: new WeakSet() };
const DIARY_MOODS = ["Sweet & nervous", "Curious & hopeful", "Learning the rules", "Getting the hang of it", "Chic and unbothered", "Frankly iconic", "Practically a Plastic", "100% Plastic"];
/* {asli|plastik}: kata asli akan dicoret dan diganti versi plastik begitu entri berikutnya terbuka */
const DIARY_ENTRIES = [
  { d: "Day 1", t: "Dear Diary, first day at a real school. I've been homeschooled forever, so a hallway with {hundreds|too many} of people is a lot. I ate lunch in a bathroom stall. I'm told that's {a thing people do.|tragic.} Three girls in pink waved at me. {I waved back like a total dork.|I waved back. Elegantly.}" },
  { d: "Day 3", t: "Dear Diary, the pink girls asked me to sit with them! Regina has {a laugh like a bell|a laugh she practices}, Gretchen knows everyone's secrets, and Karen is {sweet|a loose cannon}. They have rules about shoes. {Shoes!|Shoes. Noted.} I'm writing it all down so I can {be a good friend.|win.}" },
  { d: "Day 9", t: "Dear Diary, Wednesday. I wore pink. {It felt silly.|It felt like power.} People moved when I walked by, which has never happened to me. {I told Gretchen her hair looked nice and I meant it.|I told Gretchen her hair looked nice. I meant nothing.} I think I'm {learning.|winning.}" },
  { d: "Day 14", t: "Dear Diary, I skipped study group today for lip gloss. {I felt a little bad.|I felt nothing, which is great.} The rules are getting easy: no tank top two days in a row, ponytail once a week. {My mom says I sound different.|My mom says I sound like someone else. Good.}" },
  { d: "Day 22", t: "Dear Diary, someone asked to borrow a pen and I said, 'Ew, no.' {I felt awful all night.|It was iconic.} I practice my smile in the mirror now. {It's mostly real.|It's 90% real. The rest is technique.}" },
  { d: "Day 31", t: "Dear Diary, I rated my classmates' outfits today. {In my head.|Out loud. With numbers.} I used to think rankings were mean. Now I think they're {efficient.|math.} {I miss my old shoes.|My old shoes are in the trash. Good riddance.}" },
  { d: "Day 45", t: "Dear Diary, I can't remember who I was in that bathroom stall on day one. I smile at people I don't like and they thank me. Regina {is my friend.|is my competition.} {Friends are nice.|Friends are a resource.}" },
  { d: "Day ??", t: "DEAR DIARY. I AM PINK. I AM FETCH. Wednesday is every day now. I own the center table. Nobody asks how I'm doing and honestly, I'd lie anyway. There was someone else here once. She's in the Burn Book now. — C. (plastic: 100%)" }
];
function diaryLoad() { try { const n = Number(localStorage.getItem("mgDiary")); if (Number.isFinite(n)) DIARY.completions = Math.max(0, Math.min(60, Math.floor(n))); } catch (e) {} }
function diarySave() { try { localStorage.setItem("mgDiary", String(DIARY.completions)); } catch (e) {} }
function diaryLevel() { return Math.min(DIARY.max, DIARY.completions); }
function diaryBump() {
  const before = diaryLevel();
  DIARY.completions++; diarySave();
  const lvl = diaryLevel();
  if (lvl > before) popToast("📓", "Cady's Diary updated", "New entry. She's getting more plastic.");
  if (lvl >= DIARY.max) giveBadge("plastic");
  setTimeout(() => reginaSend("quiz"), 5200);
}
function diaryText(e, idx, lvl) {
  return escapeHTML(e.t).replace(/\{([^|}]+)\|([^}]+)\}/g, (m, a, b) => lvl > idx ? `<s class="dy-x">${a}</s> <span class="dy-p">${b}</span>` : a);
}
function renderDiaryScreen(el) {
  const lvl = diaryLevel(), tier = lvl >= 5 ? 2 : lvl >= 2 ? 1 : 0, pct = Math.round(lvl / DIARY.max * 100);
  const shown = DIARY_ENTRIES.slice(0, lvl + 1).map((e, i) => ({ e, i })).reverse();
  el.innerHTML = `<div style="text-align:center">
      <span class="pill-badge">📓 PRIVATE · KEEP OUT</span>
      <h2 class="chrome-title">Cady's Diary</h2>
      <div class="dy-meter"><div class="score-bar-track"><div class="score-bar-fill" style="width:${pct}%"></div></div>
        <small style="font-weight:800">Plastic-o-meter: ${pct}% · ${escapeHTML(DIARY_MOODS[lvl])}</small></div></div>
    <div class="dy-book t${tier}">
      ${tier >= 1 ? `<img class="dy-deco a stk-die" src="${STKNEW[tier >= 2 ? "tiara" : "bow"].u}" alt="">` : ""}
      ${tier >= 2 ? `<img class="dy-deco b stk-die" src="${STKNEW.lips.u}" alt="">` : ""}
      ${shown.map(({ e, i }) => `<article class="dy-entry">${i === lvl && lvl > 0 ? `<span class="dy-new">NEW</span>` : ""}
        <div class="dy-date">${tier >= 2 ? ransomHTML(e.d) : escapeHTML(e.d)}</div><p>${diaryText(e, i, lvl)}</p></article>`).join("")}
      ${lvl < DIARY.max ? `<div class="dy-locked">🔒 The next entry unlocks when you finish another quiz.<br>The more you finish, the more Cady changes.</div>` : `<div class="dy-locked">That's all of it. She's fully plastic now. You did that.</div>`}
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:10px">
      <button type="button" class="glossy-btn small" data-action="open-quiz1">💬 Which Plastic?</button>
      <button type="button" class="glossy-btn small secondary" data-action="open-quiz2">📱 Queen Bee</button>
      <button type="button" class="glossy-btn small secondary" data-action="open-quiz3">🗺️ Lunch Map</button>
      <button type="button" class="glossy-btn small chrome" id="dy-reset">↺ Reset Cady</button></div>`;
  el.querySelector("#dy-reset").onclick = () => { DIARY.completions = 0; diarySave(); renderDiaryScreen(el); };
}

/* ---- init Bagian J ---- */
function initMeanGirlsV2() {
  inboxLoad(); roomsLoad(); diaryLoad();
  const toast = document.createElement("aside");
  toast.id = "sms-toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  const left = document.querySelector(".taskbar-left");
  const pill = document.createElement("button");
  pill.type = "button"; pill.id = "inbox-pill"; pill.className = "taskbar-pill"; pill.dataset.action = "open-inbox";
  left.insertBefore(pill, document.getElementById("rabu-countdown"));
  inboxRefreshPill();
  document.getElementById("icon-slot-inbox").innerHTML = renderSlotHTML(STKNEW.nokia.u, "Text Inbox");
  document.getElementById("icon-slot-diary").innerHTML = renderSlotHTML(STKNEW.leopardheart.u, "Cady Diary");
  const logo = document.getElementById("dialup-logo-slot");
  if (logo && !logo.innerHTML.trim()) logo.innerHTML = `<img class="loader-stk" src="${STKNEW.burnbookcover.u}" alt="">`;
  ransomizeTitles();
  initCdPlayer();
}

document.addEventListener("DOMContentLoaded", () => { bootstrapApp(); initExtras(); });
