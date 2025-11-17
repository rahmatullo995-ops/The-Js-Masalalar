// 1
const user = {name: "Ali", city: "Toshkent", job: "Dasturchi"} 
console.log(Object.keys(user).join("").length);

// 2
let ismlar = {
    ismlar : "Ali",
    hobby : "Coding",
    job : "prisident"
}

console.log(Object.keys(ismlar).join(" ").toUpperCase().split());

// 3
const nomi = {
    ism : "men",
    olim : "olim",
    man : "man",
}

console.log(Object.values(nomi).join(" "));

// 4
const  flar = {
    spiderman : "120000",
    pepsi : "5000",
    cola : "11000",
}

console.log(Object.entries(flar).sort());

// 5
const katta = {
    ismlar : [
        "Rahmatullo", "MuhammadSodiq", "Ali", "Vali", "Shokir",
    ]
}

console.log(katta.ismlar.filter((item) => item.length > 5));

// 6
let students = {
    Abdulbosit : 92,
    Akbarshox : 90,
    Rahmatullo : 94,
    MuhammadSodiq : 94,
    Ibrohim : 93,
    Dilmirod : 70,
    Ayubxon : 83,
}

console.log(Object.values(students).reduce((curVal, acc) => acc + curVal /2));

let Cheese = {
    ismlar : [
        "Jaloliddin Ahmadaliyev", "Ozoda Nursaidova", 
        "AvazOxun", "Bilolxon Abdullayev"
    ]
}

console.log(Object.values(Cheese).join(" ").split(" ").sort());

let fuu = {
    birInchi : "Jur'at",
    ikkiNchi : "Farodat",
    UchuNchi : "Jungli",   
}

console.log(Object.values(fuu).join(" ").split(" ").map((Item) => Item.slice(0,1)));