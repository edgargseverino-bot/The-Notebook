import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

const bottomSection = document.querySelector(".section-bottom");
const modal = document.querySelector("#auth-modal");
const navigation = document.querySelector(".navigation");

const loginButton = document.querySelector('#login-button');

onAuthStateChanged(auth, (user) => {

    bottomSection?.addEventListener("click", (event) => {

        const option = event.target.closest(".option-section");

        if (!option) return;

        if (!user) {
            modal.classList.add("show");
            return;
        };

        if (user) {
            loginButton.textContent = "Log out";
            loginButton.addEventListener('click', ()=>{signOut(auth);})
        } else {
            loginButton.textContent = "Log in";
        };

        if (option.dataset.id === "library") {
            window.location.href = "letters.html";

        } else if (option.dataset.id === "writer") {
            window.location.href = "writer.html";

        } else if (option.dataset.id === "favorites") {
            window.location.href = "favorites.html";
        }

    });

    navigation?.addEventListener("click", (event) => {

        const choice = event.target.closest(".right-header a");

        if (!choice) return;

        if (!user) {
            modal.classList.add("show");
            return;
        }

        if(choice.dataset.id === "letters"){
            window.location.href = "letters.html"
        }
        if (choice.dataset.id === "home") {
            window.location.href = "index.html"
        } else if (choice.dataset.id === "favorite") {
            window.location.href = "favorites.html";
        } else if (choice.dataset.id === "about") {
            window.location.href = "about.html";
        }
    })



});