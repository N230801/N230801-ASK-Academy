
// ======================================
// ASK ACADEMY - JAVASCRIPT
// ======================================


// 1. CONTACT FORM VALIDATION

const contactForm = document.querySelector("#contact form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");


// Create a message area for form feedback
const feedback = document.createElement("p");

feedback.id = "form-feedback";
feedback.setAttribute("aria-live", "polite");

contactForm.appendChild(feedback);


// Make the name field mandatory
nameInput.required = true;


// Handle form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();


    // Clear previous feedback
    feedback.textContent = "";


    // Validate name
    if (name === "") {
        feedback.textContent = "Please enter your name.";
        nameInput.focus();
        return;
    }


    // Validate email
    if (email === "") {
        feedback.textContent = "Please enter your email.";
        emailInput.focus();
        return;
    }


    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
    }


    // Validate message
    if (message === "") {
        feedback.textContent = "Please enter your message.";
        messageInput.focus();
        return;
    }


    // Check minimum message length
    if (message.length < 10) {
        feedback.textContent =
            "Your message must contain at least 10 characters.";

        messageInput.focus();
        return;
    }


    // If all validations are successful
    feedback.textContent =
        "Thank you, " + name + "! Your message passed validation.";

    // Clear the form
    contactForm.reset();

});


// ======================================
// 2. NAVIGATION LINK FUNCTIONALITY
// ======================================

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigating to: " + link.textContent);

    });

});


// ======================================
// 3. COURSE BUTTON FUNCTIONALITY
// ======================================

const courseLinks = document.querySelectorAll(".course-card a");

courseLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        // Prevent the default # link behaviour
        event.preventDefault();

        const courseName =
            link.parentElement.querySelector("h3").textContent;

        alert("You selected: " + courseName +
              "\nCourse content will be available soon!");

    });

});


// BACKGROUND MUSIC CONTROLS

const backgroundMusic = document.getElementById("backgroundMusic");

const musicOn = document.getElementById("musicOn");

const musicOff = document.getElementById("musicOff");


// Play background music
musicOn.addEventListener("click", function () {

    backgroundMusic.play();

});


// Stop background music
musicOff.addEventListener("click", function () {

    backgroundMusic.pause();

});

// ALERT POPUP

const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", function () {
    alert("Welcome to ASK Academy!");
});

// CONFIRM POPUP

const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function () {

    let choice = confirm("Do you want to explore our courses?");

    if (choice) {
        alert("Great! Happy Learning!");
        window.location.href = "#courses";
    }
    else {
        alert("No problem! Explore whenever you are ready.");
    }

});