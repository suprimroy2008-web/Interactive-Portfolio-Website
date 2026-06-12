// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark-mode")
    );
});

if(localStorage.getItem("darkMode") === "true"){
    document.body.classList.add("dark-mode");
}

// Show Hide About

document.getElementById("showBtn")
.addEventListener("click", () => {

    const about = document.getElementById("about");

    if(about.style.display === "none"){
        about.style.display = "block";
    } else {
        about.style.display = "none";
    }
});

// Form Validation

document.getElementById("contactForm")
.addEventListener("submit", function(event){

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if(name === "" || email === ""){
        event.preventDefault();

        document.getElementById("error").textContent =
        "Please fill all fields";
    }
});

// Image Slider

const images = [
    "images/img1.jpg.png",
    "images/img2.jpg.png",
    "images/img3.jpg.png",
    "images/img4.jpg.png",
    "images/img5.jpg.png",
    "images/img6.jpg.png",
    "images/img7.jpg.png",
    "images/img8.jpg.png"
];

let current = 0;

function nextImage(){

    current = (current + 1) % images.length;

    document.getElementById("slider").src =
    images[current];
}

function prevImage(){

    current =
    (current - 1 + images.length) %
    images.length;

    document.getElementById("slider").src =
    images[current];
}