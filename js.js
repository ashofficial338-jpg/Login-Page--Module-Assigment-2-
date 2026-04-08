// TAB SWITCH
const signupTab = document.getElementById("signupTab");
const signinTab = document.getElementById("signinTab");
const signupForm = document.getElementById("signupForm");
const signinForm = document.getElementById("signinForm");

signupTab.onclick = () => {
    signupForm.classList.add("active");
    signinForm.classList.remove("active");
    signupTab.classList.add("active");
    signinTab.classList.remove("active");
};

signinTab.onclick = () => {
    signinForm.classList.add("active");
    signupForm.classList.remove("active");
    signinTab.classList.add("active");
    signupTab.classList.remove("active");
};

// PASSWORD TOGGLE
function togglePassword(id) {
    let input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

// ERROR FUNCTIONS
function showError(input, message) {
    const small = input.parentElement.nextElementSibling;
    small.innerText = message;
    input.classList.add("input-error");
}

function clearError(input) {
    const small = input.parentElement.nextElementSibling;
    small.innerText = "";
    input.classList.remove("input-error");
}

// SIGNUP VALIDATION
signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let city = document.getElementById("city");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");

    if (name.value === "") {
        showError(name, "Name required");
        valid = false;
    } else clearError(name);

    if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email.value)) {
        showError(email, "Invalid email");
        valid = false;
    } else clearError(email);

    if (!/^\d{10}$/.test(phone.value)) {
        showError(phone, "10 digits required");
        valid = false;
    } else clearError(phone);

    if (!/^[A-Za-z]+$/.test(city.value)) {
        showError(city, "Only letters allowed");
        valid = false;
    } else clearError(city);

    if (password.value.length < 8 || !/\d/.test(password.value)) {
        showError(password, "Min 8 chars + number");
        valid = false;
    } else clearError(password);

    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords mismatch");
        valid = false;
    } else clearError(confirmPassword);

    if (valid) {
        localStorage.setItem("email", email.value);
        localStorage.setItem("password", password.value);
        alert("Signup Successful!");
        signinTab.click();
    }
});

// SIGNIN VALIDATION
signinForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail");
    let password = document.getElementById("loginPassword");

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    let valid = true;

    if (email.value !== storedEmail) {
        showError(email, "Email not found");
        valid = false;
    } else clearError(email);

    if (password.value !== storedPassword) {
        showError(password, "Wrong password");
        valid = false;
    } else clearError(password);

    if (valid) {
        alert("Login Successful!");
        window.location.href = "travelapp.html";
    }
});