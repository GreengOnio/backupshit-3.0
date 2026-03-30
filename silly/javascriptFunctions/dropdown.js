
// DROP DOWN MENU FOR PRODUCTS
var acc = document.getElementsByClassName("dropdown-button");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var dropdown_content = this.nextElementSibling;
    if (dropdown_content.style.maxHeight) {
      dropdown_content.style.maxHeight = null;
    } else {
      dropdown_content.style.maxHeight = dropdown_content.scrollHeight + "px";
    } 
  });
}