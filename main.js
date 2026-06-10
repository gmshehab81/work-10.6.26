const form = document.getElementById("registrationForm");

// Demo unique email list
const existingEmails = [
    "admin@gmail.com",
    "user@gmail.com",
    "test@gmail.com"
];

form.addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("mobileError").innerText = "";
    document.getElementById("passwordError").innerText = "";

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value.trim();

    // Name Validation
    const nameRegex = /^[A-Za-z\s]+$/;

    if(!nameRegex.test(name)){
        document.getElementById("nameError").innerText =
        "Name cannot contain numbers or special characters";
        isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){
        document.getElementById("emailError").innerText =
        "Invalid email format";
        isValid = false;
    }
    else if(existingEmails.includes(email.toLowerCase())){
        document.getElementById("emailError").innerText =
        "Email already exists";
        isValid = false;
    }

    // Bangladeshi Mobile Validation
    const mobileRegex = /^(\+8801|8801|01)[3-9]\d{8}$/;

    if(!mobileRegex.test(mobile)){
        document.getElementById("mobileError").innerText =
        "Enter a valid Bangladeshi mobile number";
        isValid = false;
    }

    // Password Validation
    const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if(!passwordRegex.test(password)){
        document.getElementById("passwordError").innerText =
        "Password must contain uppercase, lowercase, number and special character";
        isValid = false;
    }

    if(isValid){

        existingEmails.push(email.toLowerCase());

        alert("Registration Successful!");

        form.reset();
    }

});