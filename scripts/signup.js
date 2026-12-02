import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    updateProfile,
    signOut
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";


const form = document.querySelector("#signup-form");
const name = document.querySelector("#name-signup");
const email = document.querySelector("#email-signup");
const password = document.querySelector("#password-signup");
const confirmPassword = document.querySelector("#confirm-password-signup");
const errorMessage = document.querySelector("#error-message-signup");


form.addEventListener("submit", async (event) => {
    // we are preventing tha the page reload or do their default event
    event.preventDefault();

    const nameInput = name.value;
    const emailInput = email.value;
    const passwordInput = password.value;
    const confirmPasswordInput = confirmPassword.value;

    if (passwordInput !== confirmPasswordInput) {
        errorMessage.textContent = "Passwords do not match.";
        return;
    }
    /*Sí. try...catch es una forma de manejar errores en JavaScript.
     Es especialmente útil ahora que estás trabajando con Firebase, 
     porque una operación como crear una cuenta puede fallar.*/
     
    // "Intenta ejecutar este código."
     try{
        // We are creating a user in firebase using email, password
        const userCredential = await createUserWithEmailAndPassword(auth, emailInput, passwordInput);
        // We are changing the firebase name with the nameInput
        await updateProfile(userCredential.user, {
        displayName: nameInput});
        await signOut(auth);
        signupContent.classList.add("hidden");
        loginContent.classList.remove("hidden");

        form.reset();
    }

    // "Si algo dentro de try produce un error, ejecuta este código."
     catch (error) {
    // error.code shows us what is the error code
        if (error.code === "auth/email-already-in-use") {
            // preventing we have the email already.
            errorMessage.textContent = "This email is already registered.";

        } else if (error.code === "auth/weak-password") {
            errorMessage.textContent = "Password is too weak.";

        } else if (error.code === "auth/invalid-email") {
            errorMessage.textContent = "Please enter a valid email.";

        } else {
            errorMessage.textContent = "Something went wrong. Please try again.";
        }
    }

});