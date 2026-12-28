# Panduan menulis artikel blog Day+

Satu artikel = satu file di folder `src/content/blog/`. Isi artikel dalam bahasa Inggris (US).

## Cara menambah artikel

1. **Salin file contoh.** Salin `src/content/blog/_template.mdx`, lalu beri nama baru dengan huruf kecil dan tanda hubung, misalnya `why-streaks-help.mdx`.
   Nama file menjadi alamat artikel: `dayplus.app/blog/why-streaks-help/`. Jangan ganti nama file setelah artikel tayang, karena alamatnya ikut berubah.
2. **Isi bagian atas file (di antara dua garis `---`):**
   - `title`: judul hook yang tampil di halaman, di daftar artikel dan saat link dibagikan.
   - `seoTitle`: judul yang tampil di hasil pencarian Google (maks. 60 huruf). Pakai kata yang benar-benar diketik orang (cek saran pencarian Google), mis. "Is 6 Hours of Sleep Enough? What Science Says". Harus jujur sesuai isi artikel.
   - `description`: satu kalimat (20–170 huruf) tentang apa yang akan dipelajari pembaca.
   - `date`: tanggal artikel muncul, contoh `2026-12-01`. Artikel tayang jam **8.00 pagi waktu New York** pada tanggal itu (sekitar 20.00 WIB saat musim dingin Amerika, November–Maret; sekitar 19.00 WIB saat musim panas). Sebelum jam itu artikel disembunyikan, lalu muncul sendiri lewat rebuild otomatis (bisa terlambat beberapa menit).
   - `topic`: pilih satu dari `Science`, `Books`, `Habits`, `Routines`, `Focus`, `Sleep`, `Motivation`. Gambar sampul dibuat otomatis dari topik ini.
   - `sources`: daftar sumber, satu per baris (lihat aturan di bawah).
   - `updated`: hanya diisi kalau kamu mengubah artikel lama.
   - `draft: true`: artikel tidak akan tayang. Ubah ke `false` kalau sudah siap.
3. **Tulis isinya.** Judul bagian pakai `## Judul bagian`. Daftar isi di samping atau atas artikel dibuat otomatis dari judul-judul ini. Lama baca juga dihitung otomatis.
4. **Kotak-kotak yang bisa dipakai:**
   - `<InShort>Jawaban singkat.</InShort>`: kotak "In short" di awal artikel.
   - `<Stats items={[['66', 'days, on average'], ['18', 'days, fastest'], ['254', 'days, slowest']]} />`: tiga angka besar.
   - `<DayPlusBox />`: kotak "Try Day+ free for 3 days". **Tepat satu per artikel**, kira-kira di tengah.
   - `<Cite n={1} />`: angka kecil yang menunjuk ke sumber nomor 1. Taruh di akhir kalimat.
   - **Visual (1–2 per artikel, hanya angka yang ada di sumber):**
     - `<Versus a={{ tag: 'The myth', value: '21 days', note: '…' }} b={{ tag: 'The study', value: '66 days', note: '…' }} cite={1} />`: dua kartu "anggapan vs hasil studi".
     - `<Range max={260} unit="days" caption="…" cite={1} marks={[{ v: 18, label: 'fastest' }, { v: 66, label: 'average', main: true, top: true }]} />`: garis angka. Untuk jam, pakai `show: '9:32 p.m.'`.
     - `<Bars items={[['Label', 45], ['Label', 8]]} caption="…" cite={1} />`: batang persentase.
     - `<Cards title="…" items={[['Judul', 'Satu kalimat'], …]} cite={1} />`: kartu kecil dalam grid.
     - `<IfThen items={[['I finish my coffee', 'I plan my day']]} />`: contoh rencana "if, then".
   - Daftar sumber dan catatan "not medical advice" muncul otomatis di akhir artikel.
5. **Lihat dulu (preview).** Minta Claude Code: "tampilkan preview artikel baru". Artikel draft dan artikel terjadwal juga terlihat di preview, dengan tanda "Draft" atau "Scheduled".
6. **Tayangkan.** Bilang ke Claude Code: **"publish"**. Itu artinya izin untuk push file artikel itu saja. Kalau ada file lain yang ikut berubah, Claude Code akan menunjukkan daftarnya dan bertanya dulu.

Tips: kamu bisa menulis beberapa artikel sekaligus untuk seminggu, masing-masing dengan tanggal berbeda, lalu publish semuanya. Setiap pagi satu artikel muncul sendiri.

## Gaya penulisan (supaya tidak membosankan)

- **Judul = hook, tapi jujur.** Pakai salah satu: kejutan ("The 21-day habit rule came from a plastic surgeon"), angka spesifik, kalimat yang langsung menyapa "you", atau pertanyaan yang memang dijawab di artikel. Judul tidak boleh menjanjikan sesuatu yang tidak ada di isinya.
- **Buka dengan taruhan (stakes), bukan definisi.** Kalimat pertama menggambarkan situasi pembaca: "You're three weeks in and it still feels like work."
- **Alur cerita 4 langkah** (lihat `Smidge-reference/marketing/storytelling.md`): taruhan → pertanyaan besar → kejutan yang benar → pertanyaan berikutnya. Sambung bagian dengan "but" atau "so", bukan "and then".
- **Judul bagian yang menggoda**, misalnya "The part nobody mentions", bukan sekadar "Results".
- **Paragraf pendek** (1–3 kalimat), kalimat sederhana, satu ide per paragraf. Pakai daftar dan kotak `Stats` untuk angka.
- **Contoh konkret** dari hidup sehari-hari di setiap bagian (kopi pagi, minggu ujian, scrolling sebelum tidur).
- **Satu kejutan per bagian**: fakta dari studi yang membuat pembaca berpikir "oh, ternyata begitu".
- **Tutup dengan langkah yang bisa langsung dicoba hari ini**, bukan ringkasan ulang.
- **Judul artikel perbandingan (Thony, 29 Des 2026): pola judul seperti pattrn.io/blog**, misalnya "The 5 Best Habit Tracker Widgets for iPhone (2027)", "The 5 Best HabitKit Alternatives (2027)", "Streaks vs Habitify vs Dayplus (2027)". Hanya judulnya yang meniru pola itu. Isi, panjang dan jumlah kalimat tetap gaya kita, visual hanya komponen kita sendiri (tabel, InShort, Cards, dll.), tanpa foto atau screenshot, dan tanpa nama penulis.

## Aturan isi (wajib)

- **Studi harus asli dan sumbernya lengkap:** nama penulis, tahun, judul, jurnal, volume, halaman, dan link DOI kalau ada. Setiap angka di artikel harus ada di sumbernya. Kalau tidak yakin, jangan ditulis.
- **Buku dirangkum dengan kata-kata kita sendiri.** Jangan menyalin kalimat dari buku. Kutipan pendek (di bawah 15 kata) boleh, kalau perlu sekali, dengan tanda kutip dan nama penulisnya.
- **Jangan pakai sampul buku asli, foto stok, atau gambar dari internet.** Gambar sampul dibuat otomatis dari topik.
- Kata "best" dan "#1" boleh dipakai (keputusan Thony, 24 Des 2026). Tetap jangan mengarang angka atau fakta, termasuk tentang aplikasi lain.
- **Jangan mengarang angka** (misalnya "40% more productive") dan jangan membuat klaim yang tidak bisa dibuktikan.
- **Jangan menulis jumlah pengguna, rating, review, testimoni, atau penghargaan.**
- **Bukan nasihat medis.** Tulis "research suggests", bukan "this will cure". Catatan "not medical advice" muncul otomatis.
- Tentang Day+, hanya tulis yang memang bisa dilakukan aplikasinya. Contoh: "free for 3 days", bukan "free trial".

## Catatan teknis

- File yang namanya diawali `_` (seperti `_template.mdx`) tidak pernah tayang.
- Rebuild harian berjalan otomatis lewat GitHub Actions (`.github/workflows/deploy.yml`). GitHub mematikan jadwal otomatis kalau repo tidak ada perubahan selama 60 hari. Selama kamu rutin menambah artikel, jadwalnya tetap jalan.
