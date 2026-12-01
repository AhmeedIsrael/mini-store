
// 1. PRODUCT INVENTORY
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 25.00,
        image: "https://placehold.co/300x200"
    },
    {
        id: 2,
        name: "Smartwatch",
        price: 40.00,
        image: "https://placehold.co/300x200"
    },
    {
        id: 3,
        name: "Sneakers",
        price: 60.00,
        image: "https://placehold.co/300x200"
    }
];


// 2. SELECT HTML ELEMENTS AND INITIALISE CART
const productList = document.getElementById("product-list");
productList.innerHTML = "";

let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotals = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

function saveCart() {
    localStorage.setItem("shoppingCart", JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem("shoppingCart");

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// 3. CART RENDERING FUNCTION
function renderCart() {
    cartItems.innerHTML = "";
    

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }
        else { cart.forEach (function(item, index) {
            const cartItem = document.createElement("div");

            const itemName = document.createElement("span");
            itemName.textContent = `${item.name} * ${item.quantity}`;
            cartItem.appendChild(itemName);

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.addEventListener("click", function() {
                cart.splice(index, 1);   
                saveCart();
                renderCart();
            });

            const plusButton = document.createElement("button");
            plusButton.textContent = "+";
            plusButton.addEventListener("click", function() {
                cart[index].quantity += 1;
                saveCart();
                renderCart();
            });

            const minusButton = document.createElement("button");
            minusButton.textContent = "-";
            minusButton.addEventListener("click", function() {
                cart[index].quantity -= 1;
                    if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
                saveCart();
                renderCart();
            });
            
            cartItem.appendChild(plusButton);
            cartItem.appendChild(minusButton);
            cartItem.appendChild(removeButton);
            cartItems.appendChild(cartItem);
        });
        
    }
  // Update Clear Cart button visibility
clearCartButton.hidden = cart.length === 0;

    
        
    
    // UPDATE CART COUNT
    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = `Cart: ${totalItems} items`;

    // CALCULATE AND UPDATE CART TOTAL
    let cartTotal = 0;

    cart.forEach(function(item) {
        cartTotal += item.price * item.quantity;
    });

    cartTotals.textContent = `Total: $${cartTotal.toFixed(2)}`;
}


function addToCart(product, quantity) {
    const existingProduct = cart.find(function(item) {
        return item.id === product.id;
    });

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    saveCart();
    renderCart();
}

// 4. DISPLAY PRODUCT CARDS
products.forEach(function(product) {
let selectedQuantity = 1;
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    productCard.appendChild(img);

    const h3 = document.createElement("h3");
    h3.textContent = product.name;
    productCard.appendChild(h3);

    const p = document.createElement("p");
    p.textContent = `$${product.price.toFixed(2)}`;
    productCard.appendChild(p);

    const quantityControls = document.createElement("div");
        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";
        decreaseButton.addEventListener("click", function() {
            if (selectedQuantity > 1) {
                selectedQuantity -= 1;
                quantityDisplay.textContent = selectedQuantity;
            }
        });

       const quantityDisplay = document.createElement("span");
        quantityDisplay.textContent = selectedQuantity;


        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.addEventListener("click", function() {
            selectedQuantity += 1;
            quantityDisplay.textContent = selectedQuantity;
        });

        quantityControls.appendChild(decreaseButton);
        quantityControls.appendChild(quantityDisplay);
        quantityControls.appendChild(increaseButton);

    productCard.appendChild(quantityControls);

    // ADD PRODUCT TO CART
    const button = document.createElement("button");
    button.textContent = "Add to Cart";
    productCard.appendChild(button);
    button.addEventListener("click", function() {
        addToCart(product, selectedQuantity);
        selectedQuantity = 1;
        quantityDisplay.textContent = selectedQuantity;
    });


    productList.appendChild(productCard);
});


//CLEAR CART FUNCTIONALITY
const cartControls = document.getElementById("cart-controls");
const clearCartButton = document.createElement("button");
clearCartButton.textContent = "Clear Cart";

cartControls.appendChild(clearCartButton);

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
}
clearCartButton.addEventListener("click", clearCart);

// LOAD SAVED CART
loadCart();

// INITIALISE CART DISPLAY
renderCart();