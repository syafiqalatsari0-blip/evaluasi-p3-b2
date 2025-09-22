import { toJSON, toObject } from "./konversi.js";

let data = { nama: "Syafiq", umur: 20 };
let jsonStr = toJSON(data);
console.log("JSON:", jsonStr);

let obj = toObject(jsonStr);
console.log("Objek:", obj);

