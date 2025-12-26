const slider = [
    "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=",
    "https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D",
    "https://www.shutterstock.com/image-photo/traveler-woman-arms-raised-triumph-260nw-2457990309.jpg"
];

let index = 0;

function showSlider() {
    let image = document.getElementById("sliderImg");
    image.src = slider[index];
}


function next() {
    index++;
    if (index > slider.length - 1) {
        index = 0;
    }
    showSlider(); 
}

function prev() {
    index--
    if(index <0){
        index = slider.length-1
    }

    showSlider();
        
}
showSlider();