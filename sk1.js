const namaPelanggan = "budi"
const umurPelanggan = 20
const hargaBarang = [12000, 15000, 8000, 5000]

let hargaTotal = 0
for (let i = 0; i < hargaBarang.length; i++) {
    hargaTotal += hargaBarang[i]
}


let diskonStatus;
if (hargaTotal > 30000) {
    diskonStatus = 'Selamat! Anda mendapatkan diskon.'
} else {
    diskonStatus = 'Belanja lagi agar mendapat diskon.'
}


const finalResult = { namaPelanggan, umurPelanggan, hargaTotal, diskonStatus }

console.log(finalResult)
