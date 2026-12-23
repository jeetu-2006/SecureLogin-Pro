
// ======================================
// SECURELOGIN PRO - AUTHENTICATION
// ======================================

// Common message function
function showMessage(element, text, type) {
    if (!element) return;

    element.textContent = text;
    element.className = "message " + type;
}

// Get registered users
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("secureUsers")) || [];
    } catch {
        return [];
    }
}

// Save registered users
function saveUsers(users) {
    localStorage.setItem("secureUsers", JSON.stringify(users));
}

// Email validation
function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


// ======================================
// PASSWORD SHOW / HIDE
// ======================================

const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", () => {
        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";
        togglePassword.textContent = isHidden ? "Hide" : "Show";
    });
}


// ======================================
// SIGNUP PAGE
// ======================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    const message = document.getElementById("message");
    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");

    // Password strength checker
    passwordInput.addEventListener("input", () => {
        const password = passwordInput.value;

        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        const levels = [
            { text: "Password strength", color: "#ededf4", width: "0%", class: "" },
            { text: "Weak password", color: "#e74c3c", width: "20%", class: "weak" },
            { text: "Weak password", color: "#e74c3c", width: "40%", class: "weak" },
            { text: "Medium password", color: "#e6a23c", width: "60%", class: "medium" },
            { text: "Strong password", color: "#27ae60", width: "80%", class: "strong" },
            { text: "Very strong password", color: "#16845a", width: "100%", class: "very-strong" }
        ];

        const level = password.length === 0
            ? levels[0]
            : levels[score];

        strengthBar.style.width = level.width;
        strengthBar.style.background = level.color;

        strengthText.textContent = level.text;
        strengthText.className = level.class;
    });

    // Register new account
    signupForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = fullName.value.trim();
        const userEmail = email.value.trim().toLowerCase();
        const password = passwordInput.value;
        const confirm = confirmPassword.value;

        if (name.length < 2) {
            showMessage(message, "Please enter a valid full name.", "error");
            return;
        }

        if (!validEmail(userEmail)) {
            showMessage(message, "Please enter a valid email address.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage(message, "Password must contain at least 8 characters.", "error");
            return;
        }

        if (!/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/[0-9]/.test(password) ||
            !/[^A-Za-z0-9]/.test(password)) {

            showMessage(message, "Use uppercase, lowercase, number and special character.", "error");
            return;
        }

        if (password !== confirm) {
            showMessage(message, "Passwords do not match.", "error");
            return;
        }

        if (!terms.checked) {
            showMessage(message, "Please accept Terms & Conditions.", "error");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(
            user => user.email === userEmail
        );

        if (existingUser) {
            showMessage(message, "This email is already registered.", "error");
            return;
        }

        users.push({
            id: Date.now(),
            name: name,
            email: userEmail,
            password: password,
            createdAt: new Date().toISOString()
        });

        saveUsers(users);

        showMessage(message, "Account created successfully! Redirecting...", "success");

        signupForm.reset();

        strengthBar.style.width = "0%";
        strengthText.textContent = "Password strength";
        strengthText.className = "";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
    });
}


// ======================================
// LOGIN PAGE
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    const email = document.getElementById("email");
    const remember = document.getElementById("remember");
    const message = document.getElementById("message");

    // Load remembered email
    const savedEmail = localStorage.getItem("rememberedEmail");

    if (savedEmail) {
        email.value = savedEmail;
        remember.checked = true;
    }

    // Login functionality
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const userEmail = email.value.trim().toLowerCase();
        const password = passwordInput.value;

        if (!validEmail(userEmail)) {
            showMessage(message, "Enter a valid email address.", "error");
            return;
        }

        const users = getUsers();

        const user = users.find(
            item => item.email === userEmail &&
                    item.password === password
        );

        if (!user) {
            showMessage(message, "Invalid email or password.", "error");
            return;
        }

        // Demo login session
        sessionStorage.setItem("loggedInUser", user.email);

        if (remember.checked) {
            localStorage.setItem("rememberedEmail", user.email);
        } else {
            localStorage.removeItem("rememberedEmail");
        }

        showMessage(message, "Login successful! Redirecting...", "success");

        loginForm.reset();

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    });

    // Demo password recovery
    const forgotPassword = document.getElementById("forgotPassword");

    if (forgotPassword) {
        forgotPassword.addEventListener("click", (event) => {
            event.preventDefault();

            const userEmail = email.value.trim().toLowerCase();

            if (!userEmail) {
                showMessage(message, "Enter your registered email first.", "error");
                return;
            }

            const user = getUsers().find(
                item => item.email === userEmail
            );

            if (user) {
                showMessage(message, "Demo: Password reset requires backend email verification.", "success");
            } else {
                showMessage(message, "Email is not registered.", "error");
            }
        });
    }
}
