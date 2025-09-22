JAWABAN BAGIAN A
soal 1: callback vs promise
Callback function: cara lama untuk meng-handle async. Sering bikin kode jadi ribet dan bertingkat-tingkat (disebut pyramid of doom).

Promise: cara baru, lebih rapi. Bisa pakai .then() untuk chaining, jadi kode lebih mudah dibaca.

soal 2: Kenapa async/await lebih mudah dibaca
Karena bentuknya mirip kode sinkron biasa. Tidak perlu chaining .then().

soal 3: Fungsi try...catch

try...catch dipakai untuk menangkap error supaya program tidak langsung berhenti.

soal 4: JSON.stringify() vs JSON.parse()

JSON.stringify() → ubah object JavaScript jadi string.

JSON.parse() → ubah string JSON balik lagi jadi object.

soal 5: Pentingnya modularisasi

Import/Export bikin kode bisa dipisah jadi beberapa file sesuai fungsinya.

Kalau semua ditulis di 1 file (misalnya 5000 baris), resikonya:

Susah dibaca

Susah dicari error

Susah kerja bareng tim

Bisa bikin bug karena fungsi saling tumpang tindih
