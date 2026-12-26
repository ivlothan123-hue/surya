
function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("active");
    });
});

// Fan button interaction
let fanCount = 0;

function showLove() {
    fanCount++;

    document.getElementById("fanMessage").innerHTML =
        "🔥 " + fanCount +
        " FAN LOVE! SURIYA FOREVER ❤️";
}

// Welcome message in console
console.log("Welcome to the Suriya Fan Page!");
