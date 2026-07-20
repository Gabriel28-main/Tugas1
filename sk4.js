const stok = [12, 0, 5, 8, 0, 20];
const stokYangHabis = []
const stokYangTersedia = []

for (let i = 0; i < stok.length; i++) {
    if (stok[i] > 0) {
        stokYangTersedia.push(stok[i])
        console.log(stok[i])
    } else {
        stokYangHabis.push(stok[i])
        console.log(stok[i])
    }
}

console.log(`barang yang habis: ${stokYangHabis.length}`)
console.log(`barang yang tersedia: ${stokYangTersedia.length}`)