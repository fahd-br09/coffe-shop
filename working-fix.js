// WORKING FIX FOR BR COFFEE SHOP - LOGIN AND CART
console.log('🔧 Loading working fix for login and cart...');

// Clear any existing event listeners and variables
window.cart = JSON.parse(localStorage.getItem('brCart') || '[]');
window.currentUser = JSON.parse(localStorage.getItem('brCurrentUser') || 'null');
window.users = JSON.parse(localStorage.getItem('brUsers') || '[]');

// CART FUNCTIONALITY
function addToCart(name, price) {
    console.log('🛒 Adding to cart:', name, price);
    
    if (!name || !price || isNaN(price)) {
        console.error('Invalid item data:', { name, price });
        showNotification('Invalid item data', 'error');
        return false;
    }
    
    // Find existing item
    const existingItem = window.cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        window.cart.push({
            id: Date.now() + Math.random(),
            name: name,
            price: parseFloat(price),
            quantity: 1,
            addedAt: new Date().toISOString()
        });
    }
    
    // Save to storage
    localStorage.setItem('brCart', JSON.stringify(window.cart));
    
    // Update display
    updateCartCount();
    
    console.log('✅ Cart updated:', window.cart);
    return true;
}

function updateCartCount() {
    const totalItems = window.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;
    
    if (window.cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 20px; color: #666;">Your cart is empty</p>';
        return;
    }
    
    const cartTotal = window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartItems.innerHTML = window.cart.map(item => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; border-bottom: 1px solid #eee; background: white; margin-bottom: 10px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <div style="flex: 1;">
                <h4 style="margin: 0 0 5px 0; color: #333; font-size: 1.1rem;">${item.name}</h4>
                <p style="margin: 0; color: #666; font-size: 0.9rem;">$${item.price.toFixed(2)} × ${item.quantity}</p>
                <p style="margin: 5px 0 0 0; color: #8B4513; font-weight: bold;">Total: $${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px; align-items: center;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button onclick="updateQuantity('${item.id}', -1)" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.9rem;" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
                    <span style="font-weight: bold; min-width: 20px; text-align: center;">${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', 1)" style="background: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">+</button>
                </div>
                <button onclick="removeFromCart('${item.id}')" style="background: #6c757d; color: white; border: none; padding: 5px 12px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Remove</button>
            </div>
        </div>
    `).join('') + `
        <div style="padding: 20px; text-align: center; background: #f8f9fa; border-radius: 8px; margin-top: 15px;">
            <div style="font-size: 1.3rem; font-weight: bold; color: #8B4513;">
                Grand Total: $${cartTotal.toFixed(2)}
            </div>
        </div>
    `;
    
    // Update cart total in footer
    const cartTotalElement = document.getElementById('cart-total');
    if (cartTotalElement) {
        cartTotalElement.textContent = cartTotal.toFixed(2);
    }
}

function removeFromCart(itemId) {
    window.cart = window.cart.filter(item => item.id != itemId);
    localStorage.setItem('brCart', JSON.stringify(window.cart));
    updateCartCount();
    updateCartDisplay();
    showNotification('Item removed from cart', 'success');
}

function updateQuantity(itemId, change) {
    const item = window.cart.find(item => item.id == itemId);
    if (item) {
        const newQuantity = item.quantity + change;
        
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else if (newQuantity > 10) {
            showNotification('Maximum 10 items allowed per product', 'error');
        } else {
            item.quantity = newQuantity;
            localStorage.setItem('brCart', JSON.stringify(window.cart));
            updateCartCount();
            updateCartDisplay();
        }
    }
}

function clearCart() {
    if (window.cart.length === 0) {
        showNotification('Cart is already empty', 'info');
        return;
    }
    
    if (confirm('Are you sure you want to clear your cart?')) {
        window.cart = [];
        localStorage.setItem('brCart', JSON.stringify(window.cart));
        updateCartCount();
        updateCartDisplay();
        showNotification('Cart cleared successfully', 'success');
    }
}

// LOGIN FUNCTIONALITY
function handleLogin(email, password) {
    console.log('🔐 Attempting login:', email);
    
    const user = window.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        window.currentUser = user;
        localStorage.setItem('brCurrentUser', JSON.stringify(user));
        updateUserStatus();
        showNotification(`Welcome back, ${user.name}!`, 'success');
        return true;
    } else {
        showNotification('Invalid email or password', 'error');
        return false;
    }
}

function handleRegister(name, email, phone, password, confirmPassword) {
    console.log('📝 Attempting registration:', email);
    
    // Validation
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return false;
    }
    
    if (window.users.find(u => u.email === email)) {
        showNotification('Email already registered', 'error');
        return false;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        registeredAt: new Date().toISOString()
    };
    
    window.users.push(newUser);
    localStorage.setItem('brUsers', JSON.stringify(window.users));
    
    window.currentUser = newUser;
    localStorage.setItem('brCurrentUser', JSON.stringify(newUser));
    
    updateUserStatus();
    showNotification('Registration successful! Welcome to BR!', 'success');
    return true;
}

function logout() {
    window.currentUser = null;
    localStorage.removeItem('brCurrentUser');
    updateUserStatus();
    showNotification('Logged out successfully', 'success');
}

function updateUserStatus() {
    const userStatus = document.getElementById('user-status');
    if (userStatus) {
        if (window.currentUser) {
            userStatus.textContent = window.currentUser.name;
            document.body.classList.add('user-logged-in');
        } else {
            userStatus.textContent = 'Login';
            document.body.classList.remove('user-logged-in');
        }
    }
}

// NOTIFICATION SYSTEM
function showNotification(message, type = 'success') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 15px;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; font-size: 1.2rem; cursor: pointer; padding: 0; width: 20px; height: 20px;">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 4000);
}

// Add animation styles
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(animationStyle);

// EVENT LISTENERS - Use capture phase to override other listeners
document.addEventListener('click', function(e) {
    // Stop propagation for our buttons
    if (e.target.matches('.add-to-cart, .add-to-cart-deal, .buy-now, .buy-now-deal')) {
        e.stopImmediatePropagation();
        e.preventDefault();
    }
    
    // Handle Add to Cart buttons
    if (e.target.matches('.add-to-cart, .add-to-cart-deal')) {
        console.log('🛒 Add to cart clicked (working-fix.js)');
        
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        if (name && price && !isNaN(price)) {
            const success = addToCart(name, price);
            
            if (success) {
                // Visual feedback
                const originalText = e.target.textContent;
                const originalBg = e.target.style.background;
                
                e.target.style.background = '#28a745';
                e.target.textContent = 'Added!';
                e.target.style.color = 'white';
                
                setTimeout(() => {
                    e.target.style.background = originalBg;
                    e.target.textContent = originalText;
                    e.target.style.color = '';
                }, 1500);
                
                showNotification(`${name} added to cart!`, 'success');
            }
        } else {
            console.error('Invalid item data:', { name, price });
            showNotification('Invalid item data', 'error');
        }
        return false;
    }
    
    // Handle Buy Now buttons
    if (e.target.matches('.buy-now, .buy-now-deal')) {
        console.log('💳 Buy now clicked (working-fix.js)');
        
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        if (name && price && !isNaN(price)) {
            const success = addToCart(name, price);
            
            if (success) {
                showNotification(`${name} added to cart! Opening cart...`, 'success');
                
                // Visual feedback
                const originalText = e.target.textContent;
                e.target.textContent = 'Processing...';
                e.target.disabled = true;
                
                // Open cart after short delay
                setTimeout(() => {
                    const cartLink = document.getElementById('cart-link');
                    if (cartLink) {
                        cartLink.click();
                    }
                    
                    // Reset button
                    e.target.textContent = originalText;
                    e.target.disabled = false;
                }, 1000);
            }
        } else {
            showNotification('Invalid item data', 'error');
        }
        return false;
    }
}, true); // Use capture phase

// INITIALIZE WHEN DOM IS READY
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔧 Initializing working fix...');
    
    // Initialize cart
    updateCartCount();
    updateUserStatus();
    
    // Cart modal functionality
    const cartLink = document.getElementById('cart-link');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    const clearCartBtn = document.getElementById('clear-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (cartLink && cartModal) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🛒 Opening cart modal');
            cartModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            updateCartDisplay();
        });
    }
    
    if (closeCart && cartModal) {
        closeCart.addEventListener('click', function() {
            console.log('🛒 Closing cart modal');
            cartModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close cart on overlay click
    const cartOverlay = document.querySelector('.cart-overlay');
    if (cartOverlay && cartModal) {
        cartOverlay.addEventListener('click', function() {
            cartModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (window.cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            
            if (!window.currentUser) {
                showNotification('Please login to place an order', 'error');
                cartModal.classList.add('hidden');
                const authModal = document.getElementById('auth-modal');
                if (authModal) {
                    authModal.classList.remove('hidden');
                }
                return;
            }
            
            // For now, just show success message
            showNotification('Checkout functionality coming soon!', 'info');
        });
    }
    
    // Login modal functionality
    const loginLink = document.getElementById('login-link');
    const authModal = document.getElementById('auth-modal');
    const closeAuth = document.getElementById('close-auth');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const loginContainer = document.getElementById('login-container');
    const registerContainer = document.getElementById('register-container');
    const authTitle = document.getElementById('auth-title');
    
    if (loginLink && authModal) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (window.currentUser) {
                // User is logged in, show logout option
                if (confirm(`Logged in as ${window.currentUser.name}. Do you want to logout?`)) {
                    logout();
                }
            } else {
                // User not logged in, show login modal
                console.log('🔐 Opening login modal');
                authModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        });
    }
    
    if (closeAuth && authModal) {
        closeAuth.addEventListener('click', function() {
            console.log('🔐 Closing auth modal');
            authModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close auth on overlay click
    const authOverlay = document.querySelector('.auth-overlay');
    if (authOverlay && authModal) {
        authOverlay.addEventListener('click', function() {
            authModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Switch between login and register
    if (showRegister && loginContainer && registerContainer && authTitle) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginContainer.classList.add('hidden');
            registerContainer.classList.remove('hidden');
            authTitle.textContent = 'Register for BR';
        });
    }
    
    if (showLogin && loginContainer && registerContainer && authTitle) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            registerContainer.classList.add('hidden');
            loginContainer.classList.remove('hidden');
            authTitle.textContent = 'Login to BR';
        });
    }
    
    // Handle login form
    const loginForm = document.getElementById('login-form-user');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const success = handleLogin(email, password);
            
            if (success) {
                authModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
                loginForm.reset();
            }
        });
    }
    
    // Handle register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const phone = document.getElementById('register-phone').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            
            const success = handleRegister(name, email, phone, password, confirmPassword);
            
            if (success) {
                authModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
                registerForm.reset();
            }
        });
    }
    
    console.log('✅ Working fix initialized successfully!');
    
    // Test functionality
    setTimeout(() => {
        console.log('🧪 Running functionality test...');
        
        const addToCartButtons = document.querySelectorAll('.add-to-cart, .add-to-cart-deal');
        const buyNowButtons = document.querySelectorAll('.buy-now, .buy-now-deal');
        
        console.log(`Found ${addToCartButtons.length} Add to Cart buttons`);
        console.log(`Found ${buyNowButtons.length} Buy Now buttons`);
        
        if (addToCartButtons.length > 0) {
            const firstBtn = addToCartButtons[0];
            const name = firstBtn.getAttribute('data-name');
            const price = firstBtn.getAttribute('data-price');
            console.log(`First button data: ${name} - $${price}`);
            
            // Add visual indicator
            firstBtn.style.border = '2px solid #28a745';
            setTimeout(() => {
                firstBtn.style.border = '';
            }, 3000);
        }
        
        showNotification('🔧 Working fix loaded successfully!', 'success');
    }, 1000);
});

// Global functions for testing
window.testCart = {
    add: function(name = 'Test Item', price = 2.99) {
        return addToCart(name, price);
    },
    show: function() {
        console.log('Current cart:', window.cart);
        return window.cart;
    },
    clear: function() {
        clearCart();
    }
};

window.testLogin = {
    register: function(name = 'Test User', email = 'test@test.com', password = '123456') {
        return handleRegister(name, email, '555-1234', password, password);
    },
    login: function(email = 'test@test.com', password = '123456') {
        return handleLogin(email, password);
    },
    logout: function() {
        logout();
    }
};

console.log('✅ Working fix loaded successfully!');
console.log('💡 Test with: window.testCart.add() or window.testLogin.register()');