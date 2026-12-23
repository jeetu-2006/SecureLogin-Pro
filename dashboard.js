// ========================================
// SecureLogin Pro - Dashboard JavaScript
// ========================================

// 1. Check User Login Session
const loggedInUser = sessionStorage.getItem("loggedInUser");

if (!loggedInUser) {
    window.location.replace("index.html");
}

// 2. Get Registered Users
const users = JSON.parse(localStorage.getItem("secureUsers")) || [];

const currentUser = users.find(
    user => user.email === loggedInUser
);

// 3. Verify User
if (!currentUser) {
    sessionStorage.removeItem("loggedInUser");
    window.location.replace("index.html");
}

// 4. Helper Function
function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

// 5. Display User Information
if (currentUser) {

    const name = currentUser.name || "User";
    const email = currentUser.email || "Not available";

    const firstLetter = name.charAt(0).toUpperCase();

    setText("sidebarName", name);
    setText("welcomeName", name);
    setText("profileName", name);
    setText("profileEmail", email);

    setText("detailName", name);
    setText("detailEmail", email);

    setText("sidebarAvatar", firstLetter);
    setText("topbarAvatar", firstLetter);
    setText("profileAvatar", firstLetter);

    // Member Since
    if (currentUser.createdAt) {
        const memberDate = new Date(currentUser.createdAt);

        if (!isNaN(memberDate.getTime())) {
            setText(
                "memberSince",
                memberDate.toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric"
                })
            );
        } else {
            setText("memberSince", "Recently");
        }
    } else {
        setText("memberSince", "Recently");
    }
}

// 6. Logout Function
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {
            sessionStorage.removeItem("loggedInUser");
            window.location.replace("index.html");
        }
    });
}

// 7. Dark Mode
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.body.classList.toggle(
        "dark-mode",
        theme === "dark"
    );

    if (themeToggle) {
        themeToggle.textContent =
            theme === "dark" ? "☀" : "☾";

        themeToggle.title =
            theme === "dark" ? "Light Mode" : "Dark Mode";
    }
}

// Load Saved Theme
const savedTheme = localStorage.getItem("secureTheme") || "light";

applyTheme(savedTheme);

// Toggle Theme
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        const isDark = document.body.classList.contains("dark-mode");

        const newTheme = isDark ? "light" : "dark";

        localStorage.setItem("secureTheme", newTheme);

        applyTheme(newTheme);
    });
}

// 8. Active Navigation
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });

});

// 9. Welcome Message
const currentHour = new Date().getHours();

let greeting = "Good Evening";

if (currentHour < 12) {
    greeting = "Good Morning";
} else if (currentHour < 17) {
    greeting = "Good Afternoon";
}

setText("greetingText", greeting);

console.log("SecureLogin Pro Dashboard Loaded Successfully!");
