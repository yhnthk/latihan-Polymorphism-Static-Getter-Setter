// class Burung {
//     bersuara() {
//         console.log("1");
//     }
// }
// class Ayam extends Burung {
//     bersuara() {
//         console.log("2");
//     }
// }
// class Bebek extends Burung {
//     bersuara() {
//         console.log("3");
//     }
// }
// const daftarBurung = [new Ayam(), new Bebek()];

// daftarBurung.forEach(burung => {
//     burung.bersuara();
// })


// class Matematika {
//     static pi = 3.14159;

//     static luasLingkaran(jari) {
//         return this.pi*jari*jari;
//     }
// }
// console.log(Matematika.luasLingkaran(7));


// class Mahasiswa {
//     #nama;
//     constructor(nama) {
//         this.#nama = nama;
//     }

//     get nama() {
//         return this.#nama.toUpperCase();
//     }

//     set nama(value) {
//         if (value.length < 3) {
//             console.log("namamu terlalu pendek");
//             return;
//         }
//         this.#nama = value;
//     }
// }
// const mhs = new Mahasiswa("adasdasa");
// console.log(mhs.nama);
// mhs.nama = "li";
// mhs.nama = "ada";
// console.log(mhs.nama);