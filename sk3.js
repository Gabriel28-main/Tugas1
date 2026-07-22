const hero = [
    "Layla",
    "Ling",
    "Franco",
    "Fanny",
    "Miya",
    "Eudora"
];

for (let i = 0; i < hero.length; i++) {
    const namaHero = hero[i]
    let julukan
    if (namaHero[0] === 'F') {
        julukan = 'Hero Assassin/Tank Favorit'
    } else {
        julukan = 'Hero Biasa'
    }
    console.log(`${hero[i]} -> ${julukan}`)
}