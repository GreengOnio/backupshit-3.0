const catButton = document.getElementById("catButton");
var splatSFX = document.getElementById("splatSFX");
var playSplat = false;

catButton.addEventListener("click", play);

function play() {
playSplat ? splatSFX.stop() : splatSFX.play();
};

    splatSFX.onplaying = function() {
    playSplat = true;
    catButton.src = "/images/willy.gif";
    };

    splatSFX.onpause = function() {
    playSplat = false;
    catButton.src = "/images/bagel.png";
    };