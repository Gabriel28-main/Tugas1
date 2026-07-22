const nilai = [90, 75, 60, 45, 88]
let siswaYangLulus = []
let siswaYangTidakLulus = []

for (let i = 0; i < nilai.length; i++) {
    let siswaKe = i + 1
    let status

    if (nilai[i] >= 75) {
        status = 'Lulus'
        siswaYangLulus.push(nilai[i])
    } else {
        status = 'Tidak Lulus'
        siswaYangTidakLulus.push(nilai[i])
    }
    console.log(`Siswa ke ${siswaKe} : ${nilai[i]} -> ${status}`)
}


console.log(`Jumlah yang lulus: ${siswaYangLulus.length}`)
console.log(`Jumlah yang tidak lulus: ${siswaYangTidakLulus.length}`)