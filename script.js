function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully!");
});
