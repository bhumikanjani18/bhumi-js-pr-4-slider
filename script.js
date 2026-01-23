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

let currImg = 0;
const img = document.getElementById("images");

function nextImg() {
  if (currImg < Images.length - 1) {
    currImg++;
  } else {
    currImg = 0;
  }
  
  img.src = Images[currImg];
}

setInterval(nextImg, 3000);

function prevImg() {
  if (currImg > 0) {
    currImg--;
  } else {
    currImg = Images.length - 1;
  }
  img.src = Images[currImg];
}
