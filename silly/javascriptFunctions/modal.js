var loginModal = document.getElementById("loginModal");

var blockBackground = document.getElementById("loginContainer");

var openModal = document.getElementById("profileButton");

var closeLogin = document.getElementsByClassName("close-login")[0];

var loginButton = document.getElementById("login-button");

blockBackground.style.display = "none";

// When the user clicks on the button, open the modal
openModal.onclick = function() {
  loginModal.style.display = "block";
  blockBackground.style.display = "flex";
}

// When the user clicks on <span> (x), close the modal
closeLogin.onclick = function() {
loginModal.style.display = "none";
blockBackground.style.display = "none";
}

function validateLoginForm() {
  var input = document.forms["modal-content"].value;
  if (input == "") {
    alert("Name or Password must be filled out");
    return false;
  }else{
    //When user click log in button, close the model
    loginButton.onclick = function() {
    loginModal.style.display = "none";
    blockBackground.style.display = "none";
    }
  }
}

var signupModal = document.getElementById("loginModal");

var blockJoinBackground = document.getElementById("joinContainer");

var openjoinModal = document.getElementById("mailButton");

var billboardButton = document.getElementById("naviJoinButton");

var closeMailing = document.getElementsByClassName("close-mailing")[0];

var signupButton = document.getElementById("signup-button");

blockJoinBackground.style.display = "none";

// When the user clicks on the button, open the modal
openjoinModal.onclick = function() {
  signupModal.style.display = "block";
  blockJoinBackground.style.display = "flex";
}

billboardButton.onclick = function() {
  signupModal.style.display = "block";
  blockJoinBackground.style.display = "flex";
}

closeMailing.onclick = function() {
signupModal.style.display = "none";
blockJoinBackground.style.display = "none";
}

function validateSignUpForm() {
  let name = document.forms["mailingForm"]["nameinput"].value;
  let email = document.forms["mailingForm"]["emailinput"].value;
  if (name == "" || email == "") {
    alert("Name or Email must be filled out.");
    return false;
  }else{
    alert("You've been subscribed!");
  }
} 

function validateLoginForm() {
  let loginEmail = document.forms["loginForm"]["loginemail"].value;
  let password = document.forms["loginForm"]["passwordinput"].value;
  if (loginEmail == "" || password == "") {
    alert("Email or Password must be filled out.");
    return false;
  }else{
    alert("You've successfully loged in!");
  }
}