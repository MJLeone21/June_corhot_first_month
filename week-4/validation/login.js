const userNameInput = document.getElementById("userName");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("loginButton");
const message = document.getElementById("message");

let user = {
    userName: "admin",
    password: "1234"
}

localStorage.setItem("user", JSON.stringify(user));
let storedUser = JSON.parse(localStorage.getItem("user"));
console.log(storedUser.userName);

loginButton.addEventListener("click", function () {
    if (userNameInput.value === storedUser.userName && passwordInput.value === storedUser.password) {
        window.location.href = "admin.html"; // Redirect to admin page
        localStorage.setItem("isLoggedIn", "true"); // Set login status in local storage
    } else {
        message.textContent = "Invalid username or password.";
        message.className = "text-danger"; // Add a class for styling the message
    }

})