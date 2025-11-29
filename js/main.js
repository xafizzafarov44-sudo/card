



const cart = []; // korzinka

const data = [ 
    {
        img: "./img/11.webp",
        title: "iphone 11",
        text: "holati o'rtacha",
        b: "korobka yo'q",
        small: "70% batareya",
        narx: 170  
    },
    {
        img: "./img/11pro.webp",
        title: "iphone 11 pro",
        text: "holati o'rtacha",
        b: "korobka bor", 
        small: "72% batareya",
        narx: 200
    },
    {
        img: "./img/11max.webp",
        title: "iphone 11 max",
        text: "holati alo",
        b: "korobka bor",
        small: "78% batareya",
        narx: 350
    },
    {
        img: "./img/12.webp",
        title: "iphone 12",
        text: "holati o'rtacha",
        b: "korobka bor",
        small: "68% batareya",
        narx: 250
    },
    {
        img: "./img/12pro.webp",
        title: "iphone 12 pro",
        text: "xolati o'rtacha",
        b: "korobka bor",
        small: "72% batareya",
        narx: 300
    },
    {
        img: "./img/12max.webp",
        title: "iphone 12 max",
        text: "xolati juda zo'r",
        b: "korobka bor",
        small: "89% batareya",
        narx: 380
    },
    {
        img: "./img/13.webp",
        title: "iphone 13",
        text: "xolati o'rtacha",
        b: "korobka yo'q",
        small: "75% batareya",
        narx: 365
    },
    {
        img: "./img/13pro.webp",
        title: "iphone 13 pro",
        text: "xolati zo'r",
        b: "korobka bor",
        small: "78% batareya",
        narx: 390
    },
    {
        img: "./img/13max.webp",
        title: "iphone 13 max",
        text: "xolati juda zo'r",
        b: "korobka bor",
        small: "88% batareya",
        narx: 450
    },
    {
        img: "./img/14.webp",
        title: "iphone 14",
        text: "xolati juda zo'r",
        b: "korobka bor",
        small: "89% batareya",
        narx: 400
    },
    {
        img: "./img/14pro.webp",
        title: "iphone 14 pro",
        text: "xolati alo",
        b: "korobka bor",
        small: "90% batareya",
        narx: 500
    },
    {
        img: "./img/14max.webp",
        title: "iphone 14 max",
        text: "xolati zo'r",
        b: "korobka yoq",
        small: "85% batareya",
        narx: 540
    },
    {
        img: "./img/15.webp",
        title: "iphone 15",
        text: "xolati juda zo'r",
        b: "korobka bor",
        small: "90% batareya",
        narx: 700
    },
    {
        img: "./img/15pro.webp",
        title: "iphone 15 pro",
        text: "xolati alo",
        b: "korobka bor",
        small: "95% batareya",
        narx: 780
    },
    {
        img: "./img/15max.webp",
        title: "iphone 15 max",
        text: "xolati alo",
        b: "korobka bor",
        small: "90% batareya",
        narx: 810
    },
    {
        img: "./img/16plus.webp",
        title: "iphone 16 plus",
        text: "xolati o'rtacha",
        b: "korobka bor",
        small: "80% batareya",
        narx: 900
    },
    {
        img: "./img/16pro.webp",
        title: "iphone 16 pro",
        text: "xolati zor",
        b: "korobka bor",
        small: "82% batareya",
        narx: 1000
    },
    {
        img: "./img/16max.webp",
        title: "iphone 16 max",
        text: "xolati alo",
        b: "korobka bor",
        small: "90% batareya",
        narx: 1100
    },
    {
        img: "./img/17.webp",
        title: "iphone 17",
        text: "xolati alo",
        b: "korobka bor",
        small: "92% batareya",
        narx: 1300
    },
    {
        img: "./img/17pro.webp",
        title: "iphone 17 pro",
        text: "xolati zor",
        b: "korobka bor",
        small: "90% batareya",
        narx: 1400
    },
    {
        img: "./img/17max.webp",
        title: "iphone 17 max",
        text: "xolati alo",
        b: "korobka bor",
        small: "90% batareya",
        narx: 1500
    }
];
function addUser() {
    let result = "";

    data.forEach((user, index) => {
        result += `
            <li class="card-item">
                <img src="${user.img}" alt="img" class="card-img">
                <h2 class="card-title">${user.title}</h2>
                <p class="card-text">${user.text}</p>
                <b class="card-b">${user.b}</b>
                <small class="card-small">${user.small}</small>
                <span class="card-narx">${user.narx} USD</span>

                <button class="card-button" onclick="addToCart(${index})">
                    buyurtma berish
                </button>

                <i class="fa-solid fa-cart-shopping"></i>
                <i id="heart" class="fa-solid fa-heart"></i>
            </li>
        `;
    });

    document.getElementById("userlist").innerHTML = result;
}

addUser();


// ==================================
//   KORZINKAGA QO‘SHISH FUNKSIYASI
// ==================================
function addToCart(i) {
    cart.push(data[i]); 

    document.getElementById("number").innerText = cart.length;

    alert(data[i].title + " korzinkaga qo'shildi!");
    console.log(cart);
}






