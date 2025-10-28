function renderOrderSummary() {
    const cart = getCart();
    const orderItemsContainer = document.getElementById('order-items');
    
    if (cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }
    
    orderItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item d-flex align-items-center gap-3';
        orderItem.innerHTML = `
            <img src="${item.image}" class="order-item-image" alt="${item.title}">
            <div class="flex-grow-1">
                <h6 class="mb-0" style="font-size: 0.9rem;">${item.title}</h6>
                <small class="text-muted">Qty: ${item.quantity}</small>
            </div>
            <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderItemsContainer.appendChild(orderItem);
    });
    
    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const shipping = 5.00;
    const total = subtotal + tax + shipping;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function handleCheckoutSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zip: document.getElementById('zip').value,
        paymentType: document.getElementById('paymentType').value,
        items: getCart(),
        total: getCartTotal() + (getCartTotal() * 0.1) + 5.00,
        orderDate: new Date().toISOString()
    };
    
    console.log('Order submitted:', formData);
    
    showSuccessModal();
}

function showSuccessModal() {
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
    
    let countdown = 3;
    const countdownElement = document.getElementById('countdown');
    
    const interval = setInterval(() => {
        countdown--;
        countdownElement.textContent = countdown;
        
        if (countdown <= 0) {
            clearInterval(interval);
            clearCart();
            window.location.href = 'index.html';
        }
    }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    renderOrderSummary();
    
    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
});
