// Local SVG fallback for broken product images (no external service dependency)
function imgFallback(el, w, h, text) {
    el.onerror = null; // prevent retry loop if this handler ever fires again
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#e9ecef"/><text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${Math.max(12, Math.round(h / 10))}" fill="#6c757d" text-anchor="middle" dominant-baseline="middle">${text}</text></svg>`;
    el.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// Product Data
const products = [
    {
        id: 1,
        name: "Modern Minimalist Wall Clock",
        description: "A sleek and modern wall clock that complements any contemporary interior. Features silent movement and easy-to-read numbers.",
        originalPrice: 89.99,
        salePrice: 69.99,
        images: [
            "1/3f95f8e3-f8a0-4bd3-8785-0f6e2c651cde.jpg",
            "1/0dd635a3-9576-4360-80bf-c400d4d2136b.jpg",
            "1/27dc2dea-ad00-4ab1-9eee-4c1dd29fdcdc.jpg",
            "1/474a6a59-6c1b-4e90-b21d-f1d255373b4a.jpg"
        ],
        variants: ["Black", "White", "Silver"]
    },
    {
        id: 2,
        name: "Vintage Wooden Wall Clock",
        description: "Classic wooden wall clock with elegant design. Perfect for traditional and rustic homes. Features quartz movement.",
        originalPrice: 129.99,
        salePrice: 99.99,
        images: [
            "2/bbc59514-587e-49b7-912c-9bfb6cdf07d2.jpg",
            "2/1055a938-6b98-4703-b224-452604a7a969.jpg",
            "2/30cfa57b-019f-444c-b70a-6d288c808056.jpg",
            "2/b2dee48d-5179-41cb-91dc-6890f07c248d.jpg"
        ],
        variants: ["Oak", "Walnut", "Cherry"]
    },
    {
        id: 3,
        name: "Contemporary Metal Wall Clock",
        description: "Stunning metal wall clock with industrial design. Features large numbers and durable construction.",
        originalPrice: 149.99,
        salePrice: 119.99,
        images: [
            "3/a94c89f3-9ff6-4b25-8744-59aa5b04f691.jpg",
            "3/028f71de-de26-4130-82cb-7b24b57c394e.jpg",
            "3/76922236-391d-4837-b523-9d9274adf6eb.jpg",
            "3/9589e322-1707-4345-ac5c-2c481cd715a5.jpg"
        ],
        variants: ["Brushed Steel", "Matte Black", "Copper"]
    },
    {
        id: 4,
        name: "Artistic Design Wall Clock",
        description: "Unique artistic wall clock that serves as a conversation piece. Hand-painted design with precise timekeeping.",
        originalPrice: 179.99,
        salePrice: 149.99,
        images: [
            "5/ffcab7ec-a440-4033-b903-07e9a67f4703.jpg",
            "5/04106815-356b-4131-8809-fbe695cdc697.jpg",
            "5/31209b4a-0f0a-4cf7-becc-e6d8ccc9ba46.jpg",
            "5/8bf7d5d8-f2b2-4a29-9515-a9fb98efa882.jpg"
        ],
        variants: ["Abstract", "Geometric", "Floral"]
    },
    {
        id: 5,
        name: "Smart Digital Wall Clock",
        description: "Modern digital wall clock with smart features. Includes temperature display, date, and multiple alarm settings.",
        originalPrice: 199.99,
        salePrice: 169.99,
        images: [
            "6/2f3a0310-aceb-4bb6-ba27-7ac8135d4c1d.jpg",
            "6/2896cbef-8756-40cc-829a-641a94dc5126.jpg",
            "6/44a41ffe-35bd-4ed6-8e62-2d028cddfaf1.jpg",
            "6/fe39dd0a-68f1-4fac-8312-85acae9645ad.jpg"
        ],
        variants: ["Silver", "Black", "White"]
    },
    {
        id: 6,
        name: "Elegant Pendulum Wall Clock",
        description: "Classic pendulum wall clock with sophisticated design. Features decorative pendulum and chime function.",
        originalPrice: 249.99,
        salePrice: 199.99,
        images: [
            "5/916aab7f-ebc6-46b3-bfaa-fe479ca5f611.jpg",
            "5/93aafa0b-8c0c-4bb6-959e-d4288bd4789e.jpg",
            "5/175861-93aafa0b-8c0c-4bb6-959e-d4288bd4789e.jpg",
            "5/23c1e30e-4fda-456c-926d-fcee832ab534.jpg"
        ],
        variants: ["Mahogany", "Cherry", "Oak"]
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    loadPageContent();
});

// Load page-specific content
function loadPageContent() {
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/') {
        loadFeaturedProducts();
    } else if (path.includes('products.html')) {
        loadAllProducts();
    } else if (path.includes('product-detail.html')) {
        loadProductDetail();
    } else if (path.includes('cart.html')) {
        loadCart();
    }
}

// Load featured products on home page
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    const featuredProducts = products.slice(0, 3);
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// Load all products on products page
function loadAllProducts() {
    const container = document.getElementById('products-grid');
    if (!container) return;
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
}

// Create product card HTML
function createProductCard(product) {
    const discount = Math.round((1 - product.salePrice / product.originalPrice) * 100);
    return `
        <div class="col-md-4">
            <div class="product-card">
                <img src="${product.images[0]}" alt="${product.name}" onerror="imgFallback(this,300,250,'Wall Clock')">
                <span class="badge bg-danger position-absolute top-0 end-0 m-2">-${discount}%</span>
                <h3>${product.name}</h3>
                <div class="price">
                    <span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                    <span class="sale-price">$${product.salePrice.toFixed(2)}</span>
                </div>
                <a href="product-detail.html?id=${product.id}" class="btn btn-primary">View Details</a>
            </div>
        </div>
    `;
}

// Load product detail page
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) return;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Update product information
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('original-price').textContent = `$${product.originalPrice.toFixed(2)}`;
    document.getElementById('sale-price').textContent = `$${product.salePrice.toFixed(2)}`;
    
    // Load main image
    const mainImage = document.getElementById('main-product-image');
    mainImage.src = product.images[0];
    mainImage.onerror = function() {
        imgFallback(this, 500, 400, 'Wall Clock');
    };
    
    // Load thumbnails
    const thumbnailContainer = document.getElementById('thumbnail-container');
    thumbnailContainer.innerHTML = product.images.map((image, index) => `
        <div class="col-3">
            <img src="${image}" alt="Thumbnail ${index + 1}" 
                 class="${index === 0 ? 'active' : ''}" 
                 onerror="imgFallback(this,80,80,'IMG')"
                 onclick="changeMainImage('${image}', this)">
        </div>
    `).join('');
    
    // Load variants
    const variantsContainer = document.getElementById('variants-container');
    variantsContainer.innerHTML = product.variants.map((variant, index) => `
        <button class="variant-btn ${index === 0 ? 'active' : ''}" 
                onclick="selectVariant(this, '${variant}')">${variant}</button>
    `).join('');
    
    // Add to cart button
    document.getElementById('add-to-cart-btn').addEventListener('click', function() {
        const quantity = parseInt(document.getElementById('quantity').value);
        const selectedVariant = document.querySelector('.variant-btn.active').textContent;
        addToCart(product, quantity, selectedVariant);
    });
}

// Change main image in product detail
function changeMainImage(src, element) {
    document.getElementById('main-product-image').src = src;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail-images img').forEach(img => img.classList.remove('active'));
    element.classList.add('active');
}

// Select variant
function selectVariant(element, variant) {
    document.querySelectorAll('.variant-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
}

// Add to cart
function addToCart(product, quantity, variant) {
    const existingItem = cart.find(item => item.id === product.id && item.variant === variant);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.salePrice,
            image: product.images[0],
            variant: variant,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Product added to cart!');
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    loadCart();
}

// Update cart item quantity
function updateCartItemQuantity(index, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(index);
        return;
    }
    
    cart[index].quantity = newQuantity;
    saveCart();
    loadCart();
}

// Load cart page
function loadCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCart.style.display = 'block';
        updateCartSummary();
        return;
    }
    
    cartItemsContainer.style.display = 'block';
    emptyCart.style.display = 'none';
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="imgFallback(this,100,100,'Clock')">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-variant">Variant: ${item.variant}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <input type="number" class="cart-item-quantity" 
                       value="${item.quantity}" min="1" 
                       onchange="updateCartItemQuantity(${index}, this.value)">
                <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 9.99 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Update cart count in navigation
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(badge => {
        badge.textContent = count;
    });
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'alert alert-success position-fixed';
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 1000; min-width: 250px;';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Checkout button functionality
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!');
                return;
            }
            showNotification('Checkout functionality would be implemented here!');
        });
    }
    
    // Subscribe form functionality
    const subscribeForms = document.querySelectorAll('.subscribe-form');
    subscribeForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                showNotification('Thank you for subscribing!');
                this.reset();
            }
        });
    });
    
    // Contact form functionality
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Message sent successfully!');
            this.reset();
        });
    }
});