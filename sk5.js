const hadir = [
    true,
    false,
    true,
    true,
    false,
    true
];

const yangHadir = []
const yangTidakHadir = []

for (let i = 0; i < hadir.length; i++) {
    if (hadir[i] == true) {
        yangHadir.push(hadir[i])
        console.log('hadir')
    } else if (hadir[i] == false) {
        yangTidakHadir.push(hadir[i])
        console.log('Tidak hadir')
    }
}

console.log(`Total yang hadir: ${yangHadir.length}`)
console.log(`Total yang Tidak Hadir: ${yangTidakHadir.length}`)