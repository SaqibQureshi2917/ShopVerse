let allProducts = [];
let currentProduct = null;

async function fetchProducts() {
    const loadingSpinner = document.getElementById('loading-spinner');
    const productsContainer = document.getElementById('products-container');
    
    try {
        loadingSpinner.style.display = 'block';
        productsContainer.innerHTML = '';
        
        const response = await fetch('https://fakestoreapi.com/products');
        const products = await response.json();
        
        allProducts = products;
        
        loadingSpinner.style.display = 'none';
        displayProducts(products);
    } catch (error) {
        loadingSpinner.style.display = 'none';
        productsContainer.innerHTML = `
            <div class="col-12 text-center">
                <div class="alert alert-danger">
                    <h4>Error loading products</h4>
                    <p>Please check your internet connection and try again.</p>
                    <button class="btn btn-primary" onclick="fetchProducts()">Retry</button>
                </div>
            </div>
        `;
        console.error('Error fetching products:', error);
    }
}

function displayProducts(products) {
    const productsContainer = document.getElementById('products-container');
    productsContainer.innerHTML = '';
    
    if (products.length === 0) {
        productsContainer.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-muted">No products found in this price range.</p>
            </div>
        `;
        return;
    }
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
}

function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 col-xl-3';
    
    const truncatedTitle = product.title.length > 50 
        ? product.title.substring(0, 50) + '...' 
        : product.title;
    
    col.innerHTML = `
        <div class="card product-card">
            <img src="${product.image}" class="card-img-top product-image" alt="${product.title}">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-info product-category mb-2">${product.category}</span>
                <h6 class="card-title">${truncatedTitle}</h6>
                <div class="mt-auto">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="price-tag text-success">$${product.price.toFixed(2)}</span>
                        <span class="rating-stars">
                            ${'★'.repeat(Math.round(product.rating.rate))}${'☆'.repeat(5 - Math.round(product.rating.rate))}
                            <small class="text-muted">(${product.rating.count})</small>
                        </span>
                    </div>
                    <button class="btn btn-primary w-100 mb-2" onclick="handleAddToCart(${product.id})">
                        Add to Cart
                    </button>
                    <button class="btn btn-outline-secondary btn-view-details w-100" onclick="showProductDetails(${product.id})">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

function handleAddToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        addToCart(product);
        showToast('Product added to cart!');
    }
}

function showProductDetails(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    currentProduct = product;
    
    document.getElementById('modalProductTitle').textContent = product.title;
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductCategory').textContent = product.category;
    document.getElementById('modalProductPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalProductRating').innerHTML = `
        <span class="rating-stars">${'★'.repeat(Math.round(product.rating.rate))}${'☆'.repeat(5 - Math.round(product.rating.rate))}</span>
        <small class="text-muted">(${product.rating.count} reviews)</small>
    `;
    document.getElementById('modalProductDescription').textContent = product.description;
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

function filterByPrice(maxPrice) {
    const filtered = allProducts.filter(product => product.price <= maxPrice);
    displayProducts(filtered);
}

function showToast(message) {
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const maxPriceDisplay = document.getElementById('max-price');
    
    priceRange.addEventListener('input', (e) => {
        const value = e.target.value;
        priceValue.textContent = `$${value}`;
        maxPriceDisplay.textContent = `$${value}`;
        filterByPrice(parseFloat(value));
    });
    
    const modalAddToCartBtn = document.getElementById('modalAddToCart');
    modalAddToCartBtn.addEventListener('click', () => {
        if (currentProduct) {
            addToCart(currentProduct);
            showToast('Product added to cart!');
            const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
            modal.hide();
        }
    });
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
