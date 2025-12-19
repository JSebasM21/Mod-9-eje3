// Base de datos de productos
const products = [
    {
        id: 1,
        name: 'Laptop Gaming Pro 2024',
        price: 24999,
        originalPrice: 29999,
        description: 'Laptop de alto rendimiento para gaming y trabajo',
        emoji: '💻',
        category: 'electronics',
        stock: 8,
        badge: 'hot',
        rating: 4.8,
        reviews: 142,
        tags: ['gaming', 'rendimiento', 'nuevo']
    },
    {
        id: 2,
        name: 'iPhone 15 Pro Max',
        price: 34999,
        originalPrice: 37999,
        description: 'Smartphone premium con cámara profesional',
        emoji: '📱',
        category: 'electronics',
        stock: 15,
        badge: 'new',
        rating: 4.9,
        reviews: 256,
        tags: ['apple', 'premium', 'fotografía']
    },
    {
        id: 3,
        name: 'Auriculares Sony WH-1000XM5',
        price: 6999,
        originalPrice: 8999,
        description: 'Cancelación de ruido líder en la industria',
        emoji: '🎧',
        category: 'electronics',
        stock: 25,
        badge: 'sale',
        rating: 4.7,
        reviews: 189,
        tags: ['sony', 'audio', 'inalámbrico']
    },
    {
        id: 4,
        name: 'Tablet Samsung S9 Ultra',
        price: 21999,
        description: 'Tablet profesional para creativos',
        emoji: '📱',
        category: 'electronics',
        stock: 6,
        badge: null,
        rating: 4.6,
        reviews: 87,
        tags: ['samsung', 'productividad']
    },
    {
        id: 5,
        name: 'Smartwatch Apple Watch Ultra',
        price: 12999,
        description: 'Reloj inteligente para aventureros',
        emoji: '⌚',
        category: 'electronics',
        stock: 18,
        badge: 'hot',
        rating: 4.5,
        reviews: 124,
        tags: ['apple', 'deportes', 'salud']
    },
    {
        id: 6,
        name: 'Cámara Sony Alpha 7 IV',
        price: 45999,
        description: 'Cámara mirrorless profesional 4K',
        emoji: '📷',
        category: 'electronics',
        stock: 4,
        badge: 'new',
        rating: 4.9,
        reviews: 42,
        tags: ['fotografía', 'video', 'profesional']
    },
    {
        id: 7,
        name: 'Aspiradora Robot Xiaomi',
        price: 6999,
        originalPrice: 8999,
        description: 'Limpieza automática con app',
        emoji: '🤖',
        category: 'home',
        stock: 12,
        badge: 'sale',
        rating: 4.4,
        reviews: 178,
        tags: ['hogar', 'automático', 'xiaomi']
    },
    {
        id: 8,
        name: 'Cafetera Nespresso Vertuo',
        price: 5499,
        description: 'Café premium en cápsulas',
        emoji: '☕',
        category: 'home',
        stock: 9,
        badge: null,
        rating: 4.3,
        reviews: 156,
        tags: ['café', 'hogar', 'nespresso']
    },
    {
        id: 9,
        name: 'Sudadera Nike Sportswear',
        price: 1299,
        description: 'Comodidad y estilo urbano',
        emoji: '👕',
        category: 'clothing',
        stock: 45,
        badge: null,
        rating: 4.2,
        reviews: 234,
        tags: ['nike', 'ropa', 'deportiva']
    },
    {
        id: 10,
        name: 'Zapatillas Nike Air Max',
        price: 2899,
        description: 'Calzado deportivo con amortiguación',
        emoji: '👟',
        category: 'sports',
        stock: 22,
        badge: 'hot',
        rating: 4.7,
        reviews: 289,
        tags: ['nike', 'running', 'zapatillas']
    },
    {
        id: 11,
        name: 'Bicicleta Mountain Bike',
        price: 8999,
        originalPrice: 11999,
        description: 'Bicicleta para montaña 21 velocidades',
        emoji: '🚲',
        category: 'sports',
        stock: 7,
        badge: 'sale',
        rating: 4.6,
        reviews: 89,
        tags: ['deportes', 'outdoor', 'bicicleta']
    },
    {
        id: 12,
        name: 'Set de Pesas Ajustables',
        price: 3499,
        description: 'Set completo para ejercicio en casa',
        emoji: '🏋️',
        category: 'sports',
        stock: 18,
        badge: null,
        rating: 4.4,
        reviews: 112,
        tags: ['gimnasio', 'fitness', 'pesas']
    }
];

// Carrito de compras
let cart = JSON.parse(localStorage.getItem('superstoreCart')) || [];

// Cupones disponibles
const coupons = {
    'SUPER10': { discount: 0.10, type: 'percentage', minPurchase: 1000 },
    'DESCUENTO20': { discount: 0.20, type: 'percentage', minPurchase: 2000 },
    'ENVIOGRATIS': { discount: 50, type: 'fixed', minPurchase: 500 },
    'BIENVENIDA25': { discount: 0.25, type: 'percentage', minPurchase: 1500, oneTime: true }
};

// Variables globales
let currentCoupon = null;
let currentCategory = 'all';
let currentSort = 'default';

// Elementos del DOM
const DOM = {
    // Header
    searchInput: document.getElementById('searchInput'),
    cartBadge: document.getElementById('cartBadge'),
    cartToggle: document.getElementById('cartToggle'),
    
    // Sidebar del carrito
    cartSidebar: document.getElementById('cartSidebar'),
    cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.getElementById('closeCart'),
    emptyCart: document.getElementById('emptyCart'),
    cartItems: document.getElementById('cartItems'),
    cartSummary: document.getElementById('cartSummary'),
    
    // Carrito elementos
    subtotal: document.getElementById('subtotal'),
    shipping: document.getElementById('shipping'),
    discount: document.getElementById('discount'),
    total: document.getElementById('total'),
    footerCartTotal: document.getElementById('footerCartTotal'),
    
    // Cupones
    couponInput: document.getElementById('couponInput'),
    applyCouponBtn: document.getElementById('applyCouponBtn'),
    couponMessage: document.getElementById('couponMessage'),
    
    // Productos
    productsGrid: document.getElementById('productsGrid'),
    productsCount: document.getElementById('productsCount'),
    emptyProducts: document.getElementById('emptyProducts'),
    
    // Filtros
    filterBtns: document.querySelectorAll('.filter-btn'),
    sortSelect: document.getElementById('sortSelect'),
    
    // Botones
    checkoutBtn: document.getElementById('checkoutBtn'),
    continueShoppingBtn: document.getElementById('continueShoppingBtn'),
    
    // Mobile
    mobileMenuBtn: document.getElementById('mobileMenuBtn')
};

// Constantes
const SHIPPING_COST = 50;
const FREE_SHIPPING_THRESHOLD = 500;
const TAX_RATE = 0.16;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

function initApp() {
    console.log('🛍️ SuperStore inicializado');
    console.log(`📦 ${products.length} productos disponibles`);
    console.log(`🛒 ${cart.length} items en carrito`);
}

function setupEventListeners() {
    // Búsqueda
    DOM.searchInput.addEventListener('input', debounce(handleSearch, 300));
    
    // Filtros de categoría
    DOM.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderProducts();
        });
    });
    
    // Ordenamiento
    DOM.sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });
    
    // Carrito
    DOM.cartToggle.addEventListener('click', toggleCart);
    DOM.closeCart.addEventListener('click', closeCart);
    DOM.cartOverlay.addEventListener('click', closeCart);
    DOM.continueShoppingBtn.addEventListener('click', closeCart);
    
    // Cupones
    DOM.applyCouponBtn.addEventListener('click', applyCoupon);
    DOM.couponInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') applyCoupon();
    });
    
    // Checkout
    DOM.checkoutBtn.addEventListener('click', checkout);
    
    // Menú móvil
    DOM.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Cerrar carrito con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && DOM.cartSidebar.classList.contains('active')) {
            closeCart();
        }
    });
}

// Funciones del carrito
function toggleCart() {
    DOM.cartSidebar.classList.toggle('active');
    DOM.cartOverlay.classList.toggle('active');
    document.body.style.overflow = DOM.cartSidebar.classList.contains('active') ? 'hidden' : '';
}

function closeCart() {
    DOM.cartSidebar.classList.remove('active');
    DOM.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
}

// Funciones de productos
function renderProducts() {
    let filteredProducts = filterProducts();
    filteredProducts = sortProducts(filteredProducts);
    
    DOM.productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        DOM.emptyProducts.style.display = 'block';
        DOM.productsCount.textContent = '0';
        return;
    }
    
    DOM.emptyProducts.style.display = 'none';
    DOM.productsCount.textContent = filteredProducts.length;
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        DOM.productsGrid.appendChild(productCard);
    });
}

function filterProducts() {
    let filtered = [...products];
    
    // Filtrar por categoría
    if (currentCategory !== 'all') {
        filtered = filtered.filter(product => product.category === currentCategory);
    }
    
    // Filtrar por búsqueda
    const searchTerm = DOM.searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }
    
    return filtered;
}

function sortProducts(productsList) {
    switch(currentSort) {
        case 'price-asc':
            return [...productsList].sort((a, b) => a.price - b.price);
        case 'price-desc':
            return [...productsList].sort((a, b) => b.price - a.price);
        case 'rating':
            return [...productsList].sort((a, b) => b.rating - a.rating);
        case 'newest':
            return [...productsList].sort((a, b) => b.id - a.id);
        default:
            return productsList;
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Determinar estado de stock
    let stockClass = 'in-stock';
    let stockText = `${product.stock} disponibles`;
    
    if (product.stock < 5) {
        stockClass = 'low-stock';
        stockText = `¡Solo ${product.stock} disponibles!`;
    } else if (product.stock === 0) {
        stockClass = 'out-stock';
        stockText = 'Agotado';
    }
    
    // Calcular porcentaje de descuento
    let discountHTML = '';
    if (product.originalPrice) {
        const discountPercent = Math.round((1 - product.price / product.originalPrice) * 100);
        discountHTML = `<span class="discount-percent">-${discountPercent}%</span>`;
    }
    
    card.innerHTML = `
        ${product.badge ? `<div class="product-badge">${getBadgeText(product.badge)}</div>` : ''}
        
        <div class="product-image">
            ${product.emoji}
        </div>
        
        <div class="product-info">
            <div class="product-category">${getCategoryName(product.category)}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            
            <div class="product-price">
                <span class="current-price">$${product.price.toLocaleString('es-MX')}</span>
                ${product.originalPrice ? 
                    `<span class="original-price">$${product.originalPrice.toLocaleString('es-MX')}</span>` : ''}
                ${discountHTML}
            </div>
            
            <div class="product-stock ${stockClass}">${stockText}</div>
            
            <div class="product-actions">
                <button class="btn-add-cart" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                    <i class="fas fa-cart-plus"></i>
                    ${product.stock === 0 ? 'Agotado' : 'Añadir'}
                </button>
                <button class="btn-view-details" onclick="viewProductDetails(${product.id})">
                    <i class="fas fa-eye"></i> Ver
                </button>
            </div>
            
            <div class="product-rating">
                <span class="stars">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                </span>
                <span>(${product.reviews})</span>
            </div>
        </div>
    `;
    
    return card;
}

function getCategoryName(category) {
    const categories = {
        'electronics': 'Electrónica',
        'home': 'Hogar',
        'clothing': 'Ropa',
        'sports': 'Deportes'
    };
    return categories[category] || category;
}

function getBadgeText(badge) {
    const badges = {
        'new': 'Nuevo',
        'hot': 'Popular',
        'sale': 'Oferta'
    };
    return badges[badge] || badge;
}

// Funciones del carrito
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    
    if (!product || product.stock === 0) {
        showNotification('Producto no disponible', 'error');
        return;
    }
    
    const cartItem = cart.find(item => item.id === productId);
    const currentQuantity = cartItem ? cartItem.quantity : 0;
    
    if (currentQuantity + quantity > product.stock) {
        showNotification(`Solo hay ${product.stock} unidades disponibles`, 'warning');
        return;
    }
    
    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            emoji: product.emoji,
            category: product.category,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartUI();
    
    // Animación del badge
    DOM.cartBadge.style.transform = 'scale(1.3)';
    setTimeout(() => {
        DOM.cartBadge.style.transform = 'scale(1)';
    }, 300);
    
    showNotification(`✅ ${product.name} añadido al carrito`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showNotification('Producto eliminado del carrito');
}

function updateQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (!cartItem) return;
    
    const product = products.find(p => p.id === productId);
    const newQuantity = cartItem.quantity + change;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        showNotification(`Solo hay ${product.stock} unidades disponibles`, 'warning');
        return;
    }
    
    cartItem.quantity = newQuantity;
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    // Actualizar badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    DOM.cartBadge.textContent = totalItems;
    
    // Mostrar/ocultar estado vacío
    if (cart.length === 0) {
        DOM.emptyCart.style.display = 'flex';
        DOM.cartItems.style.display = 'none';
        DOM.cartSummary.style.display = 'none';
        return;
    }
    
    DOM.emptyCart.style.display = 'none';
    DOM.cartItems.style.display = 'block';
    DOM.cartSummary.style.display = 'block';
    
    // Renderizar items
    DOM.cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = createCartItem(item);
        DOM.cartItems.appendChild(cartItem);
    });
    
    // Actualizar totales
    updateTotals();
}

function createCartItem(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    
    const product = products.find(p => p.id === item.id);
    const total = item.price * item.quantity;
    
    div.innerHTML = `
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
            <i class="fas fa-times"></i>
        </button>
        
        <div class="cart-item-image">${item.emoji}</div>
        
        <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price.toLocaleString('es-MX')}</div>
            
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" ${item.quantity <= 1 ? 'disabled' : ''}>
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" ${item.quantity >= product.stock ? 'disabled' : ''}>
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="cart-item-total">$${total.toLocaleString('es-MX')}</div>
            </div>
        </div>
    `;
    
    return div;
}

function updateTotals() {
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Calcular descuento
    let discountAmount = 0;
    if (currentCoupon) {
        if (currentCoupon.type === 'percentage') {
            discountAmount = subtotalAmount * currentCoupon.discount;
        } else {
            discountAmount = currentCoupon.discount;
        }
        
        if (discountAmount > subtotalAmount) {
            discountAmount = subtotalAmount;
        }
    }
    
    // Calcular envío
    const shippingAmount = subtotalAmount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    
    // Calcular total
    const totalAmount = subtotalAmount - discountAmount + shippingAmount;
    
    // Actualizar UI
    DOM.subtotal.textContent = `$${subtotalAmount.toLocaleString('es-MX', {minimumFractionDigits: 2})}`;
    DOM.discount.textContent = `-$${discountAmount.toLocaleString('es-MX', {minimumFractionDigits: 2})}`;
    DOM.shipping.textContent = shippingAmount === 0 ? 'Gratis' : `$${shippingAmount.toLocaleString('es-MX')}`;
    DOM.total.textContent = `$${totalAmount.toLocaleString('es-MX', {minimumFractionDigits: 2})}`;
    DOM.footerCartTotal.textContent = `$${totalAmount.toLocaleString('es-MX', {minimumFractionDigits: 2})}`;
    
    // Cambiar color del envío si es gratis
    if (shippingAmount === 0) {
        DOM.shipping.style.color = 'var(--success)';
        DOM.shipping.style.fontWeight = '600';
    }
}

// Funciones de cupones
function applyCoupon() {
    const couponCode = DOM.couponInput.value.trim().toUpperCase();
    
    if (!couponCode) {
        showCouponMessage('Ingresa un código de cupón', 'error');
        return;
    }
    
    const coupon = coupons[couponCode];
    
    if (!coupon) {
        showCouponMessage('Cupón inválido o expirado', 'error');
        return;
    }
    
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (subtotalAmount < coupon.minPurchase) {
        showCouponMessage(`Mínimo de compra: $${coupon.minPurchase.toLocaleString('es-MX')}`, 'error');
        return;
    }
    
    if (coupon.oneTime) {
        const usedCoupons = JSON.parse(localStorage.getItem('usedCoupons') || '[]');
        if (usedCoupons.includes(couponCode)) {
            showCouponMessage('Este cupón ya ha sido usado', 'error');
            return;
        }
        usedCoupons.push(couponCode);
        localStorage.setItem('usedCoupons', JSON.stringify(usedCoupons));
    }
    
    currentCoupon = coupon;
    showCouponMessage(`¡Cupón aplicado! ${coupon.type === 'percentage' ? `${coupon.discount * 100}%` : `$${coupon.discount}`} de descuento`, 'success');
    DOM.couponInput.value = '';
    
    updateTotals();
}

function showCouponMessage(message, type = 'success') {
    DOM.couponMessage.textContent = message;
    DOM.couponMessage.className = `coupon-message ${type}`;
    
    setTimeout(() => {
        DOM.couponMessage.textContent = '';
        DOM.couponMessage.className = 'coupon-message';
    }, 3000);
}

// Funciones auxiliares
function handleSearch() {
    renderProducts();
}

function viewProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Aquí podrías abrir un modal con los detalles del producto
    alert(`Detalles de ${product.name}\n\nPrecio: $${product.price.toLocaleString('es-MX')}\nDescripción: ${product.description}\nStock: ${product.stock} unidades`);
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }
    
    // Simular proceso de checkout
    showNotification('Procesando tu pedido...', 'info');
    
    setTimeout(() => {
        // Generar número de pedido
        const orderNumber = 'ORD-' + Date.now().toString().slice(-8);
        
        // Mostrar confirmación
        showNotification(`✅ Pedido #${orderNumber} completado`, 'success');
        
        // Limpiar carrito
        cart = [];
        currentCoupon = null;
        saveCart();
        updateCartUI();
        closeCart();
        
        // Actualizar interfaz después de 2 segundos
        setTimeout(() => {
            alert(`¡Pedido completado exitosamente!\n\nNúmero de orden: ${orderNumber}\nRecibirás un correo de confirmación.`);
        }, 500);
    }, 2000);
}

function showNotification(message, type = 'success') {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ff3838' : type === 'warning' ? '#ff9f1a' : '#2ed573'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'check-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function saveCart() {
    localStorage.setItem('superstoreCart', JSON.stringify(cart));
}

// Añadir estilos para notificaciones y animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification {
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
    }
`;
document.head.appendChild(style);

console.log('🛍️ SuperStore completamente funcional');
console.log('🚀 Características:');
console.log('  • Diseño responsive tipo AliExpress');
console.log('  • Sidebar del carrito desplegable');
console.log('  • Sistema de filtros y búsqueda');
console.log('  • Sistema de cupones');
console.log('  • Persistencia del carrito');
console.log('  • Notificaciones animadas');