# Algoritma, di sebuah toko kecil

Struktur data dan algoritma dalam TypeScript, ditulis untuk dibaca: daftar yang bertambah, rantai, antrean melingkar, tabel hash, mengurutkan, mencari, pohon, heap, trie, graf, backtracking, dynamic programming, cache, dan Bloom filter. Tanpa paket tambahan, hanya yang disediakan bahasanya.

Repo ini milik seri *Algoritma dan Struktur Data dari Nol* di [raqolbi.my.id](https://raqolbi.my.id/id/notes/series/algorithms/). Setiap bagian punya tag, `part-01` sampai `part-22`.

```sh
npm install
npm test
npm run check
node parts/01.ts
```

Anda butuh Node.js 24 atau yang lebih baru.

| Folder | Isinya |
| --- | --- |
| `src/` | struktur dan algoritmanya, masing-masing dengan tes yang membandingkannya dengan sesuatu yang sederhana |
| `parts/` | satu program per bagian, yang mencetak tabel-tabel di artikelnya |
| `review/` | laporan dari bagian terakhir: cepat ditulis, lambat dijalankan, dan berapa harga setiap langkahnya |

`src/shop.ts` mengarang datanya: toko dengan 800 produk dan struk setahun. Benih yang sama memberi toko yang sama, jadi jumlah langkah di komputer Anda sama dengan di artikel. Milidetiknya tidak.

Kode ini untuk belajar. Di program Anda sendiri, pakailah yang sudah disediakan bahasanya. Bagian terakhir menyebutkan apa saja itu.

*English: [README.md](README.md)*
