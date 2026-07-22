const menu = [
    10000,
    25000,
    18000,
    12000,
    50000
];

for (let i = 0; i < menu.length; i++) {
    let kategori
    if(menu[i] > 20000){
       kategori = 'Premium'
    }else{
         kategori = 'Regular'  
    }
    console.log(`Menu dengan harga ${menu[i].toLocaleString()} adalah menu ${kategori}`)
}