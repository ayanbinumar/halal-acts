
// =======================================
// HALAL ACTS - SHOPPING BAG
// =======================================

"use strict";

// LOAD SAVED CART
let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("halalActsCart") || "[]"
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            item &&
            typeof item.name === "string" &&
            Number.isFinite(Number(item.price)) &&
            Number.isFinite(Number(item.quantity))
        );
    }
} catch (error) {
    cart = [];
}


// SAVE CART
function saveCart() {
    try {
        localStorage.setItem(
            "halalActsCart",
            JSON.stringify(cart)
        );
    } catch (error) {
        console.error("Could not save shopping bag:", error);
    }
}


// UPDATE BAG COUNT
function updateBag() {
    const count = document.getElementById("bag-count");

    const totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    if (count) {
        count.textContent = totalItems;
    }

    saveCart();
}


// OPEN BAG
function showBag() {
    const bag = document.getElementById("bag-panel");

    if (bag) {
        bag.classList.add("open");
        renderBag();
    }
}


// CLOSE BAG
function closeBag() {
    const bag = document.getElementById("bag-panel");

    if (bag) {
        bag.classList.remove("open");
    }
}


// ADD PRODUCT
function addToBag(name, price, image) {
    const existing = cart.find(
        item => item.name === name
    );

    if (existing) {
        existing.quantity = Number(existing.quantity || 0) + 1;
    } else {
        cart.push({
            name: name,
            price: Number(price) || 0,
            image: image || "",
            quantity: 1
        });
    }

    updateBag();
    showBag();
}


// CHANGE QUANTITY
function changeQuantity(index, amount) {
    if (!cart[index]) return;

    cart[index].quantity =
        Number(cart[index].quantity || 0) + Number(amount);

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateBag();
    renderBag();
}


// CLEAR BAG
function clearBag() {
    cart = [];
    updateBag();
    renderBag();
}


// CHECKOUT
function goToCheckout() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }

    window.location.href = "./checkout.html";
}


// DISPLAY SHOPPING BAG
function renderBag() {
    const message = document.getElementById("bag-message");

    if (!message) return;

    if (cart.length === 0) {
        message.innerHTML = `
            <p>Your bag is currently empty.</p>
        `;
        return;
    }

    let total = 0;

    const productsHTML = cart.map((item, index) => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;

        total += price * quantity;

        return `
            <div class="bag-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="bag-item-details">

                    <h3>${item.name}</h3>

                    <p>
                        Rs. ${price.toLocaleString("en-PK")}
                    </p>

                    <div class="quantity-controls">

                        <button
                            type="button"
                            onclick="changeQuantity(${index}, -1)">
                            −
                        </button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            onclick="changeQuantity(${index}, 1)">
                            +
                        </button>

                    </div>

                </div>

            </div>
        `;
    }).join("");

    message.innerHTML = productsHTML + `
        <div class="bag-total">
            <h3>
                Total: Rs. ${total.toLocaleString("en-PK")}
            </h3>
        </div>

        <button
            type="button"
            onclick="goToCheckout()"
            style="
                width:100%;
                padding:15px;
                margin-top:20px;
                background:#102c1d;
                color:white;
                border:1px solid #c5a05e;
                cursor:pointer;
                font-family:Montserrat,sans-serif;
            "
        >
            PROCEED TO CHECKOUT
        </button>

        <button
            type="button"
            onclick="clearBag()"
            style="
                width:100%;
                padding:12px;
                margin-top:10px;
                background:transparent;
                color:#102c1d;
                border:1px solid #c5a05e;
                cursor:pointer;
            "
        >
            CLEAR BAG
        </button>
    `;
}


// MAKE FUNCTIONS AVAILABLE TO HTML
window.addToBag = addToBag;
window.showBag = showBag;
window.closeBag = closeBag;
window.changeQuantity = changeQuantity;
window.clearBag = clearBag;
window.goToCheckout = goToCheckout;


// LOAD BAG WHEN PAGE OPENS
document.addEventListener("DOMContentLoaded", function() {
    updateBag();
    renderBag();
});
