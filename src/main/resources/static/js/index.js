/* =========================
   PERSONALIZED GREETING
========================= */

async function loadGreeting() {

    try {

        const response = await fetch(
            "/api/user/profile",
            {
                method: "GET",
                credentials: "include"
            }
        );


        if (response.status === 401 ||
            response.status === 403) {

            window.location.href =
                "login.html";

            return;
        }


        if (!response.ok) {

            throw new Error(
                "Unable to load profile"
            );
        }


        const user =
            await response.json();


        const welcomeName =
            document.getElementById(
                "welcomeName"
            );


        if (welcomeName) {

            welcomeName.textContent =
                user.username;
        }


    } catch (error) {

        console.error(
            "Greeting error:",
            error
        );

    }
}


/* =========================
   LOAD GREETING
========================= */

loadGreeting();