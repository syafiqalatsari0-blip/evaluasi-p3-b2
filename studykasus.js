const barang = [{ nama: "Buku", harga: 10000 }];
const jsonStrBarang = JSON.stringify(barang);
console.log(jsonStrBarang);

function hitungLuas(panjang, lebar, callback) {
  const hasil = panjang * lebar;
  callback(hasil);
}
hitungLuas(5, 3, luas => console.log("Luasnya adalah:", luas));

async function ambilUser() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Users:", data);
  } catch (err) {
    console.log("Error:", err);
  }
}
ambilUser();

const jsonStrAndi = '{"nama":"Andi","umur":20}';
const objAndi = JSON.parse(jsonStrAndi);
console.log("Nama:", objAndi.nama);
console.log("Umur:", objAndi.umur);

function sayHello(callback) {
  setTimeout(callback, 2000);
}
sayHello(() => console.log("Halo semua!"));

function ambilData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data Berhasil Diambil"), 3000);
  });
}
ambilData().then(console.log);

function loginPromise() {
  return Promise.resolve("Login User");
}
loginPromise()
  .then(res => {
    console.log(res);
    return "Ambil Data";
  })
  .then(res => {
    console.log(res);
    return "Tampilkan Dashboard";
  })
  .then(console.log);

function bagi(a, b) {
  try {
    if (b === 0) {
      throw new Error("Tidak bisa membagi dengan nol");
    }
    console.log("Hasil:", a / b);
  } catch (error) {
    console.log("Error:", error.message);
  }
}
bagi(10, 2);
bagi(5, 0);

async function ambilUserById(id) {
  const url = `https://jsonplaceholder.typicode.com/users/${id}`;
  const res = await fetch(url);
  const data = await res.json();
  console.log("User:", data);
}
ambilUserById(1);

const angka = [1, 2, 3, 4, 5];
const hasilKuadrat = angka.map(num => num * num);
console.log("Hasil kuadrat:", hasilKuadrat);

async function ambilPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    console.log("Posts:", data);
  } catch (err) {
    console.log("Terjadi error:", err);
  }
}
ambilPosts();

let jsonStrBudi = '{"nama":"Budi","status":"inactive"}';
let objBudi = JSON.parse(jsonStrBudi);
objBudi.status = "active";
let newStr = JSON.stringify(objBudi);
console.log("JSON baru:", newStr);

function getProduk(stok) {
  return new Promise((resolve, reject) => {
    if (stok > 0) resolve("Produk Tersedia");
    else reject("Produk Habis");
  });
}
getProduk(5).then(console.log).catch(console.log);

function delay(pesan) {
  return new Promise(resolve => {
    setTimeout(() => resolve(pesan), 1000);
  });
}
delay("Connect Database")
  .then(res => {
    console.log(res);
    return delay("Ambil Data Produk");
  })
  .then(res => {
    console.log(res);
    return delay("Tampilkan Data");
  })
  .then(console.log);

function loginCb(callback) {
  setTimeout(() => {
    console.log("Login berhasil");
    callback();
  }, 1000);
}
function ambilDataCb(callback) {
  setTimeout(() => {
    console.log("Data berhasil diambil");
    callback();
  }, 1000);
}
function tampilkanDataCb(callback) {
  setTimeout(() => {
    console.log("Data ditampilkan");
    callback();
  }, 1000);
}
function simpanLogCb() {
  setTimeout(() => console.log("Log tersimpan"), 1000);
}
loginCb(() => {
  ambilDataCb(() => {
    tampilkanDataCb(() => {
      simpanLogCb();
    });
  });
});

function login() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Login berhasil"), 1000);
  });
}
function ambilDataP() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data berhasil diambil"), 1000);
  });
}
function tampilkanDataP() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data ditampilkan"), 1000);
  });
}
function simpanLogP() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Log tersimpan"), 1000);
  });
}
login()
  .then(console.log)
  .then(ambilDataP)
  .then(console.log)
  .then(tampilkanDataP)
  .then(console.log)
  .then(simpanLogP)
  .then(console.log);

async function ambilKomentar() {
  const res = await fetch("https://jsonplaceholder.typicode.com/comments");
  const data = await res.json();
  const gmailKomentar = data.filter(c => c.email.includes("@gmail.com"));
  console.log("Komentar Gmail:", gmailKomentar);
}
ambilKomentar();

async function prosesData(data) {
  try {
    if (!data || data.length === 0) {
      throw new Error("Data tidak boleh kosong");
    }
    console.log("Proses data:", data);
  } catch (err) {
    console.log("Error:", err.message);
  }
}
prosesData([1, 2, 3]);
prosesData([]);