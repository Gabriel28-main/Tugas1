const umur = [8, 13, 17, 20, 25, 11];
let statusKebolehan = []

for (let i = 0; i < umur.length; i++) {
    if (umur[i] >= 17) {
        statusTa = 'Boleh  Masuk'
    } else if (umur[i] < 17) {
        statusTa = 'Tidak Boleh masuk'
    }
console.log(`umur ${umur[i]} ${statusTa}`)

}