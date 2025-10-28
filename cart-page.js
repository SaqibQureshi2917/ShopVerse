function renderCart() {
    const cart = getCart();
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartContent = document.getElementById('cart-content');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }
    
    emptyCart.style.display = 'none';
    cartContent.style.display = 'block';
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const cartItemCard = createCartItemCard(item);
        cartItemsContainer.appendChild(cartItemCard);
    });
    
    updateCartSummary();
}

function createCartItemCard(item) {
    const card = document.createElement('div');
    card.className = 'card cart-item-card mb-3';
    card.innerHTML = `
        <div class="card-body">
            <div class="row align-items-center">
                <div class="col-md-2 text-center">
                    <img src="${item.image}" class="cart-item-image" alt="${item.title}">
                </div>
                <div class="col-md-4">
                    <h6 class="mb-1">${item.title}</h6>
                    <p class="text-success mb-0 fw-bold">$${item.price.toFixed(2)}</p>
                </div>
                <div class="col-md-3">
                    <div class="quantity-controls justify-content-center">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                </div>
                <div class="col-md-2 text-center">
                    <p class="mb-0 fw-bold">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div class="col-md-1 text-center">
                    <button class="btn btn-danger btn-sm" onclick="deleteItem(${item.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                            <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
    return card;
}

function increaseQuantity(productId) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
        updateQuantity(productId, item.quantity + 1);
        renderCart();
    }
}

function decreaseQuantity(productId) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
        if (item.quantity > 1) {
            updateQuantity(productId, item.quantity - 1);
        } else {
            if (confirm('Remove this item from cart?')) {
                removeFromCart(productId);
            }
        }
        renderCart();
    }
}

function deleteItem(productId) {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
        removeFromCart(productId);
        renderCart();
    }
}

function updateCartSummary() {
    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const shipping = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + tax + shipping;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});
