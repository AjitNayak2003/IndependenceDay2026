/* =========================
   BACKGROUND PARTICLES
========================= */

const particleContainer =
    document.getElementById("particles");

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


/* =========================
   ELEMENTS
========================= */

const registerForm =
    document.getElementById("registerForm");

const message =
    document.getElementById("message");

const password =
    document.getElementById("password");

const confirmPassword =
    document.getElementById("confirmPassword");

const strengthBar =
    document.getElementById("strengthBar");

const strengthText =
    document.getElementById("strengthText");

const passwordMatch =
    document.getElementById("passwordMatch");

const registerButton =
    document.getElementById("registerButton");

const buttonText =
    document.getElementById("buttonText");

const buttonArrow =
    document.getElementById("buttonArrow");


/* =========================
   SHOW / HIDE PASSWORD
========================= */

function setupPasswordToggle(
    input,
    button
) {

    button.addEventListener(
        "click",
        function() {

            if (input.type === "password") {

                input.type = "text";

                button.textContent = "🙈";

            } else {

                input.type = "password";

                button.textContent = "👁";
            }

        }
    );
}


setupPasswordToggle(
    password,
    document.getElementById(
        "passwordToggle"
    )
);


setupPasswordToggle(
    confirmPassword,
    document.getElementById(
        "confirmPasswordToggle"
    )
);


/* =========================
   PASSWORD STRENGTH
========================= */

password.addEventListener(
    "input",
    function() {

        const value =
            password.value;

        let score = 0;


        if (value.length >= 6) {
            score++;
        }

        if (value.length >= 10) {
            score++;
        }

        if (/[A-Z]/.test(value)) {
            score++;
        }

        if (/[0-9]/.test(value)) {
            score++;
        }

        if (/[^A-Za-z0-9]/.test(value)) {
            score++;
        }


        if (value.length === 0) {

            strengthBar.style.width =
                "0%";

            strengthText.textContent =
                "Password strength";

        } else if (score <= 2) {

            strengthBar.style.width =
                "35%";

            strengthText.textContent =
                "Weak password";

            strengthText.style.color =
                "#ff5555";

        } else if (score <= 4) {

            strengthBar.style.width =
                "70%";

            strengthText.textContent =
                "Medium password";

            strengthText.style.color =
                "#ffb347";

        } else {

            strengthBar.style.width =
                "100%";

            strengthText.textContent =
                "Strong password";

            strengthText.style.color =
                "#5fd35f";
        }


        checkPasswordMatch();
    }
);


/* =========================
   CONFIRM PASSWORD
========================= */

confirmPassword.addEventListener(
    "input",
    checkPasswordMatch
);


function checkPasswordMatch() {

    if (!confirmPassword.value) {

        passwordMatch.textContent =
            "";

        return;
    }


    if (
        password.value ===
        confirmPassword.value
    ) {

        passwordMatch.textContent =
            "✓ Passwords match";

        passwordMatch.style.color =
            "#5fd35f";

    } else {

        passwordMatch.textContent =
            "✕ Passwords do not match";

        passwordMatch.style.color =
            "#ff5555";
    }
}


/* =========================
   REGISTER FORM
========================= */

registerForm.addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();


        const username =
            document.getElementById(
                "username"
            ).value.trim();


        const email =
            document.getElementById(
                "email"
            ).value.trim();


        const passwordValue =
            password.value;


        const confirmPasswordValue =
            confirmPassword.value;


        /* =========================
           VALIDATION
        ========================= */

        if (
            !username ||
            !email ||
            !passwordValue ||
            !confirmPasswordValue
        ) {

            message.textContent =
                "Please fill all fields.";

            message.style.color =
                "#ff5555";

            return;
        }


        if (
            passwordValue !==
            confirmPasswordValue
        ) {

            message.textContent =
                "Passwords do not match.";

            message.style.color =
                "#ff5555";

            return;
        }


        if (passwordValue.length < 6) {

            message.textContent =
                "Password must contain at least 6 characters.";

            message.style.color =
                "#ff5555";

            return;
        }


        /* =========================
           LOADING STATE
        ========================= */

        registerButton.disabled =
            true;

        registerButton.classList.add(
            "loading"
        );

        buttonText.textContent =
            "CREATING ACCOUNT";

        buttonArrow.textContent =
            "...";


        message.textContent =
            "Creating your account...";

        message.style.color =
            "#ffb347";


        /* =========================
           REGISTER API
        ========================= */

        try {

            const response =
                await fetch(
                    "/api/auth/register",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            username:
                                username,

                            email:
                                email,

                            password:
                                passwordValue

                        })
                    }
                );


            const data =
                await response.json();


            /* =========================
               SUCCESS
            ========================= */

            if (response.ok) {

                message.textContent =
                    "✓ Account created successfully!";

                message.style.color =
                    "#5fd35f";


                buttonText.textContent =
                    "SUCCESS";

                buttonArrow.textContent =
                    "✓";


                setTimeout(() => {

                    window.location.href =
                        "login.html";

                }, 1200);

            }


            /* =========================
               ERROR
            ========================= */

            else {

                message.textContent =
                    data.message ||
                    "Registration failed.";

                message.style.color =
                    "#ff5555";


                registerButton.disabled =
                    false;

                registerButton.classList.remove(
                    "loading"
                );

                buttonText.textContent =
                    "CREATE ACCOUNT";

                buttonArrow.textContent =
                    "→";
            }


        } catch (error) {

            console.error(error);

            message.textContent =
                "Unable to connect to server.";

            message.style.color =
                "#ff5555";


            registerButton.disabled =
                false;

            registerButton.classList.remove(
                "loading"
            );

            buttonText.textContent =
                "CREATE ACCOUNT";

            buttonArrow.textContent =
                "→";
        }

    }
);