const produk = ["Laptop", "Mouse", "Keyboard", "Monitor", "Flashdisk"];

const harga = [7000000, 150000, 350000, 1800000, 120000];

for (let i = 0; i < produk.length; i++) {
let priceCategory
    if (harga[i] > 1000000) {
        priceCategory = 'Mahal'
    } else {
        priceCategory = 'Murah'
    }
    console.log(`${produk[i]} - ${harga[i].toLocaleString()} - ${priceCategory}`)
}