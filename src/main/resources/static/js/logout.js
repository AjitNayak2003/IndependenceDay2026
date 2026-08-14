/* =========================
   BACKGROUND PARTICLES
========================= */

const particleContainer =
    document.getElementById("particles");

for (let i = 0; i < 50; i++) {

    const particle =
        document.createElement("div");

    particle.classList.add("particle");

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.animationDuration =
        (5 + Math.random() * 10) + "s";

    particle.style.animationDelay =
        Math.random() * 8 + "s";

    particleContainer.appendChild(
        particle
    );
}


/* =========================
   LOGIN
========================= */

function goToLogin() {

    window.location.href =
        "login.html";
}