
/* ===== v8: bahasa EN/ID, kuis lebih centil + mean, chat in-character ===== */
const MG_TXT = {
 en: {
  q1: [
   ["omg. HOT gossip just dropped about a girl in ur class. r u pretending u didn't see it or did u already forward it to 12 people 💅",
    ["Forward it. With sparkle. Obviously.","Call my bestie: “don't tell anyone, okay?”","Hear it out, but low-key wonder if it's even true","Make a joke about it, but never pass it on"]],
   ["ok EMERGENCY. surprise party friday and u have NOTHING to wear. what's the plan",
    ["Arrive last so every head turns","Ask who's going and what everyone's wearing. Strategy.","No plan!! It'll be fun!!","Skip it. I'll throw my own party. Or study.","Cancel everything and watch Clueless in bed"]],
   ["someone shows up in the EXACT same outfit as u. 😳 ur move?",
    ["Smile, then sweetly mention I wore it first","Panic and go 'change' in the bathroom","Scream-laugh and demand a twin photo","Coincidence. Moving on with my life."]],
   ["group project. what role do u take? (be honest, we'll know)",
    ["Delegate everything. Keep the best part.","Do it all myself so the grade is safe","The look, the concept, the presentation. Obviously.","Follow along asking “what page are we on?”","Hide in the bathroom until it's over"]],
   ["lunch bell. where r u sitting? choose carefully, people are watching",
    ["Center table. They have to see me.","As close to the popular table as legally allowed","The corner, with the weird-taste crew","I rotate. No permanent seat. Mysterious."]],
   ["ur friend is sobbing in the bathroom. what do u do?",
    ["Tissues first, questions later","Big hug: “everything will be okay”","Call in more girls so she's not alone","Tell her she's being dramatic. But stay.","Go get froyo. She'll be fine."]],
   ["it's wednesday morning. what are u wearing? (the right answer exists)",
    ["Pink. Zero negotiations.","Whatever the girls agreed on last night","Something I made/customized myself","A neat uniform, ready on time"]],
   ["if u had ONE superpower at school, which one?",
    ["Everyone obeys me. No arguments.","Know every secret each table is hiding","Predict tomorrow's weather. (Karen, is that you?)","Understand how every clique thinks"]]],
  q2: [
   ["Someone wore your color on a Wednesday. You…",["Find a jacket and change, immediately","Pretend not to see her and walk fast","Casually mention I wore it first","Smile sweetly, then drop one tiny insult"]],
   ["Your friend's birthday. You forgot. Totally forgot.",["Long message, lots of apologizing","Stay quiet and hope she forgot too","Say with confidence the “surprise” is tomorrow","Throw an even bigger party. I'm the host."]],
   ["Two amazing parties, same night.",["Neither. Bed.","Wherever my crush is","The most popular one","Both. And I leave last."]],
   ["Someone whispers that your outfit is tacky today.",["Cry quietly in a bathroom stall","Say nothing, hold the grudge for a week","Laugh it off and clap back","Turn it into next week's trend"]],
   ["Who gets a seat at your lunch table?",["Anyone, as long as it's fun","People I currently need","Just me. For peace.","Only girls who pass the outfit-and-aura check"]]],
  r2: [["Not in the gossip. Safe, loved, and a little invisible. Cute, but the cafeteria never learns your name.","Your calm keeps you out of exhausting drama. Don't confuse that with being boring."],
   ["You memorized every center-table rule. Nobody asked you to. Girl.","Read the room and you'll land in the right circle, in time."],
   ["You have a seat. Nobody dares say you're just following.","You know when to shine and when to keep it classy."],
   ["So close to the crown you're still straightening the clip. Adorable.","Your charisma is real. Stop comparing yourself to Regina."],
   ["Everyone pretends not to look. Congrats, you're the center of the solar system.","Use your power to lift your girls up. (Or don't. I'm not your mom.)"]],
  s: {
   dR1:[["R","Cady."],["R","It's Wednesday. Pink. Do I have to say it every single week?"],["R","Also your hair is down. Again."]],
   dR1o:[["sorry!! ponytail thursday, promise",["R","Ponytail is once a week. Do NOT waste it on a Thursday."]],["rule #8 says once a week, and today isn't the day",["R","...You read the rules? Impressive. A little terrifying."]],["my hair, my rules (please don't hurt me)",["R","Cute. Keep that energy. In your head, preferably."]]],
   dR2:[["R","I'm doing the list for my party."],["R","You're on it. Don't make me regret it."]],
   dR2o:[["omg thank you!! I won't!!",["R","Say it again with less enthusiasm. You look desperate."]],["how many people are on the list?",["R","Enough to be fun, few enough to be exclusive. It's called taste."]],["put me down as Cady +1",["R","No."],["R","...Fine. Who."]]],
   dR3:[["R","Quick question."],["R","Gretchen says you said something about my skirt."],["R","Did you?"]],
   dR3o:[["NO. I love your skirt!!",["R","Good. Correct answer."]],["I said it was “well-structured.” That's a compliment",["R","Hm. “Well-structured.” I'll allow it."]],["I said it was an inch too long (kidding)",["R","...Cady."],["R","It IS an inch too long. Who told you."]]],
   quiz:[["G","WAIT. cady took the quiz?? what did u get tell us NOW"],["K","i got a result too! it had colors"],["R","Results are in. Don't make it weird."]],
   quizo:[["I got Gretchen?? (is that good?)",["G","SCREAMING. omg we match"],["R","Don't be a Gretchen."]],["apparently I'm 62% Regina",["R","...Obviously."],["K","cady is a math regina!!"]],["I got Queen Bee. move over.",["R","Excuse me?"],["G","OH NO."]]],
   burn:[["G","saw ur burn book page cady. the stickers are so cute"],["G","i didn't look. (i looked)"],["K","i added a sticker. it's a star. or an elephant."],["R","Sit down. It's tasteful. Barely."]],
   burno:[["thanks!! I tried to make it cute",["G","it IS cute"],["R","Don't get excited."]],["karen, the elephant was a good choice",["K","I KNEW it was an elephant"],["G","it was a star karen"]],["my page, my rules. enjoy",["R","Cute. Don't get cocky."],["G","oh she's COCKY"]]]
  }
 },
 id: {
  q1: [
   ["Ya ampun, ada gosip PANAS soal cewek sekelas kamu. Kamu pura-pura nggak denger, atau udah kamu forward ke 12 orang? 💅",
    ["Forward dong. Pakai glitter. Jelas.","Telepon sahabat: “jangan bilang siapa-siapa, ya?”","Dengerin, tapi diam-diam ragu ini beneran atau nggak","Bikin lelucon soal itu, tapi nggak aku sebarin"]],
   ["DARURAT. Pesta kejutan hari Jumat dan kamu belum punya apa-apa buat dipakai. Rencananya?",
    ["Datang paling akhir biar semua kepala menoleh","Tanya siapa aja yang datang dan pada pakai apa. Strategi.","Nggak ada rencana!! Pasti seru!!","Skip. Bikin pesta sendiri. Atau belajar.","Batalin semuanya dan nonton Clueless di kasur"]],
   ["Ada yang datang dengan outfit PERSIS sama kayak kamu. 😳 Reaksimu?",
    ["Senyum manis, lalu bilang aku yang pakai duluan","Panik, pura-pura “ganti baju” di toilet","Ketawa kencang dan minta foto kembar","Kebetulan aja. Hidup lanjut."]],
   ["Tugas kelompok. Kamu ambil peran apa? (jujur ya, kita tahu kok)",
    ["Delegasi semuanya. Bagian terbaik buat aku.","Kerjain semua sendiri biar nilainya aman","Tampilan, konsep, presentasi. Jelas.","Ikut-ikut sambil nanya “ini halaman berapa?”","Sembunyi di toilet sampai selesai"]],
   ["Bel istirahat. Kamu duduk di mana? Pilih hati-hati, semua orang lihat.",
    ["Meja tengah. Mereka harus lihat aku.","Sedekat mungkin dengan meja populer, selama legal","Pojokan, bareng anak-anak selera aneh","Aku muter. Nggak punya kursi tetap. Misterius."]],
   ["Temanmu nangis tersedu-sedu di toilet. Kamu ngapain?",
    ["Kasih tisu dulu, tanya-tanya belakangan","Peluk erat: “semuanya bakal baik-baik aja”","Panggil cewek-cewek lain biar dia nggak sendirian","Bilang dia lebay. Tapi tetap nemenin.","Cabut beli froyo. Dia pasti nggak apa-apa."]],
   ["Rabu pagi. Kamu pakai apa ke sekolah? (jawaban yang benar itu ada)",
    ["Pink. Titik. Nggak ada nego.","Apa pun yang disepakati geng semalam","Sesuatu yang aku buat atau modif sendiri","Seragam rapi, siap tepat waktu"]],
   ["Kalau boleh punya SATU kekuatan super di sekolah, apa?",
    ["Semua orang nurut sama aku. Tanpa debat.","Tahu rahasia yang disembunyikan tiap meja","Bisa nebak cuaca besok. (Karen, ini kamu?)","Paham cara berpikir tiap geng"]]],
  q2: [
   ["Ada yang pakai warna yang sama denganmu di hari Rabu. Kamu…",["Cari jaket dan ganti baju saat itu juga","Pura-pura nggak lihat dan jalan cepat","Bilang santai kalau aku yang pakai duluan","Senyum manis, lalu lempar satu sindiran kecil"]],
   ["Ulang tahun temanmu. Kamu lupa. Bener-bener lupa.",["Kirim pesan panjang, minta maaf berkali-kali","Diam aja dan berharap dia juga lupa","Bilang dengan pede kalau “kejutannya” besok","Bikin pesta yang lebih besar. Aku tuan rumahnya."]],
   ["Dua pesta keren, malam yang sama.",["Dua-duanya skip. Kasur.","Di mana pun gebetanku berada","Yang paling populer","Dua-duanya. Dan aku pulang paling akhir."]],
   ["Ada yang berbisik kalau outfitmu hari ini norak.",["Nangis diam-diam di bilik toilet","Diam, tapi dendam seminggu","Ketawain balik dan bales telak","Jadikan itu tren minggu depan"]],
   ["Siapa yang boleh duduk di mejamu waktu makan siang?",["Siapa aja, asal seru","Orang yang lagi aku butuhkan","Aku sendiri. Demi ketenangan.","Hanya cewek yang lolos cek outfit dan aura"]]],
  r2: [["Nggak masuk daftar gosip. Aman, disayang, dan agak tak kasatmata. Imut sih, tapi kantin belum hafal namamu.","Ketenanganmu menjauhkanmu dari drama yang melelahkan. Jangan disamakan dengan membosankan."],
   ["Kamu hafal semua aturan meja tengah. Padahal nggak ada yang nyuruh. Sayang.","Pelajari suasana, nanti juga ketemu lingkaran yang cocok."],
   ["Kamu punya kursi sendiri. Nggak ada yang berani bilang kamu cuma ikut-ikutan.","Kamu tahu kapan harus bersinar dan kapan harus tetap elegan."],
   ["Dikit lagi dapat mahkota, tapi kamu masih sibuk membetulkan jepitnya. Gemes.","Karismamu nyata. Berhenti membandingkan diri dengan Regina."],
   ["Semua orang pura-pura nggak lihat. Selamat, kamu pusat tata surya.","Pakai kuasamu buat angkat teman-temanmu. (Atau nggak. Aku bukan ibumu.)"]],
  s: {
   dR1:[["R","Cady."],["R","Hari ini Rabu. Pink. Harus aku ingatkan tiap minggu?"],["R","Dan rambutmu digerai. Lagi."]],
   dR1o:[["maaf!! Kamis aku kuncir, janji",["R","Kuncir itu sekali seminggu. Jangan buang di hari Kamis."]],["aturan no. 8 bilang sekali seminggu, dan hari ini bukan harinya",["R","...Kamu baca aturannya? Mengesankan. Agak seram."]],["rambutku, aturanku (tolong jangan sakitin aku)",["R","Lucu. Simpan semangat itu. Di dalam kepalamu, kalau bisa."]]],
   dR2:[["R","Aku lagi bikin daftar tamu pestaku."],["R","Kamu ada di situ. Jangan bikin aku nyesel."]],
   dR2o:[["makasih banget!! nggak bakal!!",["R","Ulangi dengan antusiasme lebih sedikit. Kamu kelihatan putus asa."]],["di daftar itu ada berapa orang?",["R","Cukup buat seru, cukup sedikit buat eksklusif. Namanya selera."]],["tulis aja Cady +1",["R","Nggak."],["R","...Ya sudah. Siapa."]]],
   dR3:[["R","Satu pertanyaan."],["R","Gretchen bilang kamu komentar soal rokku."],["R","Benar?"]],
   dR3o:[["ENGGAK. Aku suka rokmu!!",["R","Bagus. Jawaban yang benar."]],["aku bilang “potongannya rapi.” itu pujian",["R","Hm. “Rapi.” Boleh lah."]],["aku bilang kepanjangan satu inci (bercanda)",["R","...Cady."],["R","Memang kepanjangan satu inci. Siapa yang bilang."]]],
   quiz:[["G","TUNGGU. cady ikut kuis?? dapat apa, kasih tau SEKARANG"],["K","aku juga dapat hasil! ada warnanya"],["R","Hasilnya sudah keluar. Jangan bikin aneh."]],
   quizo:[["aku dapat Gretchen?? (itu bagus nggak?)",["G","AAAA. kita kembaran"],["R","Jangan jadi Gretchen."]],["katanya aku 62% Regina",["R","...Jelas."],["K","cady itu regina versi matematika!!"]],["aku dapat Queen Bee. geser dikit dong.",["R","Maaf, apa?"],["G","WADUH."]]],
   burn:[["G","aku lihat halaman burn book-mu cady. stikernya lucu banget"],["G","aku nggak ngintip. (ngintip)"],["K","aku tambahin stiker. bentuknya bintang. atau gajah."],["R","Duduk. Cukup berselera. Tipis-tipis."]],
   burno:[["makasih!! aku usahain biar imut",["G","emang imut"],["R","Jangan kegeeran."]],["karen, gajahnya pilihan bagus",["K","aku TAHU itu gajah"],["G","itu bintang karen"]],["halamanku, aturanku. selamat menikmati",["R","Lucu. Jangan sombong."],["G","wah dia SOMBONG"]]]
  }
 }
};
let MG_LANG = "en"; try { MG_LANG = localStorage.getItem("mgLang") || "en"; } catch (e) {}
function mgApplyLang() {
  const T = MG_TXT[MG_LANG]; document.documentElement.lang = MG_LANG;
  DATA_KUIS_1.forEach((q, i) => { const t = T.q1[i]; if (!t) return; q.teks = t[0]; q.opsi.forEach((o, j) => { if (t[1][j]) o.teks = t[1][j]; }); });
  DATA_KUIS_2.forEach((q, i) => { const t = T.q2[i]; if (!t) return; q.teks = t[0]; q.opsi.forEach((o, j) => { if (t[1][j]) o.teks = t[1][j]; }); });
  HASIL_KUIS_2.forEach((r, i) => { if (T.r2[i]) { r.teks = T.r2[i][0]; r.penguat = T.r2[i][1]; } });
  Object.keys(T.s).filter(k => !k.endsWith("o")).forEach(id => {
    const sc = MG_SCENE_BY_ID[id]; if (!sc) return;
    sc.lines = T.s[id].map(x => SL(x[0], x[1]));
    sc.opts = (T.s[id + "o"] || []).map(o => OP(o[0], ...o.slice(1)));
  });
  const b = document.getElementById("lang-toggle-btn"); if (b) b.textContent = MG_LANG === "en" ? "🌐 Bahasa: EN → ID" : "🌐 Bahasa: ID → EN";
}
(function () {
  const bar = document.querySelector(".taskbar-right"); if (!bar) return;
  const b = document.createElement("button"); b.type = "button"; b.id = "lang-toggle-btn"; b.className = "taskbar-pill";
  b.onclick = () => { MG_LANG = MG_LANG === "en" ? "id" : "en"; try { localStorage.setItem("mgLang", MG_LANG); } catch (e) {} mgApplyLang(); try { renderCurrentScreen(); } catch (e) {} };
  bar.insertBefore(b, bar.firstChild); mgApplyLang();
})();

