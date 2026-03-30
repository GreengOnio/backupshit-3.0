//SAMPLE
const hamburgerMenu = document.querySelector(".hamburgerMenu");

const hideHamburgerMenu = document.querySelector(".hideHamburgerMenu");

hamburgerMenu.addEventListener("click", () => {
  hamburgerMenu.classList.toggle("active");
  hideHamburgerMenu.classList.toggle("active");
});


const closeButton = document.querySelector(".closeButton");

closeButton.addEventListener("click",() => {
  hamburgerMenu.classList.toggle("active");
  hideHamburgerMenu.classList.toggle("active");
});