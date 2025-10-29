// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Menu category switching
const categoryButtons = document.querySelectorAll('.category-btn');
const menuCategories = document.querySelectorAll('.menu-category');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        // Hide all menu categories
        menuCategories.forEach(category => category.classList.add('hidden'));
        
        // Show selected category
        const targetCategory = button.getAttribute('data-category');
        const targetElement = document.getElementById(targetCategory);
        if (targetElement) {
            targetElement.classList.remove('hidden');
        }
    });
});

// CTA Button scroll to menu
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const menuSection = document.querySelector('#menu');
        if (menuSection) {
            menuSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Contact form handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Simulate form submission
    alert('Thank you for your message! We\'ll get back to you soon.');
    contactForm.reset();
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.menu-item, .stat, .info-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Coffee cup animation
const coffeeCup = document.querySelector('.coffee-cup');
let isAnimating = false;

if (coffeeCup) {
    coffeeCup.addEventListener('mouseenter', () => {
    if (!isAnimating) {
        isAnimating = true;
        coffeeCup.style.transform = 'scale(1.05) rotate(5deg)';
        coffeeCup.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            coffeeCup.style.transform = 'scale(1) rotate(0deg)';
            setTimeout(() => {
                isAnimating = false;
            }, 300);
        }, 300);
    }
});

    // Add floating animation to coffee cup
    coffeeCup.style.animation = 'float 3s ease-in-out infinite';
}

// Add CSS animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    .menu-item:hover {
        box-shadow: 0 5px 20px rgba(139, 69, 19, 0.2);
    }
    
    .stat:hover {
        box-shadow: 0 10px 30px rgba(139, 69, 19, 0.1);
    }
`;
document.head.appendChild(style);

// Loading Screen Management - Optimized
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen && !loadingScreen.classList.contains('fade-out')) {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
            if (loadingScreen.parentNode) {
                loadingScreen.remove();
            }
        }, 500);
    }
}

// Multiple ways to trigger loading screen removal
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(hideLoadingScreen, 1200); // Quick removal after DOM ready
});

window.addEventListener('load', () => {
    setTimeout(hideLoadingScreen, 1500); // Backup trigger after full load
});

// Click anywhere to skip loading screen
document.addEventListener('click', (e) => {
    if (e.target.closest('#loading-screen')) {
        hideLoadingScreen();
    }
});

// Keyboard shortcut to skip (Space or Enter)
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen && !loadingScreen.classList.contains('fade-out')) {
            e.preventDefault();
            hideLoadingScreen();
        }
    }
});

// Absolute fallback - force removal after 3 seconds
setTimeout(hideLoadingScreen, 3000);

// Ensure hero section is visible after loading
function ensureHeroVisible() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero) {
        hero.style.display = 'flex';
        hero.style.visibility = 'visible';
        hero.style.opacity = '1';
    }
    
    if (heroContent) {
        heroContent.style.visibility = 'visible';
        heroContent.style.opacity = '1';
    }
}

// Call after loading screen removal
setTimeout(ensureHeroVisible, 2000);

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero && scrolled < hero.offsetHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Add typing effect to hero title
const heroTitle = document.querySelector('.hero-content h1');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';

    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect after loading screen disappears
    window.addEventListener('load', () => {
        setTimeout(typeWriter, 2500); // Start after loading screen fades
    });
}



// Add click effect to menu items
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => {
        item.style.transform = 'scale(0.98)';
        setTimeout(() => {
            item.style.transform = 'scale(1)';
        }, 150);
    });
});

// Add hover effect to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
    });
});

// Add scroll progress indicator
const scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #8B4513, #A0522D);
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
});
// Admin Panel Functionality
function initializeAdminPanel() {
    console.log('🔧 Initializing admin panel...');
    
    const adminLink = document.getElementById('admin-link');
    const adminPanel = document.getElementById('admin-panel');
    const closeAdmin = document.getElementById('close-admin');
    const adminLogin = document.getElementById('admin-login');
    const adminDashboard = document.getElementById('admin-dashboard');
    const loginForm = document.getElementById('login-form');

    // Admin credentials (in real app, this would be server-side)
    const adminCredentials = {
        username: 'admin',
        password: 'br2023'
    };

    if (!adminLink || !adminPanel) {
        console.error('❌ Admin elements not found');
        return;
    }

    // Open admin panel
    adminLink.addEventListener('click', (e) => {
        console.log('🔧 Admin panel opening...');
        e.preventDefault();
        adminPanel.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });

    // Close admin panel
    if (closeAdmin) {
        closeAdmin.addEventListener('click', () => {
            console.log('🔧 Admin panel closing...');
            adminPanel.classList.add('hidden');
            document.body.style.overflow = 'auto';
            resetAdminPanel();
        });
    }

    // Close admin panel when clicking overlay
    const adminOverlay = document.querySelector('.admin-overlay');
    if (adminOverlay) {
        adminOverlay.addEventListener('click', () => {
            adminPanel.classList.add('hidden');
            document.body.style.overflow = 'auto';
            resetAdminPanel();
        });
    }

    // Handle admin login
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('admin-username')?.value;
            const password = document.getElementById('admin-password')?.value;
            
            if (username === adminCredentials.username && password === adminCredentials.password) {
                console.log('✅ Admin login successful');
                if (adminLogin) adminLogin.classList.add('hidden');
                if (adminDashboard) adminDashboard.classList.remove('hidden');
                loadAdminData();
            } else {
                alert('Invalid credentials. Try username: admin, password: br2023');
            }
        });
    }

    // Reset admin panel to login state
    function resetAdminPanel() {
        if (adminLogin) adminLogin.classList.remove('hidden');
        if (adminDashboard) adminDashboard.classList.add('hidden');
        if (loginForm) loginForm.reset();
    }
    
    console.log('✅ Admin panel initialized');
}

// Initialize admin panel when DOM is ready
document.addEventListener('DOMContentLoaded', initializeAdminPanel);

// Reset admin panel to login state
function resetAdminPanel() {
    adminLogin.classList.remove('hidden');
    adminDashboard.classList.add('hidden');
    loginForm.reset();
}

// Handle admin login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    
    if (username === adminCredentials.username && password === adminCredentials.password) {
        adminLogin.classList.add('hidden');
        adminDashboard.classList.remove('hidden');
        loadAdminData();
    } else {
        alert('Invalid credentials. Try username: admin, password: br2023');
    }
});

// Tab switching functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all tabs and panels
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding panel
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Menu management functionality
const addMenuForm = document.getElementById('add-menu-item');
const adminMenuItems = document.getElementById('admin-menu-items');

// Sample menu data (in real app, this would come from a database)
let menuData = [
    { id: 1, name: 'Espresso', description: 'Rich, bold shot of our signature blend', price: 3.50, category: 'coffee' },
    { id: 2, name: 'Cappuccino', description: 'Perfect balance of espresso, steamed milk, and foam', price: 4.75, category: 'coffee' },
    { id: 3, name: 'Croissant', description: 'Buttery, flaky pastry baked fresh daily', price: 3.25, category: 'pastries' },
    { id: 4, name: 'Iced Coffee', description: 'Cold brew served over ice with your choice of milk', price: 4.25, category: 'cold' }
];

// Load admin data
function loadAdminData() {
    displayMenuItems();
}

// Display menu items in admin panel
function displayMenuItems() {
    adminMenuItems.innerHTML = '';
    
    menuData.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'admin-menu-item';
        itemElement.innerHTML = `
            <div class="item-details">
                <h5>${item.name}</h5>
                <p>${item.description}</p>
                <small>Category: ${item.category}</small>
            </div>
            <div class="item-price">$${item.price.toFixed(2)}</div>
            <div class="item-actions">
                <button class="edit-btn" onclick="editMenuItem(${item.id})">Edit</button>
                <button class="delete-btn" onclick="deleteMenuItem(${item.id})">Delete</button>
            </div>
        `;
        adminMenuItems.appendChild(itemElement);
    });
}

// Add new menu item
addMenuForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('item-name').value;
    const description = document.getElementById('item-description').value;
    const price = parseFloat(document.getElementById('item-price').value);
    const category = document.getElementById('item-category').value;
    
    const newItem = {
        id: Date.now(), // Simple ID generation
        name,
        description,
        price,
        category
    };
    
    menuData.push(newItem);
    displayMenuItems();
    addMenuForm.reset();
    
    // Also update the main menu on the website
    updateMainMenu();
    
    alert('Menu item added successfully!');
});

// Delete menu item
function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        menuData = menuData.filter(item => item.id !== id);
        displayMenuItems();
        updateMainMenu();
        alert('Menu item deleted successfully!');
    }
}

// Edit menu item (simplified - just shows current values)
function editMenuItem(id) {
    const item = menuData.find(item => item.id === id);
    if (item) {
        const newName = prompt('Enter new name:', item.name);
        const newDescription = prompt('Enter new description:', item.description);
        const newPrice = prompt('Enter new price:', item.price);
        
        if (newName && newDescription && newPrice) {
            item.name = newName;
            item.description = newDescription;
            item.price = parseFloat(newPrice);
            
            displayMenuItems();
            updateMainMenu();
            alert('Menu item updated successfully!');
        }
    }
}

// Update main menu on website
function updateMainMenu() {
    const categories = ['coffee', 'pastries', 'cold'];
    
    categories.forEach(category => {
        const categoryElement = document.getElementById(category);
        if (categoryElement) {
            const categoryItems = menuData.filter(item => item.category === category);
            
            categoryElement.innerHTML = categoryItems.map(item => `
                <div class="menu-item">
                    <div class="item-info">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                    </div>
                    <span class="price">$${item.price.toFixed(2)}</span>
                </div>
            `).join('');
        }
    });
}

// Settings functionality
const saveSettingsBtn = document.querySelector('.save-settings');
saveSettingsBtn.addEventListener('click', () => {
    alert('Settings saved successfully!');
});

// Simulate real-time order updates
function simulateOrders() {
    const orderStatuses = document.querySelectorAll('.order-status');
    
    setInterval(() => {
        orderStatuses.forEach(status => {
            if (status.classList.contains('pending') && Math.random() > 0.7) {
                status.textContent = 'Completed';
                status.classList.remove('pending');
                status.classList.add('completed');
            }
        });
    }, 10000); // Check every 10 seconds
}

// Initialize admin features
document.addEventListener('DOMContentLoaded', () => {
    simulateOrders();
});

// Keyboard shortcuts for admin
document.addEventListener('keydown', (e) => {
    // Alt + A to open admin panel
    if (e.altKey && e.key === 'a') {
        e.preventDefault();
        adminLink.click();
    }
    
    // Escape to close admin panel
    if (e.key === 'Escape' && !adminPanel.classList.contains('hidden')) {
        closeAdmin.click();
    }
});

// Enhanced Cart System with Persistence
let cart = JSON.parse(localStorage.getItem('brCart') || '[]');
let cartTotal = 0;
let cartTax = 0;
let cartDeliveryFee = 0;
let cartGrandTotal = 0;

// Cart Configuration
const CART_CONFIG = {
    taxRate: 0.085, // 8.5%
    deliveryFee: 2.99,
    freeDeliveryThreshold: 25.00,
    maxQuantityPerItem: 10
};

// Cart Elements - Will be initialized when DOM is ready
let cartLink, cartModal, closeCart, cartItems, cartCount, cartTotalElement, clearCartBtn, checkoutBtn;

// Checkout Elements
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckout = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const orderTypeSelect = document.getElementById('order-type');
const deliveryAddressGroup = document.querySelector('.delivery-address');
const checkoutItemsElement = document.getElementById('checkout-items');
const checkoutTotalElement = document.getElementById('checkout-total');

// Open cart modal
cartLink.addEventListener('click', (e) => {
    e.preventDefault();
    cartModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    updateCartDisplay();
});

// Close cart modal
closeCart.addEventListener('click', () => {
    cartModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Close cart when clicking overlay
document.querySelector('.cart-overlay').addEventListener('click', () => {
    cartModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Enhanced Add to cart and Buy now functionality - Direct Event Listener
document.addEventListener('click', (e) => {
    // Handle Add to Cart buttons
    if (e.target.classList.contains('add-to-cart') || e.target.classList.contains('add-to-cart-deal')) {
        e.preventDefault();
        
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        if (name && price && !isNaN(price)) {
            // Ensure cart is initialized
            if (!cart) {
                cart = [];
            }
            
            // Add to cart
            try {
                const success = addToCart(name, price);
                
                if (success) {
                    // Visual feedback for button
                    const originalText = e.target.textContent;
                    const originalBg = e.target.style.background;
                    e.target.style.background = '#28a745';
                    e.target.textContent = 'Added!';
                    
                    setTimeout(() => {
                        e.target.style.background = originalBg;
                        e.target.textContent = originalText;
                    }, 1500);
                    
                    showNotification(`${name} added to cart!`, 'success');
                } else {
                    showNotification('Failed to add item to cart', 'error');
                }
            } catch (error) {
                console.error('Error adding to cart:', error);
                showNotification('Error adding item to cart', 'error');
            }
        } else {
            showNotification('Item information missing or invalid', 'error');
        }
    }
    
    // Handle Buy Now buttons
    if (e.target.classList.contains('buy-now') || e.target.classList.contains('buy-now-deal')) {
        e.preventDefault();
        
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        if (name && price) {
            // Add to cart and go directly to checkout
            const success = addToCart(name, price);
            
            if (success) {
                showNotification(`${name} added to cart. Opening checkout...`, 'success');
                
                // Visual feedback
                const originalText = e.target.textContent;
                e.target.textContent = 'Processing...';
                e.target.disabled = true;
                
                setTimeout(() => {
                    // Open cart first, then checkout
                    const cartLink = document.getElementById('cart-link');
                    const checkoutBtn = document.getElementById('checkout-btn');
                    
                    if (cartLink) {
                        cartLink.click();
                        setTimeout(() => {
                            if (checkoutBtn) {
                                checkoutBtn.click();
                            }
                        }, 300);
                    }
                    
                    // Reset button
                    e.target.textContent = originalText;
                    e.target.disabled = false;
                }, 800);
            } else {
                showNotification('Failed to add item to cart', 'error');
            }
        } else {
            console.error('Missing name or price for buy now:', { name, price });
            showNotification('Item information missing', 'error');
        }
    }
});

console.log('🛒 Cart event listeners attached');

// Initialize Cart System
function initializeCartSystem() {
    console.log('🛒 Initializing cart system...');
    
    // Get cart elements
    cartLink = document.getElementById('cart-link');
    cartModal = document.getElementById('cart-modal');
    closeCart = document.getElementById('close-cart');
    cartItems = document.getElementById('cart-items');
    cartCount = document.querySelector('.cart-count');
    cartTotalElement = document.getElementById('cart-total');
    clearCartBtn = document.getElementById('clear-cart');
    checkoutBtn = document.getElementById('checkout-btn');
    
    // Check if elements exist
    console.log('Cart elements found:');
    console.log('- cartLink:', !!cartLink);
    console.log('- cartModal:', !!cartModal);
    console.log('- cartCount:', !!cartCount);
    console.log('- cartItems:', !!cartItems);
    
    if (!cartLink || !cartModal || !cartCount) {
        console.error('❌ Critical cart elements missing!');
        return false;
    }
    
    // Set up cart modal event listeners
    if (cartLink) {
        cartLink.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('🛒 Opening cart modal');
            cartModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            updateCartDisplay();
        });
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', () => {
            console.log('🛒 Closing cart modal');
            cartModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close cart when clicking overlay
    const cartOverlay = document.querySelector('.cart-overlay');
    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => {
            cartModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Clear cart button
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Cart is already empty', 'info');
                return;
            }
            
            if (confirm(`Are you sure you want to clear all ${cart.length} items from your cart?`)) {
                cart = [];
                saveCartToStorage();
                updateCartCount();
                updateCartTotal();
                updateCartDisplay();
                showNotification('Cart cleared successfully', 'success');
            }
        });
    }
    
    // Initialize cart display
    updateCartCount();
    updateCartTotal();
    
    console.log('✅ Cart system initialized successfully');
    return true;
}

// Initialize cart when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeCartSystem();
});

// Enhanced add item to cart with validation
function addToCart(name, price, customization = {}) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        if (existingItem.quantity >= CART_CONFIG.maxQuantityPerItem) {
            showNotification(`Maximum ${CART_CONFIG.maxQuantityPerItem} items allowed per product`, 'error');
            return false;
        }
        existingItem.quantity += 1;
    } else {
        const newItem = {
            id: Date.now() + Math.random(), // Unique ID
            name: name,
            price: price,
            quantity: 1,
            addedAt: new Date().toISOString(),
            customization: customization
        };
        cart.push(newItem);
    }
    
    saveCartToStorage();
    updateCartCount();
    updateCartTotal();
    return true;
}

// Enhanced remove item from cart
function removeFromCart(itemId) {
    const itemIndex = cart.findIndex(item => item.id == itemId);
    if (itemIndex > -1) {
        const removedItem = cart[itemIndex];
        cart.splice(itemIndex, 1);
        
        saveCartToStorage();
        updateCartCount();
        updateCartTotal();
        updateCartDisplay();
        
        showNotification(`${removedItem.name} removed from cart`, 'info');
        
        // Animate removal
        const cartItemElement = document.querySelector(`[data-item-id="${itemId}"]`);
        if (cartItemElement) {
            cartItemElement.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => updateCartDisplay(), 300);
        }
    }
}

// Enhanced update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id == itemId);
    if (item) {
        const newQuantity = item.quantity + change;
        
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else if (newQuantity > CART_CONFIG.maxQuantityPerItem) {
            showNotification(`Maximum ${CART_CONFIG.maxQuantityPerItem} items allowed`, 'error');
        } else {
            item.quantity = newQuantity;
            
            saveCartToStorage();
            updateCartCount();
            updateCartTotal();
            updateCartDisplay();
            
            // Visual feedback
            const quantityElement = document.querySelector(`[data-item-id="${itemId}"] .quantity`);
            if (quantityElement) {
                quantityElement.style.animation = 'quantityPulse 0.3s ease';
                setTimeout(() => {
                    quantityElement.style.animation = '';
                }, 300);
            }
        }
    }
}

// Update cart count in navigation
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Enhanced cart calculations
function updateCartTotal() {
    // Calculate subtotal
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Calculate tax
    cartTax = cartTotal * CART_CONFIG.taxRate;
    
    // Calculate delivery fee
    const orderType = document.getElementById('order-type')?.value;
    if (orderType === 'delivery' && cartTotal < CART_CONFIG.freeDeliveryThreshold) {
        cartDeliveryFee = CART_CONFIG.deliveryFee;
    } else {
        cartDeliveryFee = 0;
    }
    
    // Calculate grand total
    cartGrandTotal = cartTotal + cartTax + cartDeliveryFee;
    
    // Update display
    if (cartTotalElement) {
        cartTotalElement.textContent = cartGrandTotal.toFixed(2);
    }
    
    updateCartSummary();
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('brCart', JSON.stringify(cart));
}

// Update cart summary display
function updateCartSummary() {
    const subtotalElement = document.getElementById('cart-subtotal');
    const taxElement = document.getElementById('cart-tax');
    const deliveryElement = document.getElementById('cart-delivery');
    const grandTotalElement = document.getElementById('cart-grand-total');
    
    if (subtotalElement) subtotalElement.textContent = cartTotal.toFixed(2);
    if (taxElement) taxElement.textContent = cartTax.toFixed(2);
    if (deliveryElement) deliveryElement.textContent = cartDeliveryFee.toFixed(2);
    if (grandTotalElement) grandTotalElement.textContent = cartGrandTotal.toFixed(2);
}

// Enhanced cart display with better UI
function updateCartDisplay() {
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart-container">
                <div class="empty-cart-icon">🛒</div>
                <p class="empty-cart">Your cart is empty</p>
                <p class="empty-cart-subtitle">Add some delicious items to get started!</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-item-id="${item.id}">
            <div class="cart-item-image">
                <img src="${getItemImageUrl(item.name)}" alt="${item.name}" class="mini-item-image" loading="lazy">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="item-price">$${item.price.toFixed(2)} each</p>
                <p class="item-total">Total: $${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn minus" onclick="updateQuantity('${item.id}', -1)" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" onclick="updateQuantity('${item.id}', 1)" ${item.quantity >= CART_CONFIG.maxQuantityPerItem ? 'disabled' : ''}>+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">
                    <span class="remove-icon">🗑️</span>
                    Remove
                </button>
            </div>
        </div>
    `).join('');
    
    // Add cart summary
    const cartSummaryHTML = `
        <div class="cart-summary">
            <div class="summary-line">
                <span>Subtotal:</span>
                <span>$<span id="cart-subtotal">${cartTotal.toFixed(2)}</span></span>
            </div>
            <div class="summary-line">
                <span>Tax (8.5%):</span>
                <span>$<span id="cart-tax">${cartTax.toFixed(2)}</span></span>
            </div>
            <div class="summary-line delivery-line ${cartDeliveryFee > 0 ? '' : 'hidden'}">
                <span>Delivery Fee:</span>
                <span>$<span id="cart-delivery">${cartDeliveryFee.toFixed(2)}</span></span>
            </div>
            ${cartTotal >= CART_CONFIG.freeDeliveryThreshold ? '<div class="free-delivery-notice">🎉 Free delivery unlocked!</div>' : ''}
            <div class="summary-line total-line">
                <span><strong>Total:</strong></span>
                <span><strong>$<span id="cart-grand-total">${cartGrandTotal.toFixed(2)}</span></strong></span>
            </div>
        </div>
    `;
    
    cartItems.insertAdjacentHTML('beforeend', cartSummaryHTML);
}

// Get image URL for cart items
function getItemImageUrl(itemName) {
    const imageMap = {
        'Espresso': 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=100&h=100&fit=crop&crop=center',
        'Cappuccino': 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=100&h=100&fit=crop&crop=center',
        'Latte': 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=100&h=100&fit=crop&crop=center',
        'Americano': 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=100&h=100&fit=crop&crop=center',
        'Macchiato': 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=100&h=100&fit=crop&crop=center',
        'Mocha': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center',
        'Iced Coffee': 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=100&h=100&fit=crop&crop=center',
        'Cold Brew': 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=100&h=100&fit=crop&crop=center',
        'Frappuccino': 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=100&h=100&fit=crop&crop=center',
        'Iced Latte': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=100&h=100&fit=crop&crop=center',
        'Iced Mocha': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center',
        'Nitro Cold Brew': 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=100&h=100&fit=crop&crop=center',
        'Frappé': 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=100&h=100&fit=crop&crop=center',
        'Croissant': 'https://images.unsplash.com/photo-1555507036-ab794f4afe5e?w=100&h=100&fit=crop&crop=center',
        'Blueberry Muffin': 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=100&h=100&fit=crop&crop=center',
        'Club Sandwich': 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=100&h=100&fit=crop&crop=center',
        'Everything Bagel': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&h=100&fit=crop&crop=center',
        'Chocolate Chip Cookie': 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=100&h=100&fit=crop&crop=center'
    };
    return imageMap[itemName] || 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=100&h=100&fit=crop&crop=center';
}

// Enhanced clear cart with confirmation
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Cart is already empty', 'info');
            return;
        }
        
        if (confirm(`Are you sure you want to clear all ${cart.length} items from your cart?`)) {
            cart = [];
            saveCartToStorage();
            updateCartCount();
            updateCartTotal();
            updateCartDisplay();
            showNotification('Cart cleared successfully', 'success');
        }
    });
}

// Checkout process
// Enhanced checkout process with validation
checkoutBtn.addEventListener('click', () => {
    // Validate cart
    if (cart.length === 0) {
        showNotification('Your cart is empty! Add some items first.', 'error');
        return;
    }
    
    // Check authentication
    if (!currentUser) {
        showNotification('Please login to place an order', 'error');
        cartModal.classList.add('hidden');
        authModal.classList.remove('hidden');
        return;
    }
    
    // Validate cart items (check if items still exist, prices haven't changed)
    if (!validateCartItems()) {
        return;
    }
    
    // Proceed to checkout
    cartModal.classList.add('hidden');
    checkoutModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    updateCheckoutDisplay();
    prefillCheckoutForm();
    
    showNotification('Proceeding to checkout...', 'info');
});

// Close checkout modal
closeCheckout.addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Close checkout when clicking overlay
document.querySelector('.checkout-overlay').addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Show/hide delivery address based on order type
orderTypeSelect.addEventListener('change', (e) => {
    if (e.target.value === 'delivery') {
        deliveryAddressGroup.classList.remove('hidden');
        document.getElementById('delivery-address').required = true;
    } else {
        deliveryAddressGroup.classList.add('hidden');
        document.getElementById('delivery-address').required = false;
    }
});

// Update checkout display
function updateCheckoutDisplay() {
    checkoutItemsElement.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    checkoutTotalElement.textContent = cartTotal.toFixed(2);
}

// Handle checkout form submission
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(checkoutForm);
    const orderData = {
        customer: {
            name: document.getElementById('customer-name').value,
            email: document.getElementById('customer-email').value,
            phone: document.getElementById('customer-phone').value
        },
        orderType: document.getElementById('order-type').value,
        deliveryAddress: document.getElementById('delivery-address').value,
        specialInstructions: document.getElementById('special-instructions').value,
        items: cart,
        total: cartTotal,
        orderTime: new Date().toISOString(),
        orderId: 'BR' + Date.now()
    };
    
    // Simulate order processing
    processOrder(orderData);
});

// Process order
function processOrder(orderData) {
    // Show loading state
    const submitBtn = document.querySelector('.place-order-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        alert(`Order placed successfully! Your order ID is: ${orderData.orderId}\n\nEstimated ${orderData.orderType === 'pickup' ? 'pickup' : 'delivery'} time: 15-20 minutes.`);
        
        // Clear cart and close modals
        cart = [];
        updateCartCount();
        updateCartTotal();
        checkoutModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        checkoutForm.reset();
        
        // Add order to admin panel (simulate)
        addOrderToAdmin(orderData);
        
    }, 2000);
}

// Add order to admin panel
function addOrderToAdmin(orderData) {
    const ordersList = document.querySelector('.orders-list');
    if (ordersList) {
        const orderElement = document.createElement('div');
        orderElement.className = 'order-item';
        orderElement.innerHTML = `
            <div class="order-info">
                <span class="order-id">${orderData.orderId}</span>
                <span class="order-time">${new Date().toLocaleTimeString()}</span>
                <span class="order-customer">${orderData.customer.name}</span>
            </div>
            <div class="order-items">${orderData.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}</div>
            <div class="order-total">$${orderData.total.toFixed(2)}</div>
            <div class="order-status pending">Pending</div>
        `;
        ordersList.insertBefore(orderElement, ordersList.firstChild);
    }
}

// Initialize cart system
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateCartTotal();
});

// Keyboard shortcuts for cart
document.addEventListener('keydown', (e) => {
    // Ctrl + Shift + C to open cart
    if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        cartLink.click();
    }
});

// Authentication System
let currentUser = null;
let users = JSON.parse(localStorage.getItem('brUsers') || '[]');

// Auth Elements
const loginLink = document.getElementById('login-link');
const authModal = document.getElementById('auth-modal');
const closeAuth = document.getElementById('close-auth');
const authTitle = document.getElementById('auth-title');
const loginContainer = document.getElementById('login-container');
const registerContainer = document.getElementById('register-container');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const loginFormUser = document.getElementById('login-form-user');
const registerForm = document.getElementById('register-form');
const userStatus = document.getElementById('user-status');

// Payment Elements
const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
const cardDetails = document.getElementById('card-details');
const orderTypeSelectPayment = document.getElementById('order-type');
const deliveryFeeElement = document.querySelector('.delivery-fee');

// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('brCurrentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserStatus();
    }
});

// Open auth modal
loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentUser) {
        // User is logged in, show logout option
        if (confirm('Do you want to logout?')) {
            logout();
        }
    } else {
        // User not logged in, show login modal
        authModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
});

// Close auth modal
closeAuth.addEventListener('click', () => {
    authModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Close auth when clicking overlay
document.querySelector('.auth-overlay').addEventListener('click', () => {
    authModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Switch between login and register
showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.classList.add('hidden');
    registerContainer.classList.remove('hidden');
    authTitle.textContent = 'Register for BR';
});

showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    authTitle.textContent = 'Login to BR';
});

// Handle login
loginFormUser.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('brCurrentUser', JSON.stringify(user));
        updateUserStatus();
        authModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        loginFormUser.reset();
        
        // Show success message
        showNotification('Welcome back, ' + user.name + '!', 'success');
    } else {
        showNotification('Invalid email or password', 'error');
    }
});

// Handle registration
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    
    // Validation
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        showNotification('Email already registered', 'error');
        return;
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
    
    users.push(newUser);
    localStorage.setItem('brUsers', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('brCurrentUser', JSON.stringify(newUser));
    
    updateUserStatus();
    authModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    registerForm.reset();
    
    showNotification('Registration successful! Welcome to BR!', 'success');
});

// Update user status in navigation
function updateUserStatus() {
    if (currentUser) {
        userStatus.textContent = currentUser.name;
        document.body.classList.add('user-logged-in');
        
        // Pre-fill checkout form if user is logged in
        if (document.getElementById('customer-name')) {
            document.getElementById('customer-name').value = currentUser.name;
            document.getElementById('customer-email').value = currentUser.email;
            document.getElementById('customer-phone').value = currentUser.phone;
        }
    } else {
        userStatus.textContent = 'Login';
        document.body.classList.remove('user-logged-in');
    }
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('brCurrentUser');
    updateUserStatus();
    showNotification('Logged out successfully', 'success');
}

// Payment Method Handling
paymentMethods.forEach(method => {
    method.addEventListener('change', (e) => {
        if (e.target.value === 'credit-card') {
            cardDetails.classList.remove('hidden');
            // Make card fields required
            document.getElementById('card-number').required = true;
            document.getElementById('card-expiry').required = true;
            document.getElementById('card-cvv').required = true;
            document.getElementById('card-name').required = true;
        } else {
            cardDetails.classList.add('hidden');
            // Remove required from card fields
            document.getElementById('card-number').required = false;
            document.getElementById('card-expiry').required = false;
            document.getElementById('card-cvv').required = false;
            document.getElementById('card-name').required = false;
        }
        
        // Handle cash payment for pickup only
        if (e.target.value === 'cash') {
            const orderType = document.getElementById('order-type');
            if (orderType.value === 'delivery') {
                showNotification('Cash payment is only available for pickup orders', 'error');
                e.target.checked = false;
            }
        }
    });
});

// Card number formatting
document.getElementById('card-number').addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
});

// Expiry date formatting
document.getElementById('card-expiry').addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
});

// CVV formatting
document.getElementById('card-cvv').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
});

// Update checkout totals with fees and tax
function updateCheckoutTotals() {
    const subtotal = cartTotal;
    const orderType = document.getElementById('order-type').value;
    const deliveryFee = orderType === 'delivery' ? 2.99 : 0;
    const taxRate = 0.085; // 8.5%
    const taxAmount = (subtotal + deliveryFee) * taxRate;
    const total = subtotal + deliveryFee + taxAmount;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('delivery-fee').textContent = deliveryFee.toFixed(2);
    document.getElementById('tax-amount').textContent = taxAmount.toFixed(2);
    document.getElementById('checkout-total').textContent = total.toFixed(2);
    
    // Show/hide delivery fee
    if (orderType === 'delivery') {
        deliveryFeeElement.classList.remove('hidden');
    } else {
        deliveryFeeElement.classList.add('hidden');
    }
}

// Update checkout display function (enhanced)
function updateCheckoutDisplay() {
    checkoutItemsElement.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    updateCheckoutTotals();
}

// Order type change handler
if (orderTypeSelectPayment) {
    orderTypeSelectPayment.addEventListener('change', () => {
        updateCheckoutTotals();
        
        // Disable cash for delivery
        const cashOption = document.getElementById('cash');
        if (orderTypeSelectPayment.value === 'delivery' && cashOption.checked) {
            cashOption.checked = false;
            cardDetails.classList.add('hidden');
            showNotification('Cash payment is not available for delivery. Please select another payment method.', 'error');
        }
    });
}

// Enhanced checkout process with authentication check
const originalCheckoutBtn = checkoutBtn;
if (originalCheckoutBtn) {
    originalCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        
        if (!currentUser) {
            showNotification('Please login to place an order', 'error');
            cartModal.classList.add('hidden');
            authModal.classList.remove('hidden');
            return;
        }
        
        cartModal.classList.add('hidden');
        checkoutModal.classList.remove('hidden');
        updateCheckoutDisplay();
    });
}

// Enhanced order processing with payment
function processOrder(orderData) {
    const submitBtn = document.querySelector('.place-order-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoading = document.querySelector('.btn-loading');
    
    // Show loading state
    submitBtn.disabled = true;
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    
    // Simulate payment processing
    setTimeout(() => {
        // Simulate payment success/failure
        const paymentSuccess = Math.random() > 0.1; // 90% success rate
        
        if (paymentSuccess) {
            // Payment successful
            showNotification(`Payment successful! Order ${orderData.orderId} confirmed.`, 'success');
            
            // Clear cart and close modals
            cart = [];
            updateCartCount();
            updateCartTotal();
            checkoutModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            checkoutForm.reset();
            
            // Add order to admin panel
            addOrderToAdmin(orderData);
            
            // Send confirmation email (simulated)
            sendOrderConfirmation(orderData);
            
        } else {
            // Payment failed
            showNotification('Payment failed. Please try again or use a different payment method.', 'error');
        }
        
        // Reset button
        submitBtn.disabled = false;
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        
    }, 3000); // 3 second processing time
}

// Send order confirmation (simulated)
function sendOrderConfirmation(orderData) {
    console.log('Order confirmation sent to:', orderData.customer.email);
    console.log('Order details:', orderData);
    
    // In a real app, this would send an actual email
    setTimeout(() => {
        showNotification('Order confirmation sent to your email!', 'success');
    }, 1000);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10004;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    const closeBtn = notification.querySelector('button');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add slide-in animation
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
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
`;
document.head.appendChild(notificationStyle);

// Create add to cart animation
function createAddToCartAnimation(button, itemName, itemPrice) {
    // Get button position
    const buttonRect = button.getBoundingClientRect();
    const cartIcon = document.querySelector('.cart-link');
    const cartRect = cartIcon.getBoundingClientRect();
    
    // Find the menu item container to get the image
    const menuCard = button.closest('.menu-card, .deal-card');
    const itemImage = menuCard ? menuCard.querySelector('.menu-item-image, .deal-item-image') : null;
    const imageUrl = itemImage ? itemImage.src : getItemImageUrl(itemName);
    
    // Create animated card
    const animatedCard = document.createElement('div');
    animatedCard.className = 'cart-animation';
    animatedCard.style.left = buttonRect.left + 'px';
    animatedCard.style.top = buttonRect.top + 'px';
    
    animatedCard.innerHTML = `
        <div class="mini-card">
            <img src="${imageUrl}" alt="${itemName}" class="mini-card-image" loading="lazy">
            <div class="mini-card-info">
                <h4>${itemName}</h4>
                <p>$${itemPrice.toFixed(2)}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(animatedCard);
    
    // Animate to cart
    setTimeout(() => {
        animatedCard.style.left = cartRect.left + 'px';
        animatedCard.style.top = cartRect.top + 'px';
        animatedCard.classList.add('animate');
    }, 100);
    
    // Remove animation element and animate cart
    setTimeout(() => {
        animatedCard.remove();
        
        // Animate cart icon
        cartIcon.classList.add('cart-bounce');
        setTimeout(() => {
            cartIcon.classList.remove('cart-bounce');
        }, 600);
        
        // Animate cart count
        const cartCount = document.querySelector('.cart-count');
        cartCount.classList.add('cart-count-pulse');
        setTimeout(() => {
            cartCount.classList.remove('cart-count-pulse');
        }, 400);
        
    }, 900);
    
    // Show success notification
    setTimeout(() => {
        showNotification(`${itemName} added to cart!`, 'success');
    }, 200);
}

// Validate cart items before checkout
function validateCartItems() {
    let isValid = true;
    const invalidItems = [];
    
    cart.forEach(item => {
        // Check quantity limits
        if (item.quantity > CART_CONFIG.maxQuantityPerItem) {
            invalidItems.push(`${item.name}: quantity exceeds limit`);
            isValid = false;
        }
        
        // Check price validity (in real app, would check against current menu prices)
        if (item.price <= 0) {
            invalidItems.push(`${item.name}: invalid price`);
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification(`Cart validation failed: ${invalidItems.join(', ')}`, 'error');
    }
    
    return isValid;
}

// Prefill checkout form with user data
function prefillCheckoutForm() {
    if (currentUser) {
        const nameField = document.getElementById('customer-name');
        const emailField = document.getElementById('customer-email');
        const phoneField = document.getElementById('customer-phone');
        
        if (nameField) nameField.value = currentUser.name || '';
        if (emailField) emailField.value = currentUser.email || '';
        if (phoneField) phoneField.value = currentUser.phone || '';
    }
}

// Initialize cart on page load
function initializeCart() {
    // Load cart from storage
    cart = JSON.parse(localStorage.getItem('brCart') || '[]');
    
    // Update displays
    updateCartCount();
    updateCartTotal();
    
    // Clean up old cart items (older than 24 hours)
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    cart = cart.filter(item => {
        const addedDate = new Date(item.addedAt || Date.now());
        return addedDate > oneDayAgo;
    });
    
    saveCartToStorage();
}

// Cart analytics and insights
function getCartInsights() {
    const insights = {
        totalItems: cart.reduce((sum, item) => sum + item.quantity, 0),
        totalValue: cartGrandTotal,
        averageItemPrice: cart.length > 0 ? cartTotal / cart.reduce((sum, item) => sum + item.quantity, 0) : 0,
        mostExpensiveItem: cart.reduce((max, item) => item.price > max.price ? item : max, {price: 0}),
        categories: {}
    };
    
    // Categorize items
    cart.forEach(item => {
        const category = getCategoryForItem(item.name);
        insights.categories[category] = (insights.categories[category] || 0) + item.quantity;
    });
    
    return insights;
}

// Get category for item (helper function)
function getCategoryForItem(itemName) {
    const coffeeItems = ['Espresso', 'Cappuccino', 'Latte', 'Americano', 'Macchiato', 'Mocha'];
    const pastryItems = ['Croissant', 'Blueberry Muffin', 'Chocolate Chip Cookie', 'Everything Bagel'];
    const coldItems = ['Iced Coffee', 'Frappuccino', 'Cold Brew', 'Iced Latte', 'Iced Mocha'];
    
    if (coffeeItems.includes(itemName)) return 'coffee';
    if (pastryItems.includes(itemName)) return 'pastries';
    if (coldItems.includes(itemName)) return 'cold';
    return 'other';
}

// Export cart data (for admin or analytics)
function exportCartData() {
    const cartData = {
        items: cart,
        totals: {
            subtotal: cartTotal,
            tax: cartTax,
            delivery: cartDeliveryFee,
            grandTotal: cartGrandTotal
        },
        insights: getCartInsights(),
        timestamp: new Date().toISOString(),
        user: currentUser ? currentUser.email : 'guest'
    };
    
    return cartData;
}

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', () => {
    initializeCart();
});

// Menu Search Functionality
const menuSearchInput = document.getElementById('menu-search-input');
const searchBtn = document.querySelector('.search-btn');

if (menuSearchInput) {
    menuSearchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterMenuItems(searchTerm);
    });
}

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const searchTerm = menuSearchInput.value.toLowerCase();
        filterMenuItems(searchTerm);
    });
}

function filterMenuItems(searchTerm) {
    const menuCards = document.querySelectorAll('.menu-card');
    const dealCards = document.querySelectorAll('.deal-card');
    
    // Filter menu cards
    menuCards.forEach(card => {
        const title = card.querySelector('h4').textContent.toLowerCase();
        const description = card.querySelector('.card-description')?.textContent.toLowerCase() || '';
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = searchTerm === '' ? 'block' : 'none';
        }
    });
    
    // Filter deal cards
    dealCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = searchTerm === '' ? 'block' : 'none';
        }
    });
}

// Deals Carousel Functionality
const dealsContainer = document.querySelector('.deals-container');
const prevBtn = document.getElementById('deals-prev');
const nextBtn = document.getElementById('deals-next');

if (prevBtn && nextBtn && dealsContainer) {
    const cardWidth = 280 + 24; // card width + gap
    
    prevBtn.addEventListener('click', () => {
        dealsContainer.scrollBy({
            left: -cardWidth,
            behavior: 'smooth'
        });
    });
    
    nextBtn.addEventListener('click', () => {
        dealsContainer.scrollBy({
            left: cardWidth,
            behavior: 'smooth'
        });
    });
    
    // Add touch/swipe support for mobile
    let isDown = false;
    let startX;
    let scrollLeft;
    
    dealsContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - dealsContainer.offsetLeft;
        scrollLeft = dealsContainer.scrollLeft;
        dealsContainer.style.cursor = 'grabbing';
    });
    
    dealsContainer.addEventListener('mouseleave', () => {
        isDown = false;
        dealsContainer.style.cursor = 'grab';
    });
    
    dealsContainer.addEventListener('mouseup', () => {
        isDown = false;
        dealsContainer.style.cursor = 'grab';
    });
    
    dealsContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - dealsContainer.offsetLeft;
        const walk = (x - startX) * 2;
        dealsContainer.scrollLeft = scrollLeft - walk;
    });
    
    // Touch events for mobile
    dealsContainer.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX - dealsContainer.offsetLeft;
        scrollLeft = dealsContainer.scrollLeft;
    });
    
    dealsContainer.addEventListener('touchmove', (e) => {
        if (!startX) return;
        const x = e.touches[0].pageX - dealsContainer.offsetLeft;
        const walk = (x - startX) * 2;
        dealsContainer.scrollLeft = scrollLeft - walk;
    });
}

// Deal Timer Functionality
function updateDealTimers() {
    const dealEnds = document.querySelectorAll('.deal-ends');
    
    dealEnds.forEach(element => {
        const timeText = element.textContent;
        const timeMatch = timeText.match(/(\d+):(\d+)/);
        
        if (timeMatch) {
            let minutes = parseInt(timeMatch[1]);
            let seconds = parseInt(timeMatch[2]);
            
            // Countdown logic
            const interval = setInterval(() => {
                seconds--;
                
                if (seconds < 0) {
                    minutes--;
                    seconds = 59;
                }
                
                if (minutes < 0) {
                    clearInterval(interval);
                    element.textContent = 'Deal Expired';
                    element.style.color = '#e74c3c';
                    return;
                }
                
                element.textContent = `Ends in: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }, 1000);
        }
    });
}

// Favorite Functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('favorite-btn')) {
        e.target.style.color = e.target.style.color === 'red' ? '' : 'red';
        e.target.textContent = e.target.textContent === '♡' ? '♥' : '♡';
        
        // Save to localStorage
        const card = e.target.closest('.menu-card, .deal-card');
        const itemName = card.querySelector('h3, h4').textContent;
        
        let favorites = JSON.parse(localStorage.getItem('brFavorites') || '[]');
        
        if (e.target.textContent === '♥') {
            if (!favorites.includes(itemName)) {
                favorites.push(itemName);
                showNotification(`${itemName} added to favorites!`, 'success');
            }
        } else {
            favorites = favorites.filter(fav => fav !== itemName);
            showNotification(`${itemName} removed from favorites`, 'info');
        }
        
        localStorage.setItem('brFavorites', JSON.stringify(favorites));
    }
});

// Load favorites on page load
function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('brFavorites') || '[]');
    
    document.querySelectorAll('.menu-card, .deal-card').forEach(card => {
        const itemName = card.querySelector('h3, h4').textContent;
        const favoriteBtn = card.querySelector('.favorite-btn');
        
        if (favorites.includes(itemName)) {
            favoriteBtn.style.color = 'red';
            favoriteBtn.textContent = '♥';
        }
    });
}





// Initialize menu features
document.addEventListener('DOMContentLoaded', () => {
    loadFavorites();
    updateDealTimers();
    
    // Auto-scroll deals carousel (pause on hover)
    if (dealsContainer) {
        let autoScrollInterval;
        const cardWidth = 280 + 24; // card width + gap
        
        function startAutoScroll() {
            autoScrollInterval = setInterval(() => {
                if (dealsContainer.scrollLeft >= dealsContainer.scrollWidth - dealsContainer.clientWidth) {
                    dealsContainer.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    dealsContainer.scrollBy({ left: cardWidth, behavior: 'smooth' });
                }
            }, 4000); // Auto-scroll every 4 seconds
        }
        
        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }
        
        // Start auto-scroll
        startAutoScroll();
        
        // Pause on hover
        dealsContainer.addEventListener('mouseenter', stopAutoScroll);
        dealsContainer.addEventListener('mouseleave', startAutoScroll);
        
        // Pause on touch
        dealsContainer.addEventListener('touchstart', stopAutoScroll);
        dealsContainer.addEventListener('touchend', () => {
            setTimeout(startAutoScroll, 3000); // Resume after 3 seconds
        });
    }
});

// Image Loading and Error Handling
document.addEventListener('DOMContentLoaded', () => {
    // Handle image loading
    const images = document.querySelectorAll('.menu-item-image, .deal-item-image');
    
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.classList.add('loaded');
        });
        
        img.addEventListener('error', () => {
            // Fallback to a coffee emoji or placeholder
            img.style.background = 'linear-gradient(135deg, #8B4513, #A0522D)';
            img.style.display = 'flex';
            img.style.alignItems = 'center';
            img.style.justifyContent = 'center';
            img.style.color = 'white';
            img.style.fontSize = '3rem';
            img.innerHTML = '☕';
        });
    });
});

// Preload images for better performance
function preloadImages() {
    const imageUrls = [
        'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1555507036-ab794f4afe5e?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=300&fit=crop&crop=center'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Start preloading after page load
window.addEventListener('load', () => {
    setTimeout(preloadImages, 1000);
});

// Enhanced Image Loading and Error Handling
document.addEventListener('DOMContentLoaded', () => {
    // Handle image loading for menu and deal images
    const images = document.querySelectorAll('.menu-item-image, .deal-item-image');
    
    images.forEach(img => {
        // Set up load handler
        img.addEventListener('load', () => {
            img.classList.add('loaded');
            img.style.opacity = '1';
        });
        
        // Set up error handler
        img.addEventListener('error', () => {
            console.log('Image failed to load:', img.src);
            img.style.display = 'none';
            // The CSS fallback background will automatically show
        });
        
        // Check if image is already loaded (cached)
        if (img.complete && img.naturalHeight !== 0) {
            img.classList.add('loaded');
            img.style.opacity = '1';
        } else if (img.complete && img.naturalHeight === 0) {
            // Image failed to load
            img.style.display = 'none';
        }
    });
    
    // Add a timeout to catch slow-loading images
    setTimeout(() => {
        images.forEach(img => {
            if (!img.classList.contains('loaded') && img.style.display !== 'none') {
                console.log('Image loading timeout:', img.src);
                img.style.display = 'none';
            }
        });
    }, 10000); // 10 second timeout
});

// Initialize BR Coffee Shop Application
function initializeBRCoffeeShop() {
    console.log('🔥 BR Coffee Shop - Initializing...');
    
    // Check if all critical elements exist
    const criticalElements = {
        hamburger: document.querySelector('.hamburger'),
        cartLink: document.querySelector('#cart-link'),
        adminLink: document.querySelector('#admin-link'),
        menuSearch: document.querySelector('#menu-search-input'),
        categoryButtons: document.querySelectorAll('.category-btn'),
        dealCards: document.querySelectorAll('.deal-card'),
        menuCards: document.querySelectorAll('.menu-card'),
        addToCartButtons: document.querySelectorAll('.add-to-cart, .add-to-cart-deal'),
        buyNowButtons: document.querySelectorAll('.buy-now, .buy-now-deal')
    };
    
    // Log status
    Object.entries(criticalElements).forEach(([name, element]) => {
        const status = element ? (element.length !== undefined ? element.length : '✓') : '✗';
        console.log(`${name}: ${status}`);
    });
    
    // Initialize cart system
    initializeCart();
    
    // Load favorites
    loadFavorites();
    
    // Start deal timers
    updateDealTimers();
    
    // Test admin functionality
    testAdminFunctionality();
    
    // Test cart functionality
    testCartFunctionality();
    
    console.log('✅ BR Coffee Shop - Initialization complete!');
}

// Test admin functionality
function testAdminFunctionality() {
    const adminLink = document.getElementById('admin-link');
    const adminPanel = document.getElementById('admin-panel');
    
    if (adminLink && adminPanel) {
        console.log('✅ Admin elements found');
        
        // Test admin click
        adminLink.addEventListener('click', (e) => {
            console.log('🔧 Admin link clicked');
            e.preventDefault();
            adminPanel.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    } else {
        console.error('❌ Admin elements missing:', { adminLink: !!adminLink, adminPanel: !!adminPanel });
    }
}

// Test cart functionality
function testCartFunctionality() {
    const cartLink = document.getElementById('cart-link');
    const cartModal = document.getElementById('cart-modal');
    
    if (cartLink && cartModal) {
        console.log('✅ Cart elements found');
        
        // Test cart click
        cartLink.addEventListener('click', (e) => {
            console.log('🛒 Cart link clicked');
            e.preventDefault();
            cartModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            updateCartDisplay();
        });
    } else {
        console.error('❌ Cart elements missing:', { cartLink: !!cartLink, cartModal: !!cartModal });
    }
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', initializeBRCoffeeShop);

// Gallery Modal Functionality
function initializeGallery() {
    // Create modal HTML
    const modalHTML = `
        <div class="gallery-modal" id="gallery-modal">
            <div class="gallery-modal-content">
                <button class="gallery-modal-close" id="gallery-modal-close">&times;</button>
                <img src="" alt="" class="gallery-modal-image" id="gallery-modal-image">
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Get modal elements
    const modal = document.getElementById('gallery-modal');
    const modalImage = document.getElementById('gallery-modal-image');
    const closeBtn = document.getElementById('gallery-modal-close');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Add click handlers to gallery items
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.gallery-image');
            const overlay = item.querySelector('.gallery-content');
            
            if (img) {
                modalImage.src = img.src;
                modalImage.alt = img.alt;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal handlers
    closeBtn.addEventListener('click', closeGalleryModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeGalleryModal();
        }
    });
    
    // Keyboard handler
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeGalleryModal();
        }
    });
    
    function closeGalleryModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Gallery Intersection Observer for animations
function initializeGalleryAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    // Observe gallery items and process steps
    const animatedElements = document.querySelectorAll('.gallery-item, .process-step');
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
}

// Coffee Process Counter Animation
function animateProcessCounters() {
    const processSteps = document.querySelectorAll('.process-step');
    
    processSteps.forEach((step, index) => {
        const icon = step.querySelector('.step-icon');
        
        // Add hover effects
        step.addEventListener('mouseenter', () => {
            icon.style.transform = 'scale(1.2) rotate(10deg)';
            icon.style.transition = 'transform 0.3s ease';
        });
        
        step.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Gallery Image Lazy Loading Enhancement
function enhanceGalleryImages() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
            img.classList.add('loaded');
        });
        
        img.addEventListener('error', () => {
            // Create a beautiful fallback for gallery images
            const fallbackDiv = document.createElement('div');
            fallbackDiv.className = 'gallery-fallback';
            fallbackDiv.innerHTML = `
                <div class="fallback-content">
                    <div class="fallback-icon">📸</div>
                    <p>Coffee Shop Image</p>
                </div>
            `;
            
            // Style the fallback
            fallbackDiv.style.cssText = `
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #8B4513, #A0522D);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                text-align: center;
            `;
            
            img.parentNode.replaceChild(fallbackDiv, img);
        });
    });
}

// Initialize all gallery functionality
document.addEventListener('DOMContentLoaded', () => {
    initializeGallery();
    initializeGalleryAnimations();
    animateProcessCounters();
    enhanceGalleryImages();
});

// Add gallery link to navigation (if needed)
function addGalleryNavigation() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        // Check if gallery link already exists
        const existingGalleryLink = navMenu.querySelector('a[href="#gallery"]');
        if (!existingGalleryLink) {
            // Find the menu link and add gallery after about
            const aboutLink = navMenu.querySelector('a[href="#about"]');
            if (aboutLink) {
                const galleryLi = document.createElement('li');
                galleryLi.innerHTML = '<a href="#gallery">Gallery</a>';
                aboutLink.parentElement.insertAdjacentElement('afterend', galleryLi);
            }
        }
    }
}

// Call navigation update
document.addEventListener('DOMContentLoaded', addGalleryNavigation);

// Test cart functionality on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('🛒 Testing cart functionality...');
    
    // Test if cart elements exist
    const cartElements = {
        cartLink: document.querySelector('#cart-link'),
        cartModal: document.querySelector('#cart-modal'),
        checkoutBtn: document.querySelector('#checkout-btn'),
        addToCartButtons: document.querySelectorAll('.add-to-cart, .add-to-cart-deal'),
        buyNowButtons: document.querySelectorAll('.buy-now, .buy-now-deal')
    };
    
    console.log('Cart elements found:');
    Object.entries(cartElements).forEach(([name, element]) => {
        const count = element ? (element.length !== undefined ? element.length : 1) : 0;
        console.log(`- ${name}: ${count}`);
    });
    
    // Test add to cart function
    if (typeof addToCart === 'function') {
        console.log('✅ addToCart function is available');
    } else {
        console.error('❌ addToCart function is missing');
    }
    
    // Test notification function
    if (typeof showNotification === 'function') {
        console.log('✅ showNotification function is available');
    } else {
        console.error('❌ showNotification function is missing');
    }
    
    console.log('🛒 Cart functionality test complete');
});

// Debug: Test button functionality on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔧 Testing button functionality...');
    
    // Test button existence
    const addToCartButtons = document.querySelectorAll('.add-to-cart, .add-to-cart-deal');
    const buyNowButtons = document.querySelectorAll('.buy-now, .buy-now-deal');
    
    console.log(`Found ${addToCartButtons.length} Add to Cart buttons`);
    console.log(`Found ${buyNowButtons.length} Buy Now buttons`);
    
    // Test first few buttons for data attributes
    addToCartButtons.forEach((btn, index) => {
        if (index < 3) {
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            console.log(`Button ${index + 1}: ${name} - $${price}`);
        }
    });
    
    // Test if cart functions exist
    console.log('Cart functions available:');
    console.log('- addToCart:', typeof addToCart);
    console.log('- showNotification:', typeof showNotification);
    console.log('- updateCartCount:', typeof updateCartCount);
    console.log('- updateCartTotal:', typeof updateCartTotal);
    
    // Test cart elements
    console.log('Cart elements:');
    console.log('- cartLink:', !!document.getElementById('cart-link'));
    console.log('- cartModal:', !!document.getElementById('cart-modal'));
    console.log('- checkoutBtn:', !!document.getElementById('checkout-btn'));
    
    console.log('✅ Button functionality test complete');
});

// Simple manual test function (can be called from console)
window.testAddToCart = function() {
    console.log('🧪 Manual test: Adding Espresso to cart');
    const success = addToCart('Test Espresso', 2.50);
    console.log('Test result:', success);
    if (success) {
        showNotification('Test item added successfully!', 'success');
    }
    return success;
};

