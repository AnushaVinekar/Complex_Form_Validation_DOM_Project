const form = document.getElementById("form");
const password = document.getElementById("password");
const passwordMessage = document.getElementById("passwordMessage");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

e.preventDefault();

let pass = password.value;

let regex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])/;

if(pass.length < 8 || !regex.test(pass)){

passwordMessage.textContent =
"Password must contain uppercase, lowercase, number and special character";

passwordMessage.style.color="red";

}
else{

passwordMessage.textContent="Strong Password";
passwordMessage.style.color="green";

let name = document.getElementById("name").value;

successMessage.textContent =
"Welcome " + name + "! Registration Successful.";

}

});
function showPage(page){

document.getElementById("homePage").style.display="none";
document.getElementById("registerPage").style.display="none";
document.getElementById("aboutPage").style.display="none";

if(page==="home"){
document.getElementById("homePage").style.display="block";
}

if(page==="register"){
document.getElementById("registerPage").style.display="block";
}

if(page==="about"){
document.getElementById("aboutPage").style.display="block";
}

}