// const mahasiswa = {
//     alice: { math: 85, english: 90, science: 88 },
//     bob: { math: 78, english: 85, science: 82 },
//     carol: { math: 92, english: 89, science: 94 }
// }

// // untuk mengekstrak semua nama mahasiswa
// const nama = Object.keys(mahasiswa) // mengambil setiap nama dalam variabel mahasiswa dengan object keys
// console.log(`Nama mahasiswa: ${nama}`);

// // menghitung rata-rata setiap mahasiswa
// nama.forEach(nama => {
//     const nilai = Object.values(mahasiswa[nama]) // mengambil nilai dengan object values berdasarkan nilai
//     const totalNilai = nilai.reduce((sum, n) => sum + n, 0); // menjumlahkan semua nilai dari tiap mahasiswa
//     const rataRata = (totalNilai / nilai.length).toFixed(1) // membagi jumlah nilai tiap mahasiswa lalu dibagi dengan jumlah mapel untuk mencari rata-rata
//     console.log(`${nama} rata-rata: ${rataRata}`)
// });

// // looping untuk mengambil nilai dari mahasiswa dan destruc setiap isisnya
// for (const nama in mahasiswa) {     
//     const nilai = mahasiswa[nama];  // mengambil nilai dari nama setiap loop
//     console.log(`${nama}: math=${nilai.math}, english=${nilai.english}, science=${nilai.science}`) // mengambil nilai dari 3 mapel setiap loop
// }

// // menggabungkan data baru dengan spread
// const dataTambahan = { david: { math: 88, english: 91, science: 85 } };
// const gabung = {...mahasiswa, ...dataTambahan}
// console.log(gabung)

// const playlist = [
//     { judul: "Al-Fatihah", qari: "Mishary Rashid", durasi: 42, juz: 1 },
//     { judul: "Al-Baqarah", qari: "Abdul Rahman As-Sudais", durasi: 7380, juz: 1 },
//     { judul: "Ar-Rahman", qari: "Saad Al-Ghamdi", durasi: 810, juz: 27 },
//     { judul: "Al-Mulk", qari: "Maher Al Muaiqly", durasi: 540, juz: 29 }
// ];

// // filtering 
// const juz1 = playlist.filter(Item => Item.juz === 1)
// console.log(juz1);

// // hitung total durasi semua murottal
// const durasi = playlist.reduce((total, item) => total + item.durasi, 0);
// console.log(`Total durasi: ${durasi} detik (${(durasi / 60).toFixed(1)} menit atau ${(durasi / 3600).toFixed(2)} jam)`)

// // buat list
// const listSurat = playlist.map(item => `${item.judul} - ${item.qari}`)  // map untuk mengambil element dari array dan diubah menjadi array baru
// console.log(listSurat)

//  // mencari murottal terpanjang
//  const terpanjang = playlist.reduce((a, b) => a.durasi > b.durasi ? a : b);
// console.log(`${terpanjang.judul} (${terpanjang.durasi} detik atau ${(terpanjang.durasi/60).toFixed(0)} menit)`);

// // tambah murottal baru
// const tambahMurottal = { judul: "An-nas", qari: "Habil", durasi: 13, juz: 30 };
// const MurottalBaru = [tambahMurottal, ...playlist];
// console.log("Murottal baru:", MurottalBaru);

// const pengeluaran = [
//     { hari: "Senin", kategori: "makan", jumlah: 25000 },
//     { hari: "Senin", kategori: "transport", jumlah: 15000 },
//     { hari: "Selasa", kategori: "makan", jumlah: 30000 },
//     { hari: "Selasa", kategori: "hiburan", jumlah: 50000 },
//     { hari: "Rabu", kategori: "makan", jumlah: 20000 }
// ];

// // menghitung total pengeluaran
// const total = pengeluaran.reduce((sum, { jumlah }) => sum + jumlah, 0);
// console.log(`Total: Rp ${total.toLocaleString("id-ID")}`); // toLocalString untuk format angka agar memisahkan setiap ribuan

// // mengelompokkan berdasarkan kategori
// const group = pengeluaran.reduce((acc, { kategori, jumlah }) => {
//     acc[kategori] = (acc[kategori] || 0) + jumlah;  // mengelompokkan sesuai dengan kategori 
//     return acc;
// }, {});
// console.log(group);

// // menghitung pengeluaran harian
// const pengeluaranHarian = pengeluaran.reduce((acc, { hari, jumlah }) => {
//     acc[hari] = (acc[hari] || 0) + jumlah;  // mengambil setiap properti dan value dari array dan menambahkan hasil akhir penjumlahan setiap looping
//     return acc;
// }, {});
// console.log(pengeluaranHarian);

// // mencari pengeluaran terbesar
// const terbesar = pengeluaran.reduce((max, item) => 
//     item.jumlah > max.jumlah ? item : max   // membandingkan jumlah pengeluaran
// );
// console.log(terbesar);

// // memfilter uang pengeluaran
// const filterPengeluaran = pengeluaran.filter(({ jumlah }) => jumlah >= 25000);   // memfilter pengeluaran uang diatas 25.000
// console.log(filterPengeluaran);

// const kontakLama = { mama: "08123456789", papa: "08987654321" };
// const kontakBaru = [["adik", "08111222333"], ["kakak", "08444555666"]];

// // menggabungkan kontak lama dan baru
// const gabungKontak = { ...kontakLama, ...Object.fromEntries(kontakBaru) }; // untuk mengubah array menjadi object
// console.log(gabungKontak);

// // mengekstrak semua nomer telepon
// const ekstrakNomor = Object.values(gabungKontak);
// console.log(ekstrakNomor);

// // membuat format tampilan
// const formatKontak = Object.entries(gabungKontak).map( // mengambil pasangan key dan value lalu ubah menjadi string
//   ([nama, nomor]) => `${nama[0].toUpperCase() + nama.slice(1)}: ${nomor}` // mengambil nama satu per-satu, dan mengubah nama menjadi kapital
// );
// console.log(formatKontak);

// // destructuring → ambil nomor, spread untuk copy array
// const tambahPrefix = ekstrakNomor.map(nomor => `+62${nomor.slice(1)}`); // mengubah nomer awal menjadi +62
// console.log(tambahPrefix);

const nilaiKelas = [
    { nama: "Alice", tugas: [80, 85, 90], uts: 88, uas: 92 },
    { nama: "Bob", tugas: [75, 80, 85], uts: 82, uas: 86 },
    { nama: "Carol", tugas: [90, 95, 88], uts: 91, uas: 89 }
];

// menghitung rata-rata tugas tiap siswa
const rataTugas = nilaiKelas.map(({ nama, tugas }) => {
    const rata = tugas.reduce((a, b) => a + b, 0) / tugas.length;
    return { nama, rata };
});
console.log(rataTugas.map(s => `${s.nama}: ${Math.round(s.rata)}`).join(", "));

// menghitung nilai akhir
const nilaiAkhir = nilaiKelas.map(({ nama, tugas, uts, uas }) => {
    const rataTugas = tugas.reduce((a, b) => a + b, 0) / tugas.length;
    const akhir = (rataTugas * 0.3) + (uts * 0.3) + (uas * 0.4); // mengubah angka dari persen menjadi desimal
    return { nama, akhir: parseFloat(akhir.toFixed(1)) }; // untuk membuat angka yang tadinya string menjadi number
});
console.log(nilaiAkhir.map(s => `${s.nama}: ${s.akhir}`).join(", "));

// memfilter siswa yang lulus dengan nilai diatas 80
const lulus = nilaiAkhir.filter(s => s.akhir >= 80);
console.log(lulus.length === nilaiAkhir.length ? "[Semua siswa lulus]" : lulus);

// mencari siswa terbaik
const terbaik = nilaiAkhir.reduce((max, s) => s.akhir > max.akhir ? s : max);
console.log(`${terbaik.nama} (nilai akhir tertinggi)`);

// mwmbuat laporan
const laporan = nilaiAkhir.map(({ nama, akhir }) => 
    `${nama}: ${akhir} (${akhir >= 80 ? "Lulus" : "Tidak Lulus"})`
);
console.log(laporan);
