// ADD TO CART
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// LOAD CART
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartItems = document.getElementById("cartItems");
    let total = 0;

    if (!cartItems) return;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = item.name + " - " + item.price + " MMK ";

        let btn = document.createElement("button");
        btn.textContent = "Remove";
        btn.onclick = function () {
            removeItem(index);
        };

        li.appendChild(btn);
        cartItems.appendChild(li);
        total += item.price;
    });

    document.getElementById("total").textContent = "Total: " + total + " MMK";
}

// REMOVE ITEM
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// LOGIN
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email && password){
        localStorage.setItem("user", email);
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Fill all fields");
    }
}