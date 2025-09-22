Bagian A: Pertanyaan Teori (5 soal)

1. Apa perbedaan mendasar antara *callback function* dan *Promise* dalam menangani proses asynchronous?  
   **Clue:** pikirkan soal "pyramid of doom" vs chaining `.then()`  

2. Mengapa `async/await` sering dianggap lebih mudah dibaca dibandingkan Promise chaining? Berikan contoh singkat.  
   **Clue:** bayangkan kode sinkron biasa, tapi ada `await`.  

3. Jelaskan apa fungsi `try...catch` dalam JavaScript, dan berikan contoh kasus nyata yang membutuhkan error handling.  
   **Clue:** gimana kalau koneksi API gagal atau data kosong.  

4. Sebutkan perbedaan antara `JSON.stringify()` dan `JSON.parse()`, lalu berikan contoh penggunaan keduanya pada data objek JavaScript.  
   **Clue:** satunya ubah ke string, satunya balik lagi ke objek.  

5. Mengapa modularisasi (`import/export`) sangat penting dalam proyek besar? Apa resiko kalau semua code ditulis dalam satu file?  
   **Clue:** bayangkan proyek 5000 baris kode jadi 1 file.


Bagian B: Studi Kasus / Soal Cerita (25 soal)

1. Kamu punya array objek barang: `{ nama: "Buku", harga: 10000 }`. Ubah array tersebut menjadi JSON string dan tampilkan di console.  
   **Clue:** gunakan `JSON.stringify()` pada array objek.  

2. Buat fungsi `hitungLuas` yang menerima panjang dan lebar, lalu panggil dengan callback untuk menampilkan hasilnya di console.  
   **Clue:** callback dipanggil dengan hasil perkalian panjang × lebar.  

3. Buat fungsi yang memanggil API `https://jsonplaceholder.typicode.com/users` menggunakan Promise, lalu tampilkan data di console.  
   **Clue:** gunakan `fetch().then(res => res.json())`.  

4. Ubah data JSON string `{"nama":"Andi","umur":20}` menjadi objek JavaScript, lalu akses propertinya.  
   **Clue:** pakai `JSON.parse()` lalu ambil `obj.nama`.  

5. Tulis fungsi `sayHello` yang dijalankan setelah 2 detik menggunakan `setTimeout`, tapi pakai callback.  
   **Clue:** callback dipanggil di dalam `setTimeout`.  

6. Buat fungsi yang mengambil `id="judul"` pada HTML, lalu ubah teksnya menjadi `"Belajar DOM Selection"`.  
   **Clue:** gunakan `getElementById()` atau `querySelector()`.  

7. Buat fungsi dengan Promise yang resolve setelah 3 detik dengan pesan `"Data Berhasil Diambil"`. Tampilkan hasilnya.  
   **Clue:** bungkus `setTimeout` di dalam `new Promise`.  

8. Buat program dengan Promise chaining: step 1 → `"Login User"`, step 2 → `"Ambil Data"`, step 3 → `"Tampilkan Dashboard"`.  
   **Clue:** return string baru di setiap `.then()`.  

9. Pilih semua paragraf `<p>` dengan `querySelectorAll`, lalu ubah warnanya jadi biru.  
   **Clue:** lakukan looping `forEach` pada hasil query.  

10. Buat fungsi `bagi(a,b)` dengan `try...catch` agar ketika `b=0`, muncul error `"Tidak bisa membagi dengan nol"`.  

Level Medium (8 soal)

11. Kamu diminta membuat modul `math.js` berisi fungsi `tambah` dan `kurang`. Import modul tersebut di `main.js` dan gunakan.  
   **Clue:** gunakan `export function tambah(){}` lalu `import {tambah}`.  

12. Buat fungsi `ambilUser(id)` yang menerima ID lalu fetch ke `https://jsonplaceholder.typicode.com/users/{id}` menggunakan async/await.  
   **Clue:** `const res = await fetch(url); const data = await res.json()`.  

13. Kamu punya array angka `[1,2,3,4,5]`. Ubah semua angkanya jadi kuadrat menggunakan callback anonim di `.map()`.  
   **Clue:** `(num) => num * num`.  

14. Buat program async/await untuk fetch `https://jsonplaceholder.typicode.com/posts`. Jika gagal, tangkap error dengan try...catch.  
   **Clue:** bungkus `await fetch` di dalam `try {}`.  

15. Tulis script yang membaca JSON string dari server, lalu mengubah properti `status` menjadi `"active"`.  
   **Clue:** parse → ubah properti → stringify lagi.  

16. Buat fungsi `getProduk()` yang return Promise. Jika stok ada, resolve `"Produk Tersedia"`, jika tidak, reject `"Produk Habis"`.  
   **Clue:** pakai `if (stok > 0) resolve(...); else reject(...)`.  

17. Pilih elemen `<img id="banner">` lalu ubah `src`-nya jadi `"banner.jpg"`, kemudian ubah lebarnya jadi `300px`.  
   **Clue:** akses pakai `document.getElementById("banner")`.  

18. Buat Promise chaining untuk simulasi: `"Connect Database"` → `"Ambil Data Produk"` → `"Tampilkan Data"` dengan jeda 1 detik tiap step.  
   **Clue:** gunakan `setTimeout` di dalam Promise. 

   Level Sulit (5 soal)

19. Kamu punya modul `konversi.js` yang berisi fungsi `toJSON(obj)` dan `toObject(json)`. Gunakan di `app.js`.  
   **Clue:** `export` keduanya lalu `import {toJSON, toObject}`.  

20. Buat callback hell sederhana: login → ambil data → tampilkan data → simpan log. Lalu refactor menjadi Promise chaining.  
   **Clue:** mulai dari `setTimeout` bersarang, lalu pecah ke Promise.  

21. Buat async function yang mengambil data `https://jsonplaceholder.typicode.com/comments`, lalu filter komentar yang email-nya mengandung `"@gmail.com"`.  
   **Clue:** gunakan `data.filter(c => c.email.includes("@gmail.com"))`.  

22. Tulis fungsi `prosesData(data)` yang berjalan async. Jika data kosong, lempar error `"Data tidak boleh kosong"`. Tangani error dengan try...catch.  

23. Pilih semua elemen dengan `class="card"` lalu ubah teks, warna background, dan tambahkan border berbeda-beda untuk tiap card.  
   **Clue:** gunakan `querySelectorAll(".card").forEach(...)`.  
   Level Extra Sulit (2 soal – Fetch API)

24. Buat program async/await yang fetch dari `https://equran.id/api/v2/surat`, lalu tampilkan semua nama surat di halaman HTML dalam bentuk list `<ul><li>...</li></ul>`.  
   **Clue:** looping hasil `data.data` lalu buat elemen `<li>` pakai `innerHTML`.  

25. Buat script async yang fetch dari `https://jsonplaceholder.typicode.com/todos`. Hitung berapa banyak todo yang `completed: true`, lalu tampilkan hasilnya.  
   **Clue:** gunakan `filter(todo => todo.completed).length`.  
