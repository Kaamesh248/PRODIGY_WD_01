const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll("nav ul a");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
    });
});

window.addEventListener("scroll", function() {
    let currentSection = "";

    document.querySelectorAll("header, section").forEach(function(section) {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    links.forEach(function(link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
});

links.forEach(function(link) {
    link.addEventListener("mouseenter", function() {
        link.style.color = "#38bdf8";
    });

    link.addEventListener("mouseleave", function() {
        link.style.color = "";
    });
});

window.addEventListener("resize", function() {
    if (window.innerWidth > 700) {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
    }
});
