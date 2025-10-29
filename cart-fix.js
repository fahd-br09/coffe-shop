// SIMPLE WORKING CART SYSTEM - BR Coffee Shop
console.log('🛒 Loading simple cart system...');

// Override any existing cart variables
window.cart = JSON.parse(localStorage.getItem('brCart') || '[]');
let cartTotal = 0;

// Ensure we use our cart variable
let cart = window.cart;

// Simple add to cart function
function addToCart(name, price) {
    console.log('Adding to cart:', name, price);
    
    // Find existing item
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now(),
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    // Save to storage
    localStorage.setItem('brCart', JSON.stringify(cart));
    
    // Update display
    updateCartCount();
    
    console.log('Cart updated:', cart);
    return true;
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// Simple notification
function showNotification(message, type = 'success') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Simple cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 20px; color: #666;">Your cart is empty</p>';
        return;
    }
    
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartItems.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #eee;">
            <div>
                <h4 style="margin: 0;">${item.name}</h4>
                <p style="margin: 0; color: #666;">$${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
            <div>
                <button onclick="removeFromCart(${item.id})" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Remove</button>
            </div>
        </div>
    `).join('') + `
        <div style="padding: 20px; text-align: center; font-weight: bold; font-size: 1.2rem;">
            Total: $${cartTotal.toFixed(2)}
        </div>
    `;
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('brCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification('Item removed from cart', 'success');
}

// Clear cart
function clearCart() {
    cart = [];
    localStorage.setItem('brCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification('Cart cleared', 'success');
}

// ROBUST Event listeners for buttons - Override any existing ones
document.addEventListener('click', function(e) {
    // Stop any other event listeners from interfering
    if (e.target.classList.contains('add-to-cart') || 
        e.target.classList.contains('add-to-cart-deal') ||
        e.target.classList.contains('buy-now') || 
        e.target.classList.contains('buy-now-deal')) {
        
        e.stopImmediatePropagation();
        e.preventDefault();
    }
    
    // Add to Cart buttons
    if (e.target.classList.contains('add-to-cart') || e.target.classList.contains('add-to-cart-deal')) {
        console.log('🛒 Add to cart clicked (cart-fix.js)');
        
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        console.log('Item data:', { name, price, element: e.target });
        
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
    
    // Buy Now buttons
    if (e.target.classList.contains('buy-now') || e.target.classList.contains('buy-now-deal')) {
        console.log('💳 Buy now clicked (cart-fix.js)');
        
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        console.log('Buy now data:', { name, price });
        
        if (name && price && !isNaN(price)) {
            addToCart(name, price);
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
        } else {
            showNotification('Invalid item data', 'error');
        }
        return false;
    }
}, true); // Use capture phase to ensure we get the event first

// Cart modal functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('🛒 Initializing cart modal...');
    
    const cartLink = document.getElementById('cart-link');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    
    // Open cart
    if (cartLink && cartModal) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Opening cart modal');
            cartModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            updateCartDisplay();
        });
    }
    
    // Close cart
    if (closeCart && cartModal) {
        closeCart.addEventListener('click', function() {
            console.log('Closing cart modal');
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
    
    // Clear cart button
    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear your cart?')) {
                clearCart();
            }
        });
    }
    
    // Initialize cart count
    updateCartCount();
    
    console.log('✅ Cart system ready!');
});

// Test functions
window.testCart = {
    add: function(name = 'Test Item', price = 2.99) {
        return addToCart(name, price);
    },
    show: function() {
        console.log('Current cart:', cart);
        return cart;
    },
    clear: function() {
        clearCart();
    }
};

console.log('✅ Simple cart system loaded successfully!');
console.log('💡 Use window.testCart.add() to test');

// Immediate test when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔧 Testing cart buttons on page load...');
    
    // Count buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart, .add-to-cart-deal');
    const buyNowButtons = document.querySelectorAll('.buy-now, .buy-now-deal');
    
    console.log(`Found ${addToCartButtons.length} Add to Cart buttons`);
    console.log(`Found ${buyNowButtons.length} Buy Now buttons`);
    
    // Test first button data
    if (addToCartButtons.length > 0) {
        const firstBtn = addToCartButtons[0];
        const name = firstBtn.getAttribute('data-name');
        const price = firstBtn.getAttribute('data-price');
        console.log(`First button: ${name} - $${price}`);
        
        // Add visual indicator that cart system is ready
        firstBtn.style.border = '2px solid #28a745';
        setTimeout(() => {
            firstBtn.style.border = '';
        }, 2000);
    }
    
    // Test cart elements
    const cartLink = document.getElementById('cart-link');
    const cartModal = document.getElementById('cart-modal');
    const cartCount = document.querySelector('.cart-count');
    
    console.log('Cart elements found:');
    console.log('- Cart link:', !!cartLink);
    console.log('- Cart modal:', !!cartModal);
    console.log('- Cart count:', !!cartCount);
    
    if (cartLink && cartModal && cartCount) {
        console.log('✅ All cart elements found - system should work!');
        showNotification('Cart system ready!', 'success');
    } else {
        console.error('❌ Missing cart elements');
        showNotification('Cart system error - check console', 'error');
    }
});