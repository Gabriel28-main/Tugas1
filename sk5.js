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
    let status
    if (hadir[i] == true) {
        yangHadir.push(hadir[i])
        status = 'hadir'
    } else if (hadir[i] == false) {
        yangTidakHadir.push(hadir[i])
        status = 'tidak hadir'
    }
    console.log(hadir[i])
}

console.log(`Total yang hadir: ${yangHadir.length}`)
console.log(`Total yang Tidak Hadir: ${yangTidakHadir.length}`)