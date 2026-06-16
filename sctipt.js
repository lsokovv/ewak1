
let son = +prompt("Sonni kiri3ting:");
let daraja = +prompt("Darajani kiriting:");

let natija = 1;

if (daraja > 0) {
    for (let i = 0; i < daraja; i++) {
        natija = natija * son;
    }
} 
else if (daraja < 0) {
    let musbatDaraja = -daraja; 
    for (let i = 0; i < musbatDaraja; i++) {
        natija = natija * son;
    }
    natija = 1 / natija; 
}

alert("darajasi: " + natija);