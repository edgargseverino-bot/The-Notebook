import { auth } from "./firebase.js";
import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";


const form = document.querySelector('#login-form');
const emailInput = document.querySelector('#email-login');
const passwordInput = document.querySelector('#password-login');
const errorMessage = document.querySelector("#error-message-login");
const modal = document.querySelector("#auth-modal");
form.addEventListener('submit', async(event)=>{
    event.preventDefault();

    
    const password = passwordInput.value;
    const email = emailInput.value;


    try{

        await signInWithEmailAndPassword(
            auth, email, password
        );
        modal.classList.remove("show");


    } 
    catch (error) {
        
        if (error.code === "auth/invalid-credential") {
            errorMessage.textContent = "Incorrect email or password.";
        } else if (error.code === "auth/invalid-email") {
            errorMessage.textContent = "Please enter a valid email address.";
        } else if (error.code === "auth/user-disabled") {
            errorMessage.textContent = "This account has been disabled.";
        } else {
            errorMessage.textContent = "Unable to sign in. Please try again.";
        }
    }
})