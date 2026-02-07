import { initLandingPage } from "./js/pages/landingPage.js";
import { bookPage } from "./js/pages/bookPage.js";
import { initMemberPage } from "./js/pages/memberPage.js";
import { initTransactionPage } from "./js/pages/transaction.js";


document.addEventListener("DOMContentLoaded", () => {

    // Landing Page
    if (document.getElementById("loginForm")) {
        initLandingPage();
    }

    // Book Page
    if (document.querySelector("table")) {
        bookPage();
    }
    if (document.getElementById("memberForm")) {
        initMemberPage();
    }

    if (document.getElementById("transactionForm")) {
        initTransactionPage();
    }

});

