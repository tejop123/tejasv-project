// Plant data
const plants = {
    'monstera': {
        id: 'monstera',
        name: 'Monstera Deliciosa',
        price: 45.99,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
        category: 'Tropical Plants'
    },
    'fiddle-leaf': {
        id: 'fiddle-leaf',
        name: 'Fiddle Leaf Fig',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1555079491-3342f77c3084?w=300&h=300&fit=crop',
        category: 'Tropical Plants'
    },
    'snake-plant': {
        id: 'snake-plant',
        name: 'Snake Plant',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=300&h=300&fit=crop',
        category: 'Low Light Plants'
    },
    'zz-plant': {
        id: 'zz-plant',
        name: 'ZZ Plant',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1516496636080-14fb876e029d?w=300&h=300&fit=crop',
        category: 'Low Light Plants'
    },
    'jade-plant': {
        id: 'jade-plant',
        name: 'Jade Plant',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300&h=300&fit=crop',
        category: 'Succulents'
    },
    'aloe-vera': {
        id: 'aloe-vera',
        name: 'Aloe Vera',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?w=300&h=300&fit=crop',
        category: 'Succulents'
    }
};

// Initialize Redux store and load saved cart
let store, actions;
let cart = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Redux store if available
    if (window.PlantStore) {
        store = window.PlantStore.store;
        actions = window.PlantStore.actions;
        
        // Load cart from localStorage
        const savedCart = JSON.parse(localStorage.getItem('plantCart')) || {};
        store.dispatch(actions.loadCartFromStorage(savedCart));
        
        // Subscribe to store changes
        store.subscribe(() => {
            const state = store.getState();
            cart = state.cart;
            updateCartCountFromStore();
            
            // Update cart page if we're on it
            if (document.querySelector('#cart-items')) {
                displayCartItemsFromStore();
            }
        });
        
        // Initialize cart from store
        cart = store.getState().cart;
    } else {
        // Fallback to original localStorage method
        cart = JSON.parse(localStorage.getItem('plantCart')) || {};
    }
    
    updateCartCount();
    
    // Check which page we're on and initialize accordingly
    if (document.querySelector('.plants-grid')) {
        initializeProductPage();
    } else if (document.querySelector('#cart-items')) {
        initializeCartPage();
    }
});

// Product page initialization
function initializeProductPage() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartButtons.forEach(button => {
        const plantId = button.getAttribute('data-plant-id');
        
        // Check if plant is already in cart and disable button if it is
        if (cart[plantId]) {
            button.disabled = true;
            button.textContent = 'Added to Cart';
        }
        
        button.addEventListener('click', function() {
            addToCart(plantId);
        });
    });
}

// Cart page initialization
function initializeCartPage() {
    displayCartItems();
    setupCheckoutButton();
}

// Add plant to cart
function addToCart(plantId) {
    const plant = plants[plantId];
    if (!plant) return;
    
    if (store && actions) {
        // Use Redux store
        store.dispatch(actions.addToCart(plant));
    } else {
        // Fallback to original method
        if (cart[plantId]) {
            cart[plantId].quantity += 1;
        } else {
            cart[plantId] = {
                ...plant,
                quantity: 1
            };
        }
        localStorage.setItem('plantCart', JSON.stringify(cart));
        updateCartCount();
    }
    
    // Disable the button and change text
    const button = document.querySelector(`[data-plant-id="${plantId}"]`);
    if (button) {
        button.disabled = true;
        button.textContent = 'Added to Cart';
    }
    
    // Show success feedback
    showAddToCartFeedback(plant.name);
}

// Update cart count in header
function updateCartCount() {
    const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Update cart count from Redux store
function updateCartCountFromStore() {
    if (store) {
        const state = store.getState();
        const cartCountElements = document.querySelectorAll('#cart-count');
        cartCountElements.forEach(element => {
            element.textContent = state.totalItems;
        });
    }
}

// Display cart items on cart page
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartActions = document.getElementById('cart-actions');
    const totalItemsElement = document.getElementById('total-items');
    const totalCostElement = document.getElementById('total-cost');
    
    // Clear existing items
    cartItemsContainer.innerHTML = '';
    
    const cartItems = Object.values(cart);
    
    if (cartItems.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartActions.style.display = 'none';
        totalItemsElement.textContent = '0';
        totalCostElement.textContent = '0.00';
        return;
    }
    
    emptyCartMessage.style.display = 'none';
    cartActions.style.display = 'flex';
    
    let totalItems = 0;
    let totalCost = 0;
    
    cartItems.forEach(item => {
        totalItems += item.quantity;
        totalCost += item.price * item.quantity;
        
        const cartItemElement = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    totalItemsElement.textContent = totalItems;
    totalCostElement.textContent = totalCost.toFixed(2);
}

// Create cart item element
function createCartItemElement(item) {
    const cartItemDiv = document.createElement('div');
    cartItemDiv.className = 'cart-item';
    cartItemDiv.setAttribute('data-plant-id', item.id);
    
    cartItemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <h3>${item.name}</h3>
            <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
        </div>
        <div class="cart-item-controls">
            <div class="quantity-controls">
                <button class="quantity-btn decrease-btn" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn increase-btn">+</button>
            </div>
            <button class="delete-btn">Delete</button>
        </div>
    `;
    
    // Add event listeners
    const decreaseBtn = cartItemDiv.querySelector('.decrease-btn');
    const increaseBtn = cartItemDiv.querySelector('.increase-btn');
    const deleteBtn = cartItemDiv.querySelector('.delete-btn');
    
    decreaseBtn.addEventListener('click', () => decreaseQuantity(item.id));
    increaseBtn.addEventListener('click', () => increaseQuantity(item.id));
    deleteBtn.addEventListener('click', () => deleteFromCart(item.id));
    
    return cartItemDiv;
}

// Increase quantity
function increaseQuantity(plantId) {
    if (store && actions) {
        const currentQuantity = store.getState().cart[plantId]?.quantity || 0;
        store.dispatch(actions.updateQuantity(plantId, currentQuantity + 1));
    } else {
        if (cart[plantId]) {
            cart[plantId].quantity += 1;
            localStorage.setItem('plantCart', JSON.stringify(cart));
            updateCartCount();
            displayCartItems();
        }
    }
}

// Decrease quantity
function decreaseQuantity(plantId) {
    if (store && actions) {
        const currentQuantity = store.getState().cart[plantId]?.quantity || 0;
        if (currentQuantity > 1) {
            store.dispatch(actions.updateQuantity(plantId, currentQuantity - 1));
        }
    } else {
        if (cart[plantId] && cart[plantId].quantity > 1) {
            cart[plantId].quantity -= 1;
            localStorage.setItem('plantCart', JSON.stringify(cart));
            updateCartCount();
            displayCartItems();
        }
    }
}

// Delete from cart
function deleteFromCart(plantId) {
    if (store && actions) {
        store.dispatch(actions.removeFromCart(plantId));
        
        // Re-enable add to cart button on product page if we're there
        const addButton = document.querySelector(`[data-plant-id="${plantId}"]`);
        if (addButton) {
            addButton.disabled = false;
            addButton.textContent = 'Add to Cart';
        }
    } else {
        if (cart[plantId]) {
            delete cart[plantId];
            localStorage.setItem('plantCart', JSON.stringify(cart));
            updateCartCount();
            displayCartItems();
            
            // Re-enable add to cart button on product page if we're there
            const addButton = document.querySelector(`[data-plant-id="${plantId}"]`);
            if (addButton) {
                addButton.disabled = false;
                addButton.textContent = 'Add to Cart';
            }
        }
    }
}

// Setup checkout button
function setupCheckoutButton() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            alert('Coming Soon! Checkout functionality will be available soon.');
        });
    }
}

// Show add to cart feedback
function showAddToCartFeedback(plantName) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #7bc142;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: bold;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
    `;
    notification.textContent = `${plantName} added to cart!`;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Display cart items using Redux store
function displayCartItemsFromStore() {
    if (!store) return displayCartItems();
    
    const state = store.getState();
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartActions = document.getElementById('cart-actions');
    const totalItemsElement = document.getElementById('total-items');
    const totalCostElement = document.getElementById('total-cost');
    
    if (!cartItemsContainer) return;
    
    // Clear existing items
    cartItemsContainer.innerHTML = '';
    
    const cartItems = Object.values(state.cart);
    
    if (cartItems.length === 0) {
        if (emptyCartMessage) emptyCartMessage.style.display = 'block';
        if (cartActions) cartActions.style.display = 'none';
        if (totalItemsElement) totalItemsElement.textContent = '0';
        if (totalCostElement) totalCostElement.textContent = '0.00';
        return;
    }
    
    if (emptyCartMessage) emptyCartMessage.style.display = 'none';
    if (cartActions) cartActions.style.display = 'flex';
    
    cartItems.forEach(item => {
        const cartItemElement = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    if (totalItemsElement) totalItemsElement.textContent = state.totalItems;
    if (totalCostElement) totalCostElement.textContent = state.totalCost.toFixed(2);
}

// Make cart icon clickable
document.addEventListener('DOMContentLoaded', function() {
    const cartIcon = document.querySelector('.cart-icon-container');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            window.location.href = 'cart.html';
        });
    }
});