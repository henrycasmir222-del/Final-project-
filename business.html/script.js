// HENIX DESIGN BUSINESS WEBSITE

// 1. Welcome message

console.log("Welcome to Henix Design!");

// 2. Highlight active navigation link

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {

if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
}

});

// 3. Contact form

const contactForm = document.getElementById("contactForm");

if (contactForm) {

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

        alert("Please complete all required fields.");

        return;

    }

    const phoneNumber = "2348050499767";

    const subject = document.getElementById("subject").value;

    const whatsappMessage =
        "Hello Henix Design!" +
        "\nName: " + name +
        "\nEmail: " + email +
        "\nSubject: " + subject +
        "\nMessage: " + message;

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});

}

// 4. Automatic footer year

document.querySelectorAll("footer").forEach(footer => {

const year = new Date().getFullYear();

footer.innerHTML = footer.innerHTML.replace("2026", year);

});