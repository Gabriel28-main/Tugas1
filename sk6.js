const umur = [8, 13, 17, 20, 25, 11];
let statusKebolehan = []

for (let i = 0; i < umur.length; i++) {
    if (umur[i] >= 17) {

        statusTa = 'Boleh  Masuk'
        statusKebolehan.push(statusTa)
    } else if (umur[i] < 17) {

        statusTa = 'Tidak Boleh masuk'
        statusKebolehan.push(statusTa)
    }
}

console.log(umur)
console.log(statusKebolehan)