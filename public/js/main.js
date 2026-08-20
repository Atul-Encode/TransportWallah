// ===============================
// Sticky Navbar
// ===============================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 80) {

        navbar.classList.add("sticky");

    } else {

        navbar.classList.remove("sticky");

    }

});


// ===============================
// Scroll To Top
// ===============================

const scrollBtn = document.getElementById("scrollTopBtn");

if (scrollBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            scrollBtn.style.display = "block";

        } else {

            scrollBtn.style.display = "none";

        }

    });

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ===============================
// Mobile Menu
// ===============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

    document.querySelectorAll("#navLinks a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


// ===============================
// Authentication Navbar
// ===============================

function updateNavbar() {

    const navButtons = document.getElementById("navButtons");

    if (!navButtons) return;

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    // ===========================
    // User Logged In
    // ===========================

    if (token) {

        navButtons.innerHTML = `

            <span class="nav-user">
                ${user?.fullName || "User"}
            </span>

            <button
                id="logoutBtn"
                class="btn btn-primary">

                Logout

            </button>

        `;

        const logoutBtn = document.getElementById("logoutBtn");

        if (logoutBtn) {

            logoutBtn.addEventListener("click", async () => {

                try {

                    await fetch(
                        "http://localhost:5000/api/auth/logout",
                        {
                            method: "POST",
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );

                } catch (error) {

                    console.log("Logout API Error:", error);

                }

                // Remove local authentication data
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                alert("Logout Successful");

                window.location.href = "index.html";

            });

        }

    }

    // ===========================
    // User Logged Out
    // ===========================

    else {

        navButtons.innerHTML = `

            <a href="login.html" class="btn btn-outline">
                Login
            </a>

            <a href="signup.html" class="btn btn-primary">
                Register
            </a>

        `;

    }

}


// Run navbar authentication
document.addEventListener("DOMContentLoaded", updateNavbar);


// ===============================
// Reveal Animation
// ===============================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    const windowHeight = window.innerHeight;

    reveals.forEach((section) => {

        const top = section.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

window.addEventListener("load", revealSections);


// ===============================
// Statistics Counter
// ===============================

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function runCounter() {

    if (counterStarted) return;

    const statsSection = document.querySelector(".stats-section");

    if (!statsSection) return;

    const sectionTop = statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target = +counter.dataset.target;

            let count = 0;

            const increment = Math.ceil(target / 100);

            const updateCounter = () => {

                count += increment;

                if (count >= target) {

                    if (target === 10000) {

                        counter.innerText = "10K+";

                    } else if (target === 99) {

                        counter.innerText = "99%";

                    } else {

                        counter.innerText = target + "+";

                    }

                } else {

                    counter.innerText = count;

                    requestAnimationFrame(updateCounter);

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener("scroll", runCounter);

window.addEventListener("load", runCounter);


// ===============================
// Active Navigation Section
// ===============================

const sections = document.querySelectorAll("section[id], footer[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});