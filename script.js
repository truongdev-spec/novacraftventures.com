// Shopping Cart Management
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id && item.variant === product.variant);
        
        if (existingItem) {
            existingItem.quantity += product.quantity;
        } else {
            this.items.push(product);
        }
        
        this.saveCart();
        this.updateCartCount();
        this.showToast('Product added to cart!', 'success');
    }

    removeItem(productId, variant) {
        this.items = this.items.filter(item => !(item.id === productId && item.variant === variant));
        this.saveCart();
        this.updateCartCount();
        this.showToast('Product removed from cart!', 'info');
    }

    updateQuantity(productId, variant, quantity) {
        const item = this.items.find(item => item.id === productId && item.variant === variant);
        if (item) {
            item.quantity = quantity;
            if (quantity <= 0) {
                this.removeItem(productId, variant);
            } else {
                this.saveCart();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = this.getItemCount();
        }
    }

    showToast(message, type = 'info') {
        const toastContainer = document.querySelector('.toast-container') || this.createToastContainer();
        const toast = document.createElement('div');
        toast.className = `custom-toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    createToastContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }
}

// Product Data
const products = [
    {
        id: 1,
        name: 'Urban Streetwear Classic',
        price: 29.99,
        originalPrice: 39.99,
        description: 'Premium quality streetwear t-shirt with unique urban design',
        images: ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg'],
        variants: ['S', 'M', 'L', 'XL', 'XXL'],
        badge: 'Sale'
    },
    {
        id: 2,
        name: 'Graphic Art Masterpiece',
        price: 34.99,
        originalPrice: 44.99,
        description: 'Eye-catching graphic design printed on high-quality fabric',
        images: ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg'],
        variants: ['S', 'M', 'L', 'XL'],
        badge: 'New'
    },
    {
        id: 3,
        name: 'Street Culture Elite',
        price: 32.99,
        originalPrice: 42.99,
        description: 'Represent street culture with this exclusive design',
        images: ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg'],
        variants: ['S', 'M', 'L', 'XL', 'XXL'],
        badge: 'Popular'
    },
    {
        id: 4,
        name: 'Modern Urban Style',
        price: 28.99,
        originalPrice: 38.99,
        description: 'Contemporary design meets urban fashion',
        images: ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg'],
        variants: ['S', 'M', 'L', 'XL'],
        badge: 'Sale'
    },
    {
        id: 5,
        name: 'Creative Expression Tee',
        price: 31.99,
        originalPrice: 41.99,
        description: 'Express your creativity with this artistic design',
        images: ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg'],
        variants: ['S', 'M', 'L', 'XL', 'XXL'],
        badge: 'Limited'
    },
    {
        id: 6,
        name: 'Streetwear Revolution',
        price: 33.99,
        originalPrice: 43.99,
        description: 'Join the streetwear revolution with this bold design',
        images: ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg'],
        variants: ['S', 'M', 'L', 'XL'],
        badge: 'Hot'
    }
];

// Initialize Cart
const cart = new ShoppingCart();

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load featured products on home page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        loadFeaturedProducts();
    }
    
    // Load all products on products page
    if (window.location.pathname.includes('products.html')) {
        loadAllProducts();
    }
    
    // Load product detail
    if (window.location.pathname.includes('product-detail.html')) {
        loadProductDetail();
    }
    
    // Load cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCartPage();
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
});

// Load Featured Products
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    const featuredProducts = products.slice(0, 3);
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    
    // Add event listeners
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
}

// Load All Products
function loadAllProducts() {
    const container = document.getElementById('allProducts');
    if (!container) return;
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add event listeners
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
}

// Create Product Card HTML
function createProductCard(product) {
    const imagePath = `Products/${product.id}/${product.images[0]}`;
    return `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="product-card">
                <div class="product-image">
                    <img src="${imagePath}" alt="${product.name}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <a href="product-detail.html?id=${product.id}" class="product-title">${product.name}</a>
                    <div class="product-price">
                        <span class="price-current">$${product.price}</span>
                        <span class="price-original">$${product.originalPrice}</span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    <button class="add-to-cart-btn" data-product='${JSON.stringify(product)}'>
                        <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Handle Add to Cart
function handleAddToCart(e) {
    const btn = e.currentTarget;
    const productData = JSON.parse(btn.dataset.product);
    
    const product = {
        id: productData.id,
        name: productData.name,
        price: productData.price,
        image: `Products/${productData.id}/${productData.images[0]}`,
        variant: productData.variants[0] || 'M',
        quantity: 1
    };
    
    cart.addItem(product);
    
    // Animate button
    btn.innerHTML = '<i class="fas fa-check me-2"></i>Added!';
    btn.classList.add('btn-success');
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-shopping-cart me-2"></i>Add to Cart';
        btn.classList.remove('btn-success');
    }, 2000);
}

// Load Product Detail
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Update page title
    document.title = `${product.name} - NovaCraft Ventures LLC`;
    
    // Load product details
    const container = document.querySelector('.product-detail-container');
    if (container) {
        container.innerHTML = createProductDetailHTML(product);
        setupProductDetailInteractions();
    }
    
    // Load related products
    loadRelatedProducts(productId);
}

// Load Related Products
function loadRelatedProducts(currentProductId) {
    const container = document.getElementById('relatedProducts');
    if (!container) return;
    
    // Get products excluding the current one
    const relatedProducts = products.filter(p => p.id !== currentProductId).slice(0, 3);
    container.innerHTML = relatedProducts.map(product => createProductCard(product)).join('');
    
    // Add event listeners
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
}

// Create Product Detail HTML
function createProductDetailHTML(product) {
    const mainImage = `Products/${product.id}/${product.images[0]}`;
    const thumbnails = product.images.map((img, index) => 
        `<img src="Products/${product.id}/${img}" class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}" alt="Thumbnail ${index + 1}">`
    ).join('');
    
    const variants = product.variants.map(variant => 
        `<button class="variant-btn ${variant === 'M' ? 'active' : ''}" data-variant="${variant}">${variant}</button>`
    ).join('');
    
    return `
        <div class="row">
            <div class="col-lg-6">
                <div class="product-gallery">
                    <img src="${mainImage}" class="main-image" id="mainImage" alt="${product.name}">
                    <div class="thumbnail-container">
                        ${thumbnails}
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="product-details">
                    <h1 class="mb-3">${product.name}</h1>
                    <div class="product-price mb-3">
                        <span class="price-current">$${product.price}</span>
                        <span class="price-original">$${product.originalPrice}</span>
                    </div>
                    <p class="lead mb-4">${product.description}</p>
                    
                    <div class="product-variants">
                        <h5 class="me-3">Size:</h5>
                        ${variants}
                    </div>
                    
                    <div class="quantity-selector">
                        <h5 class="me-3">Quantity:</h5>
                        <button class="quantity-btn" id="decreaseQty">-</button>
                        <input type="number" class="quantity-input" id="quantityInput" value="1" min="1" max="10">
                        <button class="quantity-btn" id="increaseQty">+</button>
                    </div>
                    
                    <button class="btn btn-primary btn-lg w-100 mt-4" id="addToCartDetail">
                        <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Setup Product Detail Interactions
function setupProductDetailInteractions() {
    // Thumbnail clicks
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.addEventListener('click', function() {
            const index = this.dataset.index;
            const productId = new URLSearchParams(window.location.search).get('id');
            const product = products.find(p => p.id === parseInt(productId));
            
            document.getElementById('mainImage').src = `Products/${productId}/${product.images[index]}`;
            
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Variant selection
    document.querySelectorAll('.variant-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Quantity controls
    const quantityInput = document.getElementById('quantityInput');
    document.getElementById('decreaseQty').addEventListener('click', () => {
        if (quantityInput.value > 1) quantityInput.value--;
    });
    
    document.getElementById('increaseQty').addEventListener('click', () => {
        if (quantityInput.value < 10) quantityInput.value++;
    });
    
    // Add to cart
    document.getElementById('addToCartDetail').addEventListener('click', function() {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);
        
        const selectedVariant = document.querySelector('.variant-btn.active').dataset.variant;
        const quantity = parseInt(quantityInput.value);
        
        const cartProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: `Products/${product.id}/${product.images[0]}`,
            variant: selectedVariant,
            quantity: quantity
        };
        
        cart.addItem(cartProduct);
        
        // Animate button
        this.innerHTML = '<i class="fas fa-check me-2"></i>Added to Cart!';
        this.classList.add('btn-success');
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-shopping-cart me-2"></i>Add to Cart';
            this.classList.remove('btn-success');
        }, 2000);
    });
}

// Load Cart Page
function loadCartPage() {
    const container = document.getElementById('cartItems');
    if (!container) return;
    
    if (cart.items.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h3>Your cart is empty</h3>
                <p class="text-muted">Add some products to your cart to get started!</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        
        // Hide summary if cart is empty
        const summary = document.querySelector('.cart-summary');
        if (summary) summary.style.display = 'none';
        
        return;
    }
    
    // Show summary if cart has items
    const summary = document.querySelector('.cart-summary');
    if (summary) summary.style.display = 'block';
    
    container.innerHTML = cart.items.map(item => createCartItemHTML(item)).join('');
    
    // Add event listeners
    container.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', handleCartQuantityChange);
    });
    
    container.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', handleCartRemove);
    });
    
    // Update total
    updateCartTotal();
}

// Create Cart Item HTML
function createCartItemHTML(item) {
    return `
        <tr>
            <td>
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image me-3">
                    <div>
                        <h6 class="mb-0">${item.name}</h6>
                        <small class="text-muted">Size: ${item.variant}</small>
                    </div>
                </div>
            </td>
            <td>$${item.price}</td>
            <td>
                <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="10" 
                       data-product-id="${item.id}" data-variant="${item.variant}">
            </td>
            <td>$${(item.price * item.quantity).toFixed(2)}</td>
            <td>
                <button class="cart-item-remove" data-product-id="${item.id}" data-variant="${item.variant}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `;
}

// Handle Cart Quantity Change
function handleCartQuantityChange(e) {
    const input = e.currentTarget;
    const productId = parseInt(input.dataset.productId);
    const variant = input.dataset.variant;
    const quantity = parseInt(input.value);
    
    cart.updateQuantity(productId, variant, quantity);
    loadCartPage(); // Reload cart to update totals
}

// Handle Cart Remove
function handleCartRemove(e) {
    const btn = e.currentTarget;
    const productId = parseInt(btn.dataset.productId);
    const variant = btn.dataset.variant;
    
    cart.removeItem(productId, variant);
    loadCartPage(); // Reload cart to update display
}

// Update Cart Total
function updateCartTotal() {
    const subtotal = cart.getTotal();
    const shipping = calculateShipping(subtotal);
    const tax = calculateTax(subtotal);
    const total = (parseFloat(subtotal) + parseFloat(shipping) + parseFloat(tax)).toFixed(2);
    
    // Update subtotal
    const subtotalElement = document.getElementById('subtotal');
    if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal}`;
    }
    
    // Update shipping
    const shippingElement = document.getElementById('shipping');
    if (shippingElement) {
        shippingElement.textContent = shipping === '0.00' ? 'FREE' : `$${shipping}`;
    }
    
    // Update tax
    const taxElement = document.getElementById('tax');
    if (taxElement) {
        taxElement.textContent = `$${tax}`;
    }
    
    // Update total
    const totalElement = document.getElementById('cartTotal');
    if (totalElement) {
        totalElement.textContent = `$${total}`;
    }
}

// Calculate Shipping
function calculateShipping(subtotal) {
    const subtotalNum = parseFloat(subtotal);
    if (subtotalNum >= 75) {
        return '0.00'; // Free shipping on orders over $75
    } else if (subtotalNum > 0) {
        return '5.99'; // Standard shipping
    }
    return '0.00';
}

// Calculate Tax (8% tax rate)
function calculateTax(subtotal) {
    const subtotalNum = parseFloat(subtotal);
    return (subtotalNum * 0.08).toFixed(2);
}

// Newsletter Form Handler
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Here you would normally send this to your backend
    cart.showToast('Successfully subscribed to newsletter!', 'success');
    e.target.reset();
}

// Add CSS for slide out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
