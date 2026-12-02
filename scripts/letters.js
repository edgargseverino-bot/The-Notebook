import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";


const lettersGrid= document.getElementById('letters-grid');
const querySnapshot = await getDocs(collection(db, "letters"));



querySnapshot.forEach((doc) => {
    const letter = doc.data();
    const article = document.createElement("article");

    article.innerHTML = 
    `
        <div class="letter-main">
            <img src="assets/images/pexels.webp" alt="image">
            <div class="grid-letter">
                <div class="grid-top">
                    <h2>${letter.title}</h2>
                    <p>${letter.recipient}</p>
                    <p>${letter.date}</p>
                    <div class="line"></div>
                    <p>${letter.message}</p>
                </div>
            </div>
            <div class="buttons">
                <button type="button" class="explore">heart</button>
                <button type="button" class="side-explore">Read Letter</button>
            </div>
        </div>

    `;
    lettersGrid.appendChild(article);

});
