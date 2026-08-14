/* =========================
   CHECK LOGIN
========================= */

const token = localStorage.getItem("jwtToken");

if (!token) {

    window.location.href = "login.html";

}


/* =========================
   LOAD USER PROFILE
========================= */

async function loadProfile() {

    try {

        const response = await fetch(
            "/api/user/profile",
            {
                method: "GET",

                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );


        /* =========================
           NOT AUTHENTICATED
        ========================= */

        if (response.status === 401 ||
            response.status === 403) {

            localStorage.removeItem("jwtToken");

            window.location.href =
                "login.html";

            return;
        }


        /* =========================
           SERVER ERROR
        ========================= */

        if (!response.ok) {

            throw new Error(
                "Failed to load profile"
            );
        }


        /* =========================
           GET USER DATA
        ========================= */

        const user =
            await response.json();


        /* =========================
           DISPLAY USER INFORMATION
        ========================= */

        document.getElementById("username")
            .textContent =
            user.username;

        document.getElementById("email")
            .textContent =
            user.email;

        document.getElementById("role")
            .textContent =
            user.role;


    } catch (error) {

        console.error(
            "Profile loading error:",
            error
        );

    }
}


/* =========================
   HOME
========================= */

function goToHome() {

    window.location.href =
        "index.html";
}


/* =========================
   LOGOUT
========================= */

function logout() {

    // Remove JWT
    localStorage.removeItem("jwtToken");

    // Go to logout page
    window.location.href =
        "logout.html";
}


/* =========================
   LOAD PROFILE
========================= */

loadProfile();