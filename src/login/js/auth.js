
// ==========================================
// LOGIN ELEMENTS
// ==========================================

const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");
const loginError = document.getElementById("login-error");


// ==========================================
// LOGIN VALIDATION
// ==========================================

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Demo credentials only
        const correctEmail = "admin";
        const correctPassword = "admin";

        const isValid =
            email.value.trim() === correctEmail &&
            password.value === correctPassword;

        if (isValid) {

            email.classList.remove("invalid");
            password.classList.remove("invalid");

            loginError.style.display = "none";
            window.location.href = "verify_account.html";

        } else {

            email.classList.add("invalid");
            password.classList.add("invalid");

            email.value = "";
            password.value = "";
            email.focus();

            loginError.style.display = "block";
        }
    });

    // Clear Login Errors
    email.addEventListener("input", function() {
        email.classList.remove("invalid");
        loginError.style.display = "none";
    });

    password.addEventListener("input", function() {
        password.classList.remove("invalid");
        loginError.style.display = "none";
    });
}

// ==========================================
// VERIFICATION ELEMENTS
// ==========================================

const verifyForm = document.getElementById("verifyForm");
const otpInputs = document.querySelectorAll(
    ".verification-inputs input"
);

const otpError = document.getElementById("verification-error");

const resendLink = document.getElementById("resend-link");
const resendMessage = document.getElementById("resend-message");


// ==========================================
// OTP INPUT MOVEMENT
// ==========================================

if (verifyForm) {
    otpInputs.forEach((input, index) => {
        input.addEventListener("focus", function() {
            input.placeholder = "";
            input.setSelectionRange(input.value.length, input.value.length);
        });
        input.addEventListener("blur", function() {
            if (!input.value) {
                input.placeholder = "-";
            }
        });

        input.addEventListener("input", function() {
            this.value = this.value.replace(/[^0-9]/g, "").slice(0, 1);

            this.classList.remove("invalid");
            otpError.style.display = "none";

            if (this.value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        // Backspace Navigation
        input.addEventListener("keydown", function(event) {

            if (
                event.key === "Backspace" &&
                !this.value &&
                index > 0
            ) {
                otpInputs[index - 1].focus();
            }
        });

        // Paste Complete OTP
        input.addEventListener("paste", function(event) {

            event.preventDefault();

            const pastedCode = event.clipboardData
                .getData("text")
                .replace(/[^0-9]/g, "")
                .slice(0, otpInputs.length);

            pastedCode.split("").forEach((digit, i) => {
                otpInputs[i].value = digit;
                otpInputs[i].classList.remove("invalid");
            });

            otpError.style.display = "none";

            const nextIndex = Math.min(
                pastedCode.length,
                otpInputs.length - 1
            );

            otpInputs[nextIndex].focus();
        });
    });

    // ======================================
    // OTP VERIFICATION
    // ======================================

    verifyForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const enteredOTP = Array.from(otpInputs)
            .map(input => input.value)
            .join("");

        // Temporary Demo OTP only
        const correctOTP = "1111";

        if (enteredOTP === correctOTP) {

            otpInputs.forEach(input => {
                input.classList.remove("invalid");
            });

            otpError.style.display = "none";
            window.location.href = "dashboard.html";

        } else {

            otpInputs.forEach(input => {
                input.classList.add("invalid");
            });

            otpError.style.display = "block";
        }
    });

    // ======================================
    // RESEND VERIFICATION CODE
    // ======================================

    let countdown = 0;
    let timer = null;

    resendLink.addEventListener("click", function(event) {

        event.preventDefault();

        if (countdown > 0) return;

        resendMessage.textContent =
            "A new verification code has been sent to your email.";

        countdown = 60;

        resendLink.style.pointerEvents = "none";
        resendLink.style.opacity = "0.5";

        resendLink.textContent = `Resend (${countdown}s)`;

        timer = setInterval(function() {

            countdown--;
            resendLink.textContent = `Resend (${countdown}s)`;

            if (countdown <= 0) {

                clearInterval(timer);
                timer = null;

                resendLink.textContent = "Resend";
                resendLink.style.pointerEvents = "auto";
                resendLink.style.opacity = "1";
            }
        }, 1000);
    });
}
