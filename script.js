//Hämta knapparna och popup-rutan 
const oppnaLogin = document.getElementById("oppna-login");
const stangLogin = document.getElementById("stang-login");
const loginOverlay = document.getElementById("login-overlay");

//Öppna popupen

oppnaLogin.addEventListener ("click", function() {
    loginOverlay.style.display = "flex";

});

//Stäng popup

stangLogin.addEventListener ("click", function() {
    loginOverlay.style.display = "none";

});