import { signupUser, loginUser } from "../services/userApi.js";

export function initLandingPage() {

    const dropDowns = document.querySelectorAll(".dropdown");

    dropDowns.forEach(dropDown => {
        const link = dropDown.querySelector("a");
        const card = dropDown.querySelector(".card");

        link.addEventListener("click", (e) => {
            e.preventDefault();
            dropDowns.forEach(d => {
                if (d !== dropDown) d.querySelector(".card").style.display = "none";
            });
            card.style.display = card.style.display === "block" ? "none" : "block";
        });
    });

    // ================= LOGIN =================
    const loginForm = document.getElementById("loginForm");
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
            await loginUser({ email, password });

            localStorage.setItem("isLoggedIn", "true");
            alert("Login Successfully");

            updateAuthUI();   // 🔥 ADD THIS

        } catch (err) {
            alert("Login failed");
        }
    });

    // ================= SIGNUP =================
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const name = signupUsername.value;
            const email = signupEmail.value;
            const password = signupPassword.value;

            if (!name || !email || !password) {
                alert("Please fill all fields");
                return;
            }

            try {
                await signupUser({ name, email, password });
                alert("Signup Successfully 🎉 Please login");
            } catch {
                alert("Signup failed");
            }
        });
    }

    // ================= PROTECTED LINKS =================
    const memberLink = document.getElementById("memberLink");
    const transactionLink = document.getElementById("transactionLink");
    const bookLink = document.getElementById("bookLink");

    function protectLink(link, targetPage) {
        if (!link) return;

        link.addEventListener("click", (e) => {
            e.preventDefault();

            if (localStorage.getItem("isLoggedIn") !== "true") {
                alert("Please login first 🔐");
            } else {
                window.location.href = targetPage;
            }
        });
    }

    protectLink(memberLink, "member.html");
    protectLink(transactionLink, "transaction.html");
    protectLink(bookLink, "bookPage.html");

    // ================= LOGOUT + UI CONTROL =================
    const logoutBtn = document.getElementById("logoutBtn");
    const loginDropdown = document.querySelectorAll(".dropdown")[0];
    const signupDropdown = document.querySelectorAll(".dropdown")[1];

    function updateAuthUI() {
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

        if (isLoggedIn) {
            logoutBtn.style.display = "inline-block";
            loginDropdown.style.display = "none";
            signupDropdown.style.display = "none";
        } else {
            logoutBtn.style.display = "none";
            loginDropdown.style.display = "inline-block";
            signupDropdown.style.display = "inline-block";
        }
    }

    // 🔁 Page load pe check
    updateAuthUI();

    // 🚪 Logout click
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("isLoggedIn");
            alert("Logged out successfully");
            updateAuthUI();
        });
    }
}
