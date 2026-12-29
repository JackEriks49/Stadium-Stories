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

//Funktion för att uppdatera statistiken 

function uppdateraStatistik(arenor) {

    //Räkna antal besök
    const antalArenor = arenor.length;

    //Räkna antal unika länder
     const antalLander = new Set (arenor.map(arena => arena.land)).size;

     //Hämta alla betyg 

     const betyg = arenor
     .map(arena => Number (arena.betyg))
     .filter (betyg => !isNaN(betyg));

     //Räkna ut snittbetyget 

     const snittbetyg = betyg.length > 0
     ? (betyg.reduce((summa, betyg) => summa + betyg, 0) / betyg.length).toFixed(1)
     : 0;

     document.getElementById("antal-arenor").textContent = antalArenor;
     document.getElementById("antal-lander").textContent = antalLander;
     document.getElementById("snittbetyg").textContent = snittbetyg;

     uppdateraStatistik([]);

}