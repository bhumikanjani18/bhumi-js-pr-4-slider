const Images = [
  "img/img1.jpg",
  "img/img2.webp",
  "img/img3.jpg",
  "img/img4.jpg",
  "img/img5.jpg",
  "img/img6.jpg",
  "img/img7.jpg",
  "img/img8.jpg",
  "img/img9.jpg",
  "img/img10.jpg"
];

let currQuotes = 0;
const img = document.getElementById("images");

function nextQuotes() {
  if (currQuotes < Images.length - 1) {
    currQuotes++;
  } else {
    currQuotes = 0;
  }
  
  img.src = Images[currQuotes];
}

function prevQuotes() {
  if (currQuotes > 0) {
    currQuotes--;
  } else {
    currQuotes = Images.length - 1;
  }
  img.src = Images[currQuotes];
}
