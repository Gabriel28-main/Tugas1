const nilai = [90, 75, 60, 45, 88]
let siswaYangLulus = []
let siswaYangTidakLulus = []

for (let i = 0; i < nilai.length; i++) {
    let siswaKe = i + 1


    if (nilai[i] >= 75) {
        console.log(`Siswa ke ${siswaKe} : ${nilai[i]} -> Lulus`)
        siswaYangLulus.push(nilai[i])
    } else {
        console.log(`Siswa ke ${i} : ${nilai[i]} -> Tidak Lulus`)
        siswaYangTidakLulus.push(nilai[i])
    }
}


console.log(`Jumlah yang lulus: ${siswaYangLulus.length}`)
console.log(`Jumlah yang tidak lulus: ${siswaYangTidakLulus.length}`)