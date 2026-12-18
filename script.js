// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function() {

        navMenu.classList.toggle("show");

    });

}


// BOOKING FORM VALIDATION

const bookingForm = document.querySelector("#booking form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        const phone = document.getElementById("phone").value;

        const date = document.getElementById("date").value;

        if (name.trim() === "" || phone.trim() === "" || date === "") {

            alert("Please complete all required fields.");

            return;

        }

        alert("Your booking details have been checked successfully!");

        bookingForm.reset();

    });

}
// HOMEPAGE IMAGE SLIDESHOW

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

if (slides.length > 0) {

    setInterval(function() {

        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");

    }, 4000);

}
