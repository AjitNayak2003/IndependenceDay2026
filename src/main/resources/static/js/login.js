/* =========================
   BACKGROUND PARTICLES
========================= */

const particleContainer =
    document.getElementById("particles");

if (particleContainer) {

    for (let i = 0; i < 60; i++) {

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
}


/* =========================
   ELEMENTS
========================= */

const loginForm =
    document.getElementById("loginForm");

const message =
    document.getElementById("message");

const email =
    document.getElementById("email");

const password =
    document.getElementById("password");

const loginButton =
    document.getElementById("loginButton");

const buttonText =
    document.getElementById("buttonText");

const buttonArrow =
    document.getElementById("buttonArrow");

const passwordToggle =
    document.getElementById("passwordToggle");


/* =========================
   SHOW / HIDE PASSWORD
========================= */

if (passwordToggle) {

    passwordToggle.addEventListener(
        "click",
        function () {

            if (password.type === "password") {

                password.type = "text";

                passwordToggle.textContent =
                    "🙈";

            } else {

                password.type = "password";

                passwordToggle.textContent =
                    "👁";
            }
        }
    );
}


/* =========================
   LOGIN FORM
========================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            /* =========================
               GET VALUES
            ========================= */

            const emailValue =
                email.value.trim();

            const passwordValue =
                password.value;


            /* =========================
               VALIDATION
            ========================= */

            if (!emailValue ||
                !passwordValue) {

                showMessage(
                    "Please enter email and password.",
                    "#ff5555"
                );

                return;
            }


            /* =========================
               LOADING STATE
            ========================= */

            loginButton.disabled =
                true;

            loginButton.classList.add(
                "loading"
            );

            buttonText.textContent =
                "SIGNING IN";

            buttonArrow.textContent =
                "...";


            showMessage(
                "Checking your account...",
                "#ffb347"
            );


            /* =========================
               LOGIN API
            ========================= */

            try {

                const response =
                    await fetch(
                        "/api/auth/login",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            credentials: "include",

                            body: JSON.stringify({

                                email:
                                    emailValue,

                                password:
                                    passwordValue

                            })
                        }
                    );


                /* =========================
                   RESPONSE
                ========================= */

                let data = {};

                try {

                    data =
                        await response.json();

                } catch (error) {

                    console.log(
                        "Response has no JSON body."
                    );
                }


                console.log(
                    "Login response:",
                    response.status,
                    data
                );


                /* =========================
                   LOGIN SUCCESS
                ========================= */

                if (response.ok) {


                    /* SAVE JWT */

                    if (data.token) {

                        localStorage.setItem(
                            "jwtToken",
                            data.token
                        );
                    }


                    /* SUCCESS MESSAGE */

                    showMessage(
                        "✓ Login successful!",
                        "#5fd35f"
                    );


                    buttonText.textContent =
                        "WELCOME";

                    buttonArrow.textContent =
                        "✓";


                    /* =========================
                       GO TO PROFILE
                    ========================= */

                    setTimeout(
                        function () {

                            console.log(
                                "Redirecting to profile.html"
                            );

                            window.location.replace(
                                "/profile.html"
                            );

                        },
                        700
                    );


                    return;
                }


                /* =========================
                   LOGIN FAILED
                ========================= */

                let errorMessage =
                    "Invalid email or password.";


                if (data.message) {

                    errorMessage =
                        data.message;

                } else if (
                    response.status === 401
                ) {

                    errorMessage =
                        "Invalid email or password.";

                } else if (
                    response.status === 403
                ) {

                    errorMessage =
                        "Access denied.";

                } else if (
                    response.status >= 500
                ) {

                    errorMessage =
                        "Server error. Please try again.";
                }


                showMessage(
                    errorMessage,
                    "#ff5555"
                );


                resetLoginButton();


            } catch (error) {

                console.error(
                    "Login error:",
                    error
                );


                showMessage(
                    "Unable to connect to server.",
                    "#ff5555"
                );


                resetLoginButton();
            }

        }
    );
}


/* =========================
   MESSAGE HELPER
========================= */

function showMessage(
    text,
    color
) {

    if (!message) {
        return;
    }

    message.textContent =
        text;

    message.style.color =
        color;
}


/* =========================
   RESET LOGIN BUTTON
========================= */

function resetLoginButton() {

    if (loginButton) {

        loginButton.disabled =
            false;

        loginButton.classList.remove(
            "loading"
        );
    }


    if (buttonText) {

        buttonText.textContent =
            "LOGIN";
    }


    if (buttonArrow) {

        buttonArrow.textContent =
            "→";
    }
}


/* =========================
   FORGOT PASSWORD
========================= */

const forgotPassword =
    document.getElementById(
        "forgotPassword"
    );


if (forgotPassword) {

    forgotPassword.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            showMessage(
                "Password recovery will be available soon.",
                "#ffb347"
            );
        }
    );
}


/* =========================
   REGISTER
========================= */

const registerLink =
    document.getElementById(
        "registerLink"
    );


if (registerLink) {

    registerLink.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            window.location.href =
                "register.html";
        }
    );
}