let data = [
  {
    brand: "Ray-Ban",
    model: "Wayfarer",
    price: 200,
    img: "./img/Wayfarer01.jfif",
  },
  {
    brand: "Ray-Ban",
    model: "Aviator",
    price: 220,
    img: "./img/Aviator02.jfif",
  },
  {
    brand: "Ray-Ban",
    model: "Cubmaster",
    price: 250,
    img: "./img/Cubmaster03.jfif",
  },
  {
    brand: "Ray-Ban",
    model: "Round",
    price: 230,
    img: "./img/Round04.jfif",
  },
  {
    brand: "Ray-Ban",
    model: "New Wayfarer",
    price: 200,
    img: "./img/New Wayfarer05.jfif",
  },
  {
    brand: "Ray-Ban",
    model: "Justin",
    price: 195,
    img: "./img/Justin06.jfif",
  },
  {
    brand: "Prada Eyewear",
    model: "Prada Cinema",
    price: 350,
    img: "./img/Cinema07.jfif",
  },
  {
    brand: "Prada Eyewear",
    model: "Prada Minimal baroque",
    price: 380,
    img: "./img/Minimal baroque08.jfif",
  },
  {
    brand: "Prada Eyewear",
    model: "Prada Linea Rossa",
    price: 320,
    img: "./img/Linea Rossa09.jfif",
  },
  {
    brand: "Prada Eyewear",
    model: "Prada Ultravox",
    price: 360,
    img: "./img/Ultravox10.jfif",
  },
  {
    brand: "Prada Eyewear",
    model: "Prada Monochrome",
    price: 345,
    img: "./img/Monochrome11.jfif",
  },
  {
    brand: "Prada Eyewear",
    model: "Prada Raw",
    price: 375,
    img: "./img/raw12.jfif",
  },
  {
    brand: "MYKITA",
    model: "Chip",
    price: 450,
    img: "./img/Chip13.jfif",
  },
  {
    brand: "MYKITA",
    model: "Pen",
    price: 420,
    img: "./img/Pen14.png",
  },
  {
    brand: "MYKITA",
    model: "Amare",
    price: 480,
    img: "./img/Amare15.png",
  },
  {
    brand: "MYKITA",
    model: "Mondo",
    price: 500,
    img: "./img/Mondo16.png",
  },
  {
    brand: "MYKITA",
    model: "Sinclair",
    price: 460,
    img: "./img/Sinclair17.jfif",
  },
  {
    brand: "MYKITA",
    model: "Tepsi",
    price: 430,
    img: "./img/Tepsi18.jfif",
  },
  {
    brand: "Qliver Peoples",
    model: "Gregory Peck",
    price: 300,
    img: "./img/Gregory Peck19.jfif",
  },
  {
    brand: "Qliver Peoples",
    model: "Finley",
    price: 290,
    img: "./img/Finley20.jfif",
  },
  {
    brand: "Qliver Peoples",
    model: "Bands",
    price: 320,
    img: "./img/Bands21.jfif",
  },
  {
    brand: "Qliver Peoples",
    model: "O'Malley",
    price: 305,
    img: "./img/O'Malley22.jfif",
  },
  {
    brand: "Qliver Peoples",
    model: "Riley",
    price: 285,
    img: "./img/Riley23.jfif",
  },
  {
    brand: "Qliver Peoples",
    model: "Sheldrak",
    price: 315,
    img: "./img/Sheldrak24.jfif",
  },
  {
    brand: "Barton Perreira",
    model: "The Raymond",
    price: 500,
    img: "./img/The Raymond25.png",
  },
  {
    brand: "Barton Perreira",
    model: "The Orleandra",
    price: 530,
    img: "./img/The Orleandra26.jfif",
  },
  {
    brand: "Barton Perreira",
    model: "The Shade",
    price: 520,
    img: "./img/The Shade27.jfif",
  },
  {
    brand: "Barton Perreira",
    model: "The Scaramanga",
    price: 540,
    img: "./img/The Scaramanga28.jfif",
  },
  {
    brand: "Barton Perreira",
    model: "The Coralie",
    price: 510,
    img: "./img/Coralie29.jfif",
  },
  {
    brand: "Barton Perreira",
    model: "The Loren",
    price: 550,
    img: "./img/Loren30.jfif",
  },
];

let user_brand = prompt("brand");
let user_price = +prompt("price");

let test = data.filter((elem) => {
  return elem.brand == user_brand || elem.price <= elem.user_price;
});

test.forEach((elem) => {
  document.querySelector("main").innerHTML += `
    <div class="pro">
        <div class="img">
          <img  src="${elem.img}" />
        </div>
      <h2> ${elem.brand}</h2>
      <h3>${elem.model}</h3>
      <p>${elem.price}</p>
      <span></span>
      <span></span>
      <span></span>
      <button>buy</button>
    </div>
        `;
});
