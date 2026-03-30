var img = document.getElementById("rickballoon");
var shopTheme = document.getElementById("shopTheme");
var isPlaying = false;

img.addEventListener("click", play);

function play() {
isPlaying ? shopTheme.pause() : shopTheme.play();
};

    shopTheme.onplaying = function() {
    isPlaying = true;
    img.src = "/images/willy.gif";
    };

    shopTheme.onpause = function() {
    isPlaying = false;
    img.src = "/images/hotairballoon.png";
    };