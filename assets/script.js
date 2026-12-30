document.addEventListener("DOMContentLoaded", function () {
    console.log("Matinox Project 4 Loaded!");

    const sections = document.querySelectorAll("section");

    sections.forEach(function (section) {
        section.addEventListener("click", function () {
            section.classList.toggle("active");
        });
    });
});