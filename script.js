
// =======================================
// HALAL ACTS - SHOPPING BAG + IMAGE VIEWER
// PERSONALIZATION AND DESIGN ENABLED
// =======================================

"use strict";

// =======================================
// LOAD SAVED CART
// =======================================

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


// =======================================
// SAFE HTML
// =======================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}


// =======================================
// SAVE CART
// =======================================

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


// =======================================
// UPDATE BAG COUNT
// =======================================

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


// =======================================
// OPEN BAG
// =======================================

function showBag() {
    const bag = document.getElementById("bag-panel");

    if (bag) {
        bag.classList.add("open");
        renderBag();
    }
}


// =======================================
// CLOSE BAG
// =======================================

function closeBag() {
    const bag = document.getElementById("bag-panel");

    if (bag) {
        bag.classList.remove("open");
    }
}


// =======================================
// ADD PRODUCT
// =======================================

function addToBag(name, price, image, personalization = null) {

    let details = null;

    if (personalization && typeof personalization === "object") {
        details = {};

        Object.entries(personalization).forEach(([key, value]) => {
            details[key] = String(value ?? "").trim();
        });
    }

    const existing = cart.find(item =>
        item.name === name &&
        JSON.stringify(item.personalization || null) ===
        JSON.stringify(details)
    );

    if (existing) {
        existing.quantity = Number(existing.quantity || 0) + 1;
    } else {
        cart.push({
            name: name,
            price: Number(price) || 0,
            image: image || "",
            quantity: 1,
            personalization: details
        });
    }

    updateBag();
    showBag();
}


// =======================================
// CHANGE QUANTITY
// =======================================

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


// =======================================
// CLEAR BAG
// =======================================

function clearBag() {
    cart = [];
    updateBag();
    renderBag();
}


// =======================================
// CHECKOUT
// =======================================

function goToCheckout() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }

    window.location.href = "./checkout.html";
}


// =======================================
// DISPLAY PERSONALIZATION AND DESIGN
// =======================================

function personalizationHTML(details) {
    if (!details) return "";

    const labels = {
        brideName: "Bride",
        groomName: "Groom",
        nikkahDate: "Nikah Date",
        nikkahLocation: "Location",
        specialMessage: "Special Message",
        Design: "Selected Design"
    };

    const rows = Object.entries(details)
        .filter(([key, value]) => value !== "")
        .map(([key, value]) => `
            <div>
                <strong>${escapeHTML(labels[key] || key)}:</strong>
                ${escapeHTML(value)}
            </div>
        `)
        .join("");

    if (!rows) return "";

    return `
        <div style="
            font-size:11px;
            line-height:1.8;
            margin-top:8px;
            color:#806b48;
        ">
            <strong>Product Details</strong>
            ${rows}
        </div>
    `;
}


// =======================================
// DISPLAY SHOPPING BAG
// =======================================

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

        const imageHTML = item.image
            ? `<img
                src="${escapeHTML(item.image)}"
                alt="${escapeHTML(item.name)}"
            >`
            : "";

        return `
            <div class="bag-item">

                ${imageHTML}

                <div class="bag-item-details">

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>
                        Rs. ${price.toLocaleString("en-PK")}
                    </p>

                    ${personalizationHTML(item.personalization)}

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


// =======================================
// IMAGE VIEWER STYLES
// =======================================

function addImageViewerStyles() {
    if (document.getElementById("halal-image-viewer-styles")) return;

    const style = document.createElement("style");
    style.id = "halal-image-viewer-styles";

    style.textContent = `
        .gallery-main img,
        .main-image img,
        .main-product-image img,
        .product-main-image img,
        .art-image img,
        .file-design img {
            cursor: zoom-in;
        }

        #halal-image-viewer {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 100000;
            background: rgba(0,0,0,.94);
            align-items: center;
            justify-content: center;
            padding: 65px 55px;
        }

        #halal-image-viewer.open {
            display: flex;
        }

        #halal-image-viewer .viewer-image {
            max-width: 100%;
            max-height: 85vh;
            width: auto;
            height: auto;
            object-fit: contain;
            cursor: zoom-in;
            transition: transform .25s ease;
        }

        #halal-image-viewer .viewer-image.zoomed {
            transform: scale(1.7);
            cursor: zoom-out;
        }

        #halal-image-viewer .viewer-close,
        #halal-image-viewer .viewer-prev,
        #halal-image-viewer .viewer-next {
            position: absolute;
            border: 1px solid #c5a05e;
            background: #102c1d;
            color: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        #halal-image-viewer .viewer-close {
            top: 18px;
            right: 20px;
            width: 43px;
            height: 43px;
            font-size: 25px;
        }

        #halal-image-viewer .viewer-prev,
        #halal-image-viewer .viewer-next {
            top: 50%;
            width: 43px;
            height: 43px;
            font-size: 25px;
            transform: translateY(-50%);
        }

        #halal-image-viewer .viewer-prev {
            left: 12px;
        }

        #halal-image-viewer .viewer-next {
            right: 12px;
        }

        #halal-image-viewer .viewer-caption {
            position: absolute;
            bottom: 18px;
            left: 15px;
            right: 15px;
            color: white;
            text-align: center;
            font-family: Montserrat, sans-serif;
            font-size: 12px;
            letter-spacing: 1px;
        }

        @media(max-width:600px) {
            #halal-image-viewer {
                padding: 65px 42px;
            }

            #halal-image-viewer .viewer-image {
                max-height: 78vh;
            }

            #halal-image-viewer .viewer-prev {
                left: 4px;
            }

            #halal-image-viewer .viewer-next {
                right: 4px;
            }
        }
    `;

    document.head.appendChild(style);
}


// =======================================
// CREATE IMAGE VIEWER
// =======================================

let viewerImages = [];
let viewerIndex = 0;

function createImageViewer() {
    if (document.getElementById("halal-image-viewer")) return;

    const viewer = document.createElement("div");
    viewer.id = "halal-image-viewer";

    viewer.innerHTML = `
        <button type="button" class="viewer-close" aria-label="Close">×</button>
        <button type="button" class="viewer-prev" aria-label="Previous image">‹</button>
        <img class="viewer-image" alt="Product image">
        <button type="button" class="viewer-next" aria-label="Next image">›</button>
        <div class="viewer-caption"></div>
    `;

    document.body.appendChild(viewer);

    viewer.querySelector(".viewer-close").addEventListener("click", closeImageViewer);

    viewer.querySelector(".viewer-prev").addEventListener("click", function(event) {
        event.stopPropagation();
        showViewerImage(viewerIndex - 1);
    });

    viewer.querySelector(".viewer-next").addEventListener("click", function(event) {
        event.stopPropagation();
        showViewerImage(viewerIndex + 1);
    });

    viewer.querySelector(".viewer-image").addEventListener("click", function() {
        this.classList.toggle("zoomed");
    });

    viewer.addEventListener("click", function(event) {
        if (event.target === viewer) {
            closeImageViewer();
        }
    });
}


// =======================================
// GET IMAGE SOURCE
// =======================================

function getImageSource(element) {
    if (!element) return "";

    if (element.tagName === "IMG") {
        return element.currentSrc || element.src || "";
    }

    const image = element.querySelector("img");

    if (image) {
        return image.currentSrc || image.src || "";
    }

    const dataSource = element.getAttribute("data-image-url");

    if (dataSource) return dataSource;

    const background = window.getComputedStyle(element).backgroundImage;
    const match = background.match(/url\(["']?(.*?)["']?\)/);

    if (match && match[1]) {
        return match[1];
    }

    return "";
}


// =======================================
// COLLECT IMAGES FROM SAME PRODUCT
// =======================================

function getProductImages(element, selectedSource) {
    const product = element.closest("article, .product, .product-card") ||
        element.parentElement ||
        document;

    const sources = [];

    function addSource(source, alt) {
        if (!source) return;

        if (!sources.some(item => item.src === source)) {
            sources.push({
                src: source,
                alt: alt || "HALAL ACTS Product"
            });
        }
    }

    product.querySelectorAll("img").forEach(image => {
        addSource(
            image.currentSrc || image.src,
            image.alt
        );
    });

    product.querySelectorAll("[data-image-url]").forEach(item => {
        addSource(
            item.getAttribute("data-image-url"),
            item.getAttribute("aria-label")
        );
    });

    addSource(selectedSource, "HALAL ACTS Product");

    return sources;
}


// =======================================
// OPEN IMAGE VIEWER
// =======================================

function openImageViewer(element, source) {
    if (!source) return;

    createImageViewer();

    viewerImages = getProductImages(element, source);

    viewerIndex = viewerImages.findIndex(item => item.src === source);

    if (viewerIndex < 0) viewerIndex = 0;

    showViewerImage(viewerIndex);

    document.getElementById("halal-image-viewer").classList.add("open");
    document.body.style.overflow = "hidden";
}


// =======================================
// SHOW SELECTED IMAGE
// =======================================

function showViewerImage(index) {
    if (!viewerImages.length) return;

    viewerIndex =
        (index + viewerImages.length) % viewerImages.length;

    const viewer = document.getElementById("halal-image-viewer");

    if (!viewer) return;

    const image = viewer.querySelector(".viewer-image");

    image.classList.remove("zoomed");
    image.src = viewerImages[viewerIndex].src;
    image.alt = viewerImages[viewerIndex].alt;

    viewer.querySelector(".viewer-caption").textContent =
        `${viewerIndex + 1} / ${viewerImages.length}`;

    viewer.querySelector(".viewer-prev").style.display =
        viewerImages.length > 1 ? "flex" : "none";

    viewer.querySelector(".viewer-next").style.display =
        viewerImages.length > 1 ? "flex" : "none";
}


// =======================================
// CLOSE IMAGE VIEWER
// =======================================

function closeImageViewer() {
    const viewer = document.getElementById("halal-image-viewer");

    if (viewer) {
        viewer.classList.remove("open");
        viewer.querySelector(".viewer-image").classList.remove("zoomed");
    }

    document.body.style.overflow = "";
}


// =======================================
// IMAGE VIEWER CLICK EVENTS
// =======================================

function setupImageViewer() {
    addImageViewerStyles();
    createImageViewer();

    document.addEventListener("click", function(event) {

        const thumbnail = event.target.closest(
            ".thumbnail, .gallery-item, .product-thumb, .gallery button"
        );

        if (thumbnail) {
            const thumbnailImage = getImageSource(thumbnail);

            if (thumbnailImage) {
                openImageViewer(thumbnail, thumbnailImage);
            }

            return;
        }

        const mainImage = event.target.closest(
            ".gallery-main, .main-image, .main-product-image, .product-main-image, .art-image, .file-design"
        );

        if (!mainImage) return;

        const source = getImageSource(mainImage);

        if (source) {
            openImageViewer(mainImage, source);
        }
    });

    document.addEventListener("keydown", function(event) {
        const viewer = document.getElementById("halal-image-viewer");

        if (!viewer || !viewer.classList.contains("open")) return;

        if (event.key === "Escape") {
            closeImageViewer();
        }

        if (event.key === "ArrowRight") {
            showViewerImage(viewerIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showViewerImage(viewerIndex - 1);
        }
    });
}


// =======================================
// MAKE FUNCTIONS AVAILABLE TO HTML
// =======================================

window.addToBag = addToBag;
window.showBag = showBag;
window.closeBag = closeBag;
window.changeQuantity = changeQuantity;
window.clearBag = clearBag;
window.goToCheckout = goToCheckout;


// =======================================
// LOAD WHEN PAGE OPENS
// =======================================

document.addEventListener("DOMContentLoaded", function() {
    updateBag();
    renderBag();
    setupImageViewer();
});
