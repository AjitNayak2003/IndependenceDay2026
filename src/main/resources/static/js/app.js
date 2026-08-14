/* =========================
   BACKGROUND PARTICLES
========================= */

const particleContainer =
    document.getElementById("particles");

if (particleContainer) {

    for (let i = 0; i < 70; i++) {

        const particle =
            document.createElement("div");

        particle.classList.add("particle");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            (5 + Math.random() * 10) + "s";

        particle.style.animationDelay =
            Math.random() * 8 + "s";

        particleContainer.appendChild(particle);
    }
}


/* =========================
   ENTER INDIA
========================= */

function startJourney() {

    console.log("ENTER INDIA clicked");

    const hero =
        document.getElementById("hero");

    const celebration =
        document.getElementById("celebration");


    if (!hero || !celebration) {

        console.error(
            "Hero or celebration section not found"
        );

        return;
    }


    /* Start music after user click */

    if (music && music.paused) {

        music.play()
            .then(() => {

                localStorage.setItem(
                    "musicPlaying",
                    "true"
                );

                updateMusicButton();

            })
            .catch(error => {

                console.log(
                    "Music could not start:",
                    error
                );

            });
    }


    /* Hide opening screen */

    hero.style.display = "none";


    /* Show greeting */

    celebration.classList.add("show");


    /* Scroll to greeting */

    celebration.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });


    /* Load username */

    loadUserGreeting();
}


/* =========================
   LOAD USER GREETING
========================= */

async function loadUserGreeting() {

    const token =
        localStorage.getItem("jwtToken");


    if (!token) {

        window.location.href =
            "login.html";

        return;
    }


    try {

        const response =
            await fetch(
                "/api/user/profile",
                {
                    method: "GET",

                    headers: {
                        "Authorization":
                            "Bearer " + token
                    }
                }
            );


        if (response.status === 401 ||
            response.status === 403) {

            localStorage.removeItem(
                "jwtToken"
            );

            window.location.href =
                "login.html";

            return;
        }


        if (!response.ok) {

            throw new Error(
                "Profile request failed: " +
                response.status
            );
        }


        const user =
            await response.json();


        console.log(
            "Logged in user:",
            user
        );


        const nameDisplay =
            document.getElementById(
                "nameDisplay"
            );


        if (nameDisplay) {

            nameDisplay.textContent =
                user.username.toUpperCase();
        }


    } catch (error) {

        console.error(
            "Greeting error:",
            error
        );


        const nameDisplay =
            document.getElementById(
                "nameDisplay"
            );


        if (nameDisplay) {

            nameDisplay.textContent =
                "PATRIOT";
        }
    }
}


/* =========================
   DISCOVER OUR JOURNEY
========================= */

function showJourney() {

    const journey =
        document.getElementById("journey");


    if (!journey) {

        console.error(
            "Journey section not found"
        );

        return;
    }


    journey.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =========================
   BACK TO GREETING
========================= */

function goBackToGreeting() {

    const celebration =
        document.getElementById(
            "celebration"
        );


    if (!celebration) {

        console.error(
            "Celebration section not found"
        );

        return;
    }


    celebration.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =========================
   GO TO PROFILE
========================= */

function goToProfile() {

    window.location.href =
        "profile.html";
}


/* =========================
   BACKGROUND MUSIC
========================= */

const music =
    document.getElementById(
        "backgroundMusic"
    );

const musicButton =
    document.getElementById(
        "musicButton"
    );


if (music) {

    /* Restore previous position */

    const savedTime =
        localStorage.getItem(
            "musicTime"
        );


    if (savedTime) {

        music.currentTime =
            parseFloat(savedTime);
    }


    /* Restore playing state */

    const musicPlaying =
        localStorage.getItem(
            "musicPlaying"
        );


    if (musicPlaying === "true") {

        music.play()
            .then(() => {

                updateMusicButton();

            })
            .catch(() => {

                console.log(
                    "Browser waiting for user interaction."
                );
            });
    }


    /* Save current position */

    music.addEventListener(
        "timeupdate",
        function () {

            localStorage.setItem(
                "musicTime",
                music.currentTime
            );
        }
    );


    /* Update button */

    updateMusicButton();
}


/* =========================
   TOGGLE MUSIC
========================= */

function toggleMusic() {

    if (!music) {

        console.error(
            "Audio element not found"
        );

        return;
    }


    if (music.paused) {

        music.play()
            .then(() => {

                localStorage.setItem(
                    "musicPlaying",
                    "true"
                );

                updateMusicButton();

            })
            .catch(error => {

                console.error(
                    "Music play error:",
                    error
                );
            });

    } else {

        music.pause();

        localStorage.setItem(
            "musicPlaying",
            "false"
        );

        updateMusicButton();
    }
}


/* =========================
   MUSIC BUTTON
========================= */

function updateMusicButton() {

    if (!musicButton || !music) {

        return;
    }


    if (music.paused) {

        musicButton.textContent =
            "🔇";

    } else {

        musicButton.textContent =
            "🎵";
    }
}