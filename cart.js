function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price, image) {
    let cart = getCart();

    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCart(cart);

    updateCartCount();

    alert("Produit ajouté au panier !");
}

function updateCartCount() {
    let cart = getCart();

    let total = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    let counter = document.getElementById("cart-count");

    if (counter) {
        counter.textContent = total;
    }
}

function displayCart() {
    let cart = getCart();

    let cartContainer = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    if (!cartContainer || !totalElement) return;

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div>
                    <h3>${item.name}</h3>
                    <p>${item.price} DH</p>

                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>

                    <button onclick="removeProduct(${index})">
                        Supprimer
                    </button>
                </div>
            </div>
        `;
    });

    totalElement.textContent = total + " DH";

    updateCartCount();
}

function changeQuantity(index, amount) {
    let cart = getCart();

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    displayCart();
}

function removeProduct(index) {
    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    displayCart();
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
    displayCart();
});