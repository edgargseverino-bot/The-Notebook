



const header = document.querySelector('.header-section');

header.innerHTML = 

    `
        <nav class="navigation">
            <button id="menu" aria-label="Open navigation menu"></button>


            <div class="left-header">
                <img src="assets/images/note-logo.svg" alt="note-logo" class="note-logo">
                <h1>The NoteBook</h1>
            </div> 
            <button id="login-button" class="login">Log in</button>
            <div class="right-header">
                <ul>
                    <li><a data-id="home">Home</a></li>
                    <li><a data-id="letters">Letters</a></li>
                    <li><a data-id="about">About</a></li>
                    <li><a  data-id="favorite"><img src="assets/icons/favorite.svg" alt="favorite-logo" class="favorite-logo"></a></li>
                </ul>
            </div>
        </nav>
    `

const loginButton = document.querySelector("#login-button");
const modal = document.querySelector("#auth-modal");
const closeButton = document.querySelector("#close-modal");
const loginContent = document.querySelector('.login-content');
const signupContent = document.querySelector('.signup-content');
const signupButton = document.querySelector("#signup-button");
const backToLoginButton = document.querySelector("#back-to-login");

const hambmenu = document.getElementById('menu');
const nav = document.querySelector('.navigation');
const heading = document.querySelector('.header-section');

hambmenu.addEventListener('click',()=>{
    nav.classList.toggle('show');
	hambmenu.classList.toggle('show');
    heading.classList.toggle('show');

});

loginButton.addEventListener('click', () =>{
    loginContent.classList.remove("hidden");
    signupContent.classList.add("hidden");
    modal.classList.add('show');
});
closeButton.addEventListener('click', ()=>{
    modal.classList.remove('show');

})


modal.addEventListener('click', (event)=>{
    if(event.target == modal){
        modal.classList.remove("show");

    }
})


signupButton.addEventListener("click", () => {
    loginContent.classList.add("hidden");
    signupContent.classList.remove("hidden");
});

backToLoginButton.addEventListener("click", () => {
    signupContent.classList.add("hidden");
    loginContent.classList.remove("hidden");
});