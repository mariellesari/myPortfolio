const frameImage =document.querySelector ("#frame");
const images =["1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"];

let currentImageIndex = 0;

frameImage.addEventListener("click", ()=>{
    currentImageIndex++; //+1

    if(currentImageIndex >=6) {
        currentImageIndex = 0;
    }
    frameImage.src = "images/" + images[currentImageIndex];
})