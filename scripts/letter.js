import { db } from "./firebase.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";


const form = document.querySelector('#letter-form');


form.addEventListener('submit', async (event) => {
    event.preventDefault();

    console.log("Form submitted");

    const formData = new FormData(form);

    const letter = {
        title: formData.get('title'),
        recipient: formData.get('recipient'),
        date: formData.get('date'),
        message: formData.get('message'),
        file: formData.get('file')
    };

    console.log(letter);

    await addDoc(collection(db, "letters"), letter);
}); 

function convertToWebP(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();

        img.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            canvas.toBlob(
                (blob) => {
                    if (blob) {
                        resolve(blob);
                    } else {
                        reject(new Error("No se pudo convertir la imagen."));
                    }
                },
                "image/webp",
                0.8
            );
        };

        img.onerror = () => reject(new Error("No se pudo cargar la imagen."));

        img.src = URL.createObjectURL(file);
    });
}

const input = document.querySelector("#photo-input");

input.addEventListener("change", async () => {
    const file = input.files[0];

    await convertToWebP(file);
;
});