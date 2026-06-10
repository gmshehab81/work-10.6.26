// function updateDateTime(){
//     const now = new Date();
//     document.getElementById("bdTime").innerText= now.toLocaleString();
// }
// updateDateTime();
// setInterval(updateDateTime, 1000)

document.getElementById("myForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value.trim();

    // Regex Patterns
    let nameRegex = /^[A-Za-z ]{3,30}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mobileRegex = /^01[3-9]\d{8}$/;
    let passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let valid = true;

    // Name Validation
    if(!nameRegex.test(name)){
        document.getElementById("nameError").innerText =
        "Name must be 3-30 letters only";
        valid = false;
    }else{
        document.getElementById("nameError").innerText = "";
    }

    // Email Validation
    if(!emailRegex.test(email)){
        document.getElementById("emailError").innerText =
        "Enter a valid email address";
        valid = false;
    }else{
        document.getElementById("emailError").innerText = "";
    }

    // Mobile Validation
    if(!mobileRegex.test(mobile)){
        document.getElementById("mobileError").innerText =
        "Enter a valid Bangladeshi mobile number";
        valid = false;
    }else{
        document.getElementById("mobileError").innerText = "";
    }

    // Password Validation
    if(!passwordRegex.test(password)){
        document.getElementById("passwordError").innerText =
        "Password must contain uppercase, lowercase, number & special character";
        valid = false;
    }else{
        document.getElementById("passwordError").innerText = "";
    }

    if(valid){
        alert("Form Submitted Successfully!");
    }

});

// e-commerce

// let cartCount = 0;
// let totalPrice = 0;

// function addToCart(price){

//     cartCount++;
//     totalPrice += price;

//     document.getElementById("cartCount").innerText = cartCount;
//     document.getElementById("totalPrice").innerText = totalPrice;

//     alert("Product Added Successfully!");
// }

let cart = [];
let total = 0;

function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });

    total += price;

    document.getElementById("cartCount").innerText =
    cart.length;

    updateCart();

    // Popup Message
    showToast(name + " Added To Cart");
}

function updateCart(){

    let cartItems =
    document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(item => {

        cartItems.innerHTML += `
        <li class="list-group-item
        d-flex justify-content-between">

            <span>${item.name}</span>
            <span>৳ ${item.price}</span>

        </li>
        `;

    });

    document.getElementById("totalPrice").innerText =
    total;
}

function showToast(message){

    let toast =
    document.createElement("div");

    toast.className =
    "position-fixed top-0 end-0 m-3 alert alert-success";

    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    },2000);
}